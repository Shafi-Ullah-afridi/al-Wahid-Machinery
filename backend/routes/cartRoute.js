import express from 'express'
import {placeOrder,getOrders,getCartProducts, } from '../controller/cartController.js'
import authUser from '../middleware/authUser.js';


const cartRouter = express.Router()

cartRouter.post('/add',authUser,placeOrder);
cartRouter.get('/get',authUser,getOrders);
cartRouter.post('/cart-products', getCartProducts)




export default cartRouter