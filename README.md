# reddit-market-monitor

Personal, non-commercial, read-only Reddit monitoring script.

This project uses the official Reddit API to read public posts from selected public subreddits. It is intended for private market and news monitoring around technology, cryptocurrency, and US stock discussions.

## Purpose

The app helps the owner discover relevant public Reddit discussions and open the original Reddit posts for context.

It is designed to avoid unauthenticated scraping and to use OAuth credentials with a clear User-Agent.

## What this app does

- Reads public posts from selected subreddits.
- Filters posts by configured keywords.
- Prints a small JSON result to the local console.
- Keeps links back to the original Reddit posts.
- Uses only basic public post metadata.

Collected fields:

- subreddit
- title
- original Reddit permalink
- created time
- score
- comment count

## What this app does not do

This app does not:

- create posts
- create comments
- vote
- send private messages
- moderate communities
- collect private user data
- collect deleted content
- bypass Reddit limits
- redistribute Reddit content as a public dataset
- train AI models on Reddit data

## Why this is not built on Devvit

This use case is an external personal monitoring script that runs outside Reddit.

It periodically reads public posts from selected subreddits and combines them with other non-Reddit market and news sources in a private local workflow.

Devvit is mainly for apps and experiences that run on Reddit. This project does not need to create an interactive Reddit experience, custom subreddit UI, game, or moderation tool. It only needs read-only access to public Reddit posts from an external script.

## Example subreddits

- r/technology
- r/CryptoCurrency
- r/stocks
- r/investing

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

```env
REDDIT_CLIENT_ID=replace_with_client_id
REDDIT_CLIENT_SECRET=replace_with_client_secret
REDDIT_USER_AGENT=script:reddit-market-monitor:v1.0.0 by u/your_reddit_username
REDDIT_SUBREDDITS=technology,CryptoCurrency,stocks,investing
REDDIT_KEYWORDS=AI,GPU,NVIDIA,AMD,semiconductor,HBM,memory,Bitcoin,crypto,stock market
REDDIT_POST_LIMIT=10
```

Run:

```bash
npm start
```

## Notes

Do not commit real OAuth credentials. The `.env` file is intentionally ignored by Git.

This repository is only a simple source-code reference for a read-only Reddit API use case.
