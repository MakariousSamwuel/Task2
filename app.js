const { MongoClient, ObjectId } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function test() {
  try {
    await client.connect();
    console.log("Connected.........");

    const db = client.db("testDB");
    const collection = db.collection("users");
    await collection.deleteMany({});

    const user1 = await collection.insertOne({
      name: "Ahamed",
      age: 25,
      city: "cairo",
    });
    console.log("Inserted ID 1:", user1.insertedId);

    const user2 = await collection.insertOne({
      name: "Sara",
      age: 30,
      city: "alex",
    });
    console.log("Inserted ID 2:", user2.insertedId);

    const users = [
      { name: "user1", age: 27, city: "city1" },
      { name: "user2", age: 27, city: "city2" },
      { name: "user3", age: 27, city: "city3" },
      { name: "user4", age: 27, city: "city4" },
      { name: "user5", age: 27, city: "city5" },
      { name: "user6", age: 22, city: "city6" },
      { name: "user7", age: 24, city: "city7" },
      { name: "user8", age: 29, city: "city8" },
      { name: "user9", age: 31, city: "city9" },
      { name: "user10", age: 26, city: "city10" },
    ];

    const insertManyResult = await collection.insertMany(users);
    console.log("Inserted  count:", insertManyResult.insertedCount);

    const age27Users = await collection.find({ age: 27 }).toArray();
    console.log("Users age 27:", age27Users);

    const limitedUsers = await collection.find({ age: 27 }).limit(3).toArray();
    console.log("First 3 users with age 27:", limitedUsers);

    const foundUser = await collection.findOne({ _id: user1.insertedId });
    console.log("Found user by ID:", foundUser);

    const count = await collection.countDocuments({ age: 27 });
    console.log("Count of users with age 27:", count);

    const updateOneResult = await collection.updateOne(
      { _id: user1.insertedId },
      {
        $set: { name: "Ahmed ss" },
        $inc: { age: 1 },
      }
    );
    console.log("Modified count:", updateOneResult.modifiedCount);

    const updateManyResult = await collection.updateMany(
      {},
      { $inc: { age: 5 } }
    );
    console.log("Modified count:", updateManyResult.modifiedCount);

    const deleteOneResult = await collection.deleteOne({
      _id: user2.insertedId,
    });
    console.log("Deleted count:", deleteOneResult.deletedCount);

    const deleteManyResult = await collection.deleteMany({
      age: { $gt: 35 },
    });
    console.log("Deleted count:", deleteManyResult.deletedCount);

  } catch (err) {
    console.log(err);
  } 
}

test();