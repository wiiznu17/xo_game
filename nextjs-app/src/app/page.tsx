import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 flex flex-col items-center text-center bg-game-bg bg-[radial-gradient(circle_at_50%_10%,rgba(74,222,128,0.15),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(96,165,250,0.15),transparent_50%)] min-h-[calc(100vh-80px)] justify-center">
        {/* Animated elements */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <div className="absolute top-[15%] left-[10%] text-[8rem] text-player-x rotate-[-15deg]">✕</div>
          <div className="absolute top-[60%] left-[75%] text-[12rem] text-player-o rotate-[15deg]">○</div>
          <div className="absolute top-[30%] left-[80%] text-[6rem] text-player-x rotate-[20deg]">✕</div>
          <div className="absolute top-[70%] left-[15%] text-[10rem] text-player-o rotate-[-10deg]">○</div>
        </div>

        <div className="max-w-4xl relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-10 bg-gradient-to-r from-player-x to-player-o bg-clip-text text-transparent">
            PLAY XO GAME !
          </h1>

          <div className="flex gap-4 justify-center mb-12">
            <Link
              href="/play"
              className="inline-block py-3 px-6 bg-player-x text-gray-900 rounded-lg font-bold text-lg shadow-lg shadow-player-x/30 hover:bg-green-500 transition-colors"
            >
              Play Now
            </Link>
          </div>
        </div>

        {/* Game preview mb-12 */}
        <div className="relative w-[320px] h-[320px] bg-white/5 rounded-xl overflow-hidden shadow-xl shadow-black/10 z-10 p-4 border border-white/10">
          <div className="grid grid-cols-3 grid-rows-3 gap-2 w-full h-full">
            <div className="flex items-center justify-center bg-white/10 rounded-lg shadow-md shadow-player-x/50 border-2 border-player-x">
              <div className="text-5xl font-bold text-player-x">X</div>
            </div>
            <div className="flex items-center justify-center bg-white/5 rounded-lg"></div>
            <div className="flex items-center justify-center bg-white/10 rounded-lg shadow-md shadow-player-o/50 border-2 border-player-o">
              <div className="text-5xl font-bold text-player-o">O</div>
            </div>
            <div className="flex items-center justify-center bg-white/5 rounded-lg"></div>
            <div className="flex items-center justify-center bg-white/10 rounded-lg shadow-md shadow-player-x/50 border-2 border-player-x">
              <div className="text-5xl font-bold text-player-x">X</div>
            </div>
            <div className="flex items-center justify-center bg-white/5 rounded-lg"></div>
            <div className="flex items-center justify-center bg-white/5 rounded-lg"></div>
            <div className="flex items-center justify-center bg-white/10 rounded-lg shadow-md shadow-player-o/50 border-2 border-player-o">
              <div className="text-5xl font-bold text-player-o">O</div>
            </div>
            <div className="flex items-center justify-center bg-white/10 rounded-lg shadow-md shadow-player-x/50 border-2 border-player-x">
              <div className="text-5xl font-bold text-player-x">X</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
