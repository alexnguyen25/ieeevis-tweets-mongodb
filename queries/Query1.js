const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

async function main() {
    await client.connect();
    const col = client.db("ieeevisTweets").collection("tweet");
    
    const count = await col.countDocuments({ retweeted_status: { $exists: false }, in_reply_to_status_id: null });
    console.log(count);
    await client.close();
}
main();