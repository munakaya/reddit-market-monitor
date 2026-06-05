import { config } from './config.js';
import { fetchSubredditPosts, getAccessToken } from './redditClient.js';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function matchesKeywords(post, keywords) {
  const title = post.title.toLowerCase();
  return keywords.some((keyword) => title.includes(keyword.toLowerCase()));
}

async function main() {
  const accessToken = await getAccessToken(config);
  const results = [];

  for (const subreddit of config.subreddits) {
    const posts = await fetchSubredditPosts({
      accessToken,
      userAgent: config.userAgent,
      subreddit,
      limit: config.postLimit
    });

    const matchedPosts = posts.filter((post) => matchesKeywords(post, config.keywords));
    results.push(...matchedPosts);

    // Simple delay to avoid rapid repeated requests.
    await sleep(1200);
  }

  console.log(
    JSON.stringify(
      {
        app: 'reddit-market-monitor',
        mode: 'read-only',
        collected_fields: ['subreddit', 'title', 'permalink', 'created_utc', 'score', 'comment_count'],
        post_count: results.length,
        posts: results
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
