import { useLayoutEffect } from 'react';

export default function RouteStyles({ styles = [], fonts = [] }) {
  useLayoutEffect(() => {
    const injectedNodes = [];

    fonts.forEach((font) => {
      const link = document.createElement('link');
      link.rel = font.rel;
      link.href = font.href;
      if (font.crossOrigin) {
        link.crossOrigin = font.crossOrigin;
      }
      link.setAttribute('data-route-style', 'true');
      document.head.appendChild(link);
      injectedNodes.push(link);
    });

    styles.forEach((cssText) => {
      if (!cssText) return;
      const styleEl = document.createElement('style');
      styleEl.setAttribute('data-route-style', 'true');
      styleEl.textContent = cssText;
      document.head.appendChild(styleEl);
      injectedNodes.push(styleEl);
    });

    return () => {
      injectedNodes.forEach((node) => {
        if (node.parentNode) {
          node.parentNode.removeChild(node);
        }
      });
    };
  }, [styles, fonts]);

  return null;
}
