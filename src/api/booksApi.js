import { mockData, delay } from './mockBackend';

export const booksApi = {
  getAll: async () => {
    await delay(500);
    return mockData.books;
  },
  getAvailable: async (filters) => {
    await delay(500);
    return mockData.books.filter(book => 
      book.status === 'Available' &&
      (!filters.name || book.name.toLowerCase().includes(filters.name.toLowerCase())) &&
      (!filters.author || book.author.toLowerCase().includes(filters.author.toLowerCase()))
    );
  },
  add: async (bookData) => {
    await delay(800);
    const newBook = {
      id: String(mockData.books.length + 1),
      serialNo: `SCBM${String(mockData.books.length + 1).padStart(6, '0')}`,
      status: 'Available',
      ...bookData
    };
    mockData.books.push(newBook);
    return newBook;
  },
  update: async (serialNo, updates) => {
    await delay(500);
    const bookIndex = mockData.books.findIndex(b => b.serialNo === serialNo);
    if (bookIndex !== -1) {
      mockData.books[bookIndex] = { ...mockData.books[bookIndex], ...updates };
      return mockData.books[bookIndex];
    }
    throw new Error('Book not found');
  },
};
