import * as productService from "../services/productService.js"

export const index = async (req,res ) => {
    try {
        const usuarios = await productService.index()
        res.status(200).send(usuarios)
    } catch (error) {
        res.status(500).send(error)
    }
}