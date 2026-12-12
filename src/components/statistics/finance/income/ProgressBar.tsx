import { cn } from '@/lib/utils';

const barStyle = {
  primary: 'bg-primary-300 text-primary-900',
  secondary: 'bg-success-300 text-success-900',
};

export function ProgressBar({
  barText,
  style,
  widthPct,
  className = '',
}: {
  barText: string;
  style: 'primary' | 'secondary';
  widthPct: string;
  className?: string;
}) {
  return (
    <div
      className={cn(['p-1.5 text-center', barStyle[style], className])}
      style={{ width: widthPct }}
    >
      <span className="percentage">{barText}</span>
    </div>
  );
}
