const express=require("express");
const app=express();
app.use(express.json());

const products=[ { id:1, name:"Bottle", price:200 },
    { id:2, name:"Bag", price:500 },
    { id:3, name:"Pen", price:50 }
]

app.get("/products",(req,res)=>{
    res.json(products);
})
app.post("/cart",(req,res)=>{
    const { productId, quantity } = req.body;
    const product=products.find((p)=>{
        return p.id===productId
    })
    if(!product){
        return res.status(404).json({
            error:"Product not found" });
    }
    const total=product.price*quantity;
    res.json({
        productId, quantity, total
    });
})

app.listen(3000,()=>{
    console.log("server run in http://localhost:3000");
})
