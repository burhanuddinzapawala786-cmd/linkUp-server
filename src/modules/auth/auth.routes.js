import express from 'express'
import { loginSchema , signupSchema } from './auth.validation.js';
import { validate } from '../../middleware/validate.js';
import { login, renewAccess, signUp } from './auth.controller.js';
const router = express.Router();

router.post('/signup' , validate(signupSchema) , signUp);
router.post('/login' , validate(loginSchema) , login);
router.post('/renewAccessToken' , renewAccess);