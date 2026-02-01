import { useState, useRef } from "react";
import confetti from "canvas-confetti";

export default function App() {
  const [yesSize, setYesSize] = useState(120);
  const [accepted, setAccepted] = useState(false);
  const noRef = useRef(null);
  const timer = useRef(null);

  const moveNo = () => {
    const x = Math.random() * (window.innerWidth - 180);
    const y = Math.random() * (window.innerHeight - 180);
    noRef.current.style.left = x + "px";
    noRef.current.style.top = y + "px";
  };

  const growYes = () => {
    timer.current = setTimeout(() => setYesSize(500), 5000);
  };

  const stopGrow = () => clearTimeout(timer.current);

  const handleYes = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 }
    });
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="love-screen">
        <h1>💖 She said YES 💖</h1>
        <p>
          From this moment on, you officially became my favorite notification 😌  
          <br />
          Thank you for being my Valentine — I promise unlimited laughs,  
          terrible jokes, and a lot of care ❤️
        </p>
        <h2>🌹</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Will you be my Valentine? 💌</h1>
        <p className="sub">
          Warning: Clicking YES may result in excessive smiling 😊
        </p>

        <div className="buttons">
          <button
            className="yes"
            style={{ width: yesSize, height: yesSize }}
            onMouseEnter={growYes}
            onMouseLeave={stopGrow}
            onClick={handleYes}
          >
            YES 💖
          </button>

          <button
            className="no"
            ref={noRef}
            onMouseEnter={moveNo}
          >
            NO 😏
          </button>
        </div>
      </div>
    </div>
  );
}