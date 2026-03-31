const express = require('express');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/protected/dashboard
// @desc    Dashboard data (all authenticated users)
// @access  Private (user + admin)
router.get('/dashboard', protect, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const adminCount = await User.countDocuments({ role: 'admin' });
        const userCount = await User.countDocuments({ role: 'user' });

        // Recent 5 users
        const recentUsers = await User.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('name email role createdAt avatarUrl');

        const stats = {
            totalUsers,
            adminCount,
            userCount,
            totalRevenue: '$12,840',
            activeSessions: Math.floor(Math.random() * 200) + 50,
            apiCalls: Math.floor(Math.random() * 50000) + 10000,
            weeklyGrowth: '+12.5%',
            monthlyRevenue: [
                { month: 'Aug', revenue: 4200 },
                { month: 'Sep', revenue: 6800 },
                { month: 'Oct', revenue: 5900 },
                { month: 'Nov', revenue: 8200 },
                { month: 'Dec', revenue: 9100 },
                { month: 'Jan', revenue: 7400 },
                { month: 'Feb', revenue: 12840 },
            ],
            roleDistribution: [
                { name: 'Users', value: userCount },
                { name: 'Admins', value: adminCount },
            ],
        };

        res.json({
            success: true,
            data: { stats, recentUsers, currentUser: req.user },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

// @route   GET /api/protected/admin
// @desc    Admin panel - all users (admin only)
// @access  Private (admin only)
router.get('/admin', protect, authorize('admin'), async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 }).select('-password');

        res.json({
            success: true,
            count: users.length,
            data: users,
        });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

// @route   DELETE /api/protected/admin/users/:id
// @desc    Delete a user (admin only)
// @access  Private (admin only)
router.delete('/admin/users/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
        }
        await user.deleteOne();
        res.json({ success: true, message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

// @route   PATCH /api/protected/admin/users/:id/role
// @desc    Change user role (admin only)
// @access  Private (admin only)
router.patch('/admin/users/:id/role', protect, authorize('admin'), async (req, res) => {
    try {
        const { role } = req.body;
        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ success: false, message: 'Invalid role' });
        }
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.json({ success: true, data: user });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
});

module.exports = router;
