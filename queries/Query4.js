const { MongoClient } = require("mongodb");
const client = new MongoClient("mongodb://localhost:27017");

async function main() {
    await client.connect();
    const col = client.db("ieeevisTweets").collection("tweet");

    const results = await col.aggregate([
        { $group: { _id: "$user.screen_name", avgRetweets: { $avg: "$retweet_count" }, tweetCount: { $sum: 1 } } },
        { $match: { tweetCount: { $gt: 3 } } },
        { $sort: { avgRetweets: -1 } },
        { $limit: 10 }
    ]).toArray();
    
    console.log(results);
    await client.close();
}
main();