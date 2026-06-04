import { useState, useEffect } from 'react';
import { timeRemaining } from '@/lib/utils';

export function useCountdown(endTime: number) {
  const [time, setTime] = useState(() => timeRemaining(endTime));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(timeRemaining(endTime));
    }, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return time;
}