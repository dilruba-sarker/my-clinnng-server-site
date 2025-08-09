const express = require("express");
const jwt = require('jsonwebtoken');
require("dotenv").config();
const cors = require("cors");
const port = process.env.PORT || 3000;
const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'https://b-11-assignment-11-client.web.app'],
  credentials: true,
}));
app.use(express.json());
const varifyToken=(req,res,next)=>{
   const token=req?.headers?.authorization.split(' ')[1]
  
  if(!token) return res.status(401).send({message:"Unauthorised Access !"})
    jwt.verify(token,process.env.JWT_SECRET_KEY,(err,decoded)=>{
  if(err){
   
    return res.status(401).send({message:"Unauthorised Access !"})
  }
req.tokenEmail=decoded.email
next()
})

}

app.get("/", (req, res) => {
  res.send("Hello World!");
});





const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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
    // await client.connect();
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");

    const RoadCollection = client
  .db("Roads")
  .collection("roads-collection");
    const EventsCollection = client
  .db("Roads")
  .collection("Events-Collection");

  // generate token
  app.post("/jwt", (req,res)=>{
const user={email:req.body.email}
console.log(user);
// create a token
const token = jwt.sign(user, process.env.JWT_SECRET_KEY, { expiresIn: '7d' });
res.send({token:token,message:'JWT Created Successfully !'})

  })
  // post event to db


app.post("/roads",varifyToken, async (req, res) => {
  const road = req.body;

  //  Convert date string to Date object before saving
  if (road.date) {
    road.date = new Date(road.date)
  }

  const result = await RoadCollection.insertOne(road);
  res.send(result);

});

app.post("/events",varifyToken,async(req,res)=>{
  const event =req.body
  if(event.date){
   
    event.date = new Date(event.date)
  }
  
   
  const result = await EventsCollection.insertOne(event);
  console.log(result);
  res.send(result);
})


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
    const today = new Date()
    

    query.date = { $gte: today };

    
console.log("query is", query);
    // const result = await RoadCollection.find(query).toArray();
    const result = await RoadCollection.find(query).sort({ date: 1 }).toArray();
    res.send(result);
    console.log("today",result);
  } catch (err) {
    console.error("Error fetching roads:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// get single data
app.get("/roads/:id",async(req,res)=>{
  const id=req.params.id
  const newId={_id:new ObjectId(id)}

  
  const result =await RoadCollection.findOne(newId)
  res.send(result)
})

app.get('/my-roads',varifyToken,async(req,res)=>{
   const decodedEmail=req.tokenEmail
   const email=req.query.email
   if(decodedEmail!== email){
return res.status(403).send({message:"Forbidden Access !"})
}
   const query={email}
   const result =await RoadCollection.find(query).toArray()
   res.send(result)
})
app.get("/events",varifyToken, async(req,res)=>{

  const decodedEmail=req.tokenEmail
  const email=req.query.email
  console.log("deEmial",decodedEmail);
  console.log('email',email);
if(decodedEmail!== email){
return res.status(403).send({message:"Forbidden Access !"})
}
  const query={
applicant:email}
  const result =await EventsCollection.find(query).sort({ date: 1 }).toArray()
  res.send(result)
})


app.patch("/roads/:id",async(req,res)=>{
  const id=req.params.id;
  const filter={_id:new ObjectId(id)}
  const options={upsert:true}
  const body=req.body;
  console.log(body);
  // convert the string date to real date
  // body.date === "2025-06-28"   This is just a string
  // new Date("2025-06-28")   becomes: Date object like Sat Jun 28 2025

  body.date=new Date(body.date)
  const updateDoc={
    $set:{
      ...body
    }
  }
  const result=await RoadCollection.updateOne(filter,updateDoc,options)
  res.send(result)
})
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

// get data by email for joined events


run().catch(console.dir);

    

    



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


// USER_DB=road-cleaning
// USER_PASS=8WBHIbwaUylbodeW
// JWT_SECRET_KEY=9a0b0cfcd0d0e6a9d9f99a8be8e1ad8b5c29dfcab798bcf49911b44a8d1123e77dcbbafc5ed66f5a4fc35f22891c6c8dc2f384c1e5f63a3e185ab8a4f3547e1e
