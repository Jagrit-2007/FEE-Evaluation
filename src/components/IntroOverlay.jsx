import { useState, useEffect } from 'react';

export default function IntroOverlay() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('elossence_intro_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem('elossence_intro_seen', 'true');
    } catch {
      /* ignore storage blocks */
    }

    if (!visible) return;

    const timer = setTimeout(() => {
      setVisible(false);
    }, 4500);

    return () => {
      clearTimeout(timer);
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div id="ellosence-intro">
      <div className="intro-inner">
        <div className="infinity-wrap">
          <div className="logo-mark logo-mark-lg">
            <span className="loop loop-left"></span>
            <span className="loop loop-right"></span>
          </div>
        </div>

        <div className="wordmark">
          <span>e</span>
          <span>l</span>
          <span>o</span>
          <span>s</span>
          <span>s</span>
          <span>e</span>
          <span>n</span>
          <span>c</span>
          <span>e</span>
        </div>

        <div>
          <div className="loader-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
