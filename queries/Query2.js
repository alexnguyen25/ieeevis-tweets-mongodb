const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

async function main() {
  await client.connect();
  const col = client.db("ieeevisTweets").collection("tweet");

  const results = await col.aggregate([
    { $sort: { "user.followers_count": -1 } },
    { $limit: 10 }
  ]).toArray();

  console.log(results.map(r => r.user.screen_name));
  await client.close();
}
main();