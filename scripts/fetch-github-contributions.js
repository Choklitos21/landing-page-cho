import fs from 'fs';
import path from 'path';

const TOKEN = process.env.GITHUB_TOKEN;
const USER = 'Choklitos21';
const OUTPUT_PATH = path.resolve('src/data/github-contributions.json');

if (!TOKEN) {
  console.warn('[github-contributions] GITHUB_TOKEN not set — skipping fetch');
  process.exit(0);
}

const query = `
  query($user: String!) {
    user(login: $user) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

async function fetchContributions() {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables: { user: USER } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const { data, errors } = await res.json();
  if (errors) throw new Error(errors.map(e => e.message).join(', '));

  const calendar = data.user.contributionsCollection.contributionCalendar;
  const weeks = calendar.weeks.map(w => w.contributionDays.map(d => ({
    date: d.date,
    count: d.contributionCount,
  })));

  return {
    user: USER,
    totalContributions: calendar.totalContributions,
    weeks,
    fetchedAt: new Date().toISOString(),
  };
}

async function main() {
  try {
    const data = await fetchContributions();
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(data, null, 2));
    console.log(`[github-contributions] wrote ${OUTPUT_PATH} (${data.totalContributions} total)`);
  } catch (err) {
    console.error('[github-contributions] fetch failed:', err.message);
    process.exit(1);
  }
}

main();
