import React, { useRef, useEffect, ReactNode } from 'react';

export default function Backdrop({children, onClick}: {children: ReactNode, onClick: () => void}) {
  const wrapperRef = useRef(null);
  const controller = new AbortController();
  const {signal} = controller;

  const handleClickListener = (event: Event) => {
    const clickedInside = (wrapperRef && wrapperRef.current.contains(event.target));

    if (clickedInside) {
      return;
    }

    onClick();
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickListener, {signal});

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="ipw-backdrop" style={{ display: 'contents'}} ref={wrapperRef}>
      {children}
    </div>
  );
}
