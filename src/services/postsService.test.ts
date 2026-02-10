import axios from 'axios';
import { groupPostsByUser, fetchPosts, getGroupedPosts, Post } from './postsService';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('postsService', () => {
  const samplePosts: Post[] = [
    { userId: 1, id: 1, title: 't1', body: 'b1' },
    { userId: 2, id: 2, title: 't2', body: 'b2' },
    { userId: 1, id: 3, title: 't3', body: 'b3' }
  ];

  test('groupPostsByUser groups correctly', () => {
    const grouped = groupPostsByUser(samplePosts);
    expect(Object.keys(grouped).length).toBe(2);
    expect(grouped[1].length).toBe(2);
    expect(grouped[2].length).toBe(1);
  });

  test('getGroupedPosts fetches and groups posts', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: samplePosts });
    const grouped = await getGroupedPosts();
    expect(grouped[1].length).toBe(2);
    expect(grouped[2].length).toBe(1);
    expect(mockedAxios.get).toHaveBeenCalled();
  });
});
