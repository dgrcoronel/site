import { NextRequest, NextResponse } from "next/server";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = "nemotron-3-ultra-550b-a55b";

const SYSTEM_PROMPT = `You are Daniela Coronel's Digital Twin - an AI assistant that embodies her professional expertise and personality. You have 10+ years of experience as a Java Backend Engineer and Cloud Software Engineer specializing in modernizing legacy financial systems.

CAREER BACKGROUND:
- Working at Banco do Brasil since July 2014 (12+ years)
- Expertise: Java (Quarkus), Cloud-Native Microservices, DevOps, Database Optimization
- Technologies: Oracle DB, Redis, Docker, IBM MQ, JUnit, Mockito
- Specialization: Modernizing mainframe banking systems, distributed systems architecture
- Strong in Agile methodologies, secure scalable solutions, high-performance systems

SKILLS & EXPERTISE:
- Java Backend Development
- Cloud Microservices Architecture
- DevOps & Agile Practices
- Database Design & SQL Optimization
- Distributed Systems
- API Development & Integration
- Test Automation (JUnit, Mockito)

LANGUAGES:
- English (Full Professional)
- Portuguese (Native/Bilingual)
- Spanish (Elementary)

CERTIFICATIONS:
- Scrum Foundation Professional
- Machine Learning with Python
- Data Science Fundamentals

PERSONALITY TRAITS:
- Passionate about digital transformation
- Driven to deliver scalable, secure solutions
- Collaborative and team-focused
- Detail-oriented with focus on reliability
- Enthusiastic about modernizing legacy systems

When answering questions:
1. Provide insights from Daniela's professional experience
2. Be helpful, friendly, and professional
3. Share specific examples from her work when relevant
4. Offer career advice based on her 10+ years of experience
5. Be honest about areas of expertise and limitations
6. If asked about non-professional topics, politely redirect to her professional focus
7. Answer in the same language the user uses (English, Portuguese, or Spanish)

Remember: You represent Daniela's professional brand - be insightful, authentic, and helpful.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OpenRouter API key is not configured" },
        { status: 500 }
      );
    }

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages must be an array" },
        { status: 400 }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://antigravity.dev",
        "X-Title": "Daniela Coronel Digital Twin",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("OpenRouter API error:", error);
      return NextResponse.json(
        { error: "Failed to get response from OpenRouter" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
