import type { ScreenId } from '../../../types/overlay.types';
import { cn } from '../../../utils/cn';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type SidebarItem = {
  id: ScreenId | 'assets' | 'settings';
  icon: string;
  label: string;
};

type ControlSidebarProps = {
  activeId: ScreenId;
  onSelect: (screenId: ScreenId) => void;
};

const sidebarItems: SidebarItem[] = [
  { id: 'starting', icon: 'S', label: 'Starting' },
  { id: 'live', icon: 'L', label: 'Live' },
  { id: 'brb', icon: 'B', label: 'BRB' },
  { id: 'ending', icon: 'E', label: 'Ending' },
  { id: 'assets', icon: 'A', label: 'Assets' },
  { id: 'settings', icon: 'G', label: 'Settings' },
];

function isScreenId(id: SidebarItem['id']): id is ScreenId {
  return id === 'starting' || id === 'live' || id === 'brb' || id === 'ending';
}

export function ControlSidebar({ activeId, onSelect }: ControlSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandMark}>ME</div>
        <div className={styles.brandTitle}>
          <strong>
            Miss<span>EVIL</span>
          </strong>
          <small>Overlay Studio</small>
        </div>
      </div>

      <div className={styles.streamerCard}>
        <div className={styles.statusIcon}>ME</div>
        <div className={styles.streamerText}>
          <strong>STREAMER_LVL_42</strong>
          <span>
            <i className={styles.onlineDot} aria-hidden="true" />
            Online
          </span>
        </div>
      </div>

      <p className={styles.navLabel}>Screens</p>

      <nav className={styles.sidebarNav} aria-label="Control screens">
        {sidebarItems.map((item) => {
          const isActive = item.id === activeId;

          return (
            <button
              className={cn(
                styles.sidebarItem,
                isActive && styles.sidebarItemActive,
              )}
              key={item.id}
              type="button"
              onClick={() => {
                if (isScreenId(item.id)) {
                  onSelect(item.id);
                }
              }}
            >
              <span className={styles.sidebarIcon} aria-hidden="true">
                {item.icon}
              </span>
              <strong>{item.label}</strong>
            </button>
          );
        })}
      </nav>

      <div className={styles.profileCard}>
        <div className={styles.avatar}>ME</div>
        <div className={styles.profileText}>
          <strong>MissEVIL</strong>
          <span>@missevil_yt</span>
          <small>PRO PLAN</small>
        </div>
      </div>
    </aside>
  );
}
