'use client';
import { useState, useEffect } from 'react';

export function BreathingExercise() {
  const [text, setText] = useState('Breathe in...');

  useEffect(() => {
    const interval = setInterval(() => {
      setText(prev => (prev === 'Breathe in...' ? 'Breathe out...' : 'Breathe in...'));
    }, 5000); // Change text every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 gap-8">
      <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center animate-breathe">
        <div className="w-36 h-36 bg-primary/40 rounded-full animate-breathe [animation-delay:-0.5s]"></div>
      </div>
      <p className="text-2xl font-semibold text-center w-32">{text}</p>
    </div>
  );
}
