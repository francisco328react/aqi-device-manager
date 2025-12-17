import { Button } from "../Button/Button";

type EmptyStateProps = {
  title: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div
      className="bg-white rounded-xl border shadow-sm p-10 flex flex-col items-center text-center gap-4"
      role="status"
      aria-live="polite"
    >
      <h2 className="text-lg font-semibold">{title}</h2>

      {description && (
        <p className="text-sm text-gray-500 max-w-sm">{description}</p>
      )}

      {actionText && onAction && (
        <Button
          onClick={onAction}
          className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
        >
          {actionText}
        </Button>
      )}
    </div>
  );
}
