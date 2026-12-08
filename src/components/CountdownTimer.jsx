import { useEffect, useState } from 'react';

function getTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, finished: diff === 0 };
}

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(getTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.finished) {
    return (
      <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white text-[#DC0808] font-extrabold tracking-wider uppercase text-sm shadow-xl">
        <span className="w-2.5 h-2.5 rounded-full bg-[#DC0808] animate-ping" />
        TOURNAMENT UNDERWAY
      </div>
    );
  }

  const blocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HRS', value: timeLeft.hours },
    { label: 'MIN', value: timeLeft.minutes },
    { label: 'SEC', value: timeLeft.seconds },
  ];

  return (
    <div className="inline-grid grid-cols-4 gap-2.5 sm:gap-3.5">
      {blocks.map((b) => (
        <div
          key={b.label}
          className="min-w-[68px] sm:min-w-[86px] rounded-2xl bg-white border-b-4 border-[#990404] px-3 py-2.5 sm:py-3 text-center shadow-xl"
        >
          <div className="font-bebas text-3xl sm:text-4xl text-[#DC0808] tabular-nums leading-none">
            {String(b.value).padStart(2, '0')}
          </div>
          <div className="text-[10px] font-extrabold tracking-[0.2em] text-slate-600 mt-1">
            {b.label}
          </div>
        </div>
      ))}
    </div>
  );
}
