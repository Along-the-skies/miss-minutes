import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { SYSTEM_PROMPT } from '@/lib/prompts';
import type { Action, Emotion } from '@/lib/types';

const emotions: Emotion[] = ['idle','happy','excited','sad','angry','confused','surprised','sleepy','thinking','talking'];
const actions: Action[] = ['none','bounce','wave','jump','dance','point','run','float','shake','tilt'];

export async function POST(req: NextRequest) {
  try {
    const password = process.env.APP_PASSWORD;
    if (password) {
      const supplied = req.headers.get('x-app-password');
      if (supplied !== password) return NextResponse.json({ error: 'Access denied.' }, { status: 401 });
    }
    if (!process.env.GROQ_API_KEY) return NextResponse.json({ error: 'Groq is not configured. Add GROQ_API_KEY to your environment variables.' }, { status: 503 });
    const body = await req.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-16) : [];
    const safeMessages = messages.filter((m: any) => ['user','assistant'].includes(m?.role) && typeof m?.content === 'string').map((m: any) => ({ role: m.role, content: m.content.slice(0, 6000) }));
    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== 'user') return NextResponse.json({ error: 'Send a message first.' }, { status: 400 });
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      temperature: 0.75,
      max_tokens: 900,
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...safeMessages],
    });
    const raw = completion.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(raw);
    return NextResponse.json({
      message: typeof parsed.message === 'string' ? parsed.message : 'Well, that timeline got a little tangled!',
      emotion: emotions.includes(parsed.emotion) ? parsed.emotion : 'happy',
      action: actions.includes(parsed.action) ? parsed.action : 'bounce',
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'The TVA connection hiccupped. Please try again.' }, { status: 500 });
  }
}
