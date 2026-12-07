'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Trash2, Clock3, ShieldCheck, Sparkles, Volume2, VolumeX, RotateCcw, Sun, Moon } from 'lucide-react';
import Character from '@/components/Character';
import type { Action, ChatMessage, Emotion } from '@/lib/types';

const starters = ['Tell me something interesting about the multiverse', 'Help me debug some code', 'What is the TVA up to today?'];

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [emotion, setEmotion] = useState<Emotion>('idle');
  const [action, setAction] = useState<Action>('float');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [sound, setSound] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try { const saved = localStorage.getItem('tva-chat-history'); if (saved) setMessages(JSON.parse(saved)); } catch {}
    const savedPass = sessionStorage.getItem('tva-pass'); if (savedPass) setPassword(savedPass);
    setDarkMode(localStorage.getItem('tva-theme') === 'dark');
  }, []);
  useEffect(() => { localStorage.setItem('tva-chat-history', JSON.stringify(messages)); endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function sendMessage(text = input) {
    const trimmed = text.trim(); if (!trimmed || loading) return;
    const next = [...messages, { role: 'user' as const, content: trimmed }];
    setMessages(next); setInput(''); setLoading(true); setError(''); setEmotion('thinking'); setAction('tilt');
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(password ? { 'x-app-password': password } : {}) }, body: JSON.stringify({ messages: next }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      const reply: ChatMessage = { role: 'assistant', content: data.message, emotion: data.emotion, action: data.action };
      setMessages(prev => [...prev, reply]); setEmotion(data.emotion); setAction(data.action);
      if (sound && 'speechSynthesis' in window) { const utter = new SpeechSynthesisUtterance(data.message); utter.rate = 1.03; window.speechSynthesis.speak(utter); }
      window.setTimeout(() => { setEmotion('idle'); setAction('float'); }, 2400);
    } catch (e) { setError(e instanceof Error ? e.message : 'The TVA connection failed.'); setEmotion('confused'); setAction('tilt'); }
    finally { setLoading(false); }
  }

  function clearChat() { setMessages([]); setEmotion('happy'); setAction('bounce'); window.setTimeout(() => { setEmotion('idle'); setAction('float'); }, 1000); }
  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }

  function toggleTheme() {
    setDarkMode(current => {
      const next = !current;
      localStorage.setItem('tva-theme', next ? 'dark' : 'light');
      return next;
    });
  }

  return <main className={`app-shell${darkMode ? ' theme-dark' : ''}`}>
    <div className="grain" />
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><Clock3 size={21}/></div><div><div className="brand-title">TIME VARIANCE AUTHORITY</div><div className="brand-sub">PERSONAL ASSISTANT TERMINAL <span>•</span> SECTOR 01</div></div></div>
      <div className="top-actions"><span className="status"><i/> SYSTEM ONLINE</span><button className="icon-btn" title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'} aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>{darkMode ? <Sun size={17}/> : <Moon size={17}/>}</button><button className="icon-btn" title="Toggle spoken replies" onClick={() => setSound(v => !v)}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}</button><button className="icon-btn" title="Clear conversation" onClick={clearChat}><Trash2 size={17}/></button></div>
    </header>

    <section className="main-grid">
      <aside className="left-rail"><div className="rail-label">TEMPORAL STATUS</div><div className="status-card"><div className="status-icon"><ShieldCheck size={18}/></div><div><b>Timeline stable</b><small>No nexus events detected</small></div><span className="green-dot"/></div><div className="rail-divider"/><div className="rail-label">ASSISTANT PROFILE</div><div className="profile-card"><div className="profile-avatar">M</div><div><b>Miss Minutes</b><small>Temporal aide · AI</small></div></div><div className="rail-note"><Sparkles size={14}/><span>Here to help keep your day on the right timeline.</span></div><div className="rail-bottom">TVA INTERNAL USE ONLY<br/>BUILD 2.6.0 · 2026</div></aside>

      <section className="stage">
        <div className="stage-heading"><div className="eyebrow">YOUR PERSONAL TEMPORAL GUIDE</div><h1>Well, hello there!</h1><p>What can I help you with today?</p></div>
        <div className="character-stage"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="stage-glow"/><Character emotion={loading ? 'thinking' : emotion} action={loading ? 'tilt' : action} speaking={loading}/><div className="floor-shadow"/><div className="stage-caption"><span className="caption-dot"/>{loading ? 'CHECKING THE TIMELINES…' : emotion === 'idle' ? 'READY WHEN YOU ARE' : `MOOD: ${emotion.toUpperCase()}`}</div></div>
        <div className="quick-prompts"><div className="quick-label">TRY ASKING</div>{starters.map((s, i) => <button key={s} className="prompt-pill" onClick={() => sendMessage(s)} disabled={loading}><span>0{i + 1}</span>{s}</button>)}</div>
      </section>

      <aside className="chat-panel"><div className="chat-head"><div><div className="chat-title">TEMPORAL COMMUNICATION</div><div className="chat-sub">SECURE CHANNEL <span>·</span> ENCRYPTED</div></div><span className="live-tag">LIVE</span></div>
        <div className="messages">
          {messages.length === 0 && <div className="welcome-note"><div className="welcome-icon"><Clock3 size={22}/></div><b>Well, hey there!</b><p>I'm Miss Minutes. Pull up a chair and tell me what's on your mind. I've got a minute or two… or a few thousand.</p><span>YOUR CONVERSATION STARTS HERE</span></div>}
          {messages.map((m, i) => <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`message ${m.role}`}><div className="message-label">{m.role === 'user' ? 'YOU' : 'MISS MINUTES'} {m.role === 'assistant' && m.emotion ? <span>· {m.emotion}</span> : null}</div><div className="message-bubble">{m.content}</div></motion.div>)}
          {loading && <div className="message assistant"><div className="message-label">MISS MINUTES · THINKING</div><div className="typing"><i/><i/><i/></div></div>}
          <div ref={endRef}/>
        </div>
        {error && <div className="error-note">{error}</div>}
        <div className="composer"><textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKeyDown} placeholder="Message Miss Minutes…" rows={2} disabled={loading}/><button className="send-btn" onClick={() => sendMessage()} disabled={loading || !input.trim()} aria-label="Send message"><Send size={17}/></button><div className="composer-foot"><span>ENTER TO SEND <kbd>↵</kbd> <span className="muted">· SHIFT + ENTER FOR NEW LINE</span></span><span>{input.length}/2000</span></div></div>
        <div className="chat-footer"><span><ShieldCheck size={12}/> PERSONAL TVA CHANNEL</span><button onClick={() => { setShowPassword(v => !v); }}><span>ACCESS SETTINGS</span></button></div>
        <AnimatePresence>{showPassword && <motion.div className="password-pop" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><label>APP PASSWORD (OPTIONAL)</label><input type="password" placeholder="Set the same value as APP_PASSWORD" value={password} onChange={e => { setPassword(e.target.value); sessionStorage.setItem('tva-pass', e.target.value); }}/><small>Only needed if you configure APP_PASSWORD on Vercel.</small></motion.div>}</AnimatePresence>
      </aside>
    </section>
    <footer className="bottomline"><span>© TVA · TEMPORAL OPERATIONS DIVISION</span><span>PLEASE DO NOT FEED THE VARIANTS</span><span><RotateCcw size={11}/> ALL TIMELINES SUBJECT TO CHANGE</span></footer>
  </main>;
}
