const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

async function fetchAPI(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

export const api = {
  // 教程
  getTutorials: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchAPI(`/tutorials${query ? `?${query}` : ''}`);
  },
  
  getTutorial: (id) => fetchAPI(`/tutorials/${id}`),
  getCategories: () => fetchAPI('/categories'),
  getStats: () => fetchAPI('/stats'),
  
  // 收藏
  getFavorites: (sessionId) => 
    fetchAPI('/favorites', { headers: { 'X-Session-Id': sessionId } }),
  
  addFavorite: (sessionId, tutorialId) => 
    fetchAPI('/favorites', { 
      method: 'POST',
      headers: { 'X-Session-Id': sessionId },
      body: JSON.stringify({ tutorialId }),
    }),
  
  removeFavorite: (sessionId, tutorialId) => 
    fetchAPI(`/favorites/${tutorialId}`, { 
      method: 'DELETE',
      headers: { 'X-Session-Id': sessionId },
    }),
  
  checkFavorite: (sessionId, tutorialId) => 
    fetchAPI(`/favorites/check/${tutorialId}`, { 
      headers: { 'X-Session-Id': sessionId } }),
  
  // 评论
  getComments: (tutorialId) => fetchAPI(`/comments/tutorial/${tutorialId}`),
  
  addComment: (sessionId, tutorialId, content, rating) => 
    fetchAPI('/comments', { 
      method: 'POST',
      headers: { 'X-Session-Id': sessionId },
      body: JSON.stringify({ tutorialId, content, rating }),
    }),
  
  getCommentStats: (tutorialId) => fetchAPI(`/comments/stats/${tutorialId}`),
};