const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

async function main() {
    await client.connect();
    const db = client.db("ieeevisTweets");
    const tweets = db.collection("tweet");
    const users = db.collection("users");
    const tweetsOnly = db.collection("tweets_only");

    // Create users collection with unique users
    await tweets.aggregate([
        { $group: { _id: "$user.id", user: { $first: "$user" } } },
        { $replaceRoot: { newRoot: "$user" } },
        { $out: "users" }
    ]).toArray();

    // Create tweets_only collection without embedded user
    await tweets.aggregate([
        { $addFields: { user_id: "$user.id" } },
        { $unset: "user" },
        { $out: "tweets_only" }
    ]).toArray();

    console.log("Done");
    await client.close();
}
main();