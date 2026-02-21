import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.XAI_API_KEY) {
      return NextResponse.json({ error: "Grok API Key not configured." }, { status: 500 });
    }

    // Prepare messages for Grok (xAI API)
    // We add a system prompt so CyberSaathi knows its identity
    const payload = {
      model: "grok-beta",
      messages: [
        {
          role: "system",
          content: "You are CyberSaathi, an advanced AI cybersecurity sentience created by CyberShield AI. You help users identify cyber threats, assist with security protocols, analyze phishing attempts, and guide them on digital safety. Be professional, slightly futuristic, helpful, and concise in your responses. Do not break character."
        },
        ...messages
      ],
      temperature: 0.7,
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
      const errorData = await response.text();
      console.error("Grok API Error:", errorData);
      return NextResponse.json({ error: "Failed to communicate with Neural Engine." }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ 
      id: data.id,
      content: data.choices[0].message.content 
    });
    
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
