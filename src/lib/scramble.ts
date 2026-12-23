const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#*';

export function useScramble(target: string) {
  let rafId = 0;

  const scramble = (onUpdate: (val: string) => void, duration = 340) => {
    cancelAnimationFrame(rafId);
    const start = performance.now();
    const len = target.length;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * len);
      let out = '';
      for (let i = 0; i < len; i++) {
        const ch = target[i];
        if (ch === ' ' || ch === '[' || ch === ']' || ch === '·' || i < revealed) {
          out += ch;
        } else {
          out += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      onUpdate(out);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        onUpdate(target);
      }
    };

    rafId = requestAnimationFrame(tick);
  };

  return {
    scramble,
    cancel: () => cancelAnimationFrame(rafId),
  };
}
