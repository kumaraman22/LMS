import { mockData, delay } from './mockBackend';

export const membershipsApi = {
  getAll: async () => {
    await delay(500);
    return mockData.memberships;
  },
  getActive: async () => {
    await delay(500);
    return mockData.memberships.filter(m => m.status === 'Active');
  },
  add: async (membershipData) => {
    await delay(800);
    const newMembership = {
      id: `MEM${String(mockData.memberships.length + 1).padStart(3, '0')}`,
      status: 'Active',
      pendingFine: 0,
      ...membershipData
    };
    mockData.memberships.push(newMembership);
    return newMembership;
  },
  update: async (membershipId, updates) => {
    await delay(500);
    const membershipIndex = mockData.memberships.findIndex(m => m.id === membershipId);
    if (membershipIndex !== -1) {
      mockData.memberships[membershipIndex] = { ...mockData.memberships[membershipIndex], ...updates };
      return mockData.memberships[membershipIndex];
    }
    throw new Error('Membership not found');
  },
};
