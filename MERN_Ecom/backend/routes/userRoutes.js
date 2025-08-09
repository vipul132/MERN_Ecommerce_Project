import express from 'express';
import {
    deleteUser,
    getSingleUser,
    getUserDetails,
    getUsersList,
    loginUser,
    logout,
    registerUser,
    requestPaaswordReset,
    resetPassword,
    updatePassword,
    updateProfile,
    updateUserRole
} from '../controllers/userController.js';
import { roleBasedAccess, verifyUserAuth } from '../middleware/userAuth.js';


const router = express.Router();

// Auth Routes
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(logout);
// Password Management
router.route("/forgot/password").post(requestPaaswordReset)
router.route("/reset/:token").put(resetPassword)
// User Profile
router.route("/profile").get(verifyUserAuth, getUserDetails)
router.route("/password/update").put(verifyUserAuth, updatePassword)
router.route("/profile/update").put(verifyUserAuth, updateProfile)
// Admin Routes
router.route("/admin/users").get(verifyUserAuth, roleBasedAccess('admin'), getUsersList)

router.route("/admin/user/:id")
    .get(verifyUserAuth, roleBasedAccess('admin'), getSingleUser)
    .put(verifyUserAuth, roleBasedAccess('admin'), updateUserRole)
    .delete(verifyUserAuth, roleBasedAccess('admin'), deleteUser)

export default router;