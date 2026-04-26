export const BEFORE_AFTER = {
  'senior-code-review': {
    prompt: 'Review this function for issues',
    before: {
      label: 'Without skill',
      output: `The function looks good overall. Here are a few suggestions:

- You might want to add some error handling
- Consider using more descriptive variable names
- The logic seems fine but could be optimized

Hope this helps! Let me know if you have any questions.`,
    },
    after: {
      label: 'With Senior Code Review skill',
      output: `## Critical Issues

**1. SQL Injection (Line 14)** — \`query = f"SELECT * FROM users WHERE id = {user_id}"\`
→ Use parameterized queries: \`cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))\`

**2. Missing null check (Line 8)** — \`user.email.lower()\` will throw AttributeError if email is None
→ Add guard: \`if user.email:\` before access

## Performance

**3. N+1 query (Line 22-25)** — Loading permissions inside a loop. Move to a single JOIN or batch query. Current approach will make 1 + N database calls where N = user count.

## Style
- Rename \`d\` → \`user_data\` (Line 6)
- Extract magic number \`86400\` → \`SECONDS_PER_DAY\` constant`,
    },
  },
  'blog-post-writer': {
    prompt: 'Write an intro paragraph about remote work productivity',
    before: {
      label: 'Without skill',
      output: `In today's fast-paced world, remote work has become increasingly important. Many companies are now embracing this new way of working, and it's important to note that productivity can be maintained even when working from home. In this article, we'll delve into the various strategies that can help you stay productive while working remotely.`,
    },
    after: {
      label: 'With Blog Post Writer skill',
      output: `My team shipped more code in March than any month in company history. Everyone worked from home. No one commuted. No one sat in a meeting that could've been a Slack message. That's not a coincidence — it's what happens when you stop optimizing for presence and start optimizing for output. Here's the system we used, and the three rules that made it work.`,
    },
  },
  'pitch-deck-builder': {
    prompt: 'Help me write the problem slide for my food delivery startup',
    before: {
      label: 'Without skill',
      output: `Problem: The food delivery market faces several challenges. Customers often experience long wait times, cold food, and high delivery fees. Restaurants struggle with managing multiple delivery platforms. There is a need for a better solution that addresses these pain points.`,
    },
    after: {
      label: 'With Pitch Deck Builder skill',
      output: `**72% of food orders arrive cold.**

The average delivery takes 47 minutes. The customer paid $8.50 in fees. The restaurant kept 70% of the order value. The driver earned $4.20.

Everyone loses.

DoorDash, Uber Eats, and Grubhub optimized for volume, not quality. They batch orders to minimize driver cost — which maximizes customer disappointment.

**$28B spent on delivery last year. Customer satisfaction: 34%.**

The market is massive and deeply broken.`,
    },
  },
  'meeting-notes': {
    prompt: 'Summarize this 45-minute product meeting transcript',
    before: {
      label: 'Without skill',
      output: `The team discussed various topics related to the product roadmap. Key points included the upcoming feature release, bug fixes that need to be addressed, and some design considerations. The team agreed to follow up on several items. Overall, it was a productive meeting with good discussion from all participants.`,
    },
    after: {
      label: 'With Meeting Notes skill',
      output: `## Product Sync — April 15 (45 min)

**Decisions made:**
- Ship auth redesign by April 22 (Sarah owns)
- Kill the notification bell experiment — engagement dropped 12%
- Hire one more frontend eng — posting by Friday (Mike drafting JD)

**Action items:**
| Who | What | Due |
|-----|------|-----|
| Sarah | Auth redesign final PR | Apr 20 |
| James | Deprecation notice to API consumers | Apr 17 |
| Mike | Frontend eng job description | Apr 18 |

**Open questions:**
- Do we support Safari 15? (James checking analytics)
- Pricing tier change — waiting on legal review

**Parked:** Mobile app redesign pushed to Q3`,
    },
  },
  'sql-optimizer': {
    prompt: 'Optimize this slow query on our orders table',
    before: {
      label: 'Without skill',
      output: `Here are some suggestions to optimize your query:
- Add an index on the columns you're filtering by
- Consider using EXPLAIN to analyze the query plan
- You might want to look at your JOIN conditions
- Pagination could help if you're returning many rows`,
    },
    after: {
      label: 'With SQL Optimizer skill',
      output: `**Problem:** Full table scan on \`orders\` (2.3M rows), nested loop join on \`order_items\`.

**Root cause:** Missing composite index on \`(customer_id, created_at)\` + \`SELECT *\` pulling 47 columns when you use 4.

**Fix (in order of impact):**

\`\`\`sql
-- 1. Composite index (biggest win: ~40x faster)
CREATE INDEX idx_orders_cust_date
ON orders(customer_id, created_at DESC)
INCLUDE (total, status);

-- 2. Select only needed columns
SELECT o.id, o.total, o.status, o.created_at
FROM orders o ...

-- 3. Replace subquery with JOIN
-- Before: WHERE customer_id IN (SELECT id FROM customers WHERE...)
-- After:  INNER JOIN customers c ON c.id = o.customer_id WHERE c...
\`\`\`

**Expected improvement:** 2,400ms → ~60ms based on row count and selectivity.`,
    },
  },
};
