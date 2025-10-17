import React from "react";

export default function Arena() {
  const posts = [
    { name: "Alice", fp: 110, time: "2 min ago" },
    { name: "Brian", fp: 95, time: "5 min ago" },
    { name: "Kamate", fp: 140, time: "10 min ago" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white pt-24 px-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Arena Feed 🏆</h2>
      <div className="max-w-md mx-auto space-y-4">
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-indigo-500 transition"
          >
            <div className="flex justify-between">
              <span className="font-semibold">{post.name}</span>
              <span className="text-sm text-gray-400">{post.time}</span>
            </div>
            <p className="mt-2 text-indigo-400 font-bold">⚡ {post.fp} FP</p>
          </div>
        ))}
      </div>
    </div>
  );
}
