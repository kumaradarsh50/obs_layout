import type { ScreenId } from '../../../types/overlay.types';
import { cn } from '../../../utils/cn';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type MobileBottomNavProps = {
  activeId: ScreenId;
  onPreview: () => void;
  onSelect: (screenId: ScreenId) => void;
};

const items: Array<{
  id: ScreenId | 'assets' | 'preview' | 'settings';
  icon: string;
  label: string;
}> = [
  { id: 'starting', icon: 'S', label: 'Screens' },
  { id: 'assets', icon: 'A', label: 'Assets' },
  { id: 'preview', icon: 'P', label: 'Preview' },
  { id: 'settings', icon: 'G', label: 'Settings' },
];

export function MobileBottomNav({
  activeId,
  onPreview,
  onSelect,
}: MobileBottomNavProps) {
  return (
    <nav className={styles.bottomNav} aria-label="Mobile control navigation">
      {items.map((item) => {
        const isActive = item.id === 'starting' ? Boolean(activeId) : item.id === activeId;

        return (
          <button
            className={cn(
              styles.bottomNavItem,
              isActive && styles.bottomNavItemActive,
            )}
            key={item.id}
            type="button"
            onClick={() => {
              if (item.id === 'preview') {
                onPreview();
                return;
              }

              if (item.id === 'starting') {
                onSelect('starting');
              }
            }}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
