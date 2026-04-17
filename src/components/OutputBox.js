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

    // Build replacement map
    const repMap = {};
    if (replacements && replacements.length > 0) {
      replacements.forEach(({ original, replacement }) => {
        repMap[replacement.toLowerCase()] = original;
      });
    }

    // Split into tokens preserving whitespace
    const tokens = text.split(/(\s+)/);
    let wordIndex = 0;

    return tokens.map((token, i) => {
      if (/^\s+$/.test(token)) return token;

      const currentIndex = wordIndex++;
      // Cap delay so 200-word outputs don't wait 5+ seconds
      const delay = Math.min(currentIndex * 0.022, 1.8);

      const cleanWord = token.replace(/[^a-zA-Z]/g, '').toLowerCase();
      const isReplaced = repMap[cleanWord];

      if (isReplaced) {
        return (
          <span
            key={i}
            className={`${styles.animWord} ${styles.highlighted}`}
            style={{ animationDelay: `${delay}s` }}
            title={`was: "${repMap[cleanWord]}"`}
          >
            {token}
          </span>
        );
      }

      return (
        <span
          key={i}
          className={styles.animWord}
          style={{ animationDelay: `${delay}s` }}
        >
          {token}
        </span>
      );
    });
  };

  const wordCount = output ? output.trim().split(/\s+/).filter(Boolean).length : 0;
  const sentenceCount = output
    ? output.split(/[.!?]+/).filter(s => s.trim().length > 0).length
    : 0;

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <div className={styles.loadingRing} />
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