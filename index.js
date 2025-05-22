require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.pn4qknt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();
        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");

        const groupCollection = client.db("hobbyDB").collection("groups");

        app.post('/groups', async (req, res) => {
            const groupInfo = req.body;
            const result = await groupCollection.insertOne(groupInfo);
            res.send(result)
        })

        app.get('/my-groups/:email', async (req, res) => {
            const email = req.params.email;
            const query = { "user-email": email };
            const result = await groupCollection.find(query).toArray();
            res.send(result);
        });


        app.get('/groups', async (req, res) => {
            const result = await groupCollection.find().toArray();
            res.send(result)
        })

        app.get('/groups/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await groupCollection.findOne(query);
            res.send(result)
        })

        app.delete('/groups/:id' , async (req ,res) => {
            const id = req.params.id;
            const query = {_id : new ObjectId(id)};
            const result = await groupCollection.deleteOne(query);
            res.send(result)
        })

        app.put('/groups/:id' , async(req, res) => {
            const id = req.params.id;
            const query = {_id : new ObjectId(id)};
            const updatedData = req.body;
            const updatedDoc  = {
                $set: updatedData
            }
            const result = await groupCollection.updateOne(query , updatedDoc)
            res.send(result);
        })

    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);



app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})