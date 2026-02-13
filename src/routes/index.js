import { Router } from "express";

import userRouter from './user-router.js';
import businessRouter from './business-router.js';
import orderRouter from './order-router.js';
import currentRouter from './current-router.js';
import cartRouter from './cart-router.js';
import emailRouter from './email-router.js';

const router = Router();


router.use('/users', userRouter);
router.use('/businesses', businessRouter);
router.use('/orders', orderRouter);
router.use('/carts', cartRouter);
router.use('/session', currentRouter);
router.use('/email', emailRouter);



export default router;