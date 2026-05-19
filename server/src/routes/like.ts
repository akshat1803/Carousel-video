import { Router, Request, Response } from "express";
import videos from "../data/videos.json";

const router = Router();
const likesMap: Record<string, number> = {};

router.post("/", (req: Request, res: Response) => {
  const { videoId } = req.body;
  if (!videoId) {
    res.status(400).json({ success: false, message: "videoId required" });
    return;
  }

  likesMap[videoId] = (likesMap[videoId] || 0) + 1;
  const video = (videos as any[]).find((v) => v.id === videoId);
  const totalLikes = (video?.likes || 0) + likesMap[videoId];

  res.json({ success: true, data: { videoId, likes: totalLikes } });
});

export default router;
