import * as productRepository from "../repositories/productRepository.js"


export const index = async () => {
    return await productRepository.index()
}

export const show = async (id) => {
    return await productRepository.show(id)
}

export const create = async (name,value,size) => {
    return await productRepository.create(name,value,size)
}