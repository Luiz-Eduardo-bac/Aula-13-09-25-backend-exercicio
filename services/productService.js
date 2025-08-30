import * as productRepository from "../repositories/productRepository.js"


export const index = async () => {
    return await productRepository.index()
}

