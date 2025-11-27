import React from 'react';

const FloatingHearts: React.FC = () => {
  // Static array of hearts with different delays/positions to simulate randomness without client-side hydration mismatch
  const hearts = [
    { left: '10%', delay: '0s', size: '1.5rem', duration: '7s' },
    { left: '30%', delay: '2s', size: '2rem', duration: '9s' },
    { left: '70%', delay: '4s', size: '1rem', duration: '6s' },
    { left: '90%', delay: '1s', size: '1.8rem', duration: '8s' },
    { left: '50%', delay: '5s', size: '1.2rem', duration: '10s' },
    { left: '20%', delay: '3s', size: '2.5rem', duration: '11s' },
    { left: '80%', delay: '6s', size: '1.4rem', duration: '7.5s' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart, i) => (
        <div
          key={i}
          className="absolute -bottom-10 opacity-30 text-rose-300 animate-float"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            fontSize: heart.size,
            animationDuration: heart.duration
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;