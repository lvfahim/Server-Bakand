const express = require('express')
const app = express()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors')
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
    res.send('Hello World!')
})
// Smart-Probuct
// 0YodAXU96pBllaxn
const uri = "mongodb+srv://Smart-Probuct:0YodAXU96pBllaxn@lvfahimnuman.wnfazhs.mongodb.net/?appName=LvFahimNuman";
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});
async function run() {
    try {
        await client.connect();
        const smartDB=client.db('Smart-DB')
        const porbuctCollection = smartDB.collection('product')
        app.get('/product', async (req,res)=>{
            const cursor=porbuctCollection.find();
            const result= await cursor.toArray();
            res.send(result)
        })
        app.get('/product/:id', async (req,res)=>{
            const id=req.params.id;
            const qurey={_id: new ObjectId(id)}
            const result= await porbuctCollection.findOne(qurey)
            res.send(result)
        })
        app.post('/product' , async(req,res)=>{
            const newPorduct = req.body;
            const result =await porbuctCollection.insertOne(newPorduct)
            res.send(result)
        })
        app.patch('/product/:id', async (req,res)=>{
            const id=req.params.id
            const updateData=req.body
            const qurey={_id: new ObjectId(id)}
            const update={
                $set:{
                    name:updateData.name,
                    prize:updateData.prize
                }
            }
            const result = await porbuctCollection.updateOne(qurey,update)
            res.send(result)
        })
        app.delete('/product/:id',async(req,res)=>{
            const id=req.params.id;
            const qurey = { _id : new ObjectId(id)}
            const result = await porbuctCollection.deleteOne(qurey)
            res.send(result)
        })
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // await client.close();
    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})