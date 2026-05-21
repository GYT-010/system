import { PixelButton } from './PixelButton';

interface EmptyStateViewProps {
  actionLabel?: string;
  message: string;
  title: string;
}

export function EmptyStateView({ actionLabel, message, title }: EmptyStateViewProps) {
  return (
    <section className="empty-state" aria-label={title}>
      <div className="empty-state__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h2>{title}</h2>
      <p>{message}</p>
      {actionLabel ? <PixelButton variant="secondary">{actionLabel}</PixelButton> : null}
    </section>
  );
}
