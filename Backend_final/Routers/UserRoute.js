const express = require('express');
const router = express.Router();
const {
  signupUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../Controllers/UserController');


router.post('/signup', signupUser);
router.post('/login', loginUser);

router.get('/', getAllUsers);         // GET all users
router.get('/:id', getUserById);      // GET user by ID
router.put('/:id', updateUser);       // UPDATE user by ID
router.delete('/:id', deleteUser);    // DELETE user by ID

module.exports = router;
