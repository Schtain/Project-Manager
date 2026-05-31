import { createPortal } from 'react-dom';
import { useRef, useImperativeHandle } from 'react';
import Button from './Button';

export interface ModalHandle {
  open: () => void;
}
interface ModalProps {
  children: React.ReactNode;
  ref: React.Ref<ModalHandle>;
  buttonCaption: string;
}

export default function Modal({ children, ref, buttonCaption }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useImperativeHandle(ref, () => {
    return {
      open() {
        if (dialog.current === null) return;
        dialog.current.showModal();
      },
    };
  });

  const mountNode = document.getElementById('modal-root');
  if (!mountNode) return null;

  return createPortal(
    <dialog
      ref={dialog}
      className="m-auto rounded-md p-4 shadow-md backdrop:bg-stone-900/90"
    >
      {children}
      <form method="dialog" className="mt-4 text-right">
        <Button>{buttonCaption}</Button>
      </form>
    </dialog>,
    mountNode,
  );
}
