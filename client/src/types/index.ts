export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  likes: number;
  shares: number;
  createdAt: string;
}

export interface LikePayload {
  videoId: string;
}

export interface SharePayload {
  videoId: string;
  platform: "copy" | "whatsapp" | "instagram" | "twitter";
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
