import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import InputBox from '../src/components/InputBox';
import ModeSelector from '../src/components/ModeSelector';
import ActionButtons from '../src/components/ActionButtons';
import OutputBox from '../src/components/OutputBox';
import { simplifyText } from '../src/lib/simplify';

const LS_KEY = 'eli5_input';

const Home = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState('eli5');
  const [isLoading, setIsLoading] = useState(false);
  const [replacedWords, setReplacedWords] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) setInput(saved);
    } catch {
      // localStorage not available
    }
  }, []);

  // Save to localStorage on input change
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, input);
    } catch {
      // ignore
    }
  }, [input]);

  const handleSimplify = useCallback(async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setOutput('');
    setReplacedWords([]);

    // Simulate a 1s processing delay for UX
    await new Promise((res) => setTimeout(res, 1000));

    const { result, replacedWords: rw } = simplifyText(input, mode);
    setOutput(result);
    setReplacedWords(rw);
    setIsLoading(false);
  }, [input, mode, isLoading]);

  const handleClear = useCallback(() => {
    setInput('');
    setOutput('');
    setReplacedWords([]);
    try { localStorage.removeItem(LS_KEY); } catch {}
  }, []);

  const handleModeChange = useCallback((newMode) => {
    setMode(newMode);
    // Re-simplify if output exists
    if (output && input.trim()) {
      setIsLoading(true);
      setOutput('');
      setReplacedWords([]);
      setTimeout(() => {
        const { result, replacedWords: rw } = simplifyText(input, newMode);
        setOutput(result);
        setReplacedWords(rw);
        setIsLoading(false);
      }, 600);
    }
  }, [output, input]);

  return (
    <>
      <Head>
        <title>ELI5 Generator — Make it Simple</title>
        <meta name="description" content="Explain Like I'm 5 — simplify any text instantly" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧸</text></svg>" />
      </Head>

      <div className={styles.page}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.container}>

          {/* Header */}
          <header className={styles.header}>
            <div className={styles.badge}>✨ Text Simplifier</div>
            <h1 className={styles.title}>
              Explain It Like&nbsp;
              <span className={styles.titleAccent}>I'm 5</span>
            </h1>
            <p className={styles.subtitle}>
              Paste any complex text and get an instant, easy-to-understand version 🚀
            </p>
          </header>

          {/* Input Card */}
          <div className={styles.card}>
            <div className={styles.section}>
              <InputBox value={input} onChange={setInput} />
            </div>

            <div className={styles.divider} />

            <div className={styles.section}>
              <ModeSelector selectedMode={mode} onModeChange={handleModeChange} />
            </div>

            <div className={styles.divider} />

            <ActionButtons
              onSimplify={handleSimplify}
              onClear={handleClear}
              outputText={output}
              isLoading={isLoading}
              hasInput={!!input.trim()}
            />
          </div>

          {/* Output Card */}
          {(output || isLoading) && (
            <div className={styles.card}>
              <OutputBox
                output={output}
                mode={mode}
                isLoading={isLoading}
                replacedWords={replacedWords}
              />
            </div>
          )}

          <footer className={styles.footer}>
            Built with ✨ — making knowledge accessible for everyone
          </footer>
        </div>
      </div>
    </>
  );
};

export default Home;