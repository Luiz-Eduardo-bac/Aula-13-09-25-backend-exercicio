import db from "../config/db.js"

export const index = async () => {
    let [results] = await db.query("SELECT * FROM products")
    return results
}

