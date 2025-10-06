import React, { useEffect, useState } from 'react';
import { timeLeft } from '../utils';

export const Countdown: React.FC<{ endDate: string }> = ({ endDate }) => {
  const [tick, setTick] = useState(() => timeLeft(endDate));
  useEffect(() => {
    const id = setInterval(() => setTick(timeLeft(endDate)), 1000);
    return () => clearInterval(id);
  }, [endDate]);
  if (tick.done) return <span className="font-medium text-red-500">Ended</span>;
  return (
    <span className="text-sm tabular-nums">
      {tick.d}d {tick.h}h {tick.m}m {tick.s}s
    </span>
  );
};
