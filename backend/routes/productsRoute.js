import express from 'express'
import {getCategories,getProducts,getContactInfo,getSettings,getCarousel,singleProduct,relatedProducts,getProductImages  } from '../controller/productController.js'



const productsRouter = express.Router()
productsRouter.get('/images',getProductImages)
productsRouter.get('/categories',getCategories);
productsRouter.get('/get-products',getProducts);
productsRouter.get('/get-contact-info',getContactInfo)
productsRouter.get('/price-visibility',getSettings)
productsRouter.get('/get-carousel',getCarousel)
productsRouter.get('/:id',singleProduct )
productsRouter.get("/related/:categoryId/:excludeId", relatedProducts);



export default productsRouter;