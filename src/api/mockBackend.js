// ✅ FULL MOCK DATA - EXACT MATCH FOR LOGIN
export const mockData = {
  users: [
    { id: 'adm', password: 'adm', role: 'admin', name: 'Admin User', active: true },
    { id: 'user', password: 'user', role: 'user', name: 'Regular User', active: true }
  ],
  books: [
    { id: '1', serialNo: 'SCBM000001', name: 'Physics Basics', author: 'John Doe', category: 'Science', type: 'book', status: 'Issued', cost: 500, procurementDate: '2026-01-01' },
    { id: '2', serialNo: 'SCBM000002', name: 'Chemistry Intro', author: 'Jane Smith', category: 'Science', type: 'book', status: 'Available', cost: 450, procurementDate: '2026-01-05' }
  ],
  memberships: [
    { id: 'MEM001', firstName: 'Rahul', lastName: 'Sharma', contactNo: '9876543210', address: 'Delhi', aadharNo: '1234-5678-9012', startDate: '2026-01-01', endDate: '2026-07-01', status: 'Active', pendingFine: 0 }
  ],
  transactions: []
};

export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
