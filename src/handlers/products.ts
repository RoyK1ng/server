import {Request, Response} from "express";
import Product from "../models/Product.model";


export const getProductsById = async  (req: Request, res: Response) => {

    try {
        console.log(req.params.id);
        const { id } = req.params;
        const product = await Product.findByPk(id);
        res.json({data: product});

        if(!product) {
            return res.status(404).json({error: 'Product not found'});
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Something went wrong'});
    }
}

export const getProducts = async  (req: Request, res: Response) => {

    try {
        const products = await Product.findAll({
            order: [['id', 'DESC']],
            attributes: {exclude: ['createdAt', 'updatedAt']}
        });
        res.json({data: products});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Something went wrong'});
    }
}

export const postProduct = async(req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body);
        res.json({data: product});
    } catch (error) {
        console.log(error);
        res.status(500).json({error: 'Something went wrong'});
    }
}