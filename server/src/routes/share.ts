import { Router} from "express";

const router = Router();
const sharesMap: Record<string, number> = {};

router.post("/", (req, res) => {
  const { videoId, platform } = req.body;
  if (!videoId || !platform) {
    res.status(400).json({ success: false, message: "videoId and platform required" });
    return;
  }

  sharesMap[videoId] = (sharesMap[videoId] || 0) + 1;
  res.json({ success: true, data: { videoId, platform, shares: sharesMap[videoId] } });
});

export default router;
