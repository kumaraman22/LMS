import React, { useState, useMemo } from 'react';

// ---------- CONSTANTS ----------
const CATEGORIES = [
  'Science',
  'Economics',
  'Fiction',
  'Children',
  'Personal Development',
];

const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

// ---------- INITIAL DATA (acts like backend) ----------
const initialBooks = [
  {
    id: '1',
    serialNo: 'SCBM000001',
    name: 'Introduction to Physics',
    author: 'John Doe',
    category: 'Science',
    type: 'book',
    status: 'Issued',
    cost: 500,
    procurementDate: '2026-01-01',
  },
  {
    id: '2',
    serialNo: 'ECBM000001',
    name: 'Economics 101',
    author: 'Jane Smith',
    category: 'Economics',
    type: 'book',
    status: 'Issued',
    cost: 400,
    procurementDate: '2026-01-01',
  },
  {
    id: '3',
    serialNo: 'FCBM000001',
    name: 'Harry Potter',
    author: 'J.K. Rowling',
    category: 'Fiction',
    type: 'book',
    status: 'Available',
    cost: 300,
    procurementDate: '2025-12-10',
  },
  {
    id: '4',
    serialNo: 'CHBM000001',
    name: 'Kids Stories',
    author: 'Ram Kumar',
    category: 'Children',
    type: 'book',
    status: 'Available',
    cost: 200,
    procurementDate: '2025-12-01',
  },
  {
    id: '5',
    serialNo: 'PDBM000001',
    name: 'Atomic Habits (Movie)',
    author: 'James Clear',
    category: 'Personal Development',
    type: 'movie',
    status: 'Available',
    cost: 600,
    procurementDate: '2025-11-01',
  },
];

const initialMemberships = [
  {
    id: 'MEM001',
    firstName: 'Rahul',
    lastName: 'Sharma',
    contactNo: '9876543210',
    address: 'Delhi',
    aadharNo: '1234-5678-9012',
    startDate: '2026-01-01',
    endDate: '2026-07-01',
    status: 'Active',
    pendingFine: 0,
  },
  {
    id: 'MEM002',
    firstName: 'Priya',
    lastName: 'Verma',
    contactNo: '9876500000',
    address: 'Mumbai',
    aadharNo: '2222-3333-4444',
    startDate: '2025-12-01',
    endDate: '2026-06-01',
    status: 'Active',
    pendingFine: 0,
  },
];

const initialTransactions = [
  {
    id: 'T1',
    bookSerialNo: 'SCBM000001',
    bookName: 'Introduction to Physics',
    author: 'John Doe',
    membershipId: 'MEM001',
    issueDate: '2026-01-05',
    returnDate: '2026-01-20',
    actualReturnDate: null,
    fine: 0,
    finePaid: false,
    remarks: 'First issue',
    status: 'Issued',
  },
  {
    id: 'T2',
    bookSerialNo: 'ECBM000001',
    bookName: 'Economics 101',
    author: 'Jane Smith',
    membershipId: 'MEM002',
    issueDate: '2025-12-20',
    returnDate: '2026-01-04',
    actualReturnDate: null,
    fine: 0,
    finePaid: false,
    remarks: 'Overdue test',
    status: 'Issued',
  },
  {
    id: 'T3',
    bookSerialNo: 'FCBM000001',
    bookName: 'Harry Potter',
    author: 'J.K. Rowling',
    membershipId: 'MEM001',
    issueDate: '2025-12-15',
    returnDate: '2025-12-30',
    actualReturnDate: '2026-01-05',
    fine: 30,
    finePaid: true,
    remarks: 'Returned with fine',
    status: 'Returned',
  },
];

const initialUsers = [
  { id: 'adm', password: 'adm', role: ROLES.ADMIN, active: true, name: 'Admin' },
  { id: 'user', password: 'user', role: ROLES.USER, active: true, name: 'Normal User' },
];

// ---------- UTILS ----------
const toDate = (d) => new Date(d + 'T00:00:00');

const addDays = (dateStr, days) => {
  const d = toDate(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const todayStr = () => new Date().toISOString().slice(0, 10);

const calcFine = (expected, actual) => {
  const e = toDate(expected);
  const a = toDate(actual);
  const diff = Math.floor((a - e) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff * 5 : 0;
};

// ---------- MAIN APP ----------
function App() {
  // "Backend" state
  const [books, setBooks] = useState(initialBooks);
  const [memberships, setMemberships] = useState(initialMemberships);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [users, setUsers] = useState(initialUsers);

  // Auth / routing
  const [currentUser, setCurrentUser] = useState(null); // {id, role, name}
  const [currentScreen, setCurrentScreen] = useState('login');
  const [transactionContext, setTransactionContext] = useState(null); // for issue/return/payfine
  const [message, setMessage] = useState('');

  // ---------- AUTH ----------
  const handleLogin = (userId, password) => {
    const u = users.find(
      (x) => x.id === userId && x.password === password && x.active !== false
    );
    if (!u) {
      setMessage('Invalid credentials or inactive user');
      return;
    }
    setCurrentUser({ id: u.id, role: u.role, name: u.name || u.id });
    setMessage('');
    setCurrentScreen(u.role === ROLES.ADMIN ? 'adminHome' : 'userHome');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setTransactionContext(null);
    setCurrentScreen('logout');
  };

  const requireAdmin = () => currentUser && currentUser.role === ROLES.ADMIN;

  // ---------- TRANSACTIONS LOGIC ----------
  const searchAvailableBooks = (name, author) => {
    const filtered = books.filter((b) => {
      if (b.status !== 'Available') return false;
      if (name && !b.name.toLowerCase().includes(name.toLowerCase())) return false;
      if (author && !b.author.toLowerCase().includes(author.toLowerCase())) return false;
      return true;
    });
    return filtered;
  };

  const issueBook = (selectedBookSerial, membershipId, issueDate, returnDate, remarks) => {
    const book = books.find((b) => b.serialNo === selectedBookSerial);
    if (!book) return 'Book not found';
    const mem = memberships.find((m) => m.id === membershipId);
    if (!mem) return 'Membership not found';

    const id = 'T' + (transactions.length + 1);
    const newTrans = {
      id,
      bookSerialNo: book.serialNo,
      bookName: book.name,
      author: book.author,
      membershipId,
      issueDate,
      returnDate,
      actualReturnDate: null,
      fine: 0,
      finePaid: false,
      remarks: remarks || '',
      status: 'Issued',
    };
    setTransactions((prev) => [...prev, newTrans]);
    setBooks((prev) =>
      prev.map((b) => (b.serialNo === book.serialNo ? { ...b, status: 'Issued' } : b))
    );
    return null;
  };

  const prepareReturn = (bookSerialNo, membershipId) => {
    const t = transactions.find(
      (x) => x.bookSerialNo === bookSerialNo && x.membershipId === membershipId && x.status === 'Issued'
    );
    if (!t) return null;
    return t;
  };

  const finalizeReturnWithFine = (transactionId, actualReturnDate, remarks, finePaid) => {
    const t = transactions.find((x) => x.id === transactionId);
    if (!t) return 'Transaction not found';

    const fine = calcFine(t.returnDate, actualReturnDate);
    if (fine > 0 && !finePaid) {
      return 'Fine must be marked as paid before confirming';
    }

    setTransactions((prev) =>
      prev.map((x) =>
        x.id === transactionId
          ? {
              ...x,
              actualReturnDate,
              fine,
              finePaid: fine > 0 ? true : false,
              remarks: remarks || x.remarks,
              status: 'Returned',
            }
          : x
      )
    );

    // Update book availability
    setBooks((prev) =>
      prev.map((b) =>
        b.serialNo === t.bookSerialNo ? { ...b, status: 'Available' } : b
      )
    );

    // Update membership pending fine (simplified)
    if (fine > 0) {
      setMemberships((prev) =>
        prev.map((m) =>
          m.id === t.membershipId
            ? { ...m, pendingFine: (m.pendingFine || 0) + fine }
            : m
        )
      );
    }

    return null;
  };

  // ---------- MAINTENANCE LOGIC ----------
  const addMembership = (payload) => {
    const id = 'MEM' + String(memberships.length + 1).padStart(3, '0');
    const newMem = {
      id,
      ...payload,
      status: 'Active',
      pendingFine: 0,
    };
    setMemberships((prev) => [...prev, newMem]);
  };

  const updateMembership = (id, changes) => {
    setMemberships((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...changes } : m))
    );
  };

  const addBook = (payload) => {
    const id = String(books.length + 1);
    const prefixByCategory = {
      Science: 'SCBM',
      Economics: 'ECBM',
      Fiction: 'FCBM',
      Children: 'CHBM',
      'Personal Development': 'PDBM',
    };
    const prefix = prefixByCategory[payload.category] || 'SCBM';
    const serialNo = prefix + String(books.length + 1).padStart(6, '0');
    const newBook = {
      id,
      serialNo,
      status: 'Available',
      type: payload.type || 'book',
      ...payload,
    };
    setBooks((prev) => [...prev, newBook]);
  };

  const updateBook = (serialNo, changes) => {
    setBooks((prev) =>
      prev.map((b) => (b.serialNo === serialNo ? { ...b, ...changes } : b))
    );
  };

  const addUser = (payload) => {
    const newUser = {
      id: payload.userId,
      password: payload.password || 'password',
      role: payload.isAdmin ? ROLES.ADMIN : ROLES.USER,
      active: payload.isActive,
      name: payload.name,
    };
    setUsers((prev) => [...prev, newUser]);
  };

  const updateUser = (userId, changes) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...changes } : u))
    );
  };

  // ---------- REPORTS ----------
  const activeIssues = useMemo(
    () => transactions.filter((t) => t.status === 'Issued'),
    [transactions]
  );

  const overdueReturns = useMemo(() => {
    const today = todayStr();
    return transactions
      .filter((t) => t.status === 'Issued' && t.returnDate < today)
      .map((t) => ({
        ...t,
        calculatedFine: calcFine(t.returnDate, today),
      }));
  }, [transactions]);

  // ---------- SIMPLE INTERNAL ROUTING ----------
  const goto = (screen) => {
    setMessage('');
    setCurrentScreen(screen);
  };

  // ---------- SCREENS ----------

  const LoginScreen = () => {
    const [userId, setUserId] = useState('');
    const [pwd, setPwd] = useState('');
    return (
      <div className="page">
        <h1>Library Management System</h1>
        <h2>Login</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin(userId.trim(), pwd.trim());
          }}
        >
          <div className="form-row">
            <label>User ID</label>
            <input
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              required
            />
          </div>
          {message && <p className="error">{message}</p>}
          <button type="submit">Login</button>
        </form>
      </div>
    );
  };

  const Navbar = () => {
    if (!currentUser) return null;
    return (
      <div className="navbar">
        <span>Logged in as: {currentUser.name} ({currentUser.role})</span>
        <button onClick={() => goto(currentUser.role === ROLES.ADMIN ? 'adminHome' : 'userHome')}>
          Home
        </button>
        <button onClick={() => goto('transactionsHome')}>Transactions</button>
        <button onClick={() => goto('reportsHome')}>Reports</button>
        {requireAdmin() && (
          <button onClick={() => goto('maintenanceHome')}>Maintenance</button>
        )}
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  };

  const AdminHome = () => (
    <div className="page">
      <h2>Admin Home Page</h2>
      <div className="grid">
        <button onClick={() => goto('maintenanceHome')}>Maintenance</button>
        <button onClick={() => goto('reportsHome')}>Reports</button>
        <button onClick={() => goto('transactionsHome')}>Transactions</button>
      </div>
      <h3>Product Details (Code Ranges)</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Code No From</th>
            <th>Code No To</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>SCBM000001</td><td>SCBM000004</td><td>Science</td></tr>
          <tr><td>ECBM000001</td><td>ECBM000004</td><td>Economics</td></tr>
          <tr><td>FCBM000001</td><td>FCBM000004</td><td>Fiction</td></tr>
          <tr><td>CHBM000001</td><td>CHBM000004</td><td>Children</td></tr>
          <tr><td>PDBM000001</td><td>PDBM000004</td><td>Personal Development</td></tr>
        </tbody>
      </table>
    </div>
  );

  const UserHome = () => (
    <div className="page">
      <h2>User Home Page</h2>
      <div className="grid">
        <button onClick={() => goto('reportsHome')}>Reports</button>
        <button onClick={() => goto('transactionsHome')}>Transactions</button>
      </div>
      <h3>Product Details (Code Ranges)</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Code No From</th>
            <th>Code No To</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>SCBM000001</td><td>SCBM000004</td><td>Science</td></tr>
          <tr><td>ECBM000001</td><td>ECBM000004</td><td>Economics</td></tr>
          <tr><td>FCBM000001</td><td>FCBM000004</td><td>Fiction</td></tr>
          <tr><td>CHBM000001</td><td>CHBM000004</td><td>Children</td></tr>
          <tr><td>PDBM000001</td><td>PDBM000004</td><td>Personal Development</td></tr>
        </tbody>
      </table>
    </div>
  );

  // ---- Transactions Screens ----
  const TransactionsHome = () => (
    <div className="page">
      <h2>Transactions</h2>
      <div className="grid">
        <button onClick={() => goto('bookAvailable')}>Is book available?</button>
        <button onClick={() => goto('bookIssue')}>Issue book?</button>
        <button onClick={() => goto('returnBook')}>Return book?</button>
        <button onClick={() => goto('payFine')}>Pay Fine?</button>
      </div>
    </div>
  );

  const BookAvailable = () => {
    const [name, setName] = useState('');
    const [author, setAuthor] = useState('');
    const [error, setError] = useState('');

    const handleSearch = () => {
      if (!name && !author) {
        setError('Please enter Book Name or Author before search');
        return;
      }
      const results = searchAvailableBooks(name, author);
      setTransactionContext({ searchResults: results });
      setError('');
      goto('searchResults');
    };

    return (
      <div className="page">
        <h2>Book Availability</h2>
        <div className="form-row">
          <label>Book Name (dropdown / text)</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Author (dropdown / text)</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSearch}>Search</button>
      </div>
    );
  };

  const SearchResults = () => {
    const [selectedSerial, setSelectedSerial] = useState('');
    const results = transactionContext?.searchResults || [];

    const handleIssueSelected = () => {
      if (!selectedSerial) {
        setMessage('Please select a book to issue');
        return;
      }
      const book = results.find((b) => b.serialNo === selectedSerial);
      setTransactionContext({ selectedBook: book });
      setMessage('');
      goto('bookIssue');
    };

    return (
      <div className="page">
        <h2>Search Results</h2>
        {results.length === 0 ? (
          <p>No available books found</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Book Name</th>
                <th>Author Name</th>
                <th>Serial Number</th>
                <th>Available</th>
                <th>Select</th>
              </tr>
            </thead>
            <tbody>
              {results.map((b) => (
                <tr key={b.serialNo}>
                  <td>{b.name}</td>
                  <td>{b.author}</td>
                  <td>{b.serialNo}</td>
                  <td>Y</td>
                  <td>
                    <input
                      type="radio"
                      name="selectBook"
                      value={b.serialNo}
                      onChange={() => setSelectedSerial(b.serialNo)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {message && <p className="error">{message}</p>}
        <button onClick={handleIssueSelected} disabled={results.length === 0}>
          Issue Selected Book
        </button>
      </div>
    );
  };

  const BookIssue = () => {
    const selectedBook = transactionContext?.selectedBook;
    const [bookName, setBookName] = useState(selectedBook?.name || '');
    const [author] = useState(selectedBook?.author || '');
    const [membershipId, setMembershipId] = useState('MEM001');
    const [issueDate, setIssueDate] = useState(todayStr());
    const [returnDate, setReturnDate] = useState(addDays(todayStr(), 15));
    const [remarks, setRemarks] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
      if (!bookName || !author) {
        setError('Book name and author are required');
        return;
      }
      if (!issueDate || !returnDate) {
        setError('Issue and return dates are required');
        return;
      }
      if (issueDate < todayStr()) {
        setError('Issue date cannot be earlier than today');
        return;
      }
      const maxReturn = addDays(issueDate, 15);
      if (returnDate > maxReturn) {
        setError('Return date cannot be more than 15 days from issue date');
        return;
      }
      const serial = selectedBook?.serialNo || books.find((b) => b.name === bookName)?.serialNo;
      if (!serial) {
        setError('Could not determine book serial number');
        return;
      }
      const err = issueBook(serial, membershipId, issueDate, returnDate, remarks);
      if (err) {
        setError(err);
        return;
      }
      setTransactionContext(null);
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Book Issue</h2>
        <div className="form-row">
          <label>Book Name</label>
          <input
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            required
          />
        </div>
        <div className="form-row">
          <label>Author (auto, non editable)</label>
          <input value={author} disabled />
        </div>
        <div className="form-row">
          <label>Membership ID</label>
          <select
            value={membershipId}
            onChange={(e) => setMembershipId(e.target.value)}
          >
            {memberships.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} - {m.firstName} {m.lastName}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Issue Date</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => {
              const val = e.target.value;
              setIssueDate(val);
              setReturnDate(addDays(val, 15));
            }}
          />
        </div>
        <div className="form-row">
          <label>Return Date</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Remarks (optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm Issue</button>
      </div>
    );
  };

  const ReturnBook = () => {
    const [bookSerial, setBookSerial] = useState('SCBM000001');
    const [membershipId, setMembershipId] = useState('MEM001');
    const [issueDate, setIssueDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [remarks, setRemarks] = useState('');
    const [error, setError] = useState('');

    const loadData = () => {
      const t = prepareReturn(bookSerial, membershipId);
      if (!t) {
        setError('No active issue found for this book and membership');
        return;
      }
      setIssueDate(t.issueDate);
      setReturnDate(t.returnDate);
      setRemarks(t.remarks || '');
      setError('');
    };

    const handleConfirm = () => {
      if (!bookSerial || !membershipId || !issueDate || !returnDate) {
        setError('All required fields must be filled');
        return;
      }
      const t = prepareReturn(bookSerial, membershipId);
      if (!t) {
        setError('No active issue found');
        return;
      }
      setTransactionContext({ transaction: t, remarks });
      goto('payFine');
    };

    return (
      <div className="page">
        <h2>Return Book</h2>
        <div className="form-row">
          <label>Book Serial No (mandatory)</label>
          <select
            value={bookSerial}
            onChange={(e) => setBookSerial(e.target.value)}
          >
            {books.map((b) => (
              <option key={b.serialNo} value={b.serialNo}>
                {b.serialNo} - {b.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Membership ID</label>
          <select
            value={membershipId}
            onChange={(e) => setMembershipId(e.target.value)}
          >
            {memberships.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} - {m.firstName} {m.lastName}
              </option>
            ))}
          </select>
        </div>
        <button onClick={loadData}>Load Issue Details</button>
        <div className="form-row">
          <label>Issue Date (auto, non editable)</label>
          <input type="date" value={issueDate} disabled />
        </div>
        <div className="form-row">
          <label>Return Date (expected)</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Remarks (optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleConfirm}>Confirm & Go to Pay Fine</button>
      </div>
    );
  };

  const PayFine = () => {
    const ctx = transactionContext;
    const t = ctx?.transaction;
    const [actualReturnDate, setActualReturnDate] = useState(todayStr());
    const [finePaid, setFinePaid] = useState(false);
    const [remarks, setRemarks] = useState(ctx?.remarks || '');
    const [error, setError] = useState('');

    if (!t) {
      return (
        <div className="page">
          <h2>Pay Fine</h2>
          <p>No transaction context. Go via Return Book.</p>
        </div>
      );
    }

    const fine = calcFine(t.returnDate, actualReturnDate);

    const handleConfirm = () => {
      if (fine > 0 && !finePaid) {
        setError('Fine must be marked as paid before confirming');
        return;
      }
      const err = finalizeReturnWithFine(t.id, actualReturnDate, remarks, finePaid);
      if (err) {
        setError(err);
        return;
      }
      setTransactionContext(null);
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Pay Fine</h2>
        <div className="form-row">
          <label>Book Name</label>
          <input value={t.bookName} disabled />
        </div>
        <div className="form-row">
          <label>Author</label>
          <input value={t.author} disabled />
        </div>
        <div className="form-row">
          <label>Serial No</label>
          <input value={t.bookSerialNo} disabled />
        </div>
        <div className="form-row">
          <label>Issue Date</label>
          <input type="date" value={t.issueDate} disabled />
        </div>
        <div className="form-row">
          <label>Return Date (expected)</label>
          <input type="date" value={t.returnDate} disabled />
        </div>
        <div className="form-row">
          <label>Actual Return Date</label>
          <input
            type="date"
            value={actualReturnDate}
            onChange={(e) => setActualReturnDate(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Fine Calculated</label>
          <input value={fine} disabled />
        </div>
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              checked={finePaid}
              onChange={(e) => setFinePaid(e.target.checked)}
            />
            Fine Paid
          </label>
        </div>
        <div className="form-row">
          <label>Remarks (optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleConfirm}>Confirm</button>
      </div>
    );
  };

  // ---- Reports Screens ----
  const ReportsHome = () => (
    <div className="page">
      <h2>Available Reports</h2>
      <div className="grid">
        <button onClick={() => goto('reportBooks')}>Master List of Books</button>
        <button onClick={() => goto('reportMovies')}>Master List of Movies</button>
        <button onClick={() => goto('reportMemberships')}>Master List of Memberships</button>
        <button onClick={() => goto('reportActiveIssues')}>Active Issues</button>
        <button onClick={() => goto('reportOverdue')}>Overdue Returns</button>
        <button onClick={() => goto('reportIssueRequests')}>Pending Issue Requests</button>
      </div>
    </div>
  );

  const ReportBooks = () => {
    const data = books.filter((b) => b.type === 'book');
    return (
      <div className="page">
        <h2>Master List of Books</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name of Book</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
              <th>Cost</th>
              <th>Procurement Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((b) => (
              <tr key={b.serialNo}>
                <td>{b.serialNo}</td>
                <td>{b.name}</td>
                <td>{b.author}</td>
                <td>{b.category}</td>
                <td>{b.status}</td>
                <td>{b.cost}</td>
                <td>{b.procurementDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const ReportMovies = () => {
    const data = books.filter((b) => b.type === 'movie');
    return (
      <div className="page">
        <h2>Master List of Movies</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name of Movie</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
              <th>Cost</th>
              <th>Procurement Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((b) => (
              <tr key={b.serialNo}>
                <td>{b.serialNo}</td>
                <td>{b.name}</td>
                <td>{b.author}</td>
                <td>{b.category}</td>
                <td>{b.status}</td>
                <td>{b.cost}</td>
                <td>{b.procurementDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const ReportMemberships = () => {
    const data = memberships;
    return (
      <div className="page">
        <h2>Master List of Memberships (Active)</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Membership Id</th>
              <th>Name</th>
              <th>Contact No</th>
              <th>Address</th>
              <th>Aadhar</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Pending Fine</th>
            </tr>
          </thead>
          <tbody>
            {data.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td>{m.firstName} {m.lastName}</td>
                <td>{m.contactNo}</td>
                <td>{m.address}</td>
                <td>{m.aadharNo}</td>
                <td>{m.startDate}</td>
                <td>{m.endDate}</td>
                <td>{m.status}</td>
                <td>{m.pendingFine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const ReportActiveIssues = () => (
    <div className="page">
      <h2>Active Issues</h2>
      {activeIssues.length === 0 ? (
        <p>No active issues found</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name of Book/Movie</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
            </tr>
          </thead>
          <tbody>
            {activeIssues.map((t) => (
              <tr key={t.id}>
                <td>{t.bookSerialNo}</td>
                <td>{t.bookName}</td>
                <td>{t.membershipId}</td>
                <td>{t.issueDate}</td>
                <td>{t.returnDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  const ReportOverdue = () => (
    <div className="page">
      <h2>Overdue Returns</h2>
      {overdueReturns.length === 0 ? (
        <p>No overdue returns</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Serial No Book</th>
              <th>Name of Book</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
              <th>Fine Calculations</th>
            </tr>
          </thead>
          <tbody>
            {overdueReturns.map((t) => (
              <tr key={t.id}>
                <td>{t.bookSerialNo}</td>
                <td>{t.bookName}</td>
                <td>{t.membershipId}</td>
                <td>{t.issueDate}</td>
                <td>{t.returnDate}</td>
                <td>{t.calculatedFine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  const ReportIssueRequests = () => (
    <div className="page">
      <h2>Issue Requests</h2>
      <p>No special issue requests implemented (optional).</p>
    </div>
  );

  // ---- Maintenance Screens ----
  const MaintenanceHome = () => {
    if (!requireAdmin()) {
      return (
        <div className="page">
          <h2>Maintenance</h2>
          <p>Only admin can access maintenance.</p>
        </div>
      );
    }
    return (
      <div className="page">
        <h2>Maintenance</h2>
        <div className="grid">
          <button onClick={() => goto('addMembership')}>Add Membership</button>
          <button onClick={() => goto('updateMembership')}>Update Membership</button>
          <button onClick={() => goto('addBook')}>Add Book/Movie</button>
          <button onClick={() => goto('updateBook')}>Update Book/Movie</button>
          <button onClick={() => goto('userManagement')}>User Management</button>
        </div>
      </div>
    );
  };

  const AddMembership = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [contactNo, setContactNo] = useState('');
    const [address, setAddress] = useState('');
    const [aadharNo, setAadharNo] = useState('');
    const [startDate, setStartDate] = useState(todayStr());
    const [duration, setDuration] = useState('6m');
    const [error, setError] = useState('');

    const handleSubmit = () => {
      if (!firstName || !lastName || !contactNo || !address || !aadharNo || !startDate) {
        setError('All fields are mandatory');
        return;
      }
      let endDate = startDate;
      const d = toDate(startDate);
      if (duration === '6m') d.setMonth(d.getMonth() + 6);
      if (duration === '1y') d.setFullYear(d.getFullYear() + 1);
      if (duration === '2y') d.setFullYear(d.getFullYear() + 2);
      endDate = d.toISOString().slice(0, 10);
      addMembership({
        firstName,
        lastName,
        contactNo,
        address,
        aadharNo,
        startDate,
        endDate,
      });
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Add Membership</h2>
        <div className="form-row">
          <label>First Name</label>
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Last Name</label>
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Contact Number</label>
          <input value={contactNo} onChange={(e) => setContactNo(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Address</label>
          <input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Aadhar Card No</label>
          <input value={aadharNo} onChange={(e) => setAadharNo(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Membership Duration</label>
          <div>
            <label>
              <input
                type="radio"
                checked={duration === '6m'}
                onChange={() => setDuration('6m')}
              />
              Six months
            </label>
            <label>
              <input
                type="radio"
                checked={duration === '1y'}
                onChange={() => setDuration('1y')}
              />
              One year
            </label>
            <label>
              <input
                type="radio"
                checked={duration === '2y'}
                onChange={() => setDuration('2y')}
              />
              Two years
            </label>
          </div>
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    );
  };

  const UpdateMembership = () => {
    const [membershipId, setMembershipId] = useState('MEM001');
    const [extDuration, setExtDuration] = useState('6m');
    const [remove, setRemove] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = () => {
      const mem = memberships.find((m) => m.id === membershipId);
      if (!mem) {
        setError('Membership not found');
        return;
      }
      if (remove) {
        updateMembership(membershipId, { status: 'Inactive' });
        setError('');
        goto('confirmation');
        return;
      }
      const start = toDate(mem.endDate);
      if (extDuration === '6m') start.setMonth(start.getMonth() + 6);
      if (extDuration === '1y') start.setFullYear(start.getFullYear() + 1);
      if (extDuration === '2y') start.setFullYear(start.getFullYear() + 2);
      const newEnd = start.toISOString().slice(0, 10);
      updateMembership(membershipId, { endDate: newEnd });
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Update Membership</h2>
        <div className="form-row">
          <label>Membership Number</label>
          <select
            value={membershipId}
            onChange={(e) => setMembershipId(e.target.value)}
          >
            {memberships.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} - {m.firstName} {m.lastName}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Membership Extension</label>
          <div>
            <label>
              <input
                type="radio"
                checked={extDuration === '6m'}
                onChange={() => setExtDuration('6m')}
              />
              Six months
            </label>
            <label>
              <input
                type="radio"
                checked={extDuration === '1y'}
                onChange={() => setExtDuration('1y')}
              />
              One year
            </label>
            <label>
              <input
                type="radio"
                checked={extDuration === '2y'}
                onChange={() => setExtDuration('2y')}
              />
              Two years
            </label>
          </div>
        </div>
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              checked={remove}
              onChange={(e) => setRemove(e.target.checked)}
            />
            Remove Membership
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    );
  };

  const AddBook = () => {
    const [type, setType] = useState('book');
    const [name, setName] = useState('');
    const [author, setAuthor] = useState('');
    const [category, setCategory] = useState('Science');
    const [date, setDate] = useState(todayStr());
    const [cost, setCost] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = () => {
      if (!name || !author || !category || !date || !cost) {
        setError('All fields are mandatory');
        return;
      }
      addBook({
        name,
        author,
        category,
        procurementDate: date,
        cost: Number(cost),
        type,
      });
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Add Book/Movie</h2>
        <div className="form-row">
          <label>Type</label>
          <div>
            <label>
              <input
                type="radio"
                checked={type === 'book'}
                onChange={() => setType('book')}
              />
              Book
            </label>
            <label>
              <input
                type="radio"
                checked={type === 'movie'}
                onChange={() => setType('movie')}
              />
              Movie
            </label>
          </div>
        </div>
        <div className="form-row">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Author</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Date of Procurement</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Cost</label>
          <input
            type="number"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    );
  };

  const UpdateBook = () => {
    const [serialNo, setSerialNo] = useState('SCBM000001');
    const [status, setStatus] = useState('Available');
    const [date, setDate] = useState(todayStr());
    const [error, setError] = useState('');

    const handleSubmit = () => {
      const book = books.find((b) => b.serialNo === serialNo);
      if (!book) {
        setError('Book not found');
        return;
      }
      if (!status || !date) {
        setError('All fields required');
        return;
      }
      updateBook(serialNo, { status, procurementDate: date });
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>Update Book/Movie</h2>
        <div className="form-row">
          <label>Serial No</label>
          <select
            value={serialNo}
            onChange={(e) => setSerialNo(e.target.value)}
          >
            {books.map((b) => (
              <option key={b.serialNo} value={b.serialNo}>
                {b.serialNo} - {b.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Available</option>
            <option>Issued</option>
            <option>Inactive</option>
          </select>
        </div>
        <div className="form-row">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    );
  };

  const UserManagement = () => {
    const [mode, setMode] = useState('new');
    const [selectedUserId, setSelectedUserId] = useState('');
    const [name, setName] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [error, setError] = useState('');

    const handleLoadExisting = (id) => {
      const u = users.find((x) => x.id === id);
      if (!u) return;
      setSelectedUserId(u.id);
      setName(u.name || u.id);
      setIsActive(u.active !== false);
      setIsAdmin(u.role === ROLES.ADMIN);
    };

    const handleSubmit = () => {
      if (!name) {
        setError('Name is mandatory');
        return;
      }
      if (mode === 'new') {
        const newId = name.toLowerCase().replace(/\s+/g, '');
        addUser({
          userId: newId,
          password: 'password',
          name,
          isActive,
          isAdmin,
        });
      } else {
        if (!selectedUserId) {
          setError('Select a user to update');
          return;
        }
        updateUser(selectedUserId, {
          name,
          active: isActive,
          role: isAdmin ? ROLES.ADMIN : ROLES.USER,
        });
      }
      setError('');
      goto('confirmation');
    };

    return (
      <div className="page">
        <h2>User Management</h2>
        <div className="form-row">
          <label>Mode</label>
          <div>
            <label>
              <input
                type="radio"
                checked={mode === 'new'}
                onChange={() => setMode('new')}
              />
              New User
            </label>
            <label>
              <input
                type="radio"
                checked={mode === 'existing'}
                onChange={() => setMode('existing')}
              />
              Existing User
            </label>
          </div>
        </div>
        {mode === 'existing' && (
          <div className="form-row">
            <label>Select User</label>
            <select
              value={selectedUserId}
              onChange={(e) => {
                setSelectedUserId(e.target.value);
                handleLoadExisting(e.target.value);
              }}
            >
              <option value="">--Select--</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.id} - {u.name || u.id}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="form-row">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Active
          </label>
        </div>
        <div className="form-row">
          <label>
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
            />
            Admin
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <button onClick={handleSubmit}>Confirm</button>
      </div>
    );
  };

  // ---- Common screens ----
  const Confirmation = () => (
    <div className="page">
      <h2>Transaction completed successfully.</h2>
      <button onClick={() => goto(currentUser ? (currentUser.role === ROLES.ADMIN ? 'adminHome' : 'userHome') : 'login')}>
        Home
      </button>
    </div>
  );

  const LogoutScreen = () => (
    <div className="page">
      <h2>You have successfully logged out</h2>
      <button onClick={() => goto('login')}>Login Again</button>
    </div>
  );

  // ---- RENDER SWITCH ----
  let content = null;
  if (!currentUser && currentScreen !== 'login' && currentScreen !== 'logout') {
    content = <LoginScreen />;
  } else {
    switch (currentScreen) {
      case 'login': content = <LoginScreen />; break;
      case 'adminHome': content = <AdminHome />; break;
      case 'userHome': content = <UserHome />; break;
      case 'transactionsHome': content = <TransactionsHome />; break;
      case 'bookAvailable': content = <BookAvailable />; break;
      case 'searchResults': content = <SearchResults />; break;
      case 'bookIssue': content = <BookIssue />; break;
      case 'returnBook': content = <ReturnBook />; break;
      case 'payFine': content = <PayFine />; break;
      case 'reportsHome': content = <ReportsHome />; break;
      case 'reportBooks': content = <ReportBooks />; break;
      case 'reportMovies': content = <ReportMovies />; break;
      case 'reportMemberships': content = <ReportMemberships />; break;
      case 'reportActiveIssues': content = <ReportActiveIssues />; break;
      case 'reportOverdue': content = <ReportOverdue />; break;
      case 'reportIssueRequests': content = <ReportIssueRequests />; break;
      case 'maintenanceHome': content = <MaintenanceHome />; break;
      case 'addMembership': content = <AddMembership />; break;
      case 'updateMembership': content = <UpdateMembership />; break;
      case 'addBook': content = <AddBook />; break;
      case 'updateBook': content = <UpdateBook />; break;
      case 'userManagement': content = <UserManagement />; break;
      case 'confirmation': content = <Confirmation />; break;
      case 'logout': content = <LogoutScreen />; break;
      default: content = <LoginScreen />;
    }
  }

  return (
    <div>
      <Navbar />
      {content}
    </div>
  );
}

export default App;
