import express from 'express';
import { authRegister, authLogin } from '../controllers/auth.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', authRegister);

// POST /api/auth/login
router.post('/login', authLogin);

export default router;