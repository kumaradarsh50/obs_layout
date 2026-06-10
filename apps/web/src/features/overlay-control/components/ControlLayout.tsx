import type { ReactNode } from 'react';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type ControlLayoutProps = {
  header: ReactNode;
  main: ReactNode;
  mobileNav: ReactNode;
  properties: ReactNode;
  sidebar: ReactNode;
  stats: ReactNode;
};

export function ControlLayout({
  header,
  main,
  mobileNav,
  properties,
  sidebar,
  stats,
}: ControlLayoutProps) {
  return (
    <div className={styles.controlLayout}>
      {sidebar}
      <section className={styles.mainRail}>
        {header}
        {stats}
        <main className={styles.workspace}>{main}</main>
      </section>
      {properties}
      {mobileNav}
    </div>
  );
}
