export type PortfolioItem = {
  id: string;
  title: string;
  category: "events" | "social" | "commercial" | "podcast" | "all";
  type: "video" | "image";
  thumbnail: string;
  videoUrl?: string;
  instagramUrl?: string;
  platform?: "youtube" | "instagram";
  aspectRatio: "landscape" | "portrait" | "square";
};

// Real @LitStudioIndia Portfolio Items (8 Completely Unique YouTube Uploads)
export const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    title: "Rahat Indori | Old Mushaira 1996",
    category: "events",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/LdfXm1O1liA/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=LdfXm1O1liA",
    platform: "youtube",
    aspectRatio: "landscape",
  },
  {
    id: "2",
    title: "Watan Ki Sar Zameen Se Ishq | Asif Alvi",
    category: "podcast",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/wM8epKrODmg/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=wM8epKrODmg",
    platform: "youtube",
    aspectRatio: "landscape",
  },
  {
    id: "3",
    title: "Faiz Ahmad Faiz Nazm | Anas Faizi",
    category: "podcast",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/3nkK3xVxhUE/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=3nkK3xVxhUE",
    platform: "youtube",
    aspectRatio: "landscape",
  },
  {
    id: "4",
    title: "Ranjan Nigam | Ye Raaz Tumko Pata Nahin",
    category: "social",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/pa7LqOysWmM/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/shorts/pa7LqOysWmM",
    platform: "youtube",
    aspectRatio: "portrait",
  },
  {
    id: "5",
    title: "Urdu Shayari | Shakir Dehlvi",
    category: "social",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/9JctKWlSF_Q/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/shorts/9JctKWlSF_Q",
    platform: "youtube",
    aspectRatio: "portrait",
  },
  {
    id: "6",
    title: "Dariya Talashna | Kunwar Ranjeet Chauhan",
    category: "social",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/yF1rakw4zDc/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/shorts/yF1rakw4zDc",
    platform: "youtube",
    aspectRatio: "portrait",
  },
  {
    id: "7",
    title: "Ranjeet Chauhan & Izma | Shayari Session",
    category: "social",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/YBcLQ59oPv8/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/shorts/YBcLQ59oPv8",
    platform: "youtube",
    aspectRatio: "portrait",
  },
  {
    id: "8",
    title: "Tumhari Aankhein | Shahid Jamal",
    category: "commercial",
    type: "video",
    thumbnail: "https://img.youtube.com/vi/7g40OSwVjkc/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/watch?v=7g40OSwVjkc",
    platform: "youtube",
    aspectRatio: "landscape",
  },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "social", label: "Social" },
  { id: "commercial", label: "Commercial" },
  { id: "podcast", label: "Podcast" },
];
