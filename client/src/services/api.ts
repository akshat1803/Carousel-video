import axios from "axios";
import { Video, LikePayload, SharePayload } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

export const fetchVideos = async (): Promise<Video[]> => {
  const { data } = await axios.get(`${BASE_URL}/videos`);
  return data.data;
};

export const postLike = async (payload: LikePayload) => {
  const { data } = await axios.post(`${BASE_URL}/like`, payload);
  return data;
};

export const postShare = async (payload: SharePayload) => {
  const { data } = await axios.post(`${BASE_URL}/share`, payload);
  return data;
};
