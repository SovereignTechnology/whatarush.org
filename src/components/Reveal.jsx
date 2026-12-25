import React, { useEffect, useRef } from 'react';

// Fades its children in when they scroll into view (styles in index.css).
//
// The static HTML ships fully visible: only a block that is still below the
// screen once the page is running gets hidden, so nothing already on screen can
// blink out and a visitor without JS sees everything. The state lives in a data
// attribute because React would overwrite a class added from outside.
const Reveal = ({ children, ...rest }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
        el.dataset.reveal = 'pending';
        return;
      }
      if (el.dataset.reveal) el.dataset.reveal = 'shown';
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
};

export default Reveal;
