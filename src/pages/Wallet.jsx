import React from "react";

export default function Wallet() {
  const wallet = {
    address: "0x2B3f9E...cdE21",
    balance: 560,
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-tr from-slate-900 to-blue-900 text-white pt-20">
      <h2 className="text-3xl font-bold mb-8">Wallet</h2>
      <div className="bg-black/40 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-80 text-center">
        <p className="text-lg mb-3">💳 Address:</p>
        <p className="text-sm mb-4 break-all text-green-400">{wallet.address}</p>
        <p className="text-lg font-semibold">⚡ FP Balance: {wallet.balance}</p>
      </div>
      <button className="mt-8 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-full font-semibold">
        Connect Wallet
      </button>
    </div>
  );
}
