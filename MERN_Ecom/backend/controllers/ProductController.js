import handleAsyncError from '../middleware/handleAsyncError.js';
import Product from '../models/ProductModel.js';
import User from '../models/userModel.js';
import APIFunctionality from '../utils/apiFunctionality.js';
import HandleError from '../utils/handleError.js';

// Create Products
export const createProduct = handleAsyncError(
    async (req, res, next) => {
        req.body.user = req.user.id
        const product = await Product.create(req.body);
        res.status(201).json({
            success: true,
            product
        })
    }
)


// Get All Products
export const getAllProducts = handleAsyncError(async (req, res, next) => {
    const resultPerPage = 4;
    const apiFeatures = new APIFunctionality(Product.find(), req.query).search().filter();
    const filterQuery = apiFeatures.query.clone();
    const productCount = await filterQuery.countDocuments();
    const totalPages = Math.ceil(productCount / resultPerPage);
    const page = Number(req.query.page) || 1;

    if (page > totalPages && productCount > 0) {
        return next(new HandleError("This page deos not exit", 404))
    }
    apiFeatures.pagination(resultPerPage);
    const products = await apiFeatures.query;
    if (!products || products.length === 0) {
        return next(new HandleError("No Products found", 404))
    }
    res.status(200).json({
        success: true,
        products,
        resultPerPage,
        productCount,
        totalPages,
        currentPage: page
    })
}
)

// Update Products
export const updateProduct = handleAsyncError(
    async (req, res, next) => {

        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        })
        if (!product) {
            return next(new HandleError("Product Not Found", 404))
        }
        res.status(201).json({
            success: true,
            product
        })
    }
)

// Delete Product
export const deleteProduct = async (req, res, next) => {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
        return next(new HandleError("Product Not Found", 404))
    }

    res.status(201).json({
        success: true,
        message: "product Deleted Successfully"
    })
}

// Accessing Single Product
export const getProductDetails = handleAsyncError(
    async (req, res, next) => {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return next(new HandleError("Product Not Found", 404))
        }

        res.status(201).json({
            success: true,
            product
        })
    }
)

export const createReviewForProduct = handleAsyncError(async (req, res, next) => {
    const { rating, comment, productId } = req.body;
    const review = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment
    }
    const product = await Product.findById(productId);
    if (!product) {
        return next(new HandleError("Product Not Found", 404))
    }
    const reviewExists = product.reviews.find(review => review.user.toString() === req.user._id.toString())
    if (reviewExists) {
        product.reviews.forEach(review => {
            if (review.user.toString() === req.user.id.toString()) {
                review.rating = rating,
                    review.comment = comment
            }
        })
    } else {
        product.reviews.push(review)
    }
    product.numofReviews = product.reviews.length;
    let sum = 0;
    product.reviews.forEach(review => {
        sum += review.rating
    })
    product.ratings = product.reviews.length > 0 ? sum / product.reviews.length : 0;
    await product.save({ validateBeforeSave: false })
    res.status(200).json({
        success: true,
        product
    })
})

//Get Product Review
export const getProductReviews = handleAsyncError(async (req, res, next) => {
    const product = await Product.findById(req.query.id);
    if (!product) {
        return next(new HandleError("No Product round", 400))
    }
    res.status(200).json({
        success: true,
        reviews: product.reviews
    })
})

// Dlete Product Review
export const deleteReview = handleAsyncError(async (req, res, next) => {
    const product = await Product.findById(req.query.productId)
    if (!product) {
        return next(new HandleError("No Product found", 400))
    }
    const reviews = product.reviews.filter(review => review._id.toString() !== req.query.id.toString())
    const numOfReviews = reviews.length;
    let sum = 0;
    reviews.forEach(review => {
        sum += review.rating
    })
    const ratings = reviews.length > 0 ? sum / reviews.length : 0;
    await Product.findByIdAndUpdate(req.query.productId, {
        reviews,
        numOfReviews,
        ratings
    }, {
        new: true,
        runValidators: true
    })
    res.status(200).json({
        success: true,
        message: "Review Deleted successfully"
    })
})


// Admin- Get All Products
export const getAdminProducts = handleAsyncError(async (req, res, next) => {
    const products = await Product.find();
    res.status(200).json({
        success: true,
        products
    })
})
