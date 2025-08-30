import db from "../config/db.js"

export const index = async () => {
    let [results] = await db.query("SELECT * FROM products")
    return results
}

export const show = async (id) => {
    let [results] = await db.query("SELECT * FROM products WHERE id = ?",[id])
    return results
}

export const create = async (name,value,size) => {
    let [results] = await db.query("INSERT INTO products(name,value,size) VALUES(?,?,?)",[name,value,size])
    return results
}

