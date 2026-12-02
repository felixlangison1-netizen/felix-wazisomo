/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VideoContent, User } from './types';

const USERS: Record<string, User> = {
  alex: {
    id: 'user_1',
    name: 'Alex Rivera',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  sarah: {
    id: 'user_2',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    isLive: true,
  },
  marc: {
    id: 'user_3',
    name: 'Marc Dubois',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marc',
  },
};

export const MOCK_VIDEOS: VideoContent[] = [
  {
    id: 'v1',
    type: 'reel',
    title: 'Neon Tokyo Nights',
    description: 'Exploring the hidden alleys of Shinjuku. #tokyo #cyberpunk',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1000',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-tokyo-street-at-night-with-neon-lights-14022-large.mp4',
    author: USERS.alex,
    likes: 12400,
    comments: 450,
    shares: 1200,
    views: 45000,
    createdAt: '2024-03-20',
    tags: ['tokyo', 'cyberpunk', 'travel'],
  },
  {
    id: 'v2',
    type: 'reel',
    title: 'Mountain Sunrise',
    description: 'Worth the 3 AM wake up call. 🏔️ #nature #adventure',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mother-with-her-little-daughter-eating-marshmallows-in-nature-39764-large.mp4', // Fallback video
    author: USERS.marc,
    likes: 8900,
    comments: 210,
    shares: 400,
    views: 22000,
    createdAt: '2024-03-19',
    tags: ['nature', 'sunrise', 'hiking'],
  },
  {
    id: 'v3',
    type: 'live',
    title: 'Coding the Future: Live Q&A',
    description: 'Building VibeStream live! Ask me anything about React and AI.',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-typing-on-a-computer-keyboard-40618-large.mp4',
    author: USERS.sarah,
    likes: 3200,
    comments: 1100,
    shares: 50,
    views: 1200, // Current viewers
    createdAt: 'now',
    tags: ['coding', 'live', 'qa'],
  },
  {
    id: 'v4',
    type: 'long',
    title: 'Designing for the Web in 2024',
    description: 'A deep dive into modern design principles and user psychology.',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=1000',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-a-laptop-4433-large.mp4',
    author: USERS.alex,
    likes: 45000,
    comments: 2300,
    shares: 8000,
    views: 1200000,
    createdAt: '2024-03-15',
    tags: ['design', 'webdev', 'ux'],
  },
];
