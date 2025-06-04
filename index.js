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
//   app.post("/roads", async (req, res) => {
//   const road = req.body;
//   const result = await RoadCollection.insertOne(road);

 

//   res.send(result);
// });

app.post("/roads", async (req, res) => {
  const road = req.body;

  //  Convert date string to Date object before saving
  if (road.date) {
    road.date = new Date(road.date);
  }

  const result = await RoadCollection.insertOne(road);
  res.send(result);
});


// app.get("/roads", async (req, res) => {
//   try {
//     const { type, search } = req.query;
//     const query = {};

//     if (type && type !== "All") {
//       query.type = type;
//     }

//     if (search) {
//       query.title = { $regex: search, $options: "i" }; // case-insensitive search
//     }

//     // ✅ Filter only upcoming events (today or later)
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     query.date = { $gte: today };

   

//     const result = await RoadCollection.find(query).toArray();
//     res.send(result);
//   } catch (err) {
//     console.error("Error fetching roads:", err);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });


app.get("/roads", async (req, res) => {
  try {
    const { type, search } = req.query;
    const query = {};

    // Filter by type if provided
    if (type && type !== "All") {
      query.type = type;
    }

    // Filter by search keyword if provided
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // ✅ Normalize today's date to midnight
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    query.date = { $gte: today };

    

    const result = await RoadCollection.find(query).toArray();
    res.send(result);
  } catch (err) {
    console.error("Error fetching roads:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}


run().catch(console.dir);

    

    



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


