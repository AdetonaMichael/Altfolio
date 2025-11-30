import express from 'express';
import { register, login, getMe, demoLogin, updateProfile, changePassword, forgotPassword, resetPassword, getAllUsers, getUserStats, updateUserRole, deleteUser } from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/demo-login', demoLogin);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);

// Admin only routes
router.get('/admin/users', protect, authorize('admin'), getAllUsers);
router.get('/admin/users/stats', protect, authorize('admin'), getUserStats);
router.put('/admin/users/role', protect, authorize('admin'), updateUserRole);
router.post('/admin/users/delete', protect, authorize('admin'), deleteUser);

export default router;
