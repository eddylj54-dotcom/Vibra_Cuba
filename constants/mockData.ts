export interface LiveStream {
  id: string;
  title: string;
  streamerName: string;
  streamerAvatar: string;
  thumbnailUrl: string;
  viewerCount: number;
  isLive: boolean;
  category: string;
}

export const mockStreams: LiveStream[] = [
  {
    id: '1',
    title: 'Jugando Valorant con amigos 🎮',
    streamerName: 'GamerPro',
    streamerAvatar: 'https://i.pravatar.cc/150?img=12',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80',
    viewerCount: 1234,
    isLive: true,
    category: 'Gaming',
  },
  {
    id: '2',
    title: 'Cocinando recetas tradicionales',
    streamerName: 'ChefMaria',
    streamerAvatar: 'https://i.pravatar.cc/150?img=5',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    viewerCount: 856,
    isLive: true,
    category: 'Cooking',
  },
  {
    id: '3',
    title: 'Música en vivo - Sesión acústica',
    streamerName: 'MusicLover',
    streamerAvatar: 'https://i.pravatar.cc/150?img=8',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
    viewerCount: 2341,
    isLive: true,
    category: 'Music',
  },
  {
    id: '4',
    title: 'Dibujando personajes anime',
    streamerName: 'ArtistaPro',
    streamerAvatar: 'https://i.pravatar.cc/150?img=15',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80',
    viewerCount: 567,
    isLive: true,
    category: 'Art',
  },
  {
    id: '5',
    title: 'Entrenamiento fitness en casa',
    streamerName: 'FitCoach',
    streamerAvatar: 'https://i.pravatar.cc/150?img=20',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    viewerCount: 1089,
    isLive: true,
    category: 'Fitness',
  },
  {
    id: '6',
    title: 'Charlando con la comunidad',
    streamerName: 'TalkShow',
    streamerAvatar: 'https://i.pravatar.cc/150?img=33',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    viewerCount: 3421,
    isLive: true,
    category: 'Talk',
  },
];