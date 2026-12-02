/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, MoreVertical, Music, Volume2, VolumeX } from 'lucide-react';
import { VideoContent } from '../types';

interface ReelsFeedProps {
  videos: VideoContent[];
}

export default function ReelsFeed({ videos }: ReelsFeedProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollPos = containerRef.current.scrollTop;
    const viewportHeight = containerRef.current.clientHeight;
    const index = Math.round(scrollPos / viewportHeight);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div 
      ref={containerRef}
      onScroll={handleScroll}
      className="h-[calc(100vh-64px)] w-full overflow-y-auto snap-y snap-mandatory scrollbar-hide bg-black"
    >
      {videos.map((video, index) => (
        <ReelItem 
          key={video.id} 
          video={video} 
          isActive={index === activeIndex} 
        />
      ))}
    </div>
  );
}

interface ReelItemProps {
  video: VideoContent;
  isActive: boolean;
  key?: string | number;
}

function ReelItem({ video, isActive }: ReelItemProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked
      });
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isActive]);

  return (
    <div className="h-full w-full snap-start relative flex items-center justify-center overflow-hidden">
      {/* Background Blur */}
      <div 
        className="absolute inset-0 z-0 opacity-40 blur-3xl scale-110"
        style={{ backgroundImage: `url(${video.thumbnail})`, backgroundSize: 'cover' }}
      />

      {/* Video Container */}
      <div className="relative z-10 h-full w-full max-w-[480px] aspect-[9/16] bg-zinc-900 shadow-2xl shadow-black/50 overflow-hidden md:rounded-2xl my-auto">
        <video
          ref={videoRef}
          src={video.videoUrl}
          loop
          muted={isMuted}
          playsInline
          className="h-full w-full object-cover"
          onClick={() => setIsMuted(!isMuted)}
        />

        {/* Video Overlays */}
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none">
          <div className="flex flex-col gap-3 pointer-events-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                <img src={video.author.avatar} alt={video.author.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <p className="font-bold text-white shadow-sm">{video.author.name}</p>
              <button className="px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/20 hover:bg-white/30 transition-colors">
                Follow
              </button>
            </div>
            <p className="text-sm text-zinc-100 line-clamp-2 max-w-[85%]">{video.description}</p>
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Music size={14} className="animate-spin-slow" />
              <span>{video.author.name} • Original Audio</span>
            </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-20">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="flex flex-col items-center gap-1 group"
          >
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white group-hover:bg-rose-500/80 transition-all duration-300 scale-100 group-active:scale-125">
              <Heart size={24} fill={isLiked ? "currentColor" : "none"} className={isLiked ? "text-rose-500" : ""} />
            </div>
            <span className="text-xs font-bold text-white drop-shadow-md">{(video.likes / 1000).toFixed(1)}K</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white group-hover:bg-zinc-700/80 transition-all">
              <MessageCircle size={24} />
            </div>
            <span className="text-xs font-bold text-white drop-shadow-md">{video.comments}</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white group-hover:bg-zinc-700/80 transition-all">
              <Share2 size={24} />
            </div>
            <span className="text-xs font-bold text-white drop-shadow-md">Share</span>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white group-hover:bg-zinc-700/80 transition-all">
              <MoreVertical size={24} />
            </div>
          </button>

          <div className="w-12 h-12 rounded-full border-4 border-zinc-800 overflow-hidden animate-spin-slow">
             <img src={video.thumbnail} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Mute/Volume Indicator */}
        <AnimatePresence>
          {!isMuted && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.5 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.5 }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-black/40 rounded-full pointer-events-none"
             >
               <Volume2 size={32} className="text-white" />
             </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute top-6 right-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white z-20"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </div>
  );
}
