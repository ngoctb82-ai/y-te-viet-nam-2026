import { useCountUp } from '../hooks/useDataMotion';
import { formatAnimatedNumber } from '../utils/motion';

interface CountUpProps {
  value: number;
  active: boolean;
  durationMs?: number;
  delayMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  value,
  active,
  durationMs = 950,
  delayMs = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  const animated = useCountUp(value, active, { durationMs, delayMs });
  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatAnimatedNumber(animated, decimals)}
      {suffix}
    </span>
  );
}
