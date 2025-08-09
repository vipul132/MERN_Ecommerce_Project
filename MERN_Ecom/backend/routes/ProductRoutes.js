import express from 'express'
import { createProduct, createReviewForProduct, deleteProduct, deleteReview, getAdminProducts, getAllProducts, getProductDetails, getProductReviews, updateProduct } from '../controllers/ProductController.js';
import { roleBasedAccess, verifyUserAuth } from '../middleware/userAuth.js';
const router = express.Router();

router.route("/products").get(getAllProducts);
router.route("/review").put(verifyUserAuth,createReviewForProduct);
router.route("/reviews").get(getProductReviews).delete(verifyUserAuth,deleteReview);
router.route("/admin/products").get(verifyUserAuth, roleBasedAccess
    ('admin'), getAdminProducts);


router.route("admin/products").post(verifyUserAuth, roleBasedAccess
    ('admin'), createProduct)

router.route("/admin/product/:id").put(verifyUserAuth, roleBasedAccess
    ('admin'), updateProduct).delete(verifyUserAuth, roleBasedAccess
        ('admin'), deleteProduct)
router.route("/product/:id").get(getProductDetails)
export default router;