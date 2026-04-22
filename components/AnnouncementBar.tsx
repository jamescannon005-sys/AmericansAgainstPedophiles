'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

const messages = [
  '10% of every purchase is donated to child protection organizations.',
  'Free shipping on orders over $75 — use code PROTECT at checkout.',
  'New Spring Drop live now — limited quantities.',
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [msgIndex] = useState(0);

  if (!visible) return null;

  return (
    <div className="relative bg-brand-red text-white text-xs tracking-widest font-body font-medium py-2.5 px-10 text-center uppercase">
      <span>{messages[msgIndex]}</span>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
}
