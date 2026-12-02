/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Heart, Share2, Send, Flame, ShieldCheck } from 'lucide-react';
import { VideoContent, Comment } from '../types';

interface LiveViewProps {
  video: VideoContent;
}

const MOCK_COMMENTS: Partial<Comment>[] = [
  { userId: '1', userName: 'TechGuy', text: 'Love the setup! 🔥', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TechGuy' },
  { userId: '2', userName: 'Lisa_M', text: 'Can you show your vscode theme?', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  { userId: '3', userName: 'DevMaster', text: 'Reactive programming is king.', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dev' },
  { userId: '4', userName: 'HackerPro', text: 'Woooow this is so cool!', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hacker' },
];

export default function LiveView({ video }: LiveViewProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [input, setInput] = useState('');
  const [viewerCount, setViewerCount] = useState(1240);

  // Simulate incoming comments
  useEffect(() => {
    const interval = setInterval(() => {
      const mock = MOCK_COMMENTS[Math.floor(Math.random() * MOCK_COMMENTS.length)];
      const newComment: Comment = {
        id: Math.random().toString(),
        userId: mock.userId!,
        userName: mock.userName!,
        userAvatar: mock.userAvatar!,
        text: mock.text!,
        createdAt: new Date().toISOString(),
      };
      setComments(prev => [...prev.slice(-15), newComment]);
      setViewerCount(v => v + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    const newComment: Comment = {
      id: Math.random().toString(),
      userId: 'me',
      userName: 'You',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
      text: input,
      createdAt: new Date().toISOString(),
    };
    setComments(prev => [...prev, newComment]);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-64px)] w-full flex flex-col lg:flex-row bg-zinc-950 overflow-hidden">
      {/* Main Stream Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        <video 
          src={video.videoUrl} 
          autoPlay 
          loop 
          muted 
          className="max-h-full max-w-full object-contain"
        />
        
        {/* Stream Badges */}
        <div className="absolute top-6 left-6 flex items-center gap-3">
          <div className="bg-rose-600 text-white px-3 py-1 rounded text-xs font-bold flex items-center gap-2 animate-pulse">
            <span className="w-1.5 h-1.5 bg-white rounded-full" />
            LIVE
          </div>
          <div className="bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded text-xs font-medium flex items-center gap-2 border border-white/10">
            <Users size={14} />
            {viewerCount.toLocaleString()}
          </div>
        </div>

        {/* Stream Info Overlay */}
        <div className="absolute bottom-6 left-6 right-6 lg:right-auto lg:w-[400px]">
          <div className="bg-black/60 backdrop-blur-xl p-6 rounded-2xl border border-white/5 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full border-2 border-orange-500 overflow-hidden">
                <img src={video.author.avatar} alt={video.author.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg flex items-center gap-2">
                  {video.author.name}
                  <ShieldCheck size={18} className="text-blue-400" />
                </h2>
                <p className="text-orange-500 text-xs font-semibold uppercase tracking-wider">Streaming Now</p>
              </div>
              <button className="ml-auto bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-orange-600 transition-colors">
                Follow
              </button>
            </div>
            <h1 className="text-white font-medium text-sm leading-relaxed mb-4">
              {video.title}
            </h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-zinc-400 text-xs">
                <Flame size={16} className="text-orange-500" />
                <span>124.5K Likes</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400 text-xs">
                 <Share2 size={16} />
                 <span>458 Shares</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      <div className="w-full lg:w-96 border-l border-white/5 flex flex-col bg-zinc-900/50 backdrop-blur-sm">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest">Live Chat</h3>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-bold uppercase">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Active
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          <AnimatePresence initial={false}>
            {comments.map((comment) => (
              <motion.div 
                key={comment.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-3"
              >
                <img src={comment.userAvatar} className="w-8 h-8 rounded-full" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-zinc-400">{comment.userName}</p>
                  <p className="text-sm text-zinc-100 break-words leading-relaxed">{comment.text}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-4 border-t border-white/5 bg-black/20">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Send a message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-zinc-800 border border-white/5 rounded-full py-2.5 pl-4 pr-12 text-sm focus:outline-none focus:border-orange-500/50 transition-all text-white"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-orange-500 hover:text-orange-400 transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between px-2">
            <div className="flex gap-2">
              <button className="text-zinc-600 hover:text-rose-500 transition-colors">
                <Heart size={18} />
              </button>
            </div>
            <p className="text-[10px] text-zinc-600 font-medium">Be respectful in chat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
