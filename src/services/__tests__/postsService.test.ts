import axios from 'axios';
import { fetchPosts, groupPostsByUser, getGroupedPosts, Post } from '../postsService';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('postsService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchPosts', () => {
    it('fetches posts from upstream with timeout', async () => {
      const data: Post[] = [
        { userId: 1, id: 1, title: 't1', body: 'b1' },
        { userId: 2, id: 2, title: 't2', body: 'b2' }
      ];
      mockedAxios.get.mockResolvedValueOnce({ data });

      const result = await fetchPosts();

      expect(result).toEqual(data);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/posts',
        { timeout: 5000 }
      );
    });
  });

  describe('groupPostsByUser', () => {
    it('groups posts by userId', () => {
      const posts: Post[] = [
        { userId: 1, id: 1, title: 't1', body: 'b1' },
        { userId: 1, id: 2, title: 't2', body: 'b2' },
        { userId: 2, id: 3, title: 't3', body: 'b3' }
      ];

      const grouped = groupPostsByUser(posts);

      expect(grouped[1]).toHaveLength(2);
      expect(grouped[2]).toHaveLength(1);
      expect(grouped[1].map((p) => p.id)).toEqual([1, 2]);
      expect(grouped[2][0].id).toBe(3);
    });

    it('returns empty object for empty list', () => {
      const grouped = groupPostsByUser([]);
      expect(grouped).toEqual({});
    });
  });

  describe('getGroupedPosts', () => {
    it('fetches and groups posts', async () => {
      const data: Post[] = [
        { userId: 1, id: 1, title: 't1', body: 'b1' },
        { userId: 2, id: 2, title: 't2', body: 'b2' }
      ];
      mockedAxios.get.mockResolvedValueOnce({ data });

      const grouped = await getGroupedPosts();

      expect(grouped[1][0].id).toBe(1);
      expect(grouped[2][0].id).toBe(2);
    });
  });
});