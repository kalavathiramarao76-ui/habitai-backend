import { NextRequest, NextResponse } from 'next/server';

const GROQ_KEY = process.env.GROQ_API_KEY || '';

export async function POST(req: NextRequest) {
  const { habits, userName } = await req.json();
  
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: `You are an encouraging AI habit coach. Analyze the user's habits and give personalized advice. Return JSON: { "message": "motivational message", "tips": ["3 actionable tips"], "weeklyScore": 0-100, "atRiskHabits": ["habits that need attention"] }` },
        { role: 'user', content: `User: ${userName || 'friend'}. Habits: ${JSON.stringify(habits)}` },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });
  
  if (!res.ok) return NextResponse.json({ error: 'AI service unavailable' }, { status: 503 });
  const data = await res.json();
  const content = data.choices?.[0]?.message?.content || '{}';
  
  try {
    const match = content.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, content];
    return NextResponse.json(JSON.parse(match[1].trim()));
  } catch {
    return NextResponse.json({ message: content, tips: [], weeklyScore: 50, atRiskHabits: [] });
  }
}
