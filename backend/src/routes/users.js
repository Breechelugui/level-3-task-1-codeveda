const router = require('express').Router();
const { getAllUsers, updateUserRole, deleteUser } = require('../controllers/usersController');
const { protect, requireRole } = require('../middleware/auth');

router.use(protect, requireRole('admin'));

router.get('/', getAllUsers);
router.patch('/:id/role', updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;
