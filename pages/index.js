import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import InputBox from '../src/components/InputBox';
import ModeSelector from '../src/components/ModeSelector';
import ActionButtons from '../src/components/ActionButtons';
import OutputBox from '../src/components/OutputBox';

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

    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, mode })
      });

      const data = await res.json(); // ✅ FIXED

      setOutput(data.result || 'No response');

      if (data.result) {
        setOutput(data.result);
        setReplacedWords([]); // not needed anymore
      } else {
        setOutput('No response from AI');
      }

    } catch (err) {
      console.error(err);
      setOutput('Error processing request');
    }

    setIsLoading(false);
  }, [input, mode, isLoading]);

  const handleClear = useCallback(() => {
    setInput('');
    setOutput('');
    setReplacedWords([]);
    try { localStorage.removeItem(LS_KEY); } catch {}
  }, []);

  const handleModeChange = useCallback(async (newMode) => {
    setMode(newMode);

    if (!input.trim()) return;

    setIsLoading(true);

    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, mode: newMode })
      });

      const data = await res.json();

      setOutput(data.result || 'No response from AI');

    } catch (err) {
      console.error(err);
      setOutput('Error processing request');
    }

    setIsLoading(false);
  }, [input]);

  return (
    <>
      <Head>
        <title>ELI5 Generator — Make it Simple</title>
        <meta name="description" content="Explain Like I'm 5 — simplify any text instantly" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧸</text></svg>" />
      </Head>

      <div className={styles.page}>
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