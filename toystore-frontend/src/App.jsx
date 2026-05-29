import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { Toaster } from 'react-hot-toast';

import { useState } from 'react';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/layout/ProtectedRoute';
import AdminRoute from './components/layout/AdminRoute';

// CUSTOMER PAGES
import Home from './pages/customer/Home';
import Category from './pages/customer/Category';
import Cart from './pages/customer/Cart';
import Login from './pages/customer/Login';
import Register from './pages/customer/Register';
import Profile from './pages/customer/Profile';
import ToyDetail from './pages/customer/ToyDetail';
import FilterBar from './components/common/FilterBar';
// ADMIN PAGES
import Dashboard from './pages/admin/Dashboard';
import AddToy from './pages/admin/AddToy';
import EditToy from './pages/admin/EditToy';
import Orders from './pages/admin/Orders';

function App() {

  // FILTER STATE
  const [category, setCategory] = useState('all');

  const [search, setSearch] = useState('');

  return (

    <BrowserRouter>

      <Toaster
        position="top-center"
        reverseOrder={false}
      />

      <div className="min-h-screen bg-gray-100">

        <Navbar
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
        />

        <Routes>

          {/* DEFAULT */}
          <Route
            path="/"
            element={<Navigate to="/home" />}
          />

          {/* CUSTOMER */}
          <Route
            path="/home"
            element={
              <Home
                category={category}
                search={search}
              />
            }
          />

          <Route
            path="/category"
            element={<Category />}
          />

          <Route
            path="/toy/:id"
            element={<ToyDetail />}
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* AUTH */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/add-toy"
            element={
              <AdminRoute>
                <AddToy />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/edit/:id"
            element={
              <AdminRoute>
                <EditToy />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <Orders />
              </AdminRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="flex justify-center items-center h-screen text-4xl font-bold">
                404 - Page Not Found
              </div>
            }
          />

        </Routes>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;