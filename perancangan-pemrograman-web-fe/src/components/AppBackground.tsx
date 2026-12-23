const SHAPES = [
  { className: 'h-20 w-20 rounded-full bg-[#bef264]', top: '8%', left: '6%', rot: -8, delay: '0s' },
  { className: 'h-16 w-16 rounded-xl bg-[#fde047]', top: '14%', left: '88%', rot: 14, delay: '1.2s' },
  { className: 'h-24 w-24 rounded-full bg-[#f9a8d4]', top: '78%', left: '4%', rot: 6, delay: '0.6s' },
  { className: 'h-14 w-14 rounded-xl bg-[#7dd3fc]', top: '85%', left: '90%', rot: -12, delay: '1.8s' },
  { className: 'h-12 w-12 rounded-full bg-[#fde047]', top: '45%', left: '94%', rot: 0, delay: '0.9s' },
  { className: 'h-10 w-10 rounded-xl bg-[#bef264]', top: '55%', left: '2%', rot: 20, delay: '2.2s' },
];

export function AppBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden">
      {SHAPES.map((s, i) => (
        <div
          key={i}
          className={`animate-float-shape neo-border absolute hidden sm:block ${s.className}`}
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            ['--shape-rot' as string]: `${s.rot}deg`,
            transform: `rotate(${s.rot}deg)`,
          }}
        />
      ))}
    </div>
  );
}
