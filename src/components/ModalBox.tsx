import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

interface ModalType {
  title?: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className: string;
}

export function ModalBox({
  title,
  isOpen,
  onClose,
  children,
  className,
}: ModalType) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);
  return (
    <>
      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={onClose}
        className={`m-auto rounded-xl p-6 shadow-xl backdrop:bg-black/50`}
      >
        <div
          className={`flex justify-between items-center ${title ? "mb-4" : "start-end"}`}
        >
          <h2 className="text-lg font-semibold">{title}</h2>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="cursor-pointer ml-auto "
          >
            <X />
          </button>
        </div>
        {children}
      </dialog>
    </>
  );
}
