import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Badge.module.scss';

type BadgeVariant = 'default' | 'success' | 'accent';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: BadgeVariant;
};

export function Badge({
  children,
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(styles.badge, styles[`badge--${variant}`], className)}
      {...props}
    >
      {children}
    </span>
  );
}
