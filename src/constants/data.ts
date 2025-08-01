export interface ReelData {
  id: string;
  videoUrl: string;
  thumbnail: string;
  username: string;
  description: string;
  likesCount: number;
  commentsCount: number;
}

export const DUMMY_REELS: ReelData[] = [
  {
    id: '1',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    username: 'user_one',
    description: 'Amazing nature video! 🌟',
    likesCount: 1200,
    commentsCount: 89,
  },
  {
    id: '2',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
    username: 'creative_user',
    description: 'Stunning visual effects 🎬',
    likesCount: 2300,
    commentsCount: 156,
  },
  {
    id: '3',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
    username: 'adventure_seeker',
    description: 'Epic adventure awaits! 🔥',
    likesCount: 891,
    commentsCount: 67,
  },
];