# ieeevis-tweets-mongodb

A dataset of tweets from the 2020 IEEE VIS Conference with queries for practicing MongoDB skills for CS 3200 Assignment 5.

By Alexander Nguyen

## Setup

Make sure MongoDB is running, then import the data:

```bash
mongoimport -h localhost:27017 -d ieeevisTweets -c tweet --file ieeevis2020Tweets.dump
```

Then install dependencies:

```bash
npm install
```

## Answers

You can find the answers in the [queries folder](./queries).

## Queries

### Query 1 – Tweets That Are Not Retweets or Replies

How many tweets are not retweets or replies?

### Query 2 – Top 10 Users by Followers

Return the top 10 screen_names by their number of followers.

### Query 3 – Most Tweeted At Person

Who is the person that got the most tweets?

### Query 4 – Top Retweeted Users

Who are the top 10 people that got more retweets in average, after tweeting more than 3 times?

### Query 5 – Separate Users Collection

Write the instructions that will separate the Users information into a different collection. Creates a user collection that contains all the unique users and a new Tweets_Only collection that doesn't embed the user information, but instead references it using the user id.
