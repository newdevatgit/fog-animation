import React, { useState, useEffect } from "react";

const ROWS = 15;
const COLS = 20;
const SPEED = 100; // ms per frame

// Utility: generate random color in hsl for variety
const getRandomColor = () => {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 100%, 50%)`;
};

export default function App() {
  const [waveCol, setWaveCol] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const [color, setColor] = useState(getRandomColor());

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveCol((prev) => {
        let next = prev + direction;

        // Bounce at right edge
        if (next >= COLS - 1) {
          setDirection(-1);
          setColor(getRandomColor());
          next = COLS - 1;
        }

        // Bounce at left edge
        if (next <= 0) {
          setDirection(1);
          setColor(getRandomColor());
          next = 0;
        }

        return next;
      });
    }, SPEED);

    return () => clearInterval(interval);
  }, [direction]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-2xl font-bold mb-6">Bouncing Wave Grid</h1>
      <div
        className="grid gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          width: "90vw",
          maxWidth: "800px",
          aspectRatio: `${COLS}/${ROWS}`,
        }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, i) => {
          const col = i % COLS;
          const dist = Math.abs(col - waveCol);

          // Base color
          let bg = "rgb(20,20,20)";

          if (dist === 0) {
            bg = color;
          } else if (dist === 1) {
            bg = color.replace("50%)", "35%)");
          } else if (dist === 2) {
            bg = color.replace("50%)", "15%)");
          }

          return (
            <div
              key={i}
              className="transition-colors duration-200"
              style={{
                backgroundColor: bg.includes("hsl") ? bg : undefined,
                border: "1px solid #111",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
