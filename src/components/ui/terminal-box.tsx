'use client';

import { useEffect, useState } from 'react';

const LINES = [
  { prompt: '$', text: 'Launching XantSpace...' },
  { prompt: '$', text: 'Initializing stack...' },
  { prompt: '>', text: 'pip install django djangorestframework' },
  { prompt: '', text: 'Successfully installed django-4.2.7' },
  { prompt: '>', text: 'npm install react next tailwindcss' },
  { prompt: '', text: 'added 312 packages in 4.2s' },
  { prompt: '$', text: 'Deploying Ariaria Marketplace...' },
  { prompt: '>', text: 'git push origin main' },
  { prompt: '', text: '✓ Deployed to production' },
  { prompt: '$', text: 'Training next generation...' },
  { prompt: '>', text: 'xantacademy --bootcamp start' },
  { prompt: '', text: 'Session started. 48 students online.' },
  { prompt: '$', text: 'Installing psycopg2-binary...' },
  { prompt: '', text: 'Successfully installed psycopg2-binary-2.9.9' },
  { prompt: '$', text: 'Shipping to production...' },
  { prompt: '>', text: 'All systems operational ✓' },
];

const TYPE_SPEED = 36;
const LINE_PAUSE = 500;
const MAX_VISIBLE = 6;

export function TerminalBox() {
  const [visibleLines, setVisibleLines] = useState<{ prompt: string; text: string; done: boolean }[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= LINES.length) return;
    const line = LINES[currentLine];

    if (currentChar < line.text.length) {
      const t = setTimeout(() => {
        setVisibleLines(prev => {
          const next = [...prev];
          if (next.length - 1 < currentLine % MAX_VISIBLE || next.length === 0) {
            next.push({ prompt: line.prompt, text: line.text[0], done: false });
          } else {
            next[next.length - 1] = {
              prompt: line.prompt,
              text: line.text.slice(0, currentChar + 1),
              done: false,
            };
          }
          return next.slice(-MAX_VISIBLE);
        });
        setCurrentChar(c => c + 1);
      }, line.prompt === '' ? TYPE_SPEED / 2 : TYPE_SPEED);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setVisibleLines(prev => {
        const next = [...prev];
        if (next.length > 0) next[next.length - 1] = { ...next[next.length - 1], done: true };
        return next;
      });
      setCurrentLine(l => l + 1);
      setCurrentChar(0);
    }, LINE_PAUSE);
    return () => clearTimeout(t);
  }, [currentLine, currentChar]);

  useEffect(() => {
    if (currentLine === LINES.length) {
      const t = setTimeout(() => {
        setVisibleLines([]);
        setCurrentLine(0);
        setCurrentChar(0);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [currentLine]);

  const getColor = (prompt: string) => {
    if (prompt === '$') return 'text-green-400';
    if (prompt === '>') return 'text-blue-400';
    return 'text-white/40';
  };

  const getTextColor = (prompt: string) => {
    if (prompt === '') return 'text-white/40 italic';
    return 'text-white/75';
  };

  return (
    <div className="w-36 md:w-56 rounded-lg overflow-hidden border border-white/10 bg-black/20 backdrop-blur-sm font-mono text-[9px] md:text-[11px]">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-white/5">
        <span className="w-2 h-2 rounded-full bg-red-400/70" />
        <span className="w-2 h-2 rounded-full bg-yellow-400/70" />
        <span className="w-2 h-2 rounded-full bg-green-400/70" />
        <span className="ml-1.5 text-white/30 text-[10px]">xantspace ~ zsh</span>
      </div>

      {/* Fixed height content window — lines scroll up as new ones appear */}
      <div className="px-2 md:px-3 py-2 space-y-1 h-[90px] md:h-[116px] flex flex-col justify-end overflow-hidden">
        {visibleLines.map((line, i) => (
          <div key={i} className="flex gap-1.5 items-start leading-relaxed whitespace-nowrap">
            {line.prompt && (
              <span className={`${getColor(line.prompt)} shrink-0`}>{line.prompt}</span>
            )}
            <span className={`${getTextColor(line.prompt)} truncate`}>
              {line.text}
              {i === visibleLines.length - 1 && !line.done && (
                <span className="animate-pulse text-green-400">▋</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
