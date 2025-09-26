import { Router } from "express";   
import { getProducts, getProductsById, postProduct } from "./handlers/products";
import {body, param} from 'express-validator';
import { handleInputErrors } from "./middleware/index";
const router = Router();

router.get('/', getProducts)
router.get('/:id', 
  param('id').isNumeric().withMessage('Id is not valid'), 
  handleInputErrors, 
  getProductsById
)

router.post('/', 
    body('name')
    .notEmpty().withMessage('Name is required'),
   
    body('price')
    .custom(value =>  value > 0).withMessage('Price must be greater than zero') 
    .isNumeric().withMessage('Value is not valid')
    .notEmpty().withMessage('Price is required'),
    handleInputErrors,
    postProduct
)

router.put('/', (req, res) => {

    res.json('desde put');
})

router.patch('/', (req, res) => {

    res.json('desde patch');
})

router.delete('/', (req, res) => {

    res.json('desde delete');
})

export default router;