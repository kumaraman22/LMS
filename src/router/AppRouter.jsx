import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import Navbar from '../components/layout/Navbar';

// Auth
import Login from '../components/auth/Login';
import Logout from '../components/auth/Logout';

// Home
import AdminHome from '../components/home/AdminHome';
import UserHome from '../components/home/UserHome';

// Transactions
import TransactionsHome from '../components/transactions/TransactionsHome';
import BookAvailable from '../components/transactions/BookAvailable';
import SearchResults from '../components/transactions/SearchResults';
import BookIssue from '../components/transactions/BookIssue';
import ReturnBook from '../components/transactions/ReturnBook';
import PayFine from '../components/transactions/PayFine';

// Reports
import ReportsHome from '../components/reports/ReportsHome';
import MasterListBooks from '../components/reports/MasterListBooks';
import MasterListMovies from '../components/reports/MasterListMovies';
import MasterListMemberships from '../components/reports/MasterListMemberships';
import ActiveIssues from '../components/reports/ActiveIssues';
import OverdueReturns from '../components/reports/OverdueReturns';
import IssueRequests from '../components/reports/IssueRequests';

// Maintenance
import MaintenanceHome from '../components/maintenance/MaintenanceHome';
import AddMembership from '../components/maintenance/AddMembership';
import UpdateMembership from '../components/maintenance/UpdateMembership';
import AddBook from '../components/maintenance/AddBook';
import UpdateBook from '../components/maintenance/UpdateBook';
import UserManagement from '../components/maintenance/UserManagement';

// Common
import Confirmation from '../components/common/Confirmation';
import Cancel from '../components/common/Cancel';
import NotFound from '../components/notfound/NotFound';

const AppRouter = () => {
  const { currentUser } = useAuth();

  return (
    <>
      {currentUser && <Navbar />}
      <Routes>
        <Route path="/" element={!currentUser ? <Login /> : <Navigate to={currentUser.role === 'admin' ? '/admin' : '/user'} />} />
        
        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute roles={['admin']}>
            <AdminHome />
          </ProtectedRoute>
        } />
        
        {/* User */}
        <Route path="/user" element={
          <ProtectedRoute roles={['user']}>
            <UserHome />
          </ProtectedRoute>
        } />

        {/* Transactions - accessible to both */}
        <Route path="/transactions" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <TransactionsHome />
          </ProtectedRoute>
        } />
        <Route path="/transactions/book-available" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <BookAvailable />
          </ProtectedRoute>
        } />
        <Route path="/transactions/search-results" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <SearchResults />
          </ProtectedRoute>
        } />
        <Route path="/transactions/book-issue" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <BookIssue />
          </ProtectedRoute>
        } />
        <Route path="/transactions/return-book" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <ReturnBook />
          </ProtectedRoute>
        } />
        <Route path="/transactions/pay-fine" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <PayFine />
          </ProtectedRoute>
        } />

        {/* Reports - accessible to both */}
        <Route path="/reports" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <ReportsHome />
          </ProtectedRoute>
        } />
        <Route path="/reports/master-books" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <MasterListBooks />
          </ProtectedRoute>
        } />
        <Route path="/reports/master-movies" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <MasterListMovies />
          </ProtectedRoute>
        } />
        <Route path="/reports/master-memberships" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <MasterListMemberships />
          </ProtectedRoute>
        } />
        <Route path="/reports/active-issues" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <ActiveIssues />
          </ProtectedRoute>
        } />
        <Route path="/reports/overdue-returns" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <OverdueReturns />
          </ProtectedRoute>
        } />
        <Route path="/reports/issue-requests" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <IssueRequests />
          </ProtectedRoute>
        } />

        {/* Maintenance - admin only */}
        <Route path="/maintenance" element={
          <ProtectedRoute roles={['admin']}>
            <MaintenanceHome />
          </ProtectedRoute>
        } />
        <Route path="/maintenance/add-membership" element={
          <ProtectedRoute roles={['admin']}>
            <AddMembership />
          </ProtectedRoute>
        } />
        <Route path="/maintenance/update-membership" element={
          <ProtectedRoute roles={['admin']}>
            <UpdateMembership />
          </ProtectedRoute>
        } />
        <Route path="/maintenance/add-book" element={
          <ProtectedRoute roles={['admin']}>
            <AddBook />
          </ProtectedRoute>
        } />
        <Route path="/maintenance/update-book" element={
          <ProtectedRoute roles={['admin']}>
            <UpdateBook />
          </ProtectedRoute>
        } />
        <Route path="/maintenance/user-management" element={
          <ProtectedRoute roles={['admin']}>
            <UserManagement />
          </ProtectedRoute>
        } />

        {/* Common */}
        <Route path="/confirmation" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <Confirmation />
          </ProtectedRoute>
        } />
        <Route path="/cancel" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <Cancel />
          </ProtectedRoute>
        } />
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRouter;
