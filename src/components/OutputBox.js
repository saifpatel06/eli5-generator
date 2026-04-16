import styles from '../../styles/Home.module.css';

const MODE_META = {
  eli5:    { emoji: '🧸', label: 'ELI5',    bg: '#fff8e1', color: '#f57f17' },
  normal:  { emoji: '📖', label: 'Normal',   bg: '#e8f5e9', color: '#2e7d32' },
  summary: { emoji: '⚡', label: 'Summary',  bg: '#e3f2fd', color: '#1565c0' },
};

const OutputBox = ({ output, mode, isLoading, replacedWords }) => {
  const meta = MODE_META[mode] || MODE_META.eli5;

  const renderHighlightedOutput = (text, replacements) => {
    if (!text) return null;
    if (!replacements || replacements.length === 0) {
      return <span>{text}</span>;
    }
    // Build a map of original→replacement for tooltips
    const repMap = {};
    replacements.forEach(({ original, replacement }) => {
      repMap[replacement.toLowerCase()] = original;
    });

    const parts = text.split(/(\S+)/g);
    return parts.map((part, i) => {
      const cleanWord = part.replace(/[^a-zA-Z]/g, '').toLowerCase();
      if (repMap[cleanWord]) {
        return (
          <span
            key={i}
            className={styles.highlighted}
            title={`was: "${repMap[cleanWord]}"`}
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const wordCount = output ? output.trim().split(/\s+/).filter(Boolean).length : 0;
  const sentenceCount = output
    ? output.split(/[.!?]+/).filter(s => s.trim().length > 0).length
    : 0;

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <div className={styles.loadingDots}>
          <div className={styles.dot} />
          <div className={styles.dot} />
          <div className={styles.dot} />
        </div>
        <p className={styles.loadingText}>Making it simple…</p>
      </div>
    );
  }

  if (!output) {
    return (
      <div className={styles.emptyOutput}>
        <div className={styles.emptyIcon}>💡</div>
        <p className={styles.emptyText}>Your simplified text will appear here</p>
      </div>
    );
  }

  return (
    <div className={styles.outputWrapper}>
      <div className={styles.outputHeader}>
        <div className={styles.outputTitle}>
          <span>💬</span> Result
        </div>
        <span
          className={styles.outputModeBadge}
          style={{ background: meta.bg, color: meta.color }}
        >
          {meta.emoji} {meta.label}
        </span>
      </div>

      <div className={styles.outputContent}>
        {renderHighlightedOutput(output, replacedWords)}
      </div>

      <div className={styles.statsRow}>
        <span className={styles.statChip}>📝 {wordCount} words</span>
        <span className={styles.statChip}>🔡 {sentenceCount} sentence{sentenceCount !== 1 ? 's' : ''}</span>
        {replacedWords && replacedWords.length > 0 && (
          <span className={styles.statChip}>✨ {replacedWords.length} word{replacedWords.length !== 1 ? 's' : ''} simplified</span>
        )}
      </div>
    </div>
  );
};

export default OutputBox;