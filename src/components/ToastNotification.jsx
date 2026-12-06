import { useEffect, useRef, useState } from 'react';

const AUTO_DISMISS_MS = 3500;

function ToastNotification({ toast, onDismiss }) {
  const toastRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = toastRef.current;
    if (!toast || !el) {
      return undefined;
    }

    if (
      Object.hasOwn(HTMLElement.prototype, 'popover') &&
      !el.matches(':popover-open')
    ) {
      el.showPopover();
    }

    if (typeof document.ariaNotify === 'function') {
      document.ariaNotify(toast.message);
    }

    return () => {
      if (
        Object.hasOwn(HTMLElement.prototype, 'popover') &&
        el.matches(':popover-open')
      ) {
        el.hidePopover();
      }
    };
  }, [toast]);

  useEffect(() => {
    if (!toast || isPaused) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      onDismiss();
    }, AUTO_DISMISS_MS);

    return () => window.clearTimeout(timerId);
  }, [toast, isPaused, onDismiss]);

  const handleClose = () => {
    setIsPaused(false);
    onDismiss();
  };

  const supportsAriaNotify =
    typeof document !== 'undefined' &&
    typeof document.ariaNotify === 'function';

  return (
    <div className="toast-region" role="region" aria-label="Notifications">
      {!supportsAriaNotify && (
        <div className="visually-hidden" aria-live="polite" aria-atomic="true">
          {toast ? toast.message : ''}
        </div>
      )}

      {toast && (
        <div
          ref={toastRef}
          key={toast.id}
          popover="manual"
          className="toast-popup"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <span className="toast-icon" aria-hidden="true">
            ✓
          </span>
          <span className="toast-message">{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={handleClose}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default ToastNotification;
