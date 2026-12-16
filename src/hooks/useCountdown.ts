import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasStarted: boolean;
}

export function useCountdown(targetIso: string): CountdownParts {
  const compute = (): CountdownParts => {
    const diff = new Date(targetIso).getTime() - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, hasStarted: true };
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds, hasStarted: false };
  };

  const [parts, setParts] = useState<CountdownParts>(compute);

  useEffect(() => {
    const timer = window.setInterval(() => setParts(compute()), 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  return parts;
}
