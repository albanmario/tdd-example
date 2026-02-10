import { Router, Request, Response } from 'express';
import { getGroupedPosts } from '../services/postsService';

const router = Router();

router.get('/grouped', async (_req: Request, res: Response) => {
  try {
    const grouped = await getGroupedPosts();
    res.json(grouped);
  } catch (err) {
    console.error('Error fetching grouped posts', err);
    res.status(502).json({ error: 'Failed to fetch posts from upstream' });
  }
});

export default router;
