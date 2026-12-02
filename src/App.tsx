/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ReelsFeed from './components/ReelsFeed';
import VideoGrid from './components/VideoGrid';
import LiveView from './components/LiveView';
import { MOCK_VIDEOS } from './constants';

export default function App() {
  const [activeView, setActiveView] = useState<'reels' | 'videos' | 'live'>('reels');

  const reels = MOCK_VIDEOS.filter(v => v.type === 'reel');
  const videos = MOCK_VIDEOS.filter(v => v.type === 'long');
  const liveStream = MOCK_VIDEOS.find(v => v.type === 'live') || MOCK_VIDEOS[0];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-500/30">
      <Navbar activeView={activeView} onNavigate={setActiveView} />
      
      <div className="pt-16 flex">
        {/* Only show sidebar for main video feed or if on desktop */}
        {activeView === 'videos' && <Sidebar activeView={activeView} />}
        
        <main className={`flex-1 min-h-[calc(100vh-64px)] ${activeView === 'videos' ? 'xl:ml-64' : ''}`}>
          <AnimatePresence mode="wait">
            {activeView === 'reels' && (
              <motion.div
                key="reels"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <ReelsFeed videos={reels} />
              </motion.div>
            )}

            {activeView === 'videos' && (
              <motion.div
                key="videos"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full"
              >
                <div className="max-w-[1600px] mx-auto p-4">
                   <div className="flex items-center justify-between px-6 py-4">
                      <h2 className="text-2xl font-bold font-serif italic">Trending Videos</h2>
                      <div className="flex gap-2">
                         <button className="px-4 py-2 rounded-full bg-zinc-900 border border-white/5 text-sm font-medium hover:bg-zinc-800 transition-colors">All</button>
                         <button className="px-4 py-2 rounded-full bg-zinc-900 border border-white/5 text-sm font-medium hover:bg-zinc-800 transition-colors">Design</button>
                         <button className="px-4 py-2 rounded-full bg-zinc-900 border border-white/5 text-sm font-medium hover:bg-zinc-800 transition-colors">Travel</button>
                      </div>
                   </div>
                   <VideoGrid videos={videos} />
                </div>
              </motion.div>
            )}

            {activeView === 'live' && (
              <motion.div
                key="live"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="w-full"
              >
                <LiveView video={liveStream} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Global CSS Overrides for scrollbars */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
