import styles from '../../styles/Home.module.css';

const MAX_CHARS = 1500;

const InputBox = ({ value, onChange }) => {
  const charCount = value.length;
  const isWarning = charCount > MAX_CHARS * 0.85;

  const getComplexityInfo = (text) => {
    if (!text.trim()) return { level: 0, label: 'None', color: '#e8e4d4', textColor: '#bbb' };
    const words = text.trim().split(/\s+/);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgWordLen = words.reduce((s, w) => s + w.length, 0) / words.length;
    const avgSentLen = sentences.length ? words.length / sentences.length : words.length;
    const longWords = words.filter(w => w.length > 8).length;
    const longWordRatio = longWords / words.length;
    let score = 0;
    if (avgWordLen > 6) score += 2;
    else if (avgWordLen > 5) score += 1;
    if (avgSentLen > 25) score += 2;
    else if (avgSentLen > 15) score += 1;
    if (longWordRatio > 0.3) score += 2;
    else if (longWordRatio > 0.15) score += 1;
    if (score <= 1) return { level: 20, label: 'Simple', color: '#a5d6a7', textColor: '#2e7d32' };
    if (score <= 3) return { level: 50, label: 'Moderate', color: '#ffd54f', textColor: '#f57f17' };
    if (score <= 5) return { level: 75, label: 'Complex', color: '#ff9800', textColor: '#e65100' };
    return { level: 95, label: 'Very Complex', color: '#ef5350', textColor: '#b71c1c' };
  };

  const complexity = getComplexityInfo(value);

  return (
    <div className={styles.inputWrapper}>
      <div className={styles.inputLabel}>
        <span className={styles.inputIcon}>✏️</span>
        Your Text
      </div>
      <textarea
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste or type anything here… a confusing article, a technical doc, a concept you've been scratching your head about. I'll make it simple! 🧠"
        maxLength={MAX_CHARS}
        rows={6}
        spellCheck={false}
      />
      <span className={`${styles.charCount} ${isWarning ? styles.charCountWarning : ''}`}>
        {charCount}/{MAX_CHARS}
      </span>

      {value.trim().length > 0 && (
        <div className={styles.complexityBar}>
          <span className={styles.complexityLabel}>Complexity</span>
          <div className={styles.complexityTrack}>
            <div
              className={styles.complexityFill}
              style={{ width: `${complexity.level}%`, backgroundColor: complexity.color }}
            />
          </div>
          <span className={styles.complexityText} style={{ color: complexity.textColor }}>
            {complexity.label}
          </span>
        </div>
      )}
    </div>
  );
};

export default InputBox;