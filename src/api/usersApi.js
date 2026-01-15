import { mockData, delay } from './mockBackend';

export const usersApi = {
  getAll: async () => {
    await delay(500);
    return mockData.users;
  },
  add: async (userData) => {
    await delay(800);
    const newUser = {
      id: userData.userId || userData.name.toLowerCase().replace(/\s+/g, ''),
      password: userData.password || 'password',
      role: userData.isAdmin ? 'admin' : 'user',
      name: userData.name,
      active: userData.isActive
    };
    mockData.users.push(newUser);
    return newUser;
  },
  update: async (userId, updates) => {
    await delay(500);
    const userIndex = mockData.users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockData.users[userIndex] = { ...mockData.users[userIndex], ...updates };
      return mockData.users[userIndex];
    }
    throw new Error('User not found');
  },
};
