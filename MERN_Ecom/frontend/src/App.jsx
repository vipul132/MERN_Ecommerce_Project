import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Products from './pages/Products.jsx';
import Register from './User/Register.jsx';
import Login from './User/Login.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { loadUser } from './features/user/userSlice.js';
import UserDashboard from './User/UserDashboard.jsx';
import Profile from './User/Profile.jsx';
import ProtectedRoutes from './components/ProtectedRoutes.jsx';
import UpdateProfile from './User/UpdateProfile.jsx';
import UpdatePassword from './User/UpdatePassword.jsx';
import ForgotPassword from './User/ForgotPassword.jsx';
import ResetPassword from './User/ResetPassword.jsx';
import Cart from './Cart/Cart.jsx';
import Shipping from './Cart/Shipping.jsx';
import OrderConfirm from './Cart/OrderConfirm.jsx';
import Payment from './Cart/Payment.jsx';

function App() {
  const { isAuthenticated, user } = useSelector(state => state.user)
  const dispatch = useDispatch()
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(loadUser())
    }
  }, [dispatch])
  console.log(isAuthenticated, user)
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:keyword" element={<Products />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot/password" element={<ForgotPassword />} />
          <Route path="/profile" element={<ProtectedRoutes element={<Profile />} />} />
          <Route path="/profile/update" element={<ProtectedRoutes element={<UpdateProfile />} />} />
          <Route path="/password/update" element={<ProtectedRoutes element={<UpdatePassword />} />} />
          <Route path="/reset/:token" element={<ResetPassword />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shipping" element={<ProtectedRoutes element={<Shipping />} />} />
          <Route path="/order/confirm" element={<ProtectedRoutes element={<OrderConfirm />} />} />
          <Route path="/process/payment" element={<ProtectedRoutes element={<Payment />} />} />
        </Routes>
        {isAuthenticated && <UserDashboard user={user} />}
      </Router>
    </>
  )
}

export default App
