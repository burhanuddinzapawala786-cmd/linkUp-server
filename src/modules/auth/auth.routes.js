import express from 'express'
import { loginSchema , signupSchema } from './auth.validation.js';
import { validate } from '../../middleware/validate.js';
import { login, renewAccess, signUp , logout , logoutAll } from './auth.controller.js';
import { authorize } from '../../middleware/authorize.js';
const router = express.Router();

router.post('/signup' , validate(signupSchema) , signUp);
router.post('/login' , validate(loginSchema) , login);
router.post('/renewAccessToken' , authorize(['organizer' , 'participant','mentor']),  renewAccess);
router.post('/logout' , authorize(['organizer' , 'participant','mentor']),  logout);
router.post('/logoutAll' ,authorize(['organizer' , 'participant','mentor']), logoutAll);

export default router;