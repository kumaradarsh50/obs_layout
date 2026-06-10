import type { ReactNode } from 'react';

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
};

export function Modal({ children, isOpen }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return <div role="dialog">{children}</div>;
}
