import { useState } from 'react';
import styles from '../../styles/Home.module.css';

const ActionButtons = ({ onSimplify, onClear, outputText, isLoading, hasInput }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const el = document.createElement('textarea');
      el.value = outputText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={styles.actionsWrapper}>
      <button
        className={styles.btnPrimary}
        onClick={onSimplify}
        disabled={isLoading || !hasInput}
        type="button"
      >
        {isLoading ? (
          <>
            <span>Simplifying</span>
            <span>…</span>
          </>
        ) : (
          <>
            <span>✨</span>
            <span>Simplify</span>
          </>
        )}
      </button>

      <button
        className={`${styles.btnSecondary} ${styles.btnCopy} ${copied ? styles.copied : ''}`}
        onClick={handleCopy}
        disabled={!outputText}
        type="button"
        title="Copy output"
      >
        {copied ? '✅ Copied!' : '📋 Copy'}
      </button>

      <button
        className={`${styles.btnSecondary} ${styles.btnClear}`}
        onClick={onClear}
        disabled={isLoading || !hasInput}
        type="button"
        title="Clear all"
      >
        🗑️ Clear
      </button>
    </div>
  );
};

export default ActionButtons;