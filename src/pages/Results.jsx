import React from "react";

export default function Results() {
  const dummyResult = {
    sessionLength: "25 min",
    focusPoints: 120,
    txHash: "0x89a3...ef12",
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 to-purple-900 text-white pt-20">
      <h2 className="text-3xl font-bold mb-8">Session Summary</h2>

      <div className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-80 text-center">
        <p className="text-lg mb-3">⏱ Duration: {dummyResult.sessionLength}</p>
        <p className="text-lg mb-3">⚡ Focus Points Earned: {dummyResult.focusPoints}</p>
        <p className="text-sm mt-4 break-all">TX Hash: <span className="text-green-400">{dummyResult.txHash}</span></p>
      </div>

      <button className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold">
        Share to Arena
      </button>
    </div>
  );
}
