'use client';

import { useState } from 'react';
import { numberStyles, styleNumber } from '@/lib/number-styles';
import { useGeneratorText } from '@/lib/use-generator-text';
import TextToolLayout, { type TextWorkspace } from './TextToolLayout';
import TextOutputCard from './TextOutputCard';
import TextToolInput from './TextToolInput';

export default function NumberFontTool(workspace: Pick<TextWorkspace, 'config' | 'navigationItems' | 'pageTitle'>) {
  const [text, setText] = useGeneratorText('Team 007');
  const [styleId, setStyleId] = useState('circled');
  const selected = numberStyles.find(style => style.id === styleId)!;
  const preview = { ...selected, category: 'classic' as const, text: styleNumber(text, selected.digits) };
  return <TextToolLayout id="generator" label="Number styles" workspace={{ ...workspace, preview, enableResultLayout: true, mobileDirectoryAfterResults: true }}
    controls={<TextToolInput id="generator-input" label="Numbers or mixed text" text={text} onChange={setText} limit={1000} />}
    footer={<details className="mt-5 rounded-xl border p-4">
      <summary className="cursor-pointer py-2 font-semibold">Single-digit chart · 0–9</summary>
      <label className="my-3 block">Digit style <select value={styleId} onChange={e => setStyleId(e.target.value)} className="rounded border p-2 dark:bg-slate-900">
        {numberStyles.map(style => <option key={style.id} value={style.id}>{style.name}</option>)}
      </select></label>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">{selected.digits.map((digit, i) => <TextOutputCard key={i} compact title={String(i)} text={digit} />)}</div>
    </details>}>
    {numberStyles.map(style => <TextOutputCard key={style.id} title={style.name} text={styleNumber(text, style.digits)} />)}
  </TextToolLayout>;
}
