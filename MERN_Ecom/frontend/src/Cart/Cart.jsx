import React from 'react';
import '../CartStyles/Cart.css';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartItem from './CartItem.jsx';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems } = useSelector(state => state.cart);
    const subtotal = cartItems.reduce((acc, item) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;
        return acc + price * quantity;
    }, 0);
    const tax = subtotal * 0.18;
    const shippingCharges = subtotal > 500 ? 0 : 50;
    const total = subtotal + tax + shippingCharges;
    const navigate = useNavigate();
    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping')
    }
    return (
        <>
            <PageTitle title='Your Cart' />
            <Navbar />
            {cartItems.length === 0 ? (
                <div className='empty-cart-container'>
                    <p className='empty-cart-message'>Your Cart is Empty</p>
                    <Link to="/products" className='viewProducts'>View Products</Link>
                </div>
            ) : (<div className='cart-page'>
                {/* First Section */}
                <div className='cart-items'>
                    <h2 className='cart-items-heading'>Your Cart</h2>
                    <div className='cart-table'>
                        <div className='cart-table-header'>
                            <div>Product</div>
                            <div>Quantity</div>
                            <div>Item Total</div>
                            <div>Actions</div>
                        </div>

                        {/* Cart Items */}
                        {cartItems && cartItems.map((item) => (
                            <CartItem item={item} key={item.product} />    //<CartItem item={item} key={item.name} />
                        ))}

                    </div>
                </div>

                {/* Second section */}
                <div className='price-summary'>
                    <h3 className='price-summary-heading'>Price summary</h3>
                    <div className='summary-item'>
                        <p className='summary-label'>Subtotal :</p>
                        <p className='summary-value'>{subtotal.toFixed(2)}/-</p>
                    </div>

                    <div className='summary-item'>
                        <p className='summary-label'>Tax(18%)</p>
                        <p className='summary-value'>{tax}/-</p>
                    </div>

                    <div className='summary-item'>
                        <p className='summary-label'>Shipping Charges :</p>
                        <p className='summary-value'>{shippingCharges}/-</p>
                    </div>

                    <div className='summary-total'>
                        <p className='summary-label'>Total :</p>
                        <p className='summary-value'>{total}/-</p>
                    </div>

                    <button className='checkout-btn' onClick={checkoutHandler}>Proceed to Checkout</button>
                </div>
            </div>)}
            <Footer />
        </>
    )
}

export default Cart
