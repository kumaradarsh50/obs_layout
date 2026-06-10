import type { ReactNode } from 'react';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type PropertySectionProps = {
  children: ReactNode;
  description?: string;
  index?: number;
  title: string;
};

export function PropertySection({
  children,
  description,
  index,
  title,
}: PropertySectionProps) {
  return (
    <section className={styles.propertySection}>
      <div className={styles.propertyHeader}>
        {index ? <span>{index}</span> : null}
        <div>
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>
      </div>
      <div className={styles.propertyBody}>{children}</div>
    </section>
  );
}
