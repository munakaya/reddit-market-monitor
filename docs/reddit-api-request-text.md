# Reddit API request text

The app is a personal, non-commercial, read-only monitoring tool.

It helps me discover relevant public discussions on Reddit about technology, cryptocurrency, and US stocks, and then visit the original Reddit posts for context.

The app will not post, comment, vote, send messages, manipulate rankings, or interact with Redditors. It will only read public subreddit posts through the official Reddit API, preserve links back to the original Reddit posts, and respect Reddit API rate limits.

The purpose is to use Reddit responsibly instead of unauthenticated scraping.

## Detailed description

The app will authenticate with Reddit using OAuth credentials and a clear User-Agent.

It will periodically read public posts from selected subreddits related to technology, cryptocurrency, and US stocks. The app will collect only basic public post metadata such as title, subreddit, permalink, created time, score, and comment count.

Example workflow:

1. The script requests recent or hot posts from selected public subreddits.
2. It filters posts by keywords related to technology, AI, semiconductors, cryptocurrency, and US stock market topics.
3. It prints a short result and the original Reddit permalink in a private local workflow.
4. When I want to read more, I open the original Reddit post directly on Reddit.

The app will not create posts, create comments, vote, send private messages, moderate communities, collect private user data, collect deleted content, bypass Reddit limits, redistribute Reddit content as a public dataset, or train AI models on Reddit data.
