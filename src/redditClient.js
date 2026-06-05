const TOKEN_URL = 'https://www.reddit.com/api/v1/access_token';
const API_BASE_URL = 'https://oauth.reddit.com';

function basicAuth(clientId, clientSecret) {
  return Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
}

export async function getAccessToken({ clientId, clientSecret, userAgent }) {
  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth(clientId, clientSecret)}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': userAgent
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' })
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Failed to get Reddit access token: ${response.status} ${body}`);
  }

  const data = await response.json();
  if (!data.access_token) {
    throw new Error('Reddit token response did not include access_token.');
  }

  return data.access_token;
}

export async function fetchSubredditPosts({ accessToken, userAgent, subreddit, limit }) {
  const url = `${API_BASE_URL}/r/${encodeURIComponent(subreddit)}/hot?limit=${limit}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'User-Agent': userAgent
    }
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Failed to fetch r/${subreddit}: ${response.status} ${body}`);
  }

  const data = await response.json();
  const children = data?.data?.children ?? [];

  return children.map((item) => {
    const post = item.data;
    return {
      subreddit: post.subreddit,
      title: post.title,
      permalink: `https://www.reddit.com${post.permalink}`,
      created_utc: post.created_utc,
      score: post.score,
      comment_count: post.num_comments
    };
  });
}
