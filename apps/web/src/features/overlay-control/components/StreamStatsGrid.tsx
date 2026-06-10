import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

const stats = [
  {
    icon: 'V',
    label: 'Viewers',
    meta: 'vs last stream',
    trend: '+12%',
    value: '2.4K',
  },
  {
    icon: 'U',
    label: 'Uptime',
    meta: 'Live Duration',
    value: '02:47:35',
  },
  {
    icon: 'B',
    label: 'Bitrate',
    meta: 'Excellent',
    value: '6000 kbps',
  },
  {
    icon: 'F',
    label: 'FPS',
    meta: 'Stable',
    value: '60 fps',
  },
];

export function StreamStatsGrid() {
  return (
    <section className={styles.statsGrid} aria-label="Stream stats">
      {stats.map((stat) => (
        <article className={styles.statCard} key={stat.label}>
          <div className={styles.statIcon} aria-hidden="true">
            {stat.icon}
          </div>
          <div className={styles.statCopy}>
            <small>{stat.label}</small>
            <strong>{stat.value}</strong>
            <span>
              {stat.trend ? <b className={styles.trend}>{stat.trend}</b> : null}{' '}
              {stat.meta}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
