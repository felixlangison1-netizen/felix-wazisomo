/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Clock, MoreVertical } from 'lucide-react';
import { VideoContent } from '../types';

interface VideoGridProps {
  videos: VideoContent[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6 pb-24">
      {videos.map((video) => (
        <div key={video.id} className="group cursor-pointer flex flex-col gap-3">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-white/5">
            <img 
              src={video.thumbnail} 
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black scale-90 group-hover:scale-100 transition-transform">
                <Play fill="currentColor" size={24} />
              </div>
            </div>

            <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 backdrop-blur-md rounded text-[10px] font-bold text-white">
              12:45
            </div>
          </div>

          <div className="flex gap-3 px-1">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-800 overflow-hidden ring-2 ring-transparent group-hover:ring-orange-500/50 transition-all">
              <img src={video.author.avatar} alt={video.author.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white line-clamp-2 leading-tight group-hover:text-orange-400 transition-colors">
                {video.title}
              </h3>
              <div className="mt-1 flex flex-col">
                <span className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
                  {video.author.name}
                </span>
                <div className="flex items-center gap-1 text-[11px] text-zinc-600">
                  <span>{(video.views / 1000).toFixed(0)}K views</span>
                  <span>•</span>
                  <span>{video.createdAt}</span>
                </div>
              </div>
            </div>

            <button className="text-zinc-600 hover:text-white transition-colors">
              <MoreVertical size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
