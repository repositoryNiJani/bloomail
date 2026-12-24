import React, { useEffect, useRef, useState } from 'react';

export default function TutorialDialog() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    closeRef.current?.focus();
    const handleKeyDown = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className="tutorial-fab"
        ref={triggerRef}
        type="button"
        aria-label="Open tutorial"
        title="Tutorial"
        onClick={() => setOpen(true)}
      >
        <span className="ic" data-i="play"></span>
      </button>

      <div
        className="tutorial-overlay"
        hidden={!open}
        onClick={event => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <section
          className="tutorial-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tutorial-title"
          aria-describedby="tutorial-copy"
        >
          <button className="x" ref={closeRef} type="button" aria-label="Close tutorial" onClick={close}>
            <span className="ic" data-i="x"></span>
          </button>
          <h3 id="tutorial-title">Tutorial temporarily unavailable</h3>
          <img className="tutorial-illustration" src="/404.svg" alt="" />
          <p className="sub" id="tutorial-copy">
            The how-to video is under maintenance. For now, choose a flower, write a note, then open Send to download its QR code or email it.
          </p>
        </section>
      </div>
    </>
  );
}
