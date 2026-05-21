import type { ModuleType, PixelPattern } from '../models';

interface PixelIconViewProps {
  label: string;
  pattern: PixelPattern;
  tone: ModuleType;
}

export function PixelIconView({ label, pattern, tone }: PixelIconViewProps) {
  return (
    <span className={`pixel-icon pixel-icon--${tone}`} role="img" aria-label={label}>
      {pattern.map((row, rowIndex) => (
        <span className="pixel-icon__row" key={`row-${rowIndex}`}>
          {row.map((isFilled, columnIndex) => (
            <span
              className={isFilled ? 'pixel-icon__cell pixel-icon__cell--filled' : 'pixel-icon__cell'}
              key={`${rowIndex}-${columnIndex}`}
            />
          ))}
        </span>
      ))}
    </span>
  );
}
