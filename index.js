const express = require('express')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://finease-db:ePP1AUxX9sWRCq2Y@simple-crud-01.0malshj.mongodb.net/?appName=Simple-CRUD-01";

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
    await client.connect();

    const db = client.db('Finease-db');
    const transactionsCollection = db.collection('transactions');

    app.get('/transactions', async (req, res) => {
      const result = await transactionsCollection.find().toArray();
      res.send(result)
    })


    app.post('/transactions', async (req, res) => {
      const data = req.body;
      console.log(data);
      const result = await transactionsCollection.insertOne(data);
      res.send({
        success : true,
        result
      })
    })

    app.get("/transactions/:id", async (req, res) => {
      const {id} = req.params;
      
      const result = await transactionsCollection.findOne({_id: new ObjectId(id)});

      res.send ({
        success: true,
        result
      })
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello my World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
