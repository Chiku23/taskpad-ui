import React, { useEffect, useId } from "react";

interface ModalShellProps {
  onClose: () => void;
  children: React.ReactNode;
  modalShellClassName?: string;
}

export const ModalShell = ({
  onClose,
  children,
  modalShellClassName,
}: ModalShellProps) => {
  const titleId = useId();

  // Close on Escape & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`w-full bg-app-card border border-app-border rounded-sm shadow-2xl flex flex-col ${modalShellClassName}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Body */}
        <div className="p-4 overflow-visible">{children}</div>
      </div>
    </div>
  );
};
