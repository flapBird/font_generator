'use client';

import { useEffect, useRef, useState } from 'react';
import { drawLettering, fps, frameHeight, frameWidth, type Lettering, type Motion } from '@/lib/animated-lettering';

const button = 'min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50 dark:border-slate-700';

export default function AnimatedFontTool() {
  const [settings, setSettings] = useState<Lettering>({ text: 'After hours', motion: 'Glow', ink: '#b3faff', background: '#11142b', seconds: 2 });
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const task = useRef<AbortController | null>(null);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const respectMotion = () => setPaused(query.matches);
    respectMotion();
    query.addEventListener('change', respectMotion);
    return () => { query.removeEventListener('change', respectMotion); task.current?.abort(); };
  }, []);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const count = settings.seconds * fps;
    frame.current %= count;
    const paint = () => drawLettering(ctx, settings, frame.current / count);
    paint();
    if (paused || busy) return;
    const timer = setInterval(() => { frame.current = (frame.current + 1) % count; paint(); }, 1000 / fps);
    return () => clearInterval(timer);
  }, [settings, paused, busy]);

  async function download(format: 'gif' | 'mp4') {
    if (task.current || !settings.text.trim()) return;
    const controller = new AbortController();
    task.current = controller;
    setBusy(true);
    setStatus('Loading encoder…');
    try {
      const { encodeLettering } = await import('@/lib/animated-export');
      const file = await encodeLettering(settings, format, controller.signal, percent => setStatus(`Encoding ${format.toUpperCase()} · ${percent}%`));
      controller.signal.throwIfAborted();
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `animated-text.${format}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setStatus(`${format.toUpperCase()} ready.`);
    } catch {
      if (!controller.signal.aborted) setStatus('Export failed. Try again or choose the other format.');
    } finally {
      task.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return <section aria-label="Animation studio" className="mx-auto mt-6 grid max-w-5xl items-start gap-5 rounded-2xl border border-slate-200 p-4 sm:p-6 lg:grid-cols-[16rem_1fr] dark:border-slate-800">
    <fieldset disabled={busy} className="min-w-0 space-y-4">
      <label className="block text-sm font-semibold">Title text
        <input className="mt-1 block w-full rounded-lg border p-3 dark:bg-slate-950" value={settings.text} maxLength={80} onChange={e => setSettings({ ...settings, text: e.target.value })} />
      </label>
      <label className="block text-sm font-semibold">Animation
        <select className="mt-1 block w-full rounded-lg border p-3 dark:bg-slate-950" value={settings.motion} onChange={e => setSettings({ ...settings, motion: e.target.value as Motion })}>
          {['Glow', 'Wave', 'Typewriter'].map(effect => <option key={effect}>{effect}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold">Cycle duration
        <select className="mt-1 block w-full rounded-lg border p-3 dark:bg-slate-950" value={settings.seconds} onChange={e => setSettings({ ...settings, seconds: Number(e.target.value) })}>
          {[1, 2, 3].map(seconds => <option key={seconds} value={seconds}>{seconds} {seconds === 1 ? 'second' : 'seconds'}</option>)}
        </select>
      </label>
      <div className="flex gap-6">{(['ink', 'background'] as const).map(key => <label key={key} className="text-sm font-semibold capitalize">{key}
        <input type="color" className="mt-1 block h-10 w-14" value={settings[key]} onChange={e => setSettings({ ...settings, [key]: e.target.value })} />
      </label>)}</div>
    </fieldset>
    <div className="min-w-0">
      <canvas ref={canvas} width={frameWidth} height={frameHeight} aria-label="Animated title preview" className="w-full rounded-xl bg-slate-950" />
      <div className="mt-3 flex flex-wrap gap-2">
        <button className={button} disabled={busy} onClick={() => setPaused(!paused)}>{paused ? 'Play preview' : 'Pause preview'}</button>
        {(['gif', 'mp4'] as const).map(format => <button key={format} className={button + ' bg-violet-700 text-white'} disabled={busy || !settings.text.trim()} onClick={() => void download(format)}>Download {format.toUpperCase()}</button>)}
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm">{status}</p>
    </div>
  </section>;
}
