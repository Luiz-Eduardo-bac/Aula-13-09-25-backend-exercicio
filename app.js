import express from "express"
import bodyParser from "body-parser"
import productRoutes from "./routes/productRoutes.js"
import generoRoutes from "./routes/generoRoutes.js"
const app = express()
const PORT = 3000

app.use(bodyParser.json())
app.use(productRoutes)
app.use(generoRoutes)

// app.get("/produtos", async(req,res) => {
//     try {
//         let [results] = await db.query("SELECT * FROM products")
//         res.status(200).send(results)

//     } catch (error) {
//         res.status(500).send(error)
//     }
// })

// app.get("/produtos/:id", async(req,res) => {
//     try {
//         let {id} = req.params
//         let [results] = await db.query("SELECT * FROM products WHERE id = ?",[id])
//         res.status(200).send(results)

//     } catch (error) {
//         res.status(500).send(error)
//     }
// })

// app.post("/produtos", async(req,res) => {
//     try {
//         let {name,value,size} = req.body
//         let product = await db.query("INSERT INTO products(name,value,size) VALUES(?,?,?)",[name,value,size])
//         res.status(201).send("Produto cadastrado com sucesso")
//     } catch (error) {
//         res.status(500).send(error)
//     }
// })

// app.delete("/produtos/:id", async(req,res) => {
//     try {
//         let {id} = req.params
//         let [results] = await db.query("DELETE FROM  products WHERE id = ?",[id])
//         res.status(204).send("Produto deletado com sucesso")

//     } catch (error) {
//         res.status(500).send(error)
//     }
// })

// app.put("/produtos/:id", async(req,res) => {
//     try {
//         let {id} = req.params
//         let {name,value,size} = req.body
//         let product = await db.query("UPDATE products SET name = ?, value =? , size = ? WHERE id = ?",[name,value,size,id])
//         res.status(200).send("Produto Atualizado com sucesso")
//     } catch (error) {
//         res.status(500).send(error)
//     }
// })

// db.getConnection((err) => {
//     if(err) {
//         console.log("Erro ao conectar no banco")
//         return
//     }
//     console.log("Conexão efetuada com banco")
// })

app.listen(PORT, () => {
    console.log(`Aplicação rodando na porta: ${PORT}`)
})
