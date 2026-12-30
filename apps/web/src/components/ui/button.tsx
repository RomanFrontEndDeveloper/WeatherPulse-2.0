import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
};

export function Button({ children }: ButtonProps) {
  return (
    <button type="button" className="rounded-lg bg-primary px-4 py-2 font-medium text-white">
      {children}
    </button>
  );
}
