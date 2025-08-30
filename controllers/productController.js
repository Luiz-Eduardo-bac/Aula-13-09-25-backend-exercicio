import * as productService from "../services/productService.js"

export const index = async (req,res ) => {
    try {
        const usuarios = await productService.index()
        res.status(200).send(usuarios)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const show = async (req,res ) => {
    try {
        let {id} = req.params
        const usuarios = await productService.show(id)
        res.status(200).send(usuarios)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const create = async (req,res ) => {
    try {
        let {name,value,size} = req.body
        const usuarios = await productService.create(name,value,size)
        res.status(200).send("Produto cadastrado com sucesso")
    } catch (error) {
        res.status(500).send(error)
    }
}