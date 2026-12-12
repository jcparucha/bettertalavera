import { cn } from '@/lib/utils';

const barStyle = {
  primary: 'bg-blue-600 text-blue-50',
  secondary: 'bg-success-500 text-success-50',
};

export function ProgressBar({
  barText,
  style,
  widthPct,
  className = '',
}: {
  barText?: string;
  style: 'primary' | 'secondary';
  widthPct: string;
  className?: string;
}) {
  return (
    <div
      className={cn([
        'h-full flex items-center justify-center',
        barStyle[style],
        className,
      ])}
      style={{ width: widthPct }}
    >
      {barText && <span className="percentage">{barText}</span>}
    </div>
  );
}
