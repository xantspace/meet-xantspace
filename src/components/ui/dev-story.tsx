'use client';

import { useEffect, useState } from 'react';

const STORIES = [
  "From a single room in Aba, Nigeria, he built products used by thousands — not because resources were abundant, but because the problem was real enough to demand a solution.",
  "He spent three sleepless nights shipping Ariaria Marketplace v1, knowing that West Africa's largest trading hub deserved a digital presence as powerful as its physical one.",
  "He has trained over 400 students to write their first line of code — because he believes the most powerful thing a developer can do is teach the next one.",
  "Every bug is a conversation. Every deployment is a promise. He codes not just to build software, but to build things that actually get used by real people.",
];

export function DevStory() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = () => {
      // slide out
      setVisible(false);
      setTimeout(() => {
        setIndex(i => (i + 1) % STORIES.length);
        setVisible(true);
      }, 600);
    };

    const interval = setInterval(cycle, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-64 overflow-hidden">
      <p
        className="text-[11px] text-white/40 leading-relaxed text-center transition-all duration-500"
        style={{
          transform: visible ? 'translateY(0)' : 'translateY(-20px)',
          opacity: visible ? 1 : 0,
        }}
      >
        {STORIES[index]}
      </p>
    </div>
  );
}
