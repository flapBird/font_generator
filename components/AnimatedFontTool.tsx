'use client';

import { useEffect, useRef, useState } from 'react';
import { drawLettering, fontSpec, formats, fps, initialLettering, presets, typefaces, type Backdrop, type Lettering } from '@/lib/animated-lettering';
import styles from './AnimatedFontTool.module.css';

function PresetTile({ preset, selected, onSelect }: { preset: typeof presets[number]; selected: boolean; onSelect: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    let active = true;
    let frame = 0.45;
    const settings = { ...initialLettering, ...preset, text: preset.sample };
    const paint = () => { if (active) drawLettering(ctx, settings, frame); };
    paint();
    document.fonts.load(fontSpec(preset.face, 32), preset.sample).then(paint, paint);
    const timer = playing && !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? setInterval(() => { frame = (frame + 1 / 40) % 1; paint(); }, 50) : undefined;
    return () => { active = false; clearInterval(timer); };
  }, [preset, playing]);
  return <button type="button" className={styles.preset} aria-pressed={selected} onClick={onSelect}
    onPointerEnter={() => setPlaying(true)} onPointerLeave={() => setPlaying(false)}
    onFocus={() => setPlaying(true)} onBlur={() => setPlaying(false)}>
    <canvas aria-hidden="true" ref={canvas} width={288} height={112} style={{ background: preset.background }} />
    <span>{preset.name}{selected && <b aria-hidden="true">✓</b>}</span>
  </button>;
}

function Player({ settings, busy }: { settings: Lettering; busy: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [frame, setFrame] = useState(0);
  const frames = fps * settings.seconds;
  const index = frame % frames;
  const [width, height] = formats[settings.format];
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused || busy || !settings.text) return;
    const timer = setInterval(() => setFrame(prev => (prev + 1) % frames), 1000 / fps);
    return () => clearInterval(timer);
  }, [paused, busy, frames, settings.text]);
  const [fontRevision, setFontRevision] = useState(0);
  useEffect(() => {
    let active = true;
    document.fonts.load(fontSpec(settings.face, 48), settings.text).then(() => {
      if (active) setFontRevision(prev => prev + 1);
    }, () => {});
    return () => { active = false; };
  }, [settings.face, settings.text]);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (ctx) drawLettering(ctx, settings, index / frames);
  }, [index, frames, settings, fontRevision]);
  return <div className={styles.player}>
    <div className={styles.stage}>
      <canvas role="img" aria-label="Animated title preview" width={width} height={height} ref={canvas} />
      {!settings.text.trim() && <span className={styles.empty}>Enter a title to preview the animation</span>}
    </div>
    <div className={styles.transport}>
      <button type="button" aria-label={paused ? 'Play preview' : 'Pause preview'} disabled={busy} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
      <input type="range" aria-label="Preview frame" aria-valuetext={`Frame ${index + 1} of ${frames}`} min={0} max={frames - 1} value={index} disabled={busy}
        onChange={event => { setPaused(true); setFrame(Number(event.target.value)); }} />
      <span>{(index / fps).toFixed(2)} / {settings.seconds.toFixed(2)} s</span>
    </div>
  </div>;
}

export default function AnimatedFontTool() {
  const [settings, setSettings] = useState(initialLettering);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const task = useRef<AbortController | null>(null);
  useEffect(() => () => { task.current?.abort(); task.current = null; }, []);

  function edit(changes: Partial<Lettering>) {
    setSettings(previous => ({ ...previous, ...changes }));
    setStatus('');
  }

  async function download(format: 'gif' | 'mp4') {
    if (task.current || !settings.text.trim()) return;
    const controller = new AbortController();
    task.current = controller;
    setBusy(true);
    setStatus('Preparing export…');
    try {
      const { encodeLettering } = await import('@/lib/animated-export');
      const file = await encodeLettering(settings, format, controller.signal, percent => {
        if (!controller.signal.aborted) setStatus(`Encoding ${format.toUpperCase()} · ${percent}%`);
      });
      controller.signal.throwIfAborted();
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `animated-text.${format}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setStatus(`${format.toUpperCase()} ready.`);
    } catch {
      if (task.current === controller) setStatus(controller.signal.aborted ? 'Export canceled.' : 'Export failed. Try again or choose the other format.');
    } finally {
      if (task.current === controller) { task.current = null; setBusy(false); }
    }
  }

  const [width, height] = formats[settings.format];
  return <section aria-label="Animation studio" className={styles.studio}>

      <div className={styles.main}>
        <label className={styles.titleField}><span>Title text <small>{settings.text.length} / 80</small></span>
          <input value={settings.text} disabled={busy} maxLength={80} placeholder="Enter your title" onChange={e => edit({ text: e.target.value })} />
        </label>
        <Player settings={settings} busy={busy} />
      </div>
      <fieldset disabled={busy} className={styles.controls}>
        <legend>Lettering & canvas</legend>
        <label>Typeface<select value={settings.face} onChange={e => edit({ face: e.target.value as Lettering['face'] })}>
          {Object.keys(typefaces).map(face => <option key={face}>{face}</option>)}
        </select></label>
        <label><span>Type size <small>{settings.size}%</small></span>
          <input type="range" min={55} max={125} value={settings.size} aria-label="Type size" onChange={e => edit({ size: Number(e.target.value) })} />
        </label>
        <div className={styles.pair}>
          <label>Canvas<select value={settings.format} onChange={e => edit({ format: e.target.value as Lettering['format'] })}>{Object.keys(formats).map(shape => <option key={shape}>{shape}</option>)}</select></label>
          <label>Cycle duration<select value={settings.seconds} onChange={e => edit({ seconds: Number(e.target.value) })}>{[1, 2, 3, 4].map(n => <option key={n} value={n}>{n} sec</option>)}</select></label>
        </div>
        <label>Backdrop<select value={settings.backdrop} onChange={e => edit({ backdrop: e.target.value as Backdrop })}>{['Solid', 'Orbit', 'Grid'].map(name => <option key={name}>{name}</option>)}</select></label>
        <div className={styles.pair}>{(['ink', 'background'] as const).map(key => <label key={key} className={styles.color}>{key === 'ink' ? 'Ink' : 'Background'}
          <span><input type="color" value={settings[key]} onChange={e => edit({ [key]: e.target.value })} /><small>{settings[key].toUpperCase()}</small></span>
        </label>)}</div>
      </fieldset>
    <fieldset disabled={busy} className={styles.gallery}><legend>Motion presets</legend>
      <div>{presets.map(preset => <PresetTile key={preset.name} preset={preset} selected={settings.motion === preset.motion} onSelect={() => edit(preset)} />)}</div>
    </fieldset>
    <div className={styles.export}>
      <div><strong>Export animation</strong><p>{width} × {height} px · {fps} fps · {settings.seconds} {settings.seconds === 1 ? 'second' : 'seconds'}</p></div>
      <div className={styles.actions}>
        {busy && <button onClick={() => task.current?.abort()}>Cancel</button>}
        {(['gif', 'mp4'] as const).map(format => <button key={format} disabled={busy || !settings.text.trim()} onClick={() => void download(format)}>Download {format.toUpperCase()}</button>)}
      </div>
    </div>
    <p role="status" className={styles.status}>{status}</p>
  </section>;
}
