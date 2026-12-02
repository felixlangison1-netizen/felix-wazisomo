/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Users, Compass, Heart, History, Settings, TrendingUp } from 'lucide-react';

interface SidebarProps {
  activeView: string;
}

export default function Sidebar({ activeView }: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'For You', id: 'foryou' },
    { icon: Users, label: 'Following', id: 'following' },
    { icon: Compass, label: 'Explore', id: 'explore' },
  ];

  const personalItems = [
    { icon: Heart, label: 'Liked', id: 'liked' },
    { icon: History, label: 'History', id: 'history' },
  ];

  const trendingTags = ['#tokyo', '#coding', '#vlog', '#cooking', '#gaming', '#tech'];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-white/10 bg-black/40 backdrop-blur-sm hidden xl:flex flex-col p-4 overflow-y-auto">
      <div className="space-y-6">
        <div>
          <div className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.id === 'foryou' 
                    ? 'bg-white/5 text-white font-semibold' 
                    : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/5'
                }`}
              >
                <item.icon size={22} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/5 mx-4" />

        <div>
          <p className="px-4 text-xs font-bold text-zinc-600 uppercase tracking-widest mb-3">Library</p>
          <div className="flex flex-col gap-1">
            {personalItems.map((item) => (
              <button
                key={item.id}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-all"
              >
                <item.icon size={22} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/5 mx-4" />

        <div>
          <div className="flex items-center gap-2 px-4 mb-4">
            <TrendingUp size={16} className="text-orange-500" />
            <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest">Trending</p>
          </div>
          <div className="flex flex-wrap gap-2 px-2">
            {trendingTags.map((tag) => (
              <button
                key={tag}
                className="text-sm px-3 py-1.5 rounded-full bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-8">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:text-zinc-200 transition-all w-full">
          <Settings size={22} />
          Settings
        </button>
      </div>
    </aside>
  );
}
