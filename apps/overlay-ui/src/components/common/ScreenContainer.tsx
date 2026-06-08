import type { PropsWithChildren } from 'react';

export function ScreenContainer({ children }: PropsWithChildren) {
  return (
    <main className="obs-screen-shell">
      <section className="obs-screen-canvas">{children}</section>
    </main>
  );
}
