import { useCountdown } from '../../lib/motion';

const pad = (n: number) => String(n).padStart(2, '0');

export function CountdownDisplay({ target, size = 'md', label = 'Starts in' }: { target: string; size?: 'sm' | 'md' | 'lg'; label?: string }) {
  const c = useCountdown(target);
  if (!c || c.done) return null;

  const units: [string, number][] = [
    ['days', c.days],
    ['hrs', c.hours],
    ['min', c.minutes],
    ['sec', c.seconds],
  ];

  return (
    <div className={`countdown countdown-${size}`}>
      <span className="countdown-label">{label}</span>
      <div className="countdown-units" role="timer" aria-label={`${c.days} days, ${c.hours} hours and ${c.minutes} minutes to go`}>
        {units.map(([unit, value]) => (
          <span key={unit} className="countdown-unit" aria-hidden="true">
            <strong>{pad(value)}</strong>
            <small>{unit}</small>
          </span>
        ))}
      </div>
    </div>
  );
}
