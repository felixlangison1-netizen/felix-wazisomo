/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Bell, Plus, Video, Play, Radio, User } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'reels' | 'videos' | 'live') => void;
  activeView: string;
}

export default function Navbar({ onNavigate, activeView }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 
          className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent cursor-pointer"
          onClick={() => onNavigate('reels')}
        >
          VibeStream
        </h1>
        
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('reels')}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeView === 'reels' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            <Play size={18} />
            Reels
          </button>
          <button 
            onClick={() => onNavigate('videos')}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeView === 'videos' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            <Video size={18} />
            Videos
          </button>
          <button 
            onClick={() => onNavigate('live')}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeView === 'live' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
          >
            <Radio size={18} />
            Live
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-8 hidden lg:block">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-orange-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search creators, videos, lives..." 
            className="w-full bg-zinc-900/50 border border-white/5 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-zinc-800/80 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="md:flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-1.5 rounded-full text-sm font-bold hover:scale-105 transition-transform hidden">
          <Plus size={18} />
          Create
        </button>
        <button className="p-2 text-zinc-400 hover:text-white transition-colors relative">
          <Bell size={22} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-black" />
        </button>
        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center overflow-hidden cursor-pointer hover:border-orange-500/50 transition-colors">
          <User size={20} className="text-zinc-500" />
        </div>
      </div>
    </nav>
  );
}
