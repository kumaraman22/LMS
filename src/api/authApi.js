import { mockData, delay } from './mockBackend';

export const authApi = {
  login: async (userId, password) => {
    console.log('🔍 Login attempt:', userId, password); // DEBUG
    await delay(1000);
    
    const user = mockData.users.find(u => {
      console.log('Comparing:', u.id, userId.trim(), u.password, password.trim()); // DEBUG
      return u.id === userId.trim() && u.password === password.trim() && u.active;
    });
    
    console.log('Found user:', user); // DEBUG
    
    if (!user) {
      throw new Error('Invalid credentials or inactive user');
    }
    console.log('✅ Login SUCCESS:', user.id); // DEBUG
    return user;
  },
};
