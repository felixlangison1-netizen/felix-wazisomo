/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type VideoType = 'reel' | 'long' | 'live';

export interface User {
  id: string;
  name: string;
  avatar: string;
  isLive?: boolean;
}

export interface VideoContent {
  id: string;
  type: VideoType;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  author: User;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  createdAt: string;
  tags: string[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  createdAt: string;
}
