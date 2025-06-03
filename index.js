const express = require("express");
require("dotenv").config();
const cors = require("cors");
const port = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});



// const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.torqz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const RoadCollection = client
//   .db("Roads")
//   .collection("roads-collection");
// Create a MongoClient with a MongoClientOptions object to set the Stable API version


const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    const RoadCollection = client
  .db("Roads")
  .collection("roads-collection");
  // post event to db
  app.post("/roads", async (req, res) => {
  const road = req.body;
  const result = await RoadCollection.insertOne(road);

  console.log("result i s" , result)

  res.send(result);
});

  } finally {
    // Ensures that the client will close when you finish/error
 
  }
}
run().catch(console.dir);

    

    



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


