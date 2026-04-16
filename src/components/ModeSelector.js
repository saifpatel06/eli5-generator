import styles from '../../styles/Home.module.css';

const MODES = [
  {
    id: 'eli5',
    emoji: '🧸',
    name: 'ELI5',
    desc: 'Super simple + fun',
    activeClass: styles.modeELI5,
  },
  {
    id: 'normal',
    emoji: '📖',
    name: 'Normal',
    desc: 'Clean & clear',
    activeClass: styles.modeNormal,
  },
  {
    id: 'summary',
    emoji: '⚡',
    name: 'Summary',
    desc: 'Short & sweet',
    activeClass: styles.modeSummary,
  },
];

const ModeSelector = ({ selectedMode, onModeChange }) => {
  return (
    <div className={styles.modeSelectorWrapper}>
      <span className={styles.modeSelectorLabel}>📐 Output Mode</span>
      <div className={styles.modeGrid}>
        {MODES.map((mode) => {
          const isActive = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              className={`${styles.modeButton} ${isActive ? styles.active + ' ' + mode.activeClass : ''}`}
              onClick={() => onModeChange(mode.id)}
              type="button"
              title={mode.desc}
            >
              <span className={styles.modeEmoji}>{mode.emoji}</span>
              <span className={styles.modeName}>{mode.name}</span>
              <span className={styles.modeDesc}>{mode.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ModeSelector;