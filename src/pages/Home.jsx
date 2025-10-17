import React, { useState, useEffect, useRef } from "react";

function Home() {
  const [timeInput, setTimeInput] = useState(50); // default 50 minutes
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Convert seconds to mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Start or pause the timer
  const toggleTimer = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    } else {
      if (secondsLeft === 0) setSecondsLeft(timeInput * 60);
      setIsRunning(true);
    }
  };

  // Reset the timer
  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setSecondsLeft(0);
    setIsRunning(false);
  };

  // Timer countdown logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            alert("🎉 Focus session complete!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 text-white px-4">
      <h1 className="text-4xl md:text-5xl font-bold mb-8">Focus Arena</h1>

      {/* Timer Circle */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-56 h-56 rounded-full border-8 border-indigo-300 flex items-center justify-center shadow-xl bg-indigo-950/50">
          <span className="text-5xl font-bold tracking-wider">
            {formatTime(secondsLeft || timeInput * 60)}
          </span>
        </div>
        <p className="mt-4 text-indigo-200 text-lg italic">
          Stay in the zone. Win your focus points.
        </p>
      </div>

      {/* Input for custom minutes */}
      {!isRunning && (
        <div className="flex flex-col items-center gap-3 mb-4">
          <label className="text-lg font-medium">Set Duration (minutes)</label>
          <input
            type="number"
            min="1"
            max="180"
            value={timeInput}
            onChange={(e) => setTimeInput(Number(e.target.value))}
            className="w-32 text-center py-2 rounded-lg text-gray-900 font-semibold focus:ring-4 focus:ring-indigo-500 outline-none"
          />
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex gap-4">
        <button
          onClick={toggleTimer}
          className={`px-6 py-3 rounded-xl text-lg font-semibold transition-all ${
            isRunning
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {isRunning ? "Pause" : "Start Focus"}
        </button>
        <button
          onClick={resetTimer}
          className="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-xl text-lg font-semibold transition-all"
        >
          Reset
        </button>
      </div>

      {/* Motivational Quote */}
      <p className="mt-8 text-center text-indigo-200 italic max-w-md">
        “Discipline is doing what needs to be done, even when you don’t feel
        like doing it.”
      </p>
    </div>
  );
}

export default Home;
