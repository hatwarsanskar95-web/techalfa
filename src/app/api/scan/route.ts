import { NextResponse } from "next/server";
import { auth } from "@insforge/nextjs/server";
import { createClient } from "@insforge/sdk";

export async function POST(req: Request) {
  try {
    const { type, content } = await req.json();

    if (!process.env.XAI_API_KEY) {
      return NextResponse.json({ error: "Grok API Key not configured." }, { status: 500 });
    }

    if (!content) {
      return NextResponse.json({ error: "No content provided." }, { status: 400 });
    }

    const systemPrompt = `You are the CyberShield AI Advanced Threat Scanner. 
Your objective is to deeply analyze the provided ${type === 'url' ? 'URL/Domain' : 'Text/Message'} for phishing, scams, malware vectors, or credential harvesting attempts.
You MUST output a raw JSON object (and nothing else) with the following exact structure:
{
  "risk": "HIGH" | "MEDIUM" | "SAFE",
  "score": <number between 0 and 100 representing threat probability, 100 for safe, 96+ for high risk>,
  "message": "<a short 1-2 sentence compelling summary of the analysis>",
  "flags": [
    "<Provide a DETAILED sentence explaining exactly WHY a specific part is suspicious. E.g. 'The phrase act now creates false urgency.'>",
    "<Provide another specific reason or analysis point.>"
  ]
}`;

    const payload = {
      model: "grok-beta",
      messages: [
        {
          role: "system",
          content: systemPrompt
        },
        {
          role: "user",
          content: `Analyze this ${type}: ${content}`
        }
      ],
      temperature: 0.2, // Low temperature for consistent JSON output
    };

    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.XAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`Grok API Error: ${response.status}`);
    }

    const data = await response.json();
    let rawContent = data.choices[0].message.content.trim();
    // Sometimes LLMs wrap JSON in markdown blocks
    if (rawContent.startsWith("```json")) {
        rawContent = rawContent.replace(/^```json/, "").replace(/```$/, "").trim();
    } else if (rawContent.startsWith("```")) {
        rawContent = rawContent.replace(/^```/, "").replace(/```$/, "").trim();
    }

    const parsedResult = JSON.parse(rawContent);

    // PERSISTENCE: Save to fraud_logs table
    const { userId, token } = await auth();
    if (userId && token) {
      const insforge = createClient({
        baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://4rvzkt88.ap-southeast.insforge.app',
        edgeFunctionToken: token,
      });

      const { error: dbError } = await insforge.database
        .from('fraud_logs')
        .insert([{
          user_id: userId,
          type: type.toUpperCase(),
          content: content,
          risk_score: parsedResult.score,
          is_fraud: parsedResult.risk === 'HIGH',
          reason: parsedResult.message
        }]);

      if (dbError) {
        console.error("Database persistence error:", dbError);
      }
    }

    return NextResponse.json(parsedResult);
  } catch (error) {
    console.error("Scanner API Error:", error);
    return NextResponse.json({ error: "Analysis failed." }, { status: 500 });
  }
}
