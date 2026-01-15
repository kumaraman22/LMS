import { mockData, delay } from './mockBackend';

export const transactionsApi = {
  searchAvailableBooks: async (filters) => {
    await delay(600);
    return mockData.books.filter(book => 
      book.status === 'Available' &&
      (!filters.name || book.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.author || book.author.toLowerCase().includes(filters.author.toLowerCase()))
    );
  },

  issueBook: async (issueData) => {
    await delay(800);
    const newTransaction = {
      id: `T${String(mockData.transactions.length + 1).padStart(3, '0')}`,
      ...issueData,
      status: 'Issued'
    };
    mockData.transactions.push(newTransaction);
    
    // Update book status
    const bookIndex = mockData.books.findIndex(b => b.serialNo === issueData.bookSerialNo);
    if (bookIndex !== -1) {
      mockData.books[bookIndex].status = 'Issued';
    }
    
    return newTransaction;
  },

  prepareReturn: async ({ bookSerialNo, membershipId }) => {
    await delay(500);
    return mockData.transactions.find(t => 
      t.bookSerialNo === bookSerialNo && 
      t.membershipId === membershipId && 
      t.status === 'Issued'
    );
  },

  payFine: async (payFineData) => {
    await delay(800);
    const transactionIndex = mockData.transactions.findIndex(t => t.id === payFineData.transactionId);
    if (transactionIndex !== -1) {
      mockData.transactions[transactionIndex] = { ...mockData.transactions[transactionIndex], ...payFineData, status: 'Returned' };
      
      // Update book status back to Available
      const bookIndex = mockData.books.findIndex(b => b.serialNo === mockData.transactions[transactionIndex].bookSerialNo);
      if (bookIndex !== -1) {
        mockData.books[bookIndex].status = 'Available';
      }
      
      return mockData.transactions[transactionIndex];
    }
    throw new Error('Transaction not found');
  },

  getActiveIssues: async () => {
    await delay(500);
    return mockData.transactions.filter(t => t.status === 'Issued');
  },

  getOverdueReturns: async () => {
    await delay(500);
    const today = new Date().toISOString().split('T')[0];
    return mockData.transactions
      .filter(t => t.status === 'Issued' && t.returnDate < today)
      .map(t => ({
        ...t,
        calculatedFine: Math.max(0, Math.floor((new Date(today) - new Date(t.returnDate)) / (1000 * 60 * 60 * 24))) * 5
      }));
  },

  getIssueRequests: async () => {
    await delay(500);
    return []; // Empty for now
  },
};
