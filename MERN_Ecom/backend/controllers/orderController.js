import handleAsyncError from '../middleware/handleAsyncError.js';
import HandleError from '../utils/handleError.js';
import Order from '../models/orderModel.js';
import Product from '../models/ProductModel.js';
import User from '../models/userModel.js';


// Create Order 
export const createNewOrder = handleAsyncError(async (req, res, next) => {
    const { shippingInfo, orderItems, paymentInfo, itemPrice, taxPrice, shippingPrice, totalPrice } = req.body;

    const order = await Order.create({
        shippingInfo,
        orderItems,
        paymentInfo,
        itemPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paidAt: Date.now(),
        user: req.user._id
    })

    res.status(201).json({
        success: true,
        order
    })
})

// Get Single Order
export const getSingleOrder = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
        return next(new HandleError("No order found", 400));
    }
    res.status(200).json({
        success: true,
        order
    })
})

// All my Orders  - for LogginedIn User
export const allMyOrders = handleAsyncError(async (req, res, next) => {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json({
        success: true,
        orders
    })
})

// Get All Orders  - Admin
export const getAllOrders = handleAsyncError(async (req, res, next) => {
    const orders = await Order.find();
    let totalAmount = 0;
    orders.forEach(order => {
        totalAmount = totalAmount + order.totalPrice;
    })
    res.status(200).json({
        success: true,
        orders,
        totalAmount
    })
})

// Update Order Status - Admin
export const updateOrderStatus = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id);
    if (!order) {
        return next(new HandleError("No order found", 400));
    }
    if(order.orderStatus === 'Delivered'){
        return next(new HandleError('This order is already been delivered',400));
    }
    await Promise.all(order.orderItems.map(item=>updateQuantity(item.product,item.quantity)))
    order.orderStatus=req.body.status;
    if(order.orderStatus === 'Delivered'){
        order.deliverAt=Date.now();
    }

    await order.save({validateBeforeSave:false})
    res.status(200).json({
        success:true
    })
})

async function updateQuantity(id,quantity){
    const product = await Product.findById(id);
    if(!product){
        return next(new HandleError("No product found", 400));
    }
    product.stock = product.stock - quantity;
    await product.save({validateBeforeSave:false})
}

//Delete Order
export const deleteOrder = handleAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id);
    if(!order){
        return next(new HandleError('No order found',400))
    }
    if(order.orderStatus !== "Delivered"){
        return next(new HandleError('This order is under processing and can not be deleted',400))
    }
    await Order.deleteOne({_id:req.params.id})
    res.status(200).json({
        success:true,
        message:"Order Deleted Succesfully"
    })
})