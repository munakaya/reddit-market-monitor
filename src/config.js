import 'dotenv/config';

function requiredEnv(name) {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`${name} is required. Copy .env.example to .env and fill it in.`);
  }
  return value.trim();
}

function splitCsv(value, fallback) {
  const raw = value && value.trim() !== '' ? value : fallback;
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function readInteger(name, fallback, min, max) {
  const raw = process.env[name];
  const value = raw ? Number.parseInt(raw, 10) : fallback;
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${name} must be an integer between ${min} and ${max}.`);
  }
  return value;
}

export const config = {
  clientId: requiredEnv('REDDIT_CLIENT_ID'),
  clientSecret: requiredEnv('REDDIT_CLIENT_SECRET'),
  userAgent: requiredEnv('REDDIT_USER_AGENT'),
  subreddits: splitCsv(process.env.REDDIT_SUBREDDITS, 'technology,CryptoCurrency,stocks,investing'),
  keywords: splitCsv(
    process.env.REDDIT_KEYWORDS,
    'AI,GPU,NVIDIA,AMD,semiconductor,HBM,memory,Bitcoin,crypto,stock market'
  ),
  postLimit: readInteger('REDDIT_POST_LIMIT', 10, 1, 25)
};
