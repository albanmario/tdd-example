import router from '../posts';
import { getGroupedPosts } from '../../services/postsService';

jest.mock('../../services/postsService', () => ({
  getGroupedPosts: jest.fn(),
}));

type Handler = (req: unknown, res: unknown) => Promise<void> | void;

const getGroupedHandler = (): Handler => {
  const layer = router.stack.find((entry: any) => entry.route?.path === '/grouped');
  if (!layer) {
    throw new Error('Grouped route handler not found');
  }

  const l: any = layer;
  return l.route.stack[0].handle as Handler;
};

const createRes = () => {
  const res: any = {};
  res.status = jest.fn(() => res);
  res.json = jest.fn(() => res);
  return res;
};

describe('posts route', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns grouped posts on success', async () => {
    const handler = getGroupedHandler();
    const res = createRes();
    const grouped = { 1: [{ userId: 1, id: 1, title: 't', body: 'b' }] };

    (getGroupedPosts as jest.Mock).mockResolvedValue(grouped);

    await handler({}, res);

    expect(getGroupedPosts).toHaveBeenCalledTimes(1);
    expect(res.json).toHaveBeenCalledWith(grouped);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('returns 502 when service fails', async () => {
    const handler = getGroupedHandler();
    const res = createRes();
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    (getGroupedPosts as jest.Mock).mockRejectedValue(new Error('boom'));

    await handler({}, res);

    expect(getGroupedPosts).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(502);
    expect(res.json).toHaveBeenCalledWith({ error: 'Failed to fetch posts from upstream' });

    consoleSpy.mockRestore();
  });
});
