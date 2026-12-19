import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function StudioDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-2xl',
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby={title ? 'studio-dialog-title' : undefined}
      className={`studio-dialog w-full ${maxWidthClass}`}
    >
      <div className="relative flex max-h-[88dvh] flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_32px_70px_-24px_rgba(15,23,42,0.38)]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:px-7">
          <div>
            {subtitle && (
              <p className="mb-1 text-xs font-semibold tracking-wider text-blue-600 uppercase">
                {subtitle}
              </p>
            )}
            <h2
              id="studio-dialog-title"
              className="font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 sm:px-7 sm:py-6">{children}</div>
      </div>
    </dialog>
  );
}
