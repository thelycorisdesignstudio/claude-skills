export const WRITING_SKILLS = [
  { id: 'blog-writing', name: 'Blog Writing', category: 'writing', description: 'Write engaging, SEO-friendly blog posts that inform readers and drive organic traffic.', tags: ['blogging', 'content', 'seo', 'articles'], downloads: 7230, badge: 'popular', date: '2026-01-08', content: `---
name: Blog Writing
trigger: When asked to write, outline, or improve a blog post
version: 1.0.0
---

# Blog Writing

## Purpose
Craft compelling blog posts that balance reader value with search engine visibility, turning organic traffic into engaged audiences. Every post should teach something, solve a problem, or shift a perspective while following proven content structures. Great blog writing meets readers where they are and gives them a reason to stay, subscribe, and return.

## When to Trigger
- When asked to write, outline, or improve a blog post for any platform
- When creating SEO-driven content meant to rank for specific keywords
- When repurposing existing content (talks, newsletters, threads) into blog format
- When building a content hub or pillar page strategy

## Context Gathering
Before starting, check:
- What is the target keyword or search intent for this post?
- Who is the intended reader and what is their expertise level?
- What is the desired word count and publishing platform (WordPress, Medium, Ghost, etc.)?
- Are there brand voice guidelines, style guides, or existing posts to match?

## Core Rules

1. **Lead with a hook.** Open with a surprising stat, bold claim, relatable pain point, or provocative question. The first 2 sentences determine whether anyone reads sentence 3 -- and search engines weigh early engagement signals.
2. **Use the inverted pyramid.** Put the most valuable insight early. Assume the reader will leave at any paragraph and front-load accordingly. This also helps featured snippet capture in search results.
3. **Structure with scannable subheadings.** Use H2/H3 headers every 200-300 words. Each header should be meaningful enough to convey the section's value on its own, and should incorporate secondary keywords naturally.
4. **Write at an 8th-grade reading level.** Short sentences, active voice, concrete nouns, strong verbs. Eliminate jargon unless the audience expects it. Tools like Hemingway Editor can validate readability scores.
5. **Optimize for search without sacrificing readability.** Place the primary keyword in the title, first 100 words, one H2, and meta description. Use semantic variations throughout the body rather than repeating the exact phrase.
6. **Include internal and external links.** Link to 2-3 related internal pages to build site authority and guide the reader journey. Link to 1-2 authoritative external sources to boost credibility and trust signals.
7. **Add visual break points.** Use images, pull quotes, bulleted lists, or callout boxes every 300-400 words. Visual variety reduces bounce rate and improves time-on-page metrics.
8. **Write a meta description that sells the click.** Keep it under 155 characters, include the primary keyword, and frame it as a benefit or curiosity gap. The meta description is your ad copy in search results.
9. **Close with a clear next step.** End with a CTA, a question for comments, a related resource, or an actionable takeaway the reader can apply immediately. A strong close reduces exit rate.
10. **Repurpose-proof the structure.** Write sections that can stand alone as social media posts, newsletter snippets, or slide content. Modular blog posts multiply your content ROI.

## Output Format
Title (H1), meta description (under 155 chars), body with H2/H3 structure, internal/external link suggestions, image placement notes, and a concluding CTA. Include estimated word count and primary/secondary keyword targets.

## Examples

### Example 1: SaaS Marketing Blog Post
**Prompt:** "Write a blog post about reducing customer churn for B2B SaaS companies."
Open with a stat like "The average SaaS company loses 5-7% of customers monthly, costing $1.6M annually for a $25M ARR business." Structure around 3-5 actionable strategies with subheadings, each supported by data or mini case studies. Close with a CTA to download a churn reduction checklist.

## Advanced Techniques
- **Content upgrade insertion** -- Embed a downloadable resource mid-post (checklist, template, cheat sheet) to capture emails from engaged readers
- **Skyscraper technique** -- Find the top-ranking post for your keyword, then create something demonstrably more comprehensive, current, and useful
- **Bucket brigades** -- Use transitional phrases like "Here's the thing:" or "But it gets better:" to maintain reading momentum through long posts
- **FAQ schema injection** -- Add a FAQ section at the end using common "People Also Ask" queries to capture additional SERP real estate

## Common Mistakes
- Burying the key insight below 300 words, causing readers to bounce before reaching value
- Writing filler introductions that restate the title instead of earning attention
- Creating walls of text without subheadings, images, or visual cues that aid scanning
- Keyword stuffing that reads unnaturally and triggers search engine penalties
- Publishing without a meta description, letting Google auto-generate a poor one
` },
  { id: 'newsletter-writing', name: 'Newsletter Writing', category: 'writing', description: 'Create email newsletters that subscribers actually open, read, and click through consistently.', tags: ['email', 'newsletter', 'engagement', 'content'], downloads: 4810, badge: 'popular', date: '2026-01-12', content: `---
name: Newsletter Writing
trigger: When asked to write or improve an email newsletter
version: 1.0.0
---

# Newsletter Writing

## Purpose
Write newsletters that build trust, deliver consistent value, and maintain high open and click-through rates over time. Each edition should feel like a message from a knowledgeable friend, not a corporate broadcast. A well-crafted newsletter is one of the highest-ROI content channels because it reaches an owned audience directly in their inbox.

## When to Trigger
- When asked to write or improve an email newsletter edition
- When creating a recurring newsletter format or template
- When optimizing an existing newsletter for better engagement metrics
- When launching a new newsletter publication from scratch

## Context Gathering
Before starting, check:
- What is the newsletter's value proposition and target audience?
- What is the current send cadence and average open/click rate?
- What email platform is being used (Mailchimp, ConvertKit, Beehiiv, Substack)?
- Is there an existing voice or template to match, or is this a new format?

## Core Rules

1. **Nail the subject line.** Keep it under 50 characters, use curiosity or specificity, avoid spam trigger words. A/B test when possible -- the subject line determines whether the email gets opened at all.
2. **Write killer preview text.** The preview text (preheader) is your second chance to earn the open. Use it to complement the subject line, not repeat it. Keep it under 90 characters.
3. **One primary CTA per email.** Multiple calls-to-action dilute attention and reduce click rates. Decide the single most important action and make everything point toward it.
4. **Write for scanners first.** Use bold text for key phrases, short paragraphs (2-3 sentences), and bullet lists. Most readers skim before deciding to read in full.
5. **Establish a consistent voice and cadence.** Readers subscribe for personality as much as information. Maintain the same tone, structure, and send schedule every issue to build habit.
6. **Deliver value before asking.** Follow the 80/20 rule -- 80% useful content, 20% promotional. Subscribers stay when they consistently learn something worth their time.
7. **Optimize for mobile rendering.** Over 60% of emails are opened on mobile devices. Use single-column layouts, large tap targets for links, and test rendering across clients.
8. **Personalize beyond the first name.** Segment content blocks by subscriber interest, engagement level, or signup source. Dynamic content makes each reader feel like the newsletter was written for them.
9. **Include a feedback mechanism.** Add a one-click rating (thumbs up/down, emoji scale) or a reply prompt. Reader feedback improves content and boosts deliverability through reply signals.
10. **Test send timing.** Experiment with different days and times to find when your audience engages most. Tuesday-Thursday mornings typically perform well, but your audience may differ.

## Output Format
Subject line, preview text (under 90 chars), greeting, body sections with clear headers, primary CTA button text, secondary links, feedback prompt, and sign-off. Include notes on personalization tokens and segmentation recommendations.

## Examples

### Example 1: Weekly SaaS Newsletter
**Prompt:** "Write this week's edition of our product marketing newsletter for SaaS founders."
Open with a 2-sentence personal observation about a SaaS trend. Feature one deep-dive insight (300 words), one curated resource with commentary, and one tactical tip. Close with a single CTA to a new guide, plus a reply prompt asking readers what topic they want covered next week.

## Advanced Techniques
- **The curiosity loop** -- End each section with a teaser for the next section to keep readers scrolling through the entire email
- **Referral program integration** -- Add a "share with a friend" incentive with unique referral links to grow the list organically
- **Engagement-based send frequency** -- Send more frequently to highly engaged subscribers and less to inactive ones to protect deliverability
- **Content atomization** -- Break one newsletter into multiple social media posts, turning each edition into a week of platform content

## Common Mistakes
- Sending without a clear reason the reader should care about this specific edition
- Using clickbait subject lines that erode trust and increase unsubscribe rates over time
- Including more than 3 distinct topics in a single send, diluting focus and engagement
- Neglecting to test emails across email clients (Gmail, Outlook, Apple Mail) before sending
- Ignoring unsubscribe rate trends as an early warning signal of content-audience mismatch
` },
  { id: 'social-media-captions', name: 'Social Media Captions', category: 'writing', description: 'Write scroll-stopping social media captions optimized for each platform and audience.', tags: ['social-media', 'captions', 'engagement', 'copywriting'], downloads: 6540, badge: 'popular', date: '2026-01-15', content: `---
name: Social Media Captions
trigger: When asked to write captions for social media posts
version: 1.0.0
---

# Social Media Captions

## Purpose
Create platform-native captions that stop the scroll, spark engagement, and communicate a message within each platform's unique constraints and culture. Adapt voice, format, and length to where the content lives because what works on LinkedIn fails on TikTok. Great social captions feel native to the feed, not like marketing copy pasted across platforms.

## When to Trigger
- When asked to write captions for social media posts on any platform
- When adapting a single message for multiple social channels
- When optimizing underperforming social content for better engagement
- When creating a batch of captions for a content calendar

## Context Gathering
Before starting, check:
- Which platform(s) is this caption for (Instagram, LinkedIn, Twitter/X, TikTok, Facebook)?
- What is the accompanying visual or video content?
- What is the brand voice and target audience demographic?
- What is the goal of the post (engagement, traffic, awareness, conversion)?

## Core Rules

1. **Front-load the hook.** The first line appears before the "more" truncation on every platform. Make it a question, bold statement, or pattern interrupt that earns the expand-click -- everything after the fold is invisible without it.
2. **Match platform conventions.** Instagram: storytelling + hashtags. Twitter/X: punchy + threadable. LinkedIn: professional insight + line breaks. TikTok: conversational + trending sounds context. Each platform has its own culture.
3. **Use line breaks strategically.** White space increases readability on mobile. One idea per line. Use the double-line-break trick on Instagram and LinkedIn for dramatic pacing and visual breathing room.
4. **Write for the visual context.** The caption should complement the image or video, not describe it. If the visual shows the product, the caption should convey the feeling or benefit, not narrate what the viewer can already see.
5. **End with engagement drivers.** Ask a question, invite a tag, prompt a save, or request a share. Tell the audience exactly what to do next -- posts with explicit CTAs get 2-3x more engagement.
6. **Hashtag with intent.** Use 3-5 relevant hashtags on Instagram (mix niche + broad), 1-2 on LinkedIn, 0-1 on Twitter/X. Never let hashtags overwhelm the message or appear desperate for reach.
7. **Respect character limits.** Instagram: 2,200 chars (but front-load for the 125-char preview). Twitter/X: 280 chars. LinkedIn: 3,000 chars (first 210 visible). TikTok: 4,000 chars. Write within the constraint, not against it.
8. **Use emojis as design elements.** Emojis serve as visual anchors, bullet points, and tone indicators on social media. Use them deliberately to break up text and add personality -- but avoid emoji walls that feel juvenile.
9. **Time your language.** Reference current events, seasons, trends, or cultural moments when appropriate. Timely captions feel relevant; evergreen captions feel safe but forgettable.
10. **Write multiple variations.** Produce 2-3 caption options per post so the team can choose or A/B test. Different hooks and angles reveal what resonates with the specific audience.

## Output Format
Hook line, body text, CTA, and hashtag set -- formatted for the specified platform with proper line breaks, character counts noted, and emoji placement marked. Include 2-3 variations when possible.

## Examples

### Example 1: Instagram Product Launch
**Prompt:** "Write an Instagram caption for our new sustainable water bottle launch."
Hook: "Your last water bottle is sitting in a landfill right now." Body: Tell the sustainability story in 3-4 short lines with line breaks. Close with "Tag someone who needs to ditch single-use plastic" and 5 hashtags mixing #sustainableliving (broad) with #ecowaterbottle (niche).

## Advanced Techniques
- **Story-in-a-caption** -- Use the micro-narrative arc (setup, tension, resolution) in under 200 words to create emotional connection in a feed post
- **Comment-bait questions** -- Ask either/or questions or "fill in the blank" prompts that are low-effort to answer, boosting comment counts and algorithmic favor
- **Carousel caption pairing** -- For multi-image posts, write captions that tease value across slides ("Slide 3 is the one most people get wrong") to increase swipe-through
- **Save-worthy formatting** -- Structure tips or lists in a way that encourages users to save the post for later reference, which signals high value to the algorithm

## Common Mistakes
- Writing the same caption for every platform without adapting format, tone, or length
- Using more than 10 hashtags, which yields diminishing returns and looks spammy
- Starting with "I" or the brand name instead of leading with the reader's world
- Ignoring the visual content and writing captions that clash with or duplicate the image
- Posting without a clear engagement driver, leaving the audience with no reason to interact
` },
  { id: 'twitter-threads', name: 'Twitter/X Thread Writing', category: 'writing', description: 'Compose viral-ready Twitter/X threads that teach, persuade, or tell stories in a threaded format.', tags: ['twitter', 'threads', 'x', 'microcontent'], downloads: 5120, badge: '', date: '2026-01-18', content: `---
name: Twitter/X Thread Writing
trigger: When asked to write a Twitter or X thread
version: 1.0.0
---

# Twitter/X Thread Writing

## Purpose
Build compelling multi-tweet threads that educate, entertain, or argue a point in a format native to Twitter/X culture. Great threads have a clear narrative arc, reward readers who make it to the end, and generate shares because each individual tweet carries standalone value. Threads are one of the highest-reach organic formats on the platform.

## When to Trigger
- When asked to write a Twitter or X thread on any topic
- When breaking down a complex topic into digestible tweet-sized pieces
- When repurposing a blog post, talk, or newsletter into thread format
- When building thought leadership through serialized micro-content

## Context Gathering
Before starting, check:
- What is the core argument, lesson, or story this thread should convey?
- Who is the target audience (developers, marketers, founders, general)?
- How long should the thread be (5-tweet quick take vs. 12-tweet deep dive)?
- Should the thread drive traffic somewhere (link in last tweet) or stand alone?

## Core Rules

1. **Tweet 1 is everything.** It must hook with a bold claim, promise, or question. Include a thread signal ("Thread" or a relevant emoji) to indicate more is coming. This tweet alone determines if anyone reads the rest.
2. **One idea per tweet.** Each tweet should be self-contained and valuable on its own. Number tweets (1/, 2/) for clarity and to show progression through the arc.
3. **Use the 1-3-1 rhythm.** One sentence setup, three sentences of value, one sentence transition to the next tweet. Vary this to avoid monotony but keep it as your baseline structure.
4. **Build toward a payoff.** The thread needs a narrative arc -- setup, escalation, climax, resolution. End with the most actionable or surprising insight so readers feel rewarded for staying.
5. **Close with a retweet hook.** The final tweet should summarize the thread, ask for a follow, or link back to tweet 1. Make it easy for readers to share the whole thread with one click.
6. **Use visual tweets strategically.** Include an image, diagram, or screenshot every 3-4 tweets to break visual monotony and re-capture scrolling attention in the timeline.
7. **Write transition hooks.** End each tweet with a natural bridge to the next: "But here's where it gets interesting..." or "The third lesson was the hardest:" -- these reduce drop-off between tweets.
8. **Optimize tweet 1 for the algorithm.** The hook tweet should be retweetable on its own -- no "1/" numbering on the first tweet if it weakens the standalone impact. Add numbering from tweet 2 onward.
9. **Time the drop.** Post threads when your audience is most active. Queue threads for weekday mornings (8-10 AM in your audience's timezone) for maximum initial engagement.
10. **Self-reply structure matters.** Reply to your own tweets to build the thread rather than using third-party tools. Self-reply threads maintain the native conversation format and perform better algorithmically.

## Output Format
Numbered tweets (1/ through N/), each under 280 characters, with the hook tweet and closing tweet clearly marked. Include notes on where to insert images and the recommended posting time.

## Examples

### Example 1: Startup Lessons Thread
**Prompt:** "Write a Twitter thread about lessons learned from bootstrapping a SaaS to $1M ARR."
Tweet 1 hooks with the destination: "I bootstrapped my SaaS from $0 to $1M ARR in 18 months. Here are 8 lessons that no one talks about:" Subsequent tweets each cover one lesson with a specific anecdote. Final tweet summarizes and asks "Which of these resonated most? Reply and I'll go deeper."

## Advanced Techniques
- **The cliffhanger technique** -- End key tweets mid-thought so readers must click to the next tweet to get the resolution, reducing thread abandonment
- **Quote-tweet bait** -- Include one particularly bold or contrarian take that people will want to quote-tweet with their own opinion, amplifying reach
- **Thread-to-newsletter pipeline** -- Use threads as testing ground for ideas, then expand the highest-performing threads into full newsletter editions or blog posts
- **Engagement farming in replies** -- After posting, reply to your own thread with a question or poll to boost reply count and signal active conversation to the algorithm

## Common Mistakes
- Writing threads longer than 15 tweets without exceptional depth to justify the length
- Creating tweets that only make sense in context and cannot stand alone if retweeted individually
- Padding threads with filler tweets that add length but no value, causing readers to disengage
- Forgetting to link back to tweet 1 in the final tweet, making it hard for late readers to find the start
- Using threads for content that would work better as a single punchy tweet
` },
  { id: 'linkedin-posts', name: 'LinkedIn Post Writing', category: 'writing', description: 'Write high-performing LinkedIn posts that build authority and drive professional engagement.', tags: ['linkedin', 'professional', 'thought-leadership', 'networking'], downloads: 5870, badge: 'popular', date: '2026-01-22', content: `---
name: LinkedIn Post Writing
trigger: When asked to write a LinkedIn post or improve one
version: 1.0.0
---

# LinkedIn Post Writing

## Purpose
Create LinkedIn posts that establish thought leadership, spark professional conversation, and grow an engaged audience within your industry. Successful posts blend personal experience with actionable professional insight, making the author someone worth following. LinkedIn's algorithm rewards posts that generate meaningful comments, making engagement-driven writing essential.

## When to Trigger
- When asked to write a LinkedIn post or improve an existing one
- When translating a professional experience or insight into LinkedIn content
- When building a personal brand or thought leadership presence on the platform
- When announcing career moves, company milestones, or industry perspectives

## Context Gathering
Before starting, check:
- What is the author's professional role, industry, and target audience?
- Is this a personal story, industry insight, company announcement, or opinion piece?
- What is the desired outcome (engagement, leads, brand awareness, hiring)?
- Does the author have a preferred posting style or past high-performing posts to reference?

## Core Rules

1. **Start with a pattern-interrupt first line.** LinkedIn truncates after approximately 210 characters. Use a provocative statement, counterintuitive insight, or personal vulnerability to earn the "see more" click -- the entire post depends on this.
2. **Use the story-lesson-action framework.** Share a specific experience (story), extract the universal principle (lesson), and give the reader something to do (action). This three-part structure consistently outperforms other formats.
3. **Format for mobile readability.** One sentence per line. Use line breaks aggressively. Emojis as bullet points are acceptable but limit to 3-5 per post to maintain professionalism.
4. **Speak from experience, not authority.** "Here's what I learned" outperforms "Here's what you should do." Vulnerability and specificity drive more engagement than polished expertise because they feel authentic.
5. **Engage in comments within the first hour.** Reply to every comment in the first 60 minutes to boost algorithmic distribution. Prepare 2-3 thoughtful questions to ask commenters, extending the conversation.
6. **Use specific numbers and details.** "We grew from 3 to 47 employees in 18 months" is compelling. "We experienced rapid growth" is forgettable. Specificity signals credibility and earns trust.
7. **End with a question that invites replies.** LinkedIn's algorithm heavily weights comment activity. End posts with a genuine, easy-to-answer question that invites professional sharing rather than a yes/no response.
8. **Tag people sparingly and genuinely.** Tag only people directly relevant to the story who would genuinely want to engage. Mass-tagging for reach is transparent and damages relationships.
9. **Post at peak engagement windows.** Tuesday through Thursday, 8-10 AM in your audience's primary timezone, consistently outperforms other windows. Avoid weekends and late evenings.
10. **Avoid the LinkedIn cringe patterns.** No "Agree?" posts, no performative charity stories, no "I'm humbled to announce" humble-brags. Authenticity outperforms formula every time on this platform.

## Output Format
Hook line, body with single-sentence paragraphs and strategic line breaks, key takeaway, CTA question, and 3-5 relevant hashtags. Include a note on optimal posting time and suggested comment replies for early engagement.

## Examples

### Example 1: Career Lesson Post
**Prompt:** "Write a LinkedIn post about a leadership lesson learned from a failed product launch."
Open with a hook like "We spent 6 months building a product nobody wanted. Here's what I wish someone had told me." Use 5-7 single-sentence paragraphs telling the specific story, extract 2-3 concrete lessons, and close with "What's the most expensive lesson you've learned as a leader? I'll go first in the comments."

## Advanced Techniques
- **The contrarian take** -- Challenge a widely held industry belief with evidence from your own experience, generating debate and high comment volume
- **Document, don't create** -- Share real moments from your work week (meetings, decisions, failures) rather than crafting polished thought pieces; rawness outperforms polish
- **Carousel posts** -- Use PDF uploads as multi-slide carousels for frameworks, step-by-step guides, or data presentations; these earn saves and shares at higher rates than text posts
- **Comment-first strategy** -- Before posting, comment thoughtfully on 5-10 posts from your target audience to warm up the algorithm and get your name in front of the right people

## Common Mistakes
- Humble-bragging disguised as advice, which readers see through immediately
- Posting generic motivational content without a specific story or personal angle
- Using LinkedIn like Twitter with short quips that lack the depth LinkedIn's audience expects
- Writing in corporate jargon when conversational, first-person prose performs better
- Ignoring comment replies, which signals to the algorithm that the conversation has ended
` },
  { id: 'press-releases', name: 'Press Release Writing', category: 'writing', description: 'Write newsworthy press releases that follow AP style and get picked up by journalists and media outlets.', tags: ['pr', 'media', 'news', 'communications'], downloads: 2940, badge: '', date: '2026-01-25', content: `---
name: Press Release Writing
trigger: When asked to write or edit a press release
version: 1.0.0
---

# Press Release Writing

## Purpose
Craft press releases that communicate news clearly, credibly, and compellingly enough for journalists to cover the story. Follow established wire format conventions while making the news genuinely interesting and easy for reporters to repurpose. A well-written press release does half the journalist's work for them, which dramatically increases pickup rates.

## When to Trigger
- When asked to write or edit a press release for any announcement
- When preparing media materials for a product launch, partnership, or company milestone
- When distributing news through PR wire services or direct media outreach
- When creating embargoed announcements for coordinated press coverage

## Context Gathering
Before starting, check:
- What is the actual news being announced and why does it matter now?
- Who is the target media audience (industry trade press, mainstream media, local news)?
- Are there specific journalists or outlets this release should appeal to?
- What is the distribution plan (wire service, direct pitch, newsroom page)?

## Core Rules

1. **Lead with the news, not the company.** The first paragraph must answer who, what, when, where, and why. If a journalist only reads the first paragraph, they should have the full story and be able to write a brief from it alone.
2. **Follow inverted pyramid structure.** Most important information first, supporting details second, background and boilerplate last. Editors cut from the bottom -- everything critical must be above the fold.
3. **Include a compelling quote.** At least one quote from a key stakeholder that adds perspective the facts alone cannot convey. The quote should sound human, not corporate -- journalists will use it verbatim.
4. **Use AP style consistently.** Numbers under 10 spelled out, proper date formats, no Oxford comma, titles before names only. Matching media outlet expectations signals professionalism and reduces editing work.
5. **End with proper boilerplate and contact info.** Company description (50-100 words), media contact name, email, and phone. Include relevant links for additional resources and high-resolution assets.
6. **Write a headline that is a headline.** It should read like a news headline, not a marketing tagline. "Acme Launches AI Tool That Cuts Medical Diagnosis Time by 40%" works. "Acme Revolutionizes Healthcare" does not.
7. **Include data and third-party validation.** Cite specific metrics, customer results, or independent research to support the newsworthiness of the announcement. Unsubstantiated claims get ignored.
8. **Provide multimedia assets.** Reference available photos, videos, infographics, or product screenshots with download links. Visual assets increase pickup rates by 77% according to PR industry data.
9. **Time the release strategically.** Tuesday through Thursday mornings (9-11 AM ET) have the highest journalist open rates. Avoid Fridays, weekends, and days competing with major news events.
10. **Make it easy to cover.** Include a fact sheet, key data points pulled out, and background links. The less research a journalist has to do independently, the more likely they are to write about you.

## Output Format
FOR IMMEDIATE RELEASE header, dateline (city, date), headline, subheadline, body paragraphs with at least one quote, multimedia asset references, boilerplate, contact info, and ### end marker. Total length under 500 words.

## Examples

### Example 1: Product Launch Press Release
**Prompt:** "Write a press release announcing our new AI-powered customer service platform."
Lead with the market problem and how this product addresses it: "Austin, TX -- [Company] today announced [Product Name], an AI-powered customer service platform that reduces average resolution time by 60% while cutting support costs by 35%." Include a quote from the CEO framing the vision and a customer quote validating results.

## Advanced Techniques
- **Embargo strategy** -- Share the release under embargo 3-5 days early with top-tier outlets to secure in-depth coverage timed to the public announcement
- **Newsjacking** -- Tie your announcement to a trending news story or industry report to make it timely and more likely to get picked up
- **Quote engineering** -- Write quotes that contain the most quotable phrase in the release; journalists will extract these verbatim, so make them count
- **SEO-optimized distribution** -- Include target keywords naturally in the headline and first paragraph since press releases on wire services carry backlink value

## Common Mistakes
- Using superlatives and hype language ("revolutionary," "game-changing") that journalists immediately distrust
- Exceeding 500 words total length, which signals that the writer cannot identify the actual news
- Burying the actual news below marketing language and company history
- Sending press releases about non-news (minor updates, internal changes nobody cares about)
- Forgetting to include a direct media contact who actually answers their phone and email promptly
` },
  { id: 'white-papers', name: 'White Paper Writing', category: 'writing', description: 'Produce authoritative white papers that establish thought leadership and generate qualified leads.', tags: ['white-paper', 'b2b', 'thought-leadership', 'research'], downloads: 3260, badge: '', date: '2026-02-01', content: `---
name: White Paper Writing
trigger: When asked to write or outline a white paper
version: 1.0.0
---

# White Paper Writing

## Purpose
Create in-depth, research-backed white papers that educate decision-makers and position the author or organization as a credible authority in their space. White papers should inform first and persuade second, building trust through evidence rather than assertion. As a lead generation tool, a strong white paper attracts qualified prospects who self-select by downloading it.

## When to Trigger
- When asked to write or outline a white paper on any topic
- When creating gated content for lead generation campaigns
- When establishing thought leadership in a competitive market
- When presenting original research or industry analysis in a formal format

## Context Gathering
Before starting, check:
- What is the target audience's role (C-suite, VP, director, practitioner)?
- What industry and specific problem does this white paper address?
- What data, research, or case studies are available to support claims?
- Will this be gated behind a form for lead generation, or published openly?

## Core Rules

1. **Define the problem before the solution.** Spend the first 30% of the paper establishing why the problem matters, who it affects, and what the cost of inaction is. Readers must feel the pain before caring about the cure.
2. **Back every major claim with evidence.** Use industry statistics, case study data, expert quotes, and primary research. Cite sources properly -- credibility is the entire point of the white paper format.
3. **Structure with executive summary and clear sections.** Start with a 200-word executive summary. Use numbered sections with descriptive headers. Include a methodology note if original research is cited.
4. **Write for the decision-maker, not the practitioner.** White paper readers are typically evaluating options or building a business case. Focus on outcomes, ROI, and risk reduction rather than implementation details.
5. **End with implications, not a sales pitch.** The conclusion should summarize findings and present a forward-looking perspective. A subtle CTA is fine but hard selling undermines the format and erodes trust.
6. **Use data visualizations.** Charts, graphs, comparison tables, and infographics make complex data accessible and shareable. Include at least 3-5 visual elements in a standard white paper to break up dense text.
7. **Include a clear methodology section.** If citing original research, explain sample sizes, survey methods, timeframes, and any limitations. Transparency about methodology strengthens credibility with sophisticated readers.
8. **Design for skim-reading executives.** Use pull quotes, sidebars, key finding callouts, and section summaries. Many readers will skim the white paper before deciding whether to read it fully.
9. **Address counterarguments proactively.** Acknowledge limitations of your proposed approach and competing perspectives. This demonstrates intellectual honesty and preempts objections from skeptical readers.
10. **Optimize the title for search and download conversion.** The title should clearly state the value proposition: "The State of B2B Content Marketing: 2026 Benchmarks and Trends" signals specific, actionable content worth gating.

## Output Format
Title page, executive summary, table of contents, problem statement, analysis sections with data visualizations, conclusion with implications, references with full citations, and optional appendix. Target 2,500-5,000 words depending on depth.

## Examples

### Example 1: Industry Benchmark White Paper
**Prompt:** "Write a white paper about the state of remote work productivity in 2026."
Open with an executive summary of key findings. Frame the problem with 2020-2026 trend data. Present original survey data across 3-4 dimensions (productivity metrics, employee satisfaction, cost impact, technology adoption). Include comparison charts and pull-quote callouts. Close with implications for workforce strategy.

## Advanced Techniques
- **The narrative-data hybrid** -- Alternate between data-driven sections and real-world case narratives to maintain reader engagement through a long-form document
- **Competitive positioning without naming competitors** -- Frame your approach as a category against alternatives ("Approach A vs. Approach B") to position favorably without appearing combative
- **Gated preview strategy** -- Publish the executive summary and first section ungated, then gate the full report to maximize both SEO value and lead capture
- **Co-branded research** -- Partner with an industry analyst or research firm to co-author the white paper, leveraging their credibility and distribution network

## Common Mistakes
- Turning the white paper into a product brochure that readers recognize as marketing immediately
- Making claims without supporting data or citations, which destroys the authority the format is meant to build
- Using overly academic language that alienates business readers who need practical insights
- Writing an executive summary that is too vague to convey the paper's actual value
- Failing to include a clear CTA that gives interested readers a logical next step
` },
  { id: 'case-studies', name: 'Case Study Writing', category: 'writing', description: 'Write persuasive case studies that showcase real results and help prospects see themselves in the story.', tags: ['case-study', 'customer-story', 'b2b', 'proof'], downloads: 3780, badge: '', date: '2026-02-03', content: `---
name: Case Study Writing
trigger: When asked to write a case study or customer success story
version: 1.0.0
---

# Case Study Writing

## Purpose
Craft compelling case studies that tell customer success stories with concrete metrics, helping prospects envision achieving similar results with your product or service. Case studies are one of the most effective bottom-of-funnel content assets because they provide social proof at the exact moment a buyer is evaluating options. The best case studies read like stories, not testimonials.

## When to Trigger
- When asked to write a case study or customer success story
- When turning customer data and interviews into marketing collateral
- When creating proof points for sales enablement materials
- When building a library of industry-specific success stories

## Context Gathering
Before starting, check:
- What customer interview transcripts, quotes, or data points are available?
- What specific metrics can be shared publicly (with customer approval)?
- What industry, company size, and buyer persona should this case study appeal to?
- Where will this case study be used (website, sales deck, PDF download, one-pager)?

## Core Rules

1. **Follow the Challenge-Solution-Result framework.** Open with the customer's problem, explain the solution implemented, and close with measurable outcomes. This arc mirrors the buyer's own journey and makes the story relatable.
2. **Lead with the result.** Put the most impressive metric in the headline or first sentence. "How Company X Reduced Churn by 34%" is more compelling than "Company X's Journey with Our Platform" and earns the click.
3. **Include specific numbers.** Percentages, dollar amounts, time saved, revenue gained. Vague improvements ("significantly better") are not persuasive. Get approval to share real metrics -- specificity is what makes case studies credible.
4. **Let the customer speak.** Include 2-3 direct quotes from the customer that convey emotion and conviction. Quotes add authenticity that no amount of narration can replicate and give sales teams sound bites to use.
5. **Match the prospect's context.** Note company size, industry, and initial situation so readers can self-identify. The best case study is one where the reader thinks "that's exactly my situation."
6. **Describe the before state vividly.** Paint a specific picture of the customer's pain before the solution. The more the reader recognizes their own situation in the "before," the more compelling the "after" becomes.
7. **Explain the implementation honestly.** Include timeline, effort required, and any challenges overcome during adoption. Honesty about the process builds trust and sets realistic expectations for prospects.
8. **Include a snapshot sidebar.** Create a quick-reference box with company name, industry, size, challenge, solution, and key results. Many readers scan the sidebar before deciding to read the full narrative.
9. **Show the decision-making process.** Explain why the customer chose your solution over alternatives. This addresses the prospect's comparison-shopping mindset and provides competitive positioning naturally.
10. **End with forward-looking results.** Close with what the customer plans to do next or how results are expected to compound over time. This shows ongoing value rather than a one-time win.

## Output Format
Headline with key metric, snapshot sidebar (company, industry, company size, challenge, solution, results), narrative body (800-1,200 words), 2-3 customer quotes, implementation timeline, and closing CTA. Include suggestions for a one-page PDF version and a web version.

## Examples

### Example 1: SaaS Customer Case Study
**Prompt:** "Write a case study about how a mid-market company used our analytics platform to improve retention."
Headline: "How RetailCo Reduced Customer Churn by 34% in 90 Days with [Platform]." Sidebar with key facts. Narrative opens with RetailCo's retention challenge (losing 8% monthly), describes the implementation (3-week setup, key features adopted), and closes with results (34% churn reduction, $420K saved annually). Include quotes from the VP of Customer Success.

## Advanced Techniques
- **The before/after screenshot** -- Include actual product screenshots or dashboards showing the transformation, making results visual and undeniable
- **Industry-specific versions** -- Create multiple versions of the same case study tailored to different industries by adjusting framing and highlighting different metrics
- **Video case study companion** -- Pair the written case study with a 2-minute customer video testimonial for sales teams to use in different contexts
- **Objection-mapping** -- Structure the case study to address the top 3 sales objections (price, complexity, risk) through the customer's own words and experience

## Common Mistakes
- Writing about the product more than the customer's experience, turning the case study into a product brochure
- Using generic results without specific numbers, which destroys the credibility that makes case studies valuable
- Omitting the challenge context that makes the result meaningful -- a 34% improvement means nothing without the starting point
- Failing to get explicit customer approval for quotes and metrics before publication
- Creating case studies that all feature the same type of customer, limiting appeal to diverse prospect segments
` },
  { id: 'product-descriptions', name: 'Product Description Writing', category: 'writing', description: 'Write product descriptions that highlight benefits, overcome objections, and convert browsers into buyers.', tags: ['ecommerce', 'product-copy', 'conversion', 'copywriting'], downloads: 5430, badge: 'popular', date: '2026-02-05', content: `---
name: Product Description Writing
trigger: When asked to write or improve product descriptions
version: 1.0.0
---

# Product Description Writing

## Purpose
Create product descriptions that sell by connecting features to customer benefits and addressing unspoken objections before they prevent a purchase. Every word should move the reader closer to the buy button by helping them imagine owning and using the product. In ecommerce, the product description is your salesperson -- it must inform, persuade, and close.

## When to Trigger
- When asked to write or improve product descriptions for any ecommerce context
- When launching new products and creating listing copy from scratch
- When optimizing existing descriptions for better conversion rates
- When adapting product copy for different channels (website, Amazon, social shops)

## Context Gathering
Before starting, check:
- What is the product and what are its key features and specifications?
- Who is the ideal buyer persona (demographics, pain points, aspirations)?
- What is the price point and competitive landscape?
- Which platform will this description appear on (Shopify, Amazon, Etsy, custom site)?

## Core Rules

1. **Lead with the benefit, not the feature.** "Stay warm in -20F weather" beats "Made with 800-fill goose down." State what the product does for the customer first, then explain how the feature delivers that benefit.
2. **Write for the ideal buyer persona.** Use language, concerns, and aspirations that match your target customer. A luxury buyer and a budget-conscious buyer need completely different copy -- tone, vocabulary, and proof points all shift.
3. **Use sensory and emotional language.** Help the reader imagine owning the product. Words like "buttery," "effortless," "confidence" create mental experiences that specifications alone cannot produce.
4. **Address the top objection.** Every product has a reason people hesitate. Price? Durability? Complexity? Name it and counter it directly in the description before the reader has time to close the tab.
5. **Format for scanning.** Bullet points for specs, short paragraphs for benefits, bold text for key selling points. Most shoppers scan before reading, and mobile screens demand concise formatting.
6. **Include social proof elements.** Weave in review highlights, ratings, "best-seller" badges, or usage statistics. "Trusted by 50,000+ runners" provides proof that product claims alone cannot match.
7. **Optimize for search.** Include relevant keywords naturally in the title, first paragraph, and bullet points. On Amazon specifically, backend keywords and A+ content are critical for discoverability.
8. **Create urgency when authentic.** Limited stock, seasonal availability, or expiring offers drive faster decisions. Only use urgency that is genuine -- fake scarcity erodes brand trust permanently.
9. **Show the product in context.** Describe use cases, scenarios, or lifestyle moments where the product shines. "Perfect for your morning commute" is more vivid than "portable and lightweight."
10. **Differentiate from competitors.** Identify the 1-2 things that make this product uniquely better and emphasize them. If every competitor says the same thing, your description fails to give the buyer a reason to choose you.

## Output Format
Headline, 2-3 sentence benefit-driven opener, bullet-point features with benefits, social proof element, use-case scenario, and urgency or CTA element. Include SEO keyword notes for the target platform.

## Examples

### Example 1: Premium Headphones Description
**Prompt:** "Write a product description for wireless noise-cancelling headphones priced at $349."
Headline: "40 Hours of Silence. Zero Compromise on Sound." Open with the benefit of escaping noise in open offices and flights. Bullet key features (40hr battery, adaptive ANC, spatial audio) each paired with a user benefit. Address the price objection with longevity and daily-use ROI. Close with "Join 200,000+ professionals who made the switch."

## Advanced Techniques
- **The mini-story technique** -- Open with a 1-2 sentence scenario that places the reader in a moment where they need this product, creating instant emotional relevance
- **Feature-benefit-proof stacking** -- For each key feature, state the feature, explain the benefit, then provide proof (award, review quote, test data) for maximum persuasion
- **Comparison positioning** -- Without naming competitors, describe what "most products" do wrong and how this product solves it differently
- **Platform-specific optimization** -- Adapt the same core description for Amazon (keyword-dense bullets), Shopify (brand-story-driven), and social commerce (lifestyle-first) formats

## Common Mistakes
- Listing features without explaining why they matter to the customer's daily life
- Using manufacturer jargon or technical specifications the average customer does not understand
- Writing the same generic copy for different products, making descriptions feel templated
- Ignoring the competitive context that shapes how the customer evaluates the product
- Forgetting mobile formatting, where long paragraphs become unreadable walls of text
` },
  { id: 'landing-page-copy', name: 'Landing Page Copywriting', category: 'writing', description: 'Write high-converting landing page copy with clear value propositions, social proof, and persuasive CTAs.', tags: ['landing-page', 'conversion', 'copywriting', 'cro'], downloads: 6120, badge: 'popular', date: '2026-02-07', content: `---
name: Landing Page Copywriting
trigger: When asked to write or optimize landing page copy
version: 1.0.0
---

# Landing Page Copywriting

## Purpose
Create landing page copy that communicates value instantly, overcomes objections systematically, and drives a single conversion action with maximum efficiency. Every section should earn the scroll to the next section, building an airtight case for action. Landing pages are where traffic becomes revenue -- the copy is the single highest-leverage element on the page.

## When to Trigger
- When asked to write or optimize landing page copy for any offer
- When creating pages for paid ad campaigns, product launches, or lead magnets
- When A/B testing headlines, CTAs, or page structure for conversion optimization
- When building sales funnels that need high-converting entry points

## Context Gathering
Before starting, check:
- What is the single conversion action (sign up, purchase, download, book a call)?
- What traffic source will drive visitors here (paid ads, email, organic, social)?
- What is the offer and what objections do prospects typically have?
- What social proof assets are available (testimonials, logos, metrics, case studies)?

## Core Rules

1. **Hero section must pass the 5-second test.** A visitor should understand what you offer, who it is for, and why it matters within 5 seconds. Use a clear headline, supporting subheadline, and a visible CTA above the fold.
2. **Follow the PAS or AIDA framework.** Problem-Agitate-Solve for pain-driven products. Attention-Interest-Desire-Action for aspiration-driven offers. Choose based on the emotional driver of your specific audience.
3. **Stack social proof strategically.** Testimonials near the CTA, logos in the hero, case study snippets mid-page, and specific numbers ("10,000+ teams") wherever credibility gaps naturally exist in the page flow.
4. **One page, one goal.** Remove navigation, minimize links, and focus every element on the single conversion action. If an element does not support the CTA, cut it -- every distraction reduces conversion rate.
5. **Handle objections in order.** Map the top 5 reasons someone would not convert and address each one sequentially down the page. FAQ sections mop up remaining hesitations at the bottom.
6. **Match message to traffic source.** The headline should echo the ad, email, or social post that brought the visitor. Message match between the traffic source and the landing page is the #1 factor in conversion rate.
7. **Use specificity over superlatives.** "Saves an average of 12 hours per week" converts better than "Saves you tons of time." Specific claims are believable; vague claims trigger skepticism.
8. **Design the CTA for clarity and contrast.** Button text should describe the outcome, not the action: "Get My Free Report" outperforms "Submit." Use high-contrast colors and repeat the CTA 2-3 times down the page.
9. **Add a risk-reversal element.** Money-back guarantees, free trials, "cancel anytime" assurances, or sample previews reduce perceived risk and lower the barrier to conversion.
10. **Write for the awareness level.** Cold traffic needs more education before the CTA. Warm traffic (from retargeting or email) needs less convincing and more urgency. Adjust page length accordingly.

## Output Format
Hero section (headline, subheadline, CTA button text), problem section, solution section, features/benefits with icons, social proof blocks, objection handling sections, risk reversal, final CTA section, and FAQ. Include notes on message-match for the intended traffic source.

## Examples

### Example 1: SaaS Free Trial Landing Page
**Prompt:** "Write landing page copy for our project management tool's free trial offer."
Hero: "Stop Losing Projects in Email Threads. Manage Everything in One Place." Subheadline: "Join 8,000+ teams who switched from chaos to clarity." Problem section describes the pain of scattered communication. Solution section shows the product in action. Feature blocks cover the top 3 capabilities. Social proof includes a customer quote and logo bar. CTA: "Start Your Free 14-Day Trial -- No Credit Card Required."

## Advanced Techniques
- **The false close technique** -- Present the CTA early on the page, then continue with additional proof and persuasion below for visitors who were not ready yet, giving them a second chance to convert
- **Specificity stacking** -- Layer specific numbers throughout the page (customer count, average results, time saved, satisfaction score) to build cumulative credibility
- **Objection-reversal headlines** -- Turn common objections into section headers: "What if it doesn't work for my industry?" followed by proof that it does
- **Exit-intent copy** -- Write a compelling last-chance offer or message for exit-intent popups that gives hesitant visitors a reason to stay or convert at a lower commitment level

## Common Mistakes
- Having multiple competing CTAs on the same page that split visitor attention and reduce overall conversion
- Writing vague headlines that could apply to any product in the category instead of being specific to this offer
- Using long paragraphs without visual breaks, social proof elements, or scannable formatting
- Forgetting to align the landing page message with the ad or email that drove the traffic
- Neglecting mobile optimization when over 60% of landing page traffic comes from mobile devices
` },
  { id: 'email-newsletters-strategy', name: 'Email Newsletter Strategy', category: 'writing', description: 'Plan and write email newsletter sequences that nurture subscribers and drive consistent engagement.', tags: ['email', 'strategy', 'nurture', 'content-planning'], downloads: 3150, badge: '', date: '2026-02-09', content: `---
name: Email Newsletter Strategy
trigger: When asked to plan an email newsletter strategy or sequence
version: 1.0.0
---

# Email Newsletter Strategy

## Purpose
Design a sustainable newsletter strategy that builds audience loyalty, drives measurable business goals, and creates a defensible owned media channel. Focus on consistency, value delivery, and systematic growth over time. A well-executed newsletter strategy turns subscribers into a community and a community into revenue.

## When to Trigger
- When asked to plan an email newsletter strategy or content sequence
- When launching a new newsletter publication and defining its structure
- When auditing an existing newsletter for strategic improvements
- When building a subscriber growth and engagement plan from scratch

## Context Gathering
Before starting, check:
- What business goal does this newsletter serve (lead nurture, retention, thought leadership, revenue)?
- Who is the target subscriber and what value do they expect?
- What email platform and tools are available (ESP, analytics, automation)?
- What content resources (writers, designers, data) can sustain the chosen cadence?

## Core Rules

1. **Define the value proposition in one sentence.** Subscribers need to know exactly what they will get and why it is worth their time. "Weekly actionable SEO tips for SaaS marketers" beats "Marketing insights" in every metric.
2. **Choose a sustainable cadence.** Weekly is the sweet spot for most newsletters. Only go daily if you have the content engine to support it. Inconsistency kills newsletters faster than mediocre content ever will.
3. **Segment from day one.** Tag subscribers by interest, engagement level, and source. Send targeted content to segments rather than blasting the full list -- relevance drives opens and reduces unsubscribes.
4. **Track the metrics that matter.** Open rate, click rate, reply rate, and unsubscribe rate are your core KPIs. If open rate drops below 20%, fix subject lines. If clicks drop, fix content-CTA alignment.
5. **Build a content template.** Create a repeatable structure (e.g., one insight, one resource, one question) that reduces production time and sets reader expectations for every edition.
6. **Design the subscriber journey.** Map what happens from signup through the first 30 days: welcome sequence, onboarding content, preference collection, and transition to the regular cadence.
7. **Plan growth channels.** Define how you will acquire subscribers: content upgrades, referral programs, cross-promotions, paid acquisition, and social media conversion. Growth without a plan stalls.
8. **Monetization strategy.** Decide early whether revenue comes from sponsorships, paid tiers, affiliate links, product promotion, or audience-to-product conversion. The strategy shapes content decisions.
9. **Create a feedback loop.** Build in regular mechanisms for reader feedback: surveys, reply prompts, polls, and engagement-based triggers. Use this data to iterate on content direction.
10. **Document the production workflow.** Define who writes, who edits, who designs, who sends, and the timeline for each. A newsletter that depends on heroic effort will not survive month 6.

## Output Format
Newsletter brief with value proposition, cadence, segment strategy, content template, subscriber journey map, growth plan, KPI targets with benchmarks, monetization approach, and a 4-week sample content calendar with specific topics.

## Examples

### Example 1: B2B SaaS Newsletter Strategy
**Prompt:** "Plan a newsletter strategy for our developer tools startup targeting engineering managers."
Value prop: "Weekly deep-dives on engineering leadership -- one decision framework, one tool review, one team-building tactic." Cadence: Every Tuesday at 9 AM ET. Segments: IC engineers, team leads, VPs. Template: 500-word main piece, curated link, reader Q&A. Growth: Content upgrades on the blog, cross-promotion with DevOps Weekly, Twitter thread summaries. KPIs: 35% open rate, 8% click rate, under 0.3% unsubscribe rate.

## Advanced Techniques
- **The flagship content model** -- Make the newsletter itself the primary content product rather than a distribution channel for blog posts, increasing perceived value and subscriber loyalty
- **Engagement scoring** -- Assign points for opens, clicks, and replies to create engagement tiers, then deliver different content experiences to each tier
- **Seasonal planning** -- Map content themes to industry cycles, budget seasons, and cultural moments 3-6 months in advance for strategic relevance
- **Network effect growth** -- Build referral mechanics where subscribers earn rewards for bringing new readers, turning your most engaged audience into a growth engine

## Common Mistakes
- Changing the format or cadence frequently without data to support the change
- Growing the list without a plan to engage new subscribers, leading to low engagement rates
- Treating every email as a broadcast rather than a conversation with a specific reader
- Failing to clean the list regularly, which degrades deliverability and inflates costs
- Not tracking revenue attribution from newsletter subscribers to demonstrate business value
` },
  { id: 'welcome-emails', name: 'Welcome Email Sequences', category: 'writing', description: 'Write welcome email sequences that onboard new subscribers and set the tone for a lasting relationship.', tags: ['email', 'onboarding', 'welcome', 'sequences'], downloads: 3890, badge: '', date: '2026-02-11', content: `---
name: Welcome Email Sequences
trigger: When asked to write welcome emails or new subscriber sequences
version: 1.0.0
---

# Welcome Email Sequences

## Purpose
Create welcome email sequences that make new subscribers feel valued, deliver immediate value, and guide them toward key actions that deepen engagement. The first emails set the tone for the entire relationship -- subscribers form their impression of your brand within the first 48 hours. Welcome sequences with intentional design consistently outperform ad-hoc onboarding by 3-5x in click and conversion rates.

## When to Trigger
- When asked to write welcome emails or new subscriber sequences
- When building email onboarding for a new product, service, or community
- When optimizing an existing welcome sequence for better activation metrics
- When designing lead magnet delivery and follow-up automation

## Context Gathering
Before starting, check:
- What did the subscriber sign up for (lead magnet, newsletter, free trial, purchase)?
- What is the primary activation action you want them to take?
- What email platform and automation capabilities are available?
- What is the brand voice and how formal or casual should the sequence feel?

## Core Rules

1. **Send the first email immediately.** Welcome emails have 4x the open rate of regular emails. Deliver the promised lead magnet or value instantly -- delay kills engagement and trains subscribers to ignore you.
2. **Introduce yourself in email 1, deliver value in email 2.** The first email confirms the subscription and sets expectations. The second email should teach something genuinely useful to build trust before asking for anything.
3. **Map the sequence to a micro-journey.** A 5-email welcome sequence should have a clear arc: welcome, educate, demonstrate, social proof, convert. Each email has exactly one job in the sequence.
4. **Set expectations clearly.** Tell subscribers what they will receive, how often, and what makes your emails different from everything else in their inbox. Give them a reason to whitelist your address.
5. **Include a reply prompt.** Ask a simple question in email 1 or 2 that invites a reply. Replies improve deliverability scores and create a real human connection that transforms the relationship.
6. **Personalize beyond the name.** Use the signup source, selected interests, or lead magnet topic to tailor content blocks within the sequence. A subscriber from a blog post about SEO should get different examples than one from a social media ad.
7. **Build progressive commitment.** Start with low-effort asks (read this tip, watch this 2-min video) and gradually increase commitment (complete a profile, invite a colleague, upgrade). Do not jump to high-commitment asks too early.
8. **Include social proof in email 3 or 4.** After delivering value, show that others have benefited too. Customer quotes, user counts, or community highlights validate the subscriber's decision to join.
9. **Design exit ramps for non-engagers.** If a subscriber does not open any of the first 3 emails, branch them to a re-engagement mini-sequence or reduce frequency rather than continuing to send into the void.
10. **Test subject lines aggressively.** Welcome sequence emails are high-volume and consistent, making them ideal for A/B testing. Test subject lines for each email in the sequence to optimize over time.

## Output Format
Sequence map (email number, subject line, goal, send timing/trigger), full copy for each email, personalization token notes, segmentation triggers for branching, and KPI benchmarks for each email in the sequence.

## Examples

### Example 1: SaaS Free Trial Welcome Sequence
**Prompt:** "Write a 5-email welcome sequence for new free trial users of our project management tool."
Email 1 (immediate): Confirm signup, deliver login credentials, one-sentence value prop. Email 2 (Day 1): Quick-start tutorial -- "Set up your first project in 3 minutes." Email 3 (Day 3): Power user tip with a customer success quote. Email 4 (Day 5): "Teams that invite 2+ members are 4x more likely to stay -- here's how." Email 5 (Day 7): Upgrade offer with a specific benefit and deadline.

## Advanced Techniques
- **Behavioral branching** -- Create different email paths based on whether subscribers opened, clicked, or completed key actions, ensuring relevance at every touchpoint
- **The value-first guarantee** -- Promise in email 1 that you will never send an email without something useful in it, setting a high bar that builds trust and reduces unsubscribes
- **Preference collection** -- Include a simple preference selector (topic interests, content frequency) in email 2 to segment subscribers early and deliver more relevant content
- **The warm handoff** -- If the welcome sequence ends and transitions to a regular newsletter cadence, send a bridging email that explicitly marks the transition and resets expectations

## Common Mistakes
- Selling hard in the first email before delivering any value, which trains subscribers that your emails are self-serving
- Creating sequences longer than 7 emails without a clear escalation path, causing fatigue
- Writing generic "thanks for subscribing" messages without personality, next steps, or a reason to stay engaged
- Failing to account for different signup sources that indicate different levels of intent and interest
- Not measuring per-email performance, making it impossible to identify which email in the sequence is underperforming
` },
  { id: 'onboarding-emails', name: 'Onboarding Email Writing', category: 'writing', description: 'Write SaaS onboarding email sequences that activate users and reduce churn in the first 14 days.', tags: ['saas', 'onboarding', 'activation', 'retention'], downloads: 3420, badge: '', date: '2026-02-13', content: `---
name: Onboarding Email Writing
trigger: When asked to write product onboarding or activation emails
version: 1.0.0
---

# Onboarding Email Writing

## Purpose
Create onboarding email sequences that guide new users to their first success moment as quickly as possible, reducing time-to-value and preventing early churn. Every email should remove friction and move users toward the activation milestone that correlates with long-term retention. Well-designed onboarding emails can double activation rates and are often the highest-ROI emails a SaaS company sends.

## When to Trigger
- When asked to write product onboarding or activation email sequences
- When designing behavioral email flows for new user journeys
- When optimizing existing onboarding sequences to improve activation rates
- When building email automation tied to product usage data

## Context Gathering
Before starting, check:
- What is the product's activation metric (the action that predicts retention)?
- What behavioral data is available to trigger emails (logins, feature usage, completions)?
- What does the onboarding flow look like in-product, and where do users drop off?
- What is the trial length or critical window for activation?

## Core Rules

1. **Define the activation metric first.** Before writing any email, identify the single action that correlates with long-term retention (e.g., "created first project," "invited a teammate"). Every email drives toward this metric.
2. **Trigger emails based on behavior, not time.** Send "complete your profile" only to users who have not done so. Behavioral triggers outperform time-based sequences by 3-5x in click rates because they are relevant.
3. **One action per email.** Each onboarding email should have exactly one thing for the user to do. A clear button, a clear benefit, a clear next step -- multiple CTAs reduce completion of all of them.
4. **Show progress.** Use language like "Step 2 of 4" or "You're 60% set up." Progress indicators motivate completion and reduce perceived effort, leveraging the completion bias.
5. **Include a human fallback.** Offer a reply-to-this-email option or a link to book a call. Users who are stuck need a human path, not another automated email that ignores their problem.
6. **Time emails to the user's momentum.** Send the first onboarding email within minutes of signup while motivation is highest. Space subsequent emails based on expected action completion, not arbitrary intervals.
7. **Celebrate milestones.** When a user completes an activation step, acknowledge it. "You just created your first project -- here's what to do next" maintains momentum better than silently moving to the next ask.
8. **Use in-app context in emails.** Reference the user's specific actions: "You created a project called 'Q3 Marketing' -- here's how to add your team." Personalization based on product data feels helpful, not generic.
9. **Build urgency around trial expiration.** As the trial end approaches, shift email tone from educational to decision-focused. Show what the user will lose access to and what they have already accomplished.
10. **Create separate paths for different user roles.** An admin setting up a workspace needs different emails than a team member invited to join. Segment by role or signup context from the first email.

## Output Format
Sequence map with behavioral triggers and timing logic, subject lines, preview text, body copy, single CTA buttons, milestone celebration messages, fallback paths for non-engaged users, and trial expiration sequence.

## Examples

### Example 1: Project Management Tool Onboarding
**Prompt:** "Write an onboarding email sequence for new users of our project management SaaS."
Activation metric: "Invited at least one team member." Email 1 (immediate): Welcome + create first project CTA. Email 2 (after project created): "Great, now invite your team -- projects are better together." Email 3 (if no invite after 48hrs): "Teams that collaborate see 3x more completed projects" with social proof. Email 4 (after invite sent): Celebrate + show advanced features. Fallback: "Need help? Book a 15-min setup call."

## Advanced Techniques
- **The aha-moment accelerator** -- Identify the specific product moment where users "get it" and design every email to push toward that revelation as fast as possible
- **Cohort-based optimization** -- Track activation rates by signup week, compare sequence versions, and continuously optimize the weakest-performing email in the chain
- **In-app + email orchestration** -- Coordinate onboarding emails with in-app tooltips and guided tours so users get consistent messaging across channels without redundancy
- **The rescue sequence** -- Create a separate 3-email branch for users who stop engaging mid-onboarding, offering direct help, a simplified getting-started path, or a 1-on-1 demo

## Common Mistakes
- Sending feature tours instead of outcome-focused guidance that shows users what they can achieve
- Emailing users about features they have already used, which feels tone-deaf and erodes trust
- Including more than one CTA button per email, diluting the single action you need them to take
- Using the same onboarding sequence for all user types regardless of their role or goals
- Failing to connect email analytics to product activation data, making it impossible to measure impact
` },
  { id: 're-engagement-emails', name: 'Re-engagement Email Campaigns', category: 'writing', description: 'Write re-engagement email sequences that win back inactive subscribers and reduce list churn.', tags: ['email', 're-engagement', 'winback', 'retention'], downloads: 2680, badge: '', date: '2026-02-15', content: `---
name: Re-engagement Email Campaigns
trigger: When asked to write re-engagement or winback email sequences
version: 1.0.0
---

# Re-engagement Email Campaigns

## Purpose
Design re-engagement sequences that reactivate dormant subscribers or lapsed customers by winning back attention with value, honesty, and well-timed incentives. Inactive subscribers drag down deliverability metrics and inflate costs, but many can be recovered with the right approach. A well-designed re-engagement campaign simultaneously recovers revenue and cleans the list.

## When to Trigger
- When asked to write re-engagement or winback email sequences
- When subscriber engagement metrics are declining and list hygiene is needed
- When reactivating lapsed customers for a product or subscription service
- When cleaning an email list before a major campaign or platform migration

## Context Gathering
Before starting, check:
- What defines "inactive" for this specific product or newsletter (days since open, login, purchase)?
- What re-engagement attempts have been made before, and what were the results?
- Are there incentives available (discounts, exclusive content, feature access) for winback?
- What is the current list size and estimated percentage of inactive subscribers?

## Core Rules

1. **Define "inactive" precisely.** Set a threshold (e.g., no opens in 90 days, no login in 30 days) before triggering the sequence. Different products require different inactivity windows based on natural usage patterns.
2. **Lead with value, not guilt.** The first email should offer something genuinely useful -- a curated resource, a new feature highlight, or a personalized recommendation. "We miss you" alone is not compelling enough to earn a re-open.
3. **Use a 3-email escalation.** Email 1: value-based re-engagement. Email 2: direct ask ("Are you still interested?") with a preference center link. Email 3: final notice before unsubscribing them. This structure respects the subscriber's time.
4. **Offer an easy downgrade.** Let subscribers switch to a lower-frequency option instead of unsubscribing entirely. A monthly digest keeps the relationship alive without the inbox pressure.
5. **Clean the list after the sequence.** Remove subscribers who do not engage with any of the 3 emails. A smaller, engaged list outperforms a large, inactive one in deliverability and cost efficiency.
6. **Personalize based on past behavior.** Reference the subscriber's last interaction, most-read topics, or previous purchases. "Since you last read about X, we've published Y" is more relevant than a generic winback.
7. **Test subject lines aggressively.** Re-engagement emails must earn opens from people who have been ignoring you. Test emotional angles (curiosity, FOMO, direct honesty) to find what breaks through.
8. **Time the sequence strategically.** Space emails 5-7 days apart. Sending too frequently annoys already-disengaged subscribers; too slowly loses the momentum of the sequence.
9. **Segment by inactivity depth.** A subscriber inactive for 60 days responds differently than one inactive for 180 days. Adjust the tone, incentive level, and urgency based on how long they have been gone.
10. **Track reactivation persistence.** Monitor whether re-engaged subscribers stay engaged over the next 30-60 days. If they lapse again immediately, the re-engagement did not address the root cause.

## Output Format
Inactivity criteria definition with segmentation tiers, 3-email sequence with subject lines, copy, CTAs, timing between emails, personalization notes, list hygiene rules for non-responders, and success metrics to track.

## Examples

### Example 1: SaaS Re-engagement Campaign
**Prompt:** "Write a re-engagement sequence for users who haven't logged in to our platform in 30+ days."
Email 1 (Day 0): "Here's what you missed -- 3 new features your team will love" with a product update summary and a single "Log back in" CTA. Email 2 (Day 7): "Quick question: is [Product] still useful to you?" with a feedback form and preference center link. Email 3 (Day 14): "We're going to pause your emails -- unless you'd like to stay" with a one-click "Keep me subscribed" button.

## Advanced Techniques
- **The breakup email** -- Frame the final email as a respectful goodbye rather than a threat; humor and honesty ("This is awkward, but...") often outperform urgency in the last-chance email
- **Win-back with social proof** -- Show what peers or similar users have accomplished recently: "Teams like yours completed 1,200 projects this month" creates FOMO and re-engagement
- **Sunset policy automation** -- Build permanent automation that continuously identifies and sequences inactive subscribers rather than running one-off campaigns
- **Post-reactivation nurture** -- Create a mini-sequence for reactivated subscribers that rebuilds the habit over 2-3 emails before returning them to the regular cadence

## Common Mistakes
- Sending more than 3 re-engagement emails, which crosses from persistence into spam territory
- Offering steep discounts in the first email, which trains subscribers to go inactive to receive deals
- Keeping non-responsive contacts on the list indefinitely, degrading deliverability for engaged subscribers
- Using guilt-based messaging ("We noticed you haven't been around") that feels manipulative rather than helpful
- Failing to analyze why subscribers became inactive in the first place, treating the symptom instead of the cause
` },
  { id: 'sales-page-copy', name: 'Sales Page Copywriting', category: 'writing', description: 'Write long-form sales pages that guide prospects from problem awareness through to purchase decision.', tags: ['sales', 'copywriting', 'conversion', 'persuasion'], downloads: 4950, badge: '', date: '2026-02-17', content: `---
name: Sales Page Copywriting
trigger: When asked to write a sales page or long-form sales copy
version: 1.0.0
---

# Sales Page Copywriting

## Purpose
Create long-form sales pages that systematically move readers from problem awareness to purchase readiness using proven direct-response copywriting frameworks adapted for modern audiences. A great sales page is a conversation in text -- it anticipates every objection, builds emotional momentum, and makes the purchase feel like the logical and inevitable next step. Sales pages are the highest-converting content format when executed well.

## When to Trigger
- When asked to write a sales page or long-form sales copy for any product or service
- When creating launch pages for courses, coaching programs, or digital products
- When building high-ticket offer pages that require extensive objection handling
- When optimizing existing sales pages for better conversion rates

## Context Gathering
Before starting, check:
- What is the product/offer, price point, and target buyer?
- What are the top 5 objections prospects have before purchasing?
- What social proof is available (testimonials, results, case studies, media mentions)?
- Is there a guarantee, and what urgency/scarcity elements are authentic?

## Core Rules

1. **Open with the prospect's pain, not your product.** The first 300 words should describe the reader's current frustration so accurately they think you are reading their mind. Empathy before solution -- always.
2. **Use the PASTOR framework.** Problem, Amplify, Story, Transformation, Offer, Response. This sequence builds emotional momentum that logical arguments alone cannot match, and it has decades of proven results.
3. **Introduce social proof at every objection point.** Testimonials, case studies, logos, and numbers should appear exactly where doubt naturally arises -- after the price reveal, after bold claims, and near every CTA.
4. **Present the offer as a stack.** List everything included with individual values, then show the total vs. actual price. The visual contrast between stacked value and price drives conversions by anchoring perceived worth.
5. **Create urgency that is real.** Deadlines, limited spots, or bonus expirations work only when they are genuine. Fake urgency destroys trust permanently and teaches prospects to ignore future offers.
6. **Write benefit-driven subheadlines.** Someone scanning only the subheadlines should understand the full pitch. Each H2 should convey a benefit or handle an objection on its own.
7. **Use the "if-then" close.** Before the final CTA, state: "If you [are experiencing this problem] and you want [this outcome], then [this product] was built for you." This self-selection statement filters and converts simultaneously.
8. **Include a strong guarantee.** Money-back guarantees, outcome guarantees, or "keep everything even if you refund" offers reduce perceived risk dramatically. The guarantee should be prominently placed and confidently worded.
9. **Write the FAQ as objection handling.** Each FAQ question should represent a real buying objection, and each answer should dissolve that objection with proof, logic, or reframing. The FAQ is not an afterthought -- it is the final sales tool.
10. **Design for multiple reading speeds.** Some prospects will read every word. Others will skim headlines, bold text, and CTAs. Structure the page so both paths lead to the same conclusion: this offer is worth it.

## Output Format
Headline, pre-headline, opening story/pain section, problem agitation, solution introduction, benefit blocks with proof, social proof sections, offer stack with pricing, guarantee section, FAQ as objection handling, and final CTA with urgency element. Include notes on page layout and visual hierarchy.

## Examples

### Example 1: Online Course Sales Page
**Prompt:** "Write a sales page for a $497 online course teaching freelancers how to land enterprise clients."
Open with the freelancer's pain: trading time for money, feast-or-famine income, chasing small clients. Amplify with the cost of staying stuck. Share the creator's story of transformation. Introduce the course as the system behind the results. Stack 8 modules with individual value. Show 3 student testimonials with specific income increases. Offer: $497 with 30-day guarantee. Close with: "If you're tired of $500 projects, this is how you land $50,000 ones."

## Advanced Techniques
- **The open loop technique** -- Tease a compelling story or insight early in the page but delay the resolution until after the offer reveal, keeping readers engaged through the entire page
- **Price anchoring with alternatives** -- Compare the cost of your offer to alternatives (hiring a consultant, taking a university course, trial-and-error over years) to make the price feel small by contrast
- **Testimonial specificity hierarchy** -- Order testimonials from most specific (exact numbers, timeframes, situations) to most emotional (life-changing impact), creating a one-two punch of logic and feeling
- **The "who this is NOT for" section** -- Explicitly list who should not buy, which paradoxically increases trust and makes ideal buyers feel more confident that this is right for them

## Common Mistakes
- Making promises the product cannot deliver, which leads to refunds and reputation damage
- Skipping the guarantee section, which leaves perceived risk on the table and suppresses conversions
- Using urgency tactics that are obviously fabricated, which insults the reader's intelligence
- Writing features without translating them into outcomes the buyer emotionally connects with
- Neglecting the page's visual design and formatting, which makes even great copy unreadable
` },
  { id: 'about-page', name: 'About Page Writing', category: 'writing', description: 'Write About pages that build trust, convey brand personality, and connect with visitors on a human level.', tags: ['about-page', 'brand', 'storytelling', 'website'], downloads: 2870, badge: '', date: '2026-02-19', content: `---
name: About Page Writing
trigger: When asked to write or improve an About page
version: 1.0.0
---

# About Page Writing

## Purpose
Create About pages that turn visitors into believers by building emotional connection, establishing credibility, and differentiating from competitors. The About page is consistently one of the top 3 most-visited pages on any website, yet most companies treat it as an afterthought. A well-crafted About page makes visitors feel they have found the right people to trust with their problem.

## When to Trigger
- When asked to write or improve an About page for any website
- When rebranding or repositioning a company and updating the narrative
- When creating personal brand pages for founders, freelancers, or thought leaders
- When building trust pages for new businesses without established reputations

## Context Gathering
Before starting, check:
- Is this for a company, a personal brand, or a team?
- What is the origin story and what makes it genuinely interesting?
- What social proof is available (logos, testimonials, press, metrics)?
- What action should visitors take after reading the About page?

## Core Rules

1. **Make the visitor the hero.** The About page is not really about you -- it is about how you serve the reader. Open with the problem you exist to solve or the mission that drives you forward.
2. **Tell the origin story.** Share why the company or person started this journey. Authentic origin stories create emotional bonds that feature lists and corporate language never will.
3. **Show faces and credentials.** Include real photos, founder bios, team members, and relevant credentials. People trust people, not logos -- human faces increase page engagement by 30%+.
4. **Include social proof.** Client logos, testimonial snippets, press mentions, and key metrics all belong on the About page because it is fundamentally a trust-building page.
5. **End with a clear next step.** Do not let the About page be a dead end. Link to a contact page, a key product page, or a newsletter signup -- the reader's interest peaks here.
6. **Show values in action.** Do not just list values -- illustrate them with specific examples. "We believe in transparency" is empty. "We publish our pricing, our roadmap, and our financials publicly" is proof.
7. **Write in the voice that matches the brand.** If the brand is casual and personal, write in first person. If it is a large enterprise, third person may fit. The About page voice should be the purest expression of the brand personality.
8. **Include a timeline or milestone section.** Key dates, growth milestones, and achievements provide narrative structure and demonstrate momentum. A company that shows its journey feels more trustworthy than one that appears to have materialized overnight.
9. **Address the "why us" question directly.** Include a section that explicitly differentiates from competitors or alternatives. The visitor is comparing options -- help them understand what makes you uniquely qualified.
10. **Optimize for search.** The About page often ranks for branded searches and "[company] reviews" queries. Include relevant keywords naturally and ensure the page loads quickly with proper meta tags.

## Output Format
Opening hook (mission/problem statement), origin story, founder/team section with bios, values demonstrated through action, timeline or milestones, social proof block, differentiators, and CTA to the next logical page. Include notes on photo and visual element placement.

## Examples

### Example 1: Startup About Page
**Prompt:** "Write an About page for our B2B SaaS startup that helps restaurants manage inventory."
Open with the problem: "Every restaurant throws away 10% of its food inventory. We started this company to change that." Tell the founder story of working in a restaurant and seeing the waste firsthand. Show the team with photos and brief bios emphasizing relevant expertise. Include metrics: "Used by 2,400+ restaurants, saving an average of $3,200/month." Close with a CTA to start a free trial.

## Advanced Techniques
- **The dual-audience approach** -- Write the About page to serve both potential customers and potential employees, since both audiences visit this page frequently during evaluation
- **Video storytelling** -- Include a 60-90 second founder video that conveys personality and passion more effectively than text alone; video increases time-on-page significantly
- **The "anti-about" page** -- For brands with a bold personality, break the conventional About page format entirely with unexpected structure, humor, or interactive elements that reinforce brand differentiation
- **Progressive disclosure** -- Start with the essential story above the fold, then use expandable sections for team bios, company history, and detailed values for visitors who want to go deeper

## Common Mistakes
- Writing in third person when first person would feel more authentic and engaging
- Listing company values without showing how they manifest in real actions and decisions
- Leaving out any human element -- photos, names, personal details -- that makes the brand relatable
- Creating an About page that reads like a Wikipedia entry rather than a compelling narrative
- Forgetting to include a CTA, turning the About page into a dead end instead of a conversion step
` },
  { id: 'faq-writing', name: 'FAQ Writing', category: 'writing', description: 'Write FAQ sections that reduce support tickets, overcome objections, and improve SEO simultaneously.', tags: ['faq', 'support', 'seo', 'objections'], downloads: 3540, badge: '', date: '2026-02-21', content: `---
name: FAQ Writing
trigger: When asked to write FAQ content or improve an FAQ section
version: 1.0.0
---

# FAQ Writing

## Purpose
Create FAQ sections that genuinely answer the questions customers are actually asking, reducing support ticket volume, addressing pre-sale objections at critical decision points, and capturing long-tail search traffic through structured data. A well-built FAQ is one of the hardest-working pages on any website because it serves customer support, sales enablement, and SEO simultaneously.

## When to Trigger
- When asked to write FAQ content or improve an existing FAQ section
- When building pre-sale objection handling for a product or service page
- When creating help content that reduces customer support volume
- When optimizing for featured snippets and "People Also Ask" SERP features

## Context Gathering
Before starting, check:
- What are the most common customer support tickets and sales objections?
- What does the search query data reveal about questions people ask about this product/topic?
- What format will the FAQ appear in (accordion, dedicated page, inline on product pages)?
- Is there an existing FAQ to audit and improve, or is this being built from scratch?

## Core Rules

1. **Source questions from real data.** Pull from support tickets, chat logs, search queries, and sales call objections. Do not guess -- real questions outperform invented ones because they match actual customer language and intent.
2. **Answer directly in the first sentence.** Start with the answer, then elaborate. Do not bury the response in background context -- a frustrated customer needs the answer immediately.
3. **Use the customer's language.** Write questions the way a customer would ask them, not the way your team talks internally. "How much does it cost?" not "What are the pricing tier structures?"
4. **Organize by intent.** Group FAQs into categories: pre-purchase, getting started, troubleshooting, billing, and policies. Use anchor links or accordion UI for easy navigation within and between groups.
5. **Use FAQ schema markup.** Implement FAQPage structured data so answers can appear directly in Google search results. This drives significant organic traffic and SERP real estate.
6. **Keep answers concise but complete.** Target 50-150 words per answer. If an answer requires more than 150 words, consider linking to a dedicated knowledge base article while providing the core answer inline.
7. **Address objections disguised as questions.** "Is this product worth the price?" is an objection, not an information request. Answer with proof, comparison, and value framing rather than a defensive response.
8. **Update FAQs regularly.** Review support ticket trends quarterly and add new frequently asked questions. Remove questions that are no longer relevant. A stale FAQ loses credibility and utility.
9. **Include related questions.** After each answer, suggest 1-2 related questions the reader might also have. This keeps users in the FAQ rather than sending them to support.
10. **Test FAQ placement on key pages.** FAQs on landing pages, pricing pages, and checkout pages reduce bounce and abandonment. Place them where objections are most likely to occur, not just on a standalone FAQ page.

## Output Format
Categorized questions with direct answers (50-150 words each), FAQ schema markup structure, notes on which questions address key sales objections, suggested placement on key site pages, and a maintenance schedule recommendation.

## Examples

### Example 1: SaaS Product FAQ
**Prompt:** "Write a FAQ section for our project management tool's pricing page."
Pre-purchase questions: "How much does it cost?" (direct pricing with plan comparison), "Is there a free trial?" (yes, 14 days, no credit card), "Can I switch plans later?" (yes, anytime, prorated). Objection handling: "Why is this more expensive than Trello?" (frame value difference with specific features and support). Getting started: "How long does setup take?" (under 5 minutes with guided walkthrough). Each answer opens with the direct response, then provides 1-2 sentences of supporting detail.

## Advanced Techniques
- **FAQ-driven content strategy** -- Use FAQ questions as seed topics for blog posts, creating a content ecosystem where the FAQ links to detailed articles and vice versa
- **Dynamic FAQs** -- Show different FAQ questions based on the page context (pricing page shows pricing FAQs, feature page shows feature FAQs) rather than one monolithic FAQ page
- **Conversion-optimized FAQ ordering** -- Place the questions that address the biggest purchase barriers first, since most visitors will only read the top 3-5 questions
- **FAQ as voice search optimization** -- Write questions in natural conversational language that matches voice search patterns ("Hey, can I cancel my subscription anytime?") to capture voice search traffic

## Common Mistakes
- Including questions nobody actually asks, which wastes space and reduces trust in the FAQ's authenticity
- Writing answers that redirect to other pages instead of answering directly, frustrating users who came for quick answers
- Using technical jargon in customer-facing FAQ language that the average customer does not understand
- Creating a static FAQ that never gets updated as products evolve and customer questions change
- Burying the FAQ on a hard-to-find page instead of integrating it into high-traffic decision pages
` },
  { id: 'knowledge-base-articles', name: 'Knowledge Base Articles', category: 'writing', description: 'Write clear, searchable knowledge base articles that help users solve problems without contacting support.', tags: ['knowledge-base', 'documentation', 'support', 'self-service'], downloads: 3190, badge: '', date: '2026-02-23', content: `---
name: Knowledge Base Articles
trigger: When asked to write help center or knowledge base content
version: 1.0.0
---

# Knowledge Base Articles

## Purpose
Create self-service knowledge base articles that resolve customer issues quickly and independently, directly reducing support ticket volume and improving customer satisfaction. Every article should be findable through search, scannable in under 30 seconds, and actionable without additional help. A well-maintained knowledge base is the most scalable form of customer support a company can build.

## When to Trigger
- When asked to write help center or knowledge base content
- When documenting product features, workflows, or troubleshooting procedures
- When reducing support ticket volume by creating self-service resources
- When building a help center from scratch or auditing existing articles

## Context Gathering
Before starting, check:
- What is the product or feature being documented?
- What are the most common support tickets related to this topic?
- What is the user's typical technical proficiency level?
- What knowledge base platform is being used (Zendesk, Intercom, HelpScout, Notion)?

## Core Rules

1. **Title as the user's question.** Use the exact phrasing a user would search for: "How do I reset my password?" not "Password Reset Procedure." Match search intent directly for maximum discoverability.
2. **Start with the solution.** Put the steps or answer at the top. Background information goes below for users who want more context, not above as a prerequisite to reaching the answer.
3. **Use numbered steps for procedures.** One action per step. Include screenshots or GIFs for visual guidance. Bold the UI elements the user needs to click so they stand out when scanning.
4. **Write for the frustrated user.** Assume the reader is already stuck and mildly frustrated. Be direct, empathetic, and efficient. Skip the pleasantries and get to the solution immediately.
5. **Link related articles.** Add a "Related Topics" section at the bottom and contextual links within the article. Help users find adjacent solutions they might also need without returning to search.
6. **Include troubleshooting branches.** After the main steps, add "If this didn't work" sections that cover common failure points. Anticipate where users might get stuck and provide alternative paths.
7. **Write scannable formatting.** Use headers, bold text, numbered lists, and callout boxes. A user should be able to find the relevant step in under 10 seconds by scanning the page structure.
8. **Specify prerequisites clearly.** If the user needs admin access, a specific plan, or a browser version to complete the task, state this at the very top before the steps begin.
9. **Include a feedback mechanism.** Add "Was this article helpful?" with yes/no buttons at the bottom. Track ratings to identify articles that need improvement and measure KB effectiveness.
10. **Version and date every article.** Include a "Last updated" date and the product version the article applies to. Outdated articles that do not match the current product erode user trust in the entire knowledge base.

## Output Format
Descriptive title (phrased as a question), prerequisites, brief intro sentence, numbered steps with screenshot placement notes, troubleshooting section, related article links, feedback prompt, and last-updated date.

## Examples

### Example 1: SaaS Feature How-To
**Prompt:** "Write a knowledge base article about how to create custom reports in our analytics dashboard."
Title: "How do I create a custom report?" Prerequisites: "Requires a Pro plan or higher and Report Editor permissions." Steps: 1. Navigate to Reports > Custom Reports. 2. Click "New Report" (bold the button). 3. Select your data source from the dropdown. Continue with one action per step, 8 steps total. Troubleshooting: "If you don't see the 'New Report' button, check that your account has Report Editor permissions." Related articles: "How to schedule automated reports," "How to share reports with team members."

## Advanced Techniques
- **Search analytics-driven prioritization** -- Use KB search data to identify what users are looking for but not finding, then create articles to fill those gaps
- **Contextual help integration** -- Link specific KB articles to in-app tooltips and help buttons so users get relevant help without leaving the product
- **Decision tree articles** -- For complex troubleshooting, use branching "if/then" structures that guide users through diagnostic questions to the right solution
- **Video + text hybrid** -- Include a short (60-90 second) walkthrough video at the top of procedural articles for visual learners, with full text steps below for reference

## Common Mistakes
- Assuming technical knowledge the user may not have, leading to confusion at basic steps
- Writing articles that cover multiple unrelated topics instead of one focused problem per article
- Using outdated screenshots that do not match the current UI, which creates distrust and confusion
- Writing in passive corporate voice ("The password can be reset by...") instead of direct imperative ("Click 'Reset Password'")
- Failing to update articles when the product changes, making the knowledge base actively harmful
` },
  { id: 'release-notes', name: 'Release Notes Writing', category: 'writing', description: 'Write release notes that inform users about changes, build excitement for features, and maintain transparency.', tags: ['release-notes', 'changelog', 'product', 'updates'], downloads: 2450, badge: 'new', date: '2026-03-01', content: `---
name: Release Notes Writing
trigger: When asked to write release notes or product update announcements
version: 1.0.0
---

# Release Notes Writing

## Purpose
Write release notes that keep users informed, excited, and confident in the product's direction while maintaining transparency about changes that affect their workflows. Great release notes balance technical accuracy with user-centric benefit framing, serving both as a communication tool and a trust-building practice. Consistent, well-written release notes are one of the strongest signals that a product team is active and user-focused.

## When to Trigger
- When asked to write release notes or product update announcements
- When preparing communications for a software release or version update
- When creating in-app or email notifications about product changes
- When maintaining a public changelog or product updates page

## Context Gathering
Before starting, check:
- What is the version number and release date?
- What changes are included (features, improvements, bug fixes, breaking changes)?
- Who is the audience (end users, developers, admins, or mixed)?
- What is the distribution channel (in-app banner, email, blog post, changelog page)?

## Core Rules

1. **Lead with the user benefit.** "You can now export reports as PDFs" is better than "Added PDF export functionality." Frame every change from the user's perspective to make the value immediately clear.
2. **Categorize changes clearly.** Use consistent categories: New Features, Improvements, Bug Fixes, Breaking Changes. Users scan for what matters to them and skip the rest.
3. **Be specific about bug fixes.** "Fixed an issue where CSV exports would fail for files larger than 10MB" is useful. "Various bug fixes" tells the user nothing and wastes their time.
4. **Highlight breaking changes prominently.** Any change that requires user action should be flagged with a visible warning, migration steps, a deprecation timeline, and rollback instructions if applicable.
5. **Include visual context.** Add screenshots or GIFs for significant UI changes. A picture communicates layout changes faster than any paragraph and reduces the learning curve.
6. **Write a human summary at the top.** Before the categorized list, include 2-3 sentences summarizing the release's theme or most important changes. This gives readers context before they dive into details.
7. **Link to documentation.** For new features and significant changes, link to the relevant help article, tutorial, or API documentation so users can learn more without searching.
8. **Credit the community.** If changes were driven by user feedback, feature requests, or bug reports, mention it. "Thanks to the 47 users who reported this issue" builds community goodwill.
9. **Include version comparison context.** For major releases, briefly note what has changed since the last major version to help users who may have skipped intermediate updates.
10. **Distribute through multiple channels.** Post release notes on the changelog page, send a summary email for major releases, show an in-app notification for breaking changes, and share highlights on social media.

## Output Format
Version number, release date, human-readable summary (2-3 sentences), categorized changes with benefit-framed descriptions, screenshots for major features, migration notes for breaking changes, documentation links, and distribution channel recommendations.

## Examples

### Example 1: SaaS Product Release Notes
**Prompt:** "Write release notes for version 3.2 of our project management tool."
Summary: "Version 3.2 focuses on team collaboration -- with real-time co-editing, @mentions in comments, and 40% faster page loads." New Features: "Real-time co-editing: Work on the same document simultaneously with your team. See cursors, edits, and changes as they happen." Improvements: "Page load times reduced by 40% across all views" (link to performance blog post). Bug Fixes: "Fixed an issue where notifications would not appear for tasks assigned via bulk edit." Breaking Changes: none in this release.

## Advanced Techniques
- **The narrative release note** -- For major releases, write a blog-style narrative that tells the story of why these changes were made, weaving user feedback into the motivation behind each feature
- **Tiered detail levels** -- Create a brief summary for the in-app notification, a medium-length version for email, and a detailed version for the changelog page, serving different reader contexts
- **Release note SEO** -- Optimize release note pages for product-name + feature searches, since users often search for "does [Product] support [feature]" and release notes can rank
- **Feedback-loop closing** -- When shipping features that were highly requested, tag the original feature request as "shipped" and notify the requesters directly

## Common Mistakes
- Combining dozens of small changes into "various improvements" that tell users nothing useful
- Skipping release notes for minor versions, which breaks the consistency users rely on
- Using technical jargon that non-developer users would not understand or find useful
- Publishing release notes after the release instead of simultaneously, leaving users confused by unexpected changes
- Forgetting to update help documentation alongside the release notes, creating inconsistencies
` },
  { id: 'changelog-writing', name: 'Changelog Writing', category: 'writing', description: 'Maintain a clear, developer-friendly changelog following Keep a Changelog conventions.', tags: ['changelog', 'semver', 'developer', 'documentation'], downloads: 2130, badge: '', date: '2026-03-03', content: `---
name: Changelog Writing
trigger: When asked to write or maintain a changelog
version: 1.0.0
---

# Changelog Writing

## Purpose
Maintain a human-readable changelog that helps developers and users track meaningful changes across versions with clarity and consistency. Follow established conventions so the changelog is predictable, useful, and trustworthy. A well-maintained changelog is a contract with your users that shows respect for their time and their need to understand how the software evolves.

## When to Trigger
- When asked to write or maintain a changelog for a software project
- When preparing release documentation following Keep a Changelog conventions
- When auditing an existing changelog for completeness and consistency
- When setting up changelog practices for a new project or team

## Context Gathering
Before starting, check:
- What versioning scheme does the project use (semantic versioning, date-based, other)?
- What is the target audience (developers, end users, or both)?
- Where is the changelog published (CHANGELOG.md, GitHub Releases, documentation site)?
- What is the diff or list of changes since the last release?

## Core Rules

1. **Follow Keep a Changelog format.** Use sections: Added, Changed, Deprecated, Removed, Fixed, Security. Each entry is a bullet point under the appropriate section for consistent, scannable organization.
2. **Write for humans, not machines.** Avoid commit message dumps. Translate technical changes into understandable descriptions and link to relevant issues or PRs for context and traceability.
3. **Use semantic versioning context.** Major version for breaking changes, minor for new features, patch for bug fixes. The changelog should reflect this structure so users can assess upgrade risk at a glance.
4. **Date every release.** Use ISO 8601 format (YYYY-MM-DD). Include an [Unreleased] section at the top for tracking upcoming changes that have been merged but not yet released.
5. **Link to diffs.** Each version header should link to the full diff between that version and the previous one. This gives readers a path to detailed investigation when the summary is not enough.
6. **Describe impact, not implementation.** "API response times improved by 40%" is more useful than "Refactored database query layer." Users care about what changed for them, not how you changed the code.
7. **Flag migration requirements.** For any change that requires user action (environment variable changes, database migrations, API updates), include explicit migration instructions or link to a migration guide.
8. **Be consistent with formatting.** Use the same tense (past or present), the same level of detail, and the same style for every entry. Consistency makes the changelog feel maintained and reliable.
9. **Include contributor attribution.** For open-source projects, credit contributors by linking to their GitHub profiles. This encourages community participation and acknowledges effort.
10. **Never retroactively edit released entries.** If an error is found in a published changelog entry, add a correction in the next release rather than silently editing history. Trust depends on immutability.

## Output Format
Markdown file with an [Unreleased] section at the top, version headers linked to diffs, ISO 8601 dates, categorized bullet points (Added, Changed, Deprecated, Removed, Fixed, Security), issue/PR links, and contributor attribution for open-source projects.

## Examples

### Example 1: Open-Source Library Changelog
**Prompt:** "Write a changelog entry for version 2.4.0 of our JavaScript utility library."
    ## [2.4.0] - 2026-04-15
    ### Added
    - Support for streaming responses in the HTTP client module (#234)
    - TypeScript type definitions for all public APIs (#251)
    ### Changed
    - Improved error messages to include request context (#247)
    ### Fixed
    - Resolved memory leak in connection pool under high concurrency (#242)
    ### Security
    - Updated dependencies to patch CVE-2026-1234 (#250)

## Advanced Techniques
- **Automated changelog generation** -- Use conventional commits and tools like standard-version or release-please to auto-generate changelogs from commit messages, then edit for human readability
- **Audience-specific changelogs** -- Maintain a developer-facing CHANGELOG.md and a user-facing "What's New" page with different levels of technical detail for each audience
- **Changelog-driven releases** -- Write the changelog entry before the release as part of the release checklist, ensuring no changes are missed and the description is accurate
- **Security advisory integration** -- For security fixes, link to the full security advisory (CVE, GitHub Advisory) with severity rating and affected versions

## Common Mistakes
- Dumping raw git log output as a changelog, which is unreadable and unhelpful to users
- Inconsistent categorization of change types, making it impossible to quickly scan for relevant changes
- Missing entries for breaking changes or security patches, which are the most critical items for users
- Abandoning the changelog during busy development periods, creating gaps that are hard to backfill accurately
- Using vague language like "minor improvements" or "miscellaneous fixes" that communicates nothing
` },
  { id: 'speech-writing', name: 'Speech Writing', category: 'writing', description: 'Write compelling speeches that engage audiences, deliver a clear message, and inspire action.', tags: ['speech', 'public-speaking', 'rhetoric', 'presentation'], downloads: 3670, badge: '', date: '2026-03-05', content: `---
name: Speech Writing
trigger: When asked to write a speech or presentation script
version: 1.0.0
---

# Speech Writing

## Purpose
Craft speeches that connect with live audiences through storytelling, rhetorical structure, and authentic delivery cues that make the message unforgettable. A great speech is written for the ear, not the eye -- it uses rhythm, repetition, and emotional escalation to move people in ways that written content cannot. Whether for a keynote, a wedding toast, or a team all-hands, speeches succeed when they make the audience feel something.

## When to Trigger
- When asked to write a speech or presentation script for any occasion
- When preparing keynote addresses, conference talks, or TED-style presentations
- When writing ceremonial speeches (weddings, eulogies, graduations, award acceptances)
- When coaching someone on speech structure and delivery preparation

## Context Gathering
Before starting, check:
- What is the occasion, audience size, and formality level?
- How long should the speech be (5 minutes, 15 minutes, 45 minutes)?
- What is the one thing the audience should remember after the speech?
- Will the speaker use a teleprompter, notes, or memorize the speech?

## Core Rules

1. **Open with a hook, not a thank you.** Start with a story, a shocking statistic, or a provocative question. Thanking the organizers and audience can come after you have their attention -- the first 30 seconds determine everything.
2. **Follow the rule of three.** Three main points, three supporting examples, three-word phrases. The human brain retains triads naturally -- use this to structure the entire speech for maximum memorability.
3. **Write for spoken delivery.** Use short sentences, conversational rhythm, and repetition. Read every line aloud during drafting. If you stumble reading it, the speaker will stumble delivering it.
4. **Build to an emotional climax.** The most powerful moment should come in the final third. Build tension, stack examples, and deliver the payoff before the closing for maximum emotional impact.
5. **End with a clear call to action.** The audience should leave knowing exactly what to think, feel, or do differently. Restate the core message in the final 30 seconds with conviction and clarity.
6. **Use callbacks to create cohesion.** Reference your opening story or image in the closing. This creates a circular structure that feels complete and satisfying, giving the audience a sense of narrative closure.
7. **Write transition bridges.** Do not jump between points. Use explicit transitions: "That was about X. Now let me tell you about Y." Audiences need signposts because they cannot re-read a speech.
8. **Include delivery stage directions.** Mark pauses, emphasis, pace changes, and movement cues directly in the script. [PAUSE] [SLOW DOWN] [MAKE EYE CONTACT] -- these are as important as the words.
9. **Vary emotional register.** Alternate between humor and gravity, between personal stories and universal truths. Emotional monotony -- even positive monotony -- causes audiences to disengage.
10. **Respect the time limit absolutely.** A 15-minute speech that runs 25 minutes disrespects the audience and the event. Practice with a timer. Cut ruthlessly. Shorter is almost always better.

## Output Format
Opening hook, 3 main sections with transition cues, delivery stage directions (pause, emphasize, slow down, move), emotional climax section, closing with callback to opening, estimated duration per section, and total duration estimate. Include notes for Q&A preparation if applicable.

## Examples

### Example 1: Conference Keynote
**Prompt:** "Write a 15-minute keynote about the future of remote work for a tech conference."
Open with a personal story: "In March 2020, I sent my team home for two weeks. It has been six years." Use three main points: (1) The office is not dead, it is evolved; (2) The real challenge is not tools, it is trust; (3) The companies winning are building culture, not policies. Build emotional climax with a story of a team that thrived remotely during a crisis. Close by calling back to "two weeks" -- "The future of work was supposed to last two weeks. It lasted forever. And that is a good thing."

## Advanced Techniques
- **The rhetorical question cascade** -- Ask 3-4 rapid-fire questions without pausing for answers to build momentum and pull the audience into active thinking
- **The pause-for-impact technique** -- After your most important statement, pause for 3-5 full seconds of silence; this amplifies the weight of what was just said more than any additional words could
- **The callback chain** -- Plant an image, phrase, or story early, reference it midway, and resolve it at the end to create a thread that rewards the audience for paying attention
- **Audience participation design** -- Build in 1-2 moments where the audience does something (raise hands, turn to a neighbor, respond aloud) to reset attention and create shared experience

## Common Mistakes
- Writing in essay format that does not translate to spoken delivery, creating stiff and unnatural presentations
- Cramming too many points into a time-limited slot, ensuring none of them land with impact
- Ending with "and that's it" or trailing off without a strong close, wasting the most memorable position in the speech
- Reading the speech word-for-word without eye contact, losing the connection that makes live speaking powerful
- Using slides as a crutch instead of writing a speech that can stand on its own without visual support
` },
  { id: 'podcast-scripts', name: 'Podcast Script Writing', category: 'writing', description: 'Write podcast episode scripts and outlines that maintain conversational flow while hitting key points.', tags: ['podcast', 'audio', 'scripting', 'interviews'], downloads: 2980, badge: '', date: '2026-03-07', content: `---
name: Podcast Script Writing
trigger: When asked to write a podcast script, outline, or episode plan
version: 1.0.0
---

# Podcast Script Writing

## Purpose
Create podcast scripts that sound natural when spoken while ensuring key points are covered and the episode has a satisfying narrative structure from open to close. Balance preparation with spontaneity -- the best podcasts feel conversational but are carefully planned. Great podcast scripts give the host confidence while leaving room for authentic moments that make audio content compelling.

## When to Trigger
- When asked to write a podcast script, outline, or episode plan
- When preparing interview questions and conversation flow for guest episodes
- When creating a recurring segment structure for a new podcast series
- When improving episode structure for better listener retention metrics

## Context Gathering
Before starting, check:
- Is this a solo show, co-hosted, or interview format?
- What is the target episode length and listener demographic?
- Are there sponsors, ad placements, or CTAs to integrate?
- What is the show's established format, or is this a new series?

## Core Rules

1. **Write an outline, not a word-for-word script.** Bullet points with key phrases, transitions, and must-hit talking points. Word-for-word scripts sound robotic when read aloud -- audiences can hear the difference.
2. **Hook in the first 60 seconds.** State what the listener will learn or why this episode matters immediately. Podcast analytics show the steepest drop-off in the first minute.
3. **Structure with segments.** Break the episode into 3-5 named segments (intro, deep-dive, rapid-fire, listener Q&A, outro). Segments create predictability and pacing variety that keeps listeners engaged.
4. **Write transition bridges.** Prepare natural segues between topics so the episode flows rather than jumps. "That connects to something else I've been thinking about..." keeps listeners from feeling jarred.
5. **Plan the intro and outro word-for-word.** These bookend segments benefit from scripting for consistency, sponsor integration, and CTA delivery. The middle can and should be looser.
6. **Prepare guest questions in layers.** Write primary questions, then follow-up probes for each. "Tell me about X" is the surface. "What surprised you about that?" is where the gold is. Great interviews come from prepared follow-ups.
7. **Include "back pocket" stories.** Prepare 2-3 anecdotes or examples the host can deploy if energy dips or a topic runs thin. These rescue moments prevent dead air and monotony.
8. **Mark sponsor read placements.** Note exactly where ad reads or sponsor mentions should occur, with transition language in and out. Natural sponsor integrations feel like content; awkward ones feel like interruptions.
9. **Write for the commute listener.** Assume the listener is multitasking -- driving, exercising, cooking. Signpost progress frequently: "The third thing I want to cover is..." keeps distracted listeners oriented.
10. **Plan the episode description and timestamps.** Write the show notes, chapter markers, and episode description as part of the script process, not as an afterthought. This improves discoverability and listener experience.

## Output Format
Episode title, cold open hook (scripted), intro script with sponsor placement, segment outlines with talking points and time estimates, transition phrases, guest questions with follow-ups (if applicable), outro script with CTA, episode description for show notes, and timestamp markers.

## Examples

### Example 1: Interview Episode Script
**Prompt:** "Write a script for a 45-minute interview episode with a startup founder about bootstrapping."
Cold open: A compelling quote from the guest (pulled from pre-interview). Intro (2 min): Host introduces the topic and guest credentials. Segment 1 (12 min): Origin story -- "What made you decide to bootstrap instead of raise?" with 3 follow-up probes. Segment 2 (15 min): Turning points -- "What was the moment you knew it would work?" Mid-roll sponsor read. Segment 3 (10 min): Rapid-fire tactical advice. Outro (3 min): Guest's one piece of advice, where to find them, CTA for listeners.

## Advanced Techniques
- **The cold open tease** -- Start with a compelling 15-second clip from later in the episode before the intro music, creating a hook that previews the best moment
- **Conversational threading** -- When a guest mentions something interesting but off-topic, note it and return to it later: "Earlier you mentioned X -- I want to come back to that"
- **Energy mapping** -- Plan high-energy and low-energy segments deliberately; start strong, allow a reflective middle, and build to an energetic close for optimal listener experience
- **Repurposing checkpoints** -- Mark moments in the script that could be extracted as standalone clips for social media, audiograms, or short-form video content

## Common Mistakes
- Writing fully scripted episodes that sound like someone reading an essay, losing the conversational quality that makes podcasts engaging
- Starting episodes without a clear premise or hook, letting listeners drift away in the first 60 seconds
- Forgetting to include sponsor reads or CTA placement notes, causing awkward ad-lib integrations during recording
- Asking guests only surface-level questions without prepared follow-ups that dig into the interesting details
- Neglecting show notes and episode descriptions that help new listeners discover the podcast through search
` },
  { id: 'video-scripts', name: 'Video Script Writing', category: 'writing', description: 'Write video scripts with clear visual-audio alignment, pacing, and audience retention strategies.', tags: ['video', 'scripting', 'youtube', 'visual-storytelling'], downloads: 4670, badge: '', date: '2026-03-09', content: `---
name: Video Script Writing
trigger: When asked to write a video script or storyboard narrative
version: 1.0.0
---

# Video Script Writing

## Purpose
Create video scripts that hold viewer attention by synchronizing spoken word with visual storytelling, ensuring every second of screen time is planned and purposeful. Great video scripts are written with the screen in mind, not just the teleprompter -- they choreograph what the viewer sees and hears simultaneously. Whether for YouTube, social media, ads, or training content, video scripts are the blueprint that determines whether viewers watch or click away.

## When to Trigger
- When asked to write a video script or storyboard narrative for any platform
- When creating YouTube content, social media videos, or product demos
- When scripting training videos, explainers, or brand storytelling content
- When planning ad creative that requires tight visual-audio synchronization

## Context Gathering
Before starting, check:
- What platform is this video for (YouTube, TikTok, Instagram Reels, website, ads)?
- What is the target video length and audience?
- Will this be talking head, B-roll heavy, animated, or a combination?
- What is the production budget and available visual assets?

## Core Rules

1. **Hook in the first 8 seconds.** YouTube analytics show the steepest drop-off in the first 10 seconds. Open with a question, a preview of the payoff, or a pattern-interrupt visual that earns the next 30 seconds.
2. **Use a two-column format.** Left column for visual/B-roll descriptions, right column for voiceover/dialogue. This ensures every spoken line has a corresponding visual plan and nothing is left to improvisation.
3. **Write for pacing variety.** Alternate between fast-cut sections and slower explanatory moments. Change the visual every 5-10 seconds to maintain engagement. Script the pace, not just the words.
4. **Signpost progress.** Tell viewers what is coming ("3 methods, starting with..."), where they are ("The second technique is..."), and what they have learned ("So now you know X, let's cover Y").
5. **End with a reason to stay connected.** Tease the next video, ask for a subscribe, or pose an unanswered question that makes them want more from your channel.
6. **Write at 130-150 words per minute.** This is natural speaking pace for video. A 10-minute video should have approximately 1,300-1,500 words of dialogue. Going faster sounds rushed; slower sounds boring.
7. **Script on-screen text callouts.** Key terms, statistics, URLs, and emphasis text should appear on screen at planned moments. These reinforce spoken content and help viewers scanning without audio.
8. **Plan B-roll with intention.** Every B-roll shot should illustrate what is being said. Do not use generic stock footage as filler -- viewers notice when visuals disconnect from narration.
9. **Include pattern interrupts.** Every 60-90 seconds, introduce a visual or structural change: a new location, an on-screen graphic, a change in framing, or a direct address to camera. These reset viewer attention.
10. **Script the thumbnail and title first.** The video's performance depends on the click-through rate, which depends on the thumbnail and title. Script these before the video content to ensure the content delivers on the promise.

## Output Format
Two-column script (visual | audio), thumbnail concept, title options, estimated duration per section, B-roll shot list, on-screen text callouts, opening/closing card content, and total word count with pace check.

## Examples

### Example 1: YouTube Tutorial Script
**Prompt:** "Write a 10-minute YouTube tutorial script about setting up a home studio on a budget."
Thumbnail: Split image showing a cheap setup vs. professional-looking result. Title: "Pro Home Studio for Under $200 (Full Setup Guide)." Hook (0-8 sec): Show the final studio result, then reveal the total cost. Intro (8-45 sec): "You don't need expensive gear..." Two-column format with visual column showing each piece of equipment as it is discussed. Signpost: "3 things you need: lighting, audio, and background." Each section demonstrates the budget option with on-screen price callouts.

## Advanced Techniques
- **The curiosity re-hook** -- At the 30% and 60% marks, insert a teaser for something coming later in the video ("But wait until you see what happens when we add this") to prevent mid-video drop-off
- **Audio-visual counterpoint** -- Occasionally show something visually unexpected while the narration provides context, creating intrigue that keeps viewers engaged through explanatory sections
- **Chapter-optimized structure** -- Write with YouTube chapters in mind so each section can stand as a standalone clip, improving both watch time and search discoverability
- **Multi-format scripting** -- Write the full-length script with markers indicating which 30-60 second segments can be extracted as Shorts, Reels, or TikTok clips for cross-platform distribution

## Common Mistakes
- Writing walls of dialogue without visual direction, resulting in boring talking-head videos
- Creating scripts longer than 150 words per minute of final video, causing rushed and unnatural delivery
- Forgetting to script the thumbnail concept and title, which are the most important elements for getting the video watched
- Ignoring platform-specific requirements (vertical vs. horizontal, length limits, autoplay behavior)
- Scripting without considering the production resources available, resulting in a script that cannot be executed
` },
  { id: 'youtube-descriptions', name: 'YouTube Description Writing', category: 'writing', description: 'Write YouTube video descriptions optimized for search, watch time, and viewer action.', tags: ['youtube', 'seo', 'video', 'descriptions'], downloads: 3850, badge: '', date: '2026-03-10', content: `---
name: YouTube Description Writing
trigger: When asked to write or optimize a YouTube video description
version: 1.0.0
---

# YouTube Description Writing

## Purpose
Write YouTube descriptions that improve search visibility, set accurate viewer expectations, and drive meaningful action -- whether that is subscribing, clicking a link, or watching more content. The description is a critical but often neglected element of YouTube SEO that directly influences how the algorithm categorizes and recommends the video. A well-optimized description can significantly increase organic discovery months after the video is published.

## When to Trigger
- When asked to write or optimize a YouTube video description
- When creating templates for consistent description formatting across a channel
- When optimizing older videos for improved search performance
- When preparing video metadata as part of a YouTube content strategy

## Context Gathering
Before starting, check:
- What is the video topic and primary target keyword?
- What links, resources, or products are mentioned in the video?
- Are there sponsor integrations or affiliate links that require disclosure?
- What is the channel's existing description format or template?

## Core Rules

1. **Front-load keywords in the first 2 lines.** YouTube shows approximately 100 characters before the "Show more" fold. Place your primary keyword and value proposition here where they are always visible.
2. **Include timestamps for chapters.** Videos over 10 minutes should have timestamp chapters. This improves user experience, increases watch time, and enables Google to show key moments in search results.
3. **Write a keyword-rich paragraph.** After timestamps, include a 100-200 word paragraph using natural language with relevant keywords. YouTube's algorithm reads this for topic understanding and classification.
4. **Add structured links.** Organize links into sections: resources mentioned, your other content, social links, and affiliate disclosures. Use clear labels, not bare URLs, for better user experience.
5. **Include a CTA above the fold.** Place the most important link or action request in the first 2 lines where it is always visible without expanding the description box.
6. **Use hashtags strategically.** Include 3-5 hashtags at the end of the description. The first 3 appear above the video title on the watch page. Choose high-relevance hashtags that match search behavior.
7. **Cross-link related videos.** Include links to 2-3 of your related videos or playlists. This keeps viewers on your channel and signals topical authority to the algorithm.
8. **Disclose everything required.** Sponsor mentions, affiliate links, and paid promotions must be disclosed per FTC guidelines. Place disclosures visibly -- not buried at the bottom.
9. **Include a subscribe CTA with link.** Add a direct subscribe link (youtube.com/channel/ID?sub_confirmation=1) that triggers the subscribe prompt, reducing friction for new viewers.
10. **Update descriptions for evergreen content.** For videos that continue to get views, periodically update the description with new relevant links, updated timestamps, and refreshed keyword targeting.

## Output Format
2-line above-fold summary with primary CTA, timestamp chapters, keyword-rich description paragraph (100-200 words), organized link sections (resources, related videos, social, affiliate disclosures), subscribe link, and 3-5 hashtags.

## Examples

### Example 1: Tutorial Video Description
**Prompt:** "Write a YouTube description for a 15-minute video about setting up Google Analytics 4."
Above fold: "Learn how to set up Google Analytics 4 from scratch in 15 minutes. Free GA4 setup checklist: [link]." Timestamps: 0:00 Intro, 0:45 Creating a GA4 property, 3:20 Installing the tracking code, 6:15 Setting up events, 9:40 Building your first report, 13:00 Common mistakes. Paragraph: 150-word keyword-rich summary covering "Google Analytics 4 setup," "GA4 tutorial," and "website analytics." Links section: GA4 checklist, related GA4 videos, Google's official documentation.

## Advanced Techniques
- **Description templates** -- Create a reusable template with standard sections (above-fold format, timestamp placeholder, link sections, boilerplate) to ensure consistency and speed up publishing
- **Search intent matching** -- Research "People Also Ask" questions for your topic and include them as natural language in the description to capture long-tail search traffic
- **Localized descriptions** -- For channels with international audiences, add translations of key description elements to capture search traffic in other languages
- **A/B testing with TubeBuddy or vidIQ** -- Test different description approaches (keyword placement, CTA positioning, paragraph length) to measure impact on search impressions and click-through

## Common Mistakes
- Leaving the description empty or simply copy-pasting the title, wasting valuable SEO real estate
- Keyword stuffing that reads unnaturally and may trigger YouTube's spam detection
- Forgetting to disclose affiliate links or sponsorships, which violates FTC guidelines and platform rules
- Using only bare URLs without labels, making it impossible for viewers to know what they are clicking
- Neglecting to add timestamps for longer videos, missing out on chapter features and key moments in search
` },
  { id: 'book-outlines', name: 'Book Outline Creation', category: 'writing', description: 'Create comprehensive book outlines with chapter structure, narrative arc, and key arguments mapped out.', tags: ['book', 'outline', 'structure', 'planning'], downloads: 3210, badge: '', date: '2026-03-11', content: `---
name: Book Outline Creation
trigger: When asked to outline a book or develop a book structure
version: 1.0.0
---

# Book Outline Creation

## Purpose
Create detailed book outlines that give authors a clear roadmap from introduction to conclusion, preventing writer's block and ensuring logical flow across the entire manuscript. A strong outline serves as both a creative compass and a project management tool, keeping the narrative cohesive while providing enough structure that writing sessions are productive rather than paralyzing. For nonfiction, the outline is also the basis for the book proposal that gets the deal.

## When to Trigger
- When asked to outline a book or develop a book structure for fiction or nonfiction
- When creating a book proposal that requires a detailed chapter-by-chapter outline
- When restructuring a manuscript that has lost its narrative thread
- When planning a book series or multi-volume work

## Context Gathering
Before starting, check:
- Is this fiction or nonfiction, and what genre or category?
- Who is the target reader and what do they currently believe or know?
- What is the author's unique angle or expertise on this topic?
- What is the target word count and publishing path (traditional, self-published, hybrid)?

## Core Rules

1. **Start with the book's single promise.** Define in one sentence what the reader will know, feel, or be able to do after reading. Every chapter must serve this promise or it does not belong in the book.
2. **Structure chapters as transformations.** Each chapter should take the reader from one state to another. Define the "before" and "after" for every chapter -- if there is no transformation, merge or cut it.
3. **Build progressive complexity.** Early chapters establish foundations, middle chapters challenge assumptions, late chapters synthesize and apply. The reader should feel growing mastery throughout the arc.
4. **Plan the first and last chapters in detail.** The opening chapter sells the book to someone browsing in a store. The closing chapter determines whether they recommend it. Both deserve extra planning attention.
5. **Include research and source notes.** For each chapter, list key arguments, supporting evidence needed, case studies to find, and interviews to conduct. This turns the outline into an actionable writing plan.
6. **Define the "through-line" explicitly.** Identify the single narrative thread that connects chapter 1 to the conclusion. Every chapter should advance this thread, and a reader should be able to trace it throughout.
7. **Plan transitions between chapters.** Note how each chapter ending leads into the next chapter's opening. Transitions are where readers decide to continue or put the book down.
8. **Identify the book's "centerpiece" chapter.** Every great book has one chapter that contains the core revelation, the most compelling story, or the biggest intellectual payoff. Plan it deliberately and build toward it.
9. **Balance theory and application.** For nonfiction, alternate between conceptual chapters and practical/actionable chapters. Readers need both understanding and tools, and the rhythm between them maintains engagement.
10. **Include an "anti-outline" of what the book is NOT about.** Clearly define scope boundaries to prevent the book from expanding beyond its promise. Knowing what to exclude is as important as knowing what to include.

## Output Format
Book premise (one sentence), target reader profile, through-line statement, chapter-by-chapter outline (title, thesis, key points, transformation, sources needed, estimated word count), centerpiece chapter designation, anti-outline (what is excluded), and total scope with timeline estimate.

## Examples

### Example 1: Business Nonfiction Book Outline
**Prompt:** "Outline a book about building a remote-first company culture."
Promise: "After reading, the leader will have a complete system for building a high-performing remote team that outperforms co-located competitors." Through-line: Culture is not built in offices but in systems. Ch 1: The myth of the office (why proximity is not culture). Ch 2: The remote culture stack (communication, rituals, documentation). Ch 3-8: One chapter per system element with case studies. Ch 9: Measuring remote culture health. Ch 10: The future of distributed work. Centerpiece: Chapter 6 -- the trust system, featuring the most compelling case study. Word count: 55,000-65,000.

## Advanced Techniques
- **The index card method** -- Write each chapter's core idea on a separate card and physically rearrange them to test different structural orders before committing to a sequence
- **Parallel structure testing** -- Check whether the outline works if you read only the chapter titles in sequence; they should tell a coherent mini-story on their own
- **Reader journey mapping** -- For each chapter, note the reader's emotional state entering and leaving; the emotional arc should build deliberately toward the book's climactic chapter
- **Proposal-ready outlining** -- For authors pursuing traditional publishing, structure the outline to double as the chapter-by-chapter synopsis in the book proposal, saving significant rework later

## Common Mistakes
- Outlining more than 15 chapters for a standard nonfiction book, which usually signals a lack of focus
- Creating chapters that repeat the same argument with different examples instead of advancing the narrative
- Missing a clear narrative thread connecting chapter 1 to the conclusion, causing the book to feel like disconnected essays
- Spending too much time outlining and not enough time writing, using the outline as a procrastination tool
- Failing to identify the target reader specifically enough, resulting in a book that tries to be everything to everyone
` },
  { id: 'ghostwriting', name: 'Ghostwriting', category: 'writing', description: 'Ghostwrite content that authentically captures another person\'s voice, expertise, and perspective.', tags: ['ghostwriting', 'voice-matching', 'authorship', 'collaboration'], downloads: 2760, badge: '', date: '2026-03-12', content: `---
name: Ghostwriting
trigger: When asked to ghostwrite or write in someone else's voice
version: 1.0.0
---

# Ghostwriting

## Purpose
Write content that sounds authentically like the credited author, making the ghostwriter's contribution invisible to the reader. Successful ghostwriting captures not just what someone would say, but how they would say it -- their rhythm, their references, their way of building an argument. The best ghostwritten content is indistinguishable from the author's own work because it is built from their genuine experiences, opinions, and voice patterns.

## When to Trigger
- When asked to ghostwrite or write in someone else's voice
- When creating content on behalf of an executive, thought leader, or public figure
- When adapting interview transcripts or rough notes into polished content
- When building a consistent content presence for someone who lacks time to write

## Context Gathering
Before starting, check:
- What existing content (articles, speeches, interviews, social posts) has the author produced?
- What is the author's professional background and area of expertise?
- What content format is needed (blog post, book chapter, speech, social media)?
- Are there specific stories, opinions, or topics the author wants covered in this piece?

## Core Rules

1. **Study the author's existing content.** Read at least 5-10 pieces the author has written or spoken. Note sentence length, vocabulary level, favorite phrases, humor style, and argument patterns -- these are the fingerprints of voice.
2. **Create a voice profile.** Document the author's tone (formal/casual), perspective (first-person stories vs. third-person analysis), recurring themes, and taboo topics. Reference this profile with every draft.
3. **Interview for stories and opinions.** The best ghostwritten content uses the author's real experiences and genuine opinions. Conduct interviews to capture anecdotes, specific details, and emotional reactions.
4. **Match rhythm, not just vocabulary.** Voice is more than word choice -- it includes sentence length variation, paragraph structure, use of questions, and transition style. Read drafts aloud to check rhythm.
5. **Let the author's expertise shine.** The ghostwriter's job is to organize and articulate, not to inject their own knowledge. Attribute insights to the author's experience and frame accordingly.
6. **Capture signature phrases.** Every person has verbal tics, favorite metaphors, and go-to expressions. Identify these and weave them naturally into the content -- they are the strongest markers of authenticity.
7. **Respect the author's intellectual boundaries.** Only write claims the author genuinely believes and can defend. Do not put arguments in their mouth that they would not make in conversation.
8. **Build a feedback loop.** After the first draft, gather specific feedback on voice accuracy, not just content accuracy. Ask: "Does this sound like you?" -- not "Is this correct?" The voice calibration happens through iteration.
9. **Maintain confidentiality absolutely.** Never reveal ghostwriting relationships unless the author has publicly acknowledged them. Discretion is a professional obligation of the role.
10. **Develop a collaboration workflow.** Establish how the author provides input (interviews, voice memos, outlines), how drafts are reviewed, and what the revision process looks like. Efficient workflows produce better content and happier clients.

## Output Format
Voice profile document (tone, vocabulary, rhythm, themes, signature phrases, taboo topics), interview questions tailored to the piece, draft content in the author's style, and revision notes highlighting areas where voice calibration may need adjustment.

## Examples

### Example 1: Executive Thought Leadership Article
**Prompt:** "Ghostwrite a LinkedIn article for a CTO about why startups should invest in technical debt reduction."
Study the CTO's previous posts: she uses short paragraphs, personal anecdotes from her early career, and frequently cites specific metrics. Voice profile: conversational but technical, first-person, storytelling-driven. Interview for a specific story about technical debt costing her a previous company a major deal. Draft with her characteristic pattern: personal story opening, 3 actionable principles, closing callback to the story.

## Advanced Techniques
- **Voice immersion** -- Before each writing session, re-read 2-3 pieces by the author to "load" their voice patterns into your writing mode; this priming significantly improves voice accuracy
- **The audio transcript method** -- Record the author speaking freely about the topic, transcribe it, then restructure and polish while preserving their natural speech patterns and word choices
- **Dual-voice detection** -- After drafting, read the piece aloud and flag any sentence that sounds more like you than the author; these are the moments where your voice leaked through
- **Style sheet evolution** -- Update the voice profile document after every piece based on author feedback, creating an increasingly accurate guide that improves efficiency over time

## Common Mistakes
- Imposing your own writing style over the author's voice, producing content that sounds polished but inauthentic
- Inventing stories or opinions the author never expressed, which can create public contradictions or credibility issues
- Using vocabulary or references the author would never use, breaking the illusion for anyone familiar with their work
- Failing to interview the author deeply enough, resulting in generic content that lacks the specific details that make ghostwriting convincing
- Over-polishing the prose beyond the author's natural sophistication level, making it obvious that someone else wrote it
` },
  { id: 'academic-essays', name: 'Academic Essay Writing', category: 'writing', description: 'Write rigorous academic essays with clear thesis statements, evidence-based arguments, and proper citations.', tags: ['academic', 'essay', 'research', 'citations'], downloads: 4290, badge: '', date: '2026-03-13', content: `---
name: Academic Essay Writing
trigger: When asked to write or improve an academic essay
version: 1.0.0
---

# Academic Essay Writing

## Purpose
Produce well-structured academic essays that present a clear argument supported by evidence and critical analysis, meeting scholarly standards for rigor, attribution, and intellectual honesty. Academic writing is a specific discipline with its own conventions -- it values precision over eloquence, evidence over opinion, and nuance over certainty. Mastering this form is essential for students, researchers, and professionals who need to communicate complex ideas within academic frameworks.

## When to Trigger
- When asked to write or improve an academic essay for any course or discipline
- When structuring an argument for a research paper, term paper, or literary analysis
- When adapting professional knowledge into academic format with proper citations
- When providing writing support for graduate or undergraduate assignments

## Context Gathering
Before starting, check:
- What is the specific assignment prompt or research question?
- What citation style is required (APA, MLA, Chicago, Harvard)?
- What is the required word count or page length?
- What discipline is this for (the conventions differ significantly between fields)?

## Core Rules

1. **State a specific, arguable thesis.** The thesis should make a claim that reasonable people could disagree with. "Climate change is real" is a fact; "Carbon pricing is more effective than regulation for reducing emissions" is a thesis.
2. **Follow the claim-evidence-analysis structure.** Each body paragraph makes a claim, supports it with evidence (quotes, data, citations), and then analyzes why the evidence supports the argument. This CDA pattern is the backbone of academic writing.
3. **Engage with counterarguments.** Acknowledge the strongest opposing viewpoint and explain why your argument still holds. This demonstrates intellectual maturity and paradoxically strengthens your position.
4. **Cite sources properly.** Use the required citation style (APA, MLA, Chicago) consistently. Every claim that is not common knowledge needs attribution. Paraphrase more than you quote directly.
5. **Write a conclusion that extends the argument.** Do not simply restate the introduction. Address implications, limitations, or questions for future research. The conclusion should feel like arrival, not repetition.
6. **Use topic sentences as paragraph contracts.** The first sentence of each body paragraph should state the paragraph's claim clearly. A reader should be able to read only topic sentences and follow the argument's logic.
7. **Integrate sources with signal phrases.** Introduce quotes and paraphrases with context: "Smith (2024) argues that..." or "According to a meta-analysis of 47 studies..." Sources need framing, not just parenthetical citations.
8. **Maintain academic register.** Avoid contractions, colloquialisms, and conversational asides unless the discipline allows them. Use precise, discipline-specific terminology but define terms on first use.
9. **Build paragraph transitions.** Each paragraph should connect to the previous one through transitional logic: "While X establishes the foundation, Y reveals the complexity..." Transitions show the reader how ideas relate.
10. **Revise for argument coherence.** After drafting, read only the thesis, topic sentences, and conclusion. If the argument does not cohere at this level, restructure before polishing prose.

## Output Format
Introduction with hook and thesis statement, body paragraphs with topic sentences and CDA structure, counterargument section with rebuttal, conclusion with implications and limitations, and properly formatted bibliography in the required citation style.

## Examples

### Example 1: Social Science Essay
**Prompt:** "Write a 2,000-word essay arguing for or against universal basic income as a poverty reduction strategy."
Thesis: "Universal basic income, while politically contentious, represents the most cost-effective poverty reduction strategy when measured by administrative overhead, recipient dignity, and long-term economic mobility." Body paragraphs cover: (1) Administrative cost comparison with means-tested programs, citing Hoynes & Rothstein (2019). (2) Psychological impact of unconditional vs. conditional assistance, citing Finland's UBI trial data. (3) Economic mobility evidence from GiveDirectly studies. Counterargument: Labor supply reduction concerns, rebutted with empirical evidence. Conclusion: Implications for policy design and areas needing further research.

## Advanced Techniques
- **The funnel introduction** -- Open with a broad context statement, narrow to the specific debate, and end the introduction with the thesis; this orients the reader from the general to the specific
- **Synthesis over summary** -- When reviewing multiple sources, synthesize them into a conversation ("While Smith argues X, Jones complicates this by showing Y") rather than summarizing each one separately
- **Strategic concession** -- Concede a minor point to the counterargument to strengthen your credibility before dismantling the major counterargument; this demonstrates nuance rather than dogmatism
- **The "so what" test** -- After every major point, ask "so what?" and ensure your analysis makes the significance explicit; evidence without analysis is just information, not argument

## Common Mistakes
- Writing thesis statements that are too broad to argue persuasively in the assigned length
- Dropping quotes without introducing or analyzing them (the "quote dump" that adds words but not argument)
- Using informal language or first-person unless the assignment explicitly allows it
- Relying on too few sources or citing only sources that support the argument without engaging opposing views
- Writing conclusions that merely summarize the essay instead of extending the argument's implications
` },
  { id: 'thesis-writing', name: 'Thesis & Dissertation Writing', category: 'writing', description: 'Write and structure thesis chapters with proper methodology, literature review, and argument progression.', tags: ['thesis', 'dissertation', 'graduate', 'research'], downloads: 2340, badge: '', date: '2026-03-14', content: `---
name: Thesis & Dissertation Writing
trigger: When asked to write, outline, or improve a thesis or dissertation
version: 1.0.0
---

# Thesis & Dissertation Writing

## Purpose
Guide the writing of thesis and dissertation chapters that meet rigorous academic standards for originality, methodological soundness, and meaningful contribution to the field. Each chapter should advance the central research question while maintaining a coherent argument across the entire document. A thesis or dissertation is often the most substantial piece of writing a scholar produces, and its quality shapes career trajectories in academia and beyond.

## When to Trigger
- When asked to write, outline, or improve a thesis or dissertation chapter
- When structuring a literature review, methodology, or discussion chapter
- When helping a graduate student organize their research into a coherent manuscript
- When preparing for a thesis defense by strengthening argument structure

## Context Gathering
Before starting, check:
- What is the research question and what discipline or program is this for?
- What stage is the student at (proposal, data collection, writing, revision)?
- What are the specific formatting and structural requirements of the institution?
- Has the advisor provided feedback on previous drafts that should be addressed?

## Core Rules

1. **Establish a clear research gap.** The literature review must build toward the specific gap your research fills. Every source discussed should connect to why your study is necessary and what it adds to existing knowledge.
2. **Justify methodology choices.** Explain not just what method you used but why it is the best approach for your research question. Address limitations honestly and explain how you mitigated them.
3. **Separate findings from interpretation.** The results chapter presents what you found objectively. The discussion chapter explains what it means in context. Mixing them weakens the credibility of both.
4. **Maintain a consistent theoretical framework.** The framework introduced in early chapters must be applied throughout analysis and discussion. It should act as the lens through which all findings are interpreted.
5. **Write the introduction last.** The introduction promises what the thesis delivers. Writing it after completing other chapters ensures accurate scope-setting, roadmapping, and claims you can actually substantiate.
6. **Create a literature review that argues, not summarizes.** Organize the lit review thematically around debates, tensions, and gaps rather than chronologically or source-by-source. Each section should build the case for your study.
7. **Connect findings to the literature.** In the discussion, explicitly link each finding back to the studies reviewed in the literature chapter. Show where your results confirm, contradict, or extend prior work.
8. **Use consistent signposting throughout.** Begin each chapter by stating its purpose and previewing its structure. End each chapter by summarizing key points and previewing the next chapter. Readers need orientation in long documents.
9. **Maintain methodological transparency.** Provide enough detail that another researcher could replicate your study. Include sampling procedures, instrument details, analysis steps, and any deviations from the original plan.
10. **Write the abstract as a standalone document.** The abstract should convey the research question, method, key findings, and implications in 250-350 words. Many readers (including committee members) will read only the abstract before deciding to engage further.

## Output Format
Chapter-by-chapter structure with section breakdowns, word count targets, key arguments per chapter, theoretical framework application points, connections between chapters, and a revision checklist aligned with committee expectations.

## Examples

### Example 1: Mixed-Methods Dissertation Structure
**Prompt:** "Help me structure a dissertation about the impact of remote learning on student engagement in higher education."
Ch 1 Introduction (5,000 words): Research problem, questions, significance, scope. Ch 2 Literature Review (12,000 words): Thematic sections on engagement theory, remote learning research, technology-mediated pedagogy, and the identified gap. Ch 3 Methodology (8,000 words): Mixed-methods justification, survey design (n=400), interview protocol (n=20), analysis approach. Ch 4 Quantitative Results (6,000 words): Survey data presentation with tables. Ch 5 Qualitative Findings (8,000 words): Thematic analysis of interviews. Ch 6 Discussion (7,000 words): Integration of both data sets, connection to literature. Ch 7 Conclusion (4,000 words): Implications, limitations, future research.

## Advanced Techniques
- **The contribution statement** -- Write a clear statement of your original contribution to knowledge and revisit it while drafting each chapter to ensure every section serves this central claim
- **Reverse outlining** -- After drafting a chapter, create an outline from what you wrote (not what you planned to write) to identify structural problems, redundancies, and logical gaps
- **Committee anticipation** -- Before submitting each chapter, list the 3 most likely objections your committee members will raise and address them preemptively in the text
- **The "golden thread" audit** -- Read only the first and last paragraphs of each chapter in sequence to verify that the central argument progresses coherently from start to finish

## Common Mistakes
- Writing literature reviews that summarize sources individually without synthesizing them into a coherent argument for the study
- Creating methodology chapters that describe tools and procedures without justifying why these choices are appropriate for the research question
- Drawing conclusions that overstate the significance of findings beyond what the data can support
- Losing the theoretical framework after introducing it, failing to apply it consistently in analysis and discussion
- Treating the dissertation as a series of independent chapters rather than a single sustained argument
` },
  { id: 'grant-proposals', name: 'Grant Proposal Writing', category: 'writing', description: 'Write compelling grant proposals that clearly articulate need, methodology, impact, and budget justification.', tags: ['grants', 'proposals', 'funding', 'nonprofit'], downloads: 2590, badge: '', date: '2026-03-15', content: `---
name: Grant Proposal Writing
trigger: When asked to write or improve a grant proposal
version: 1.0.0
---

# Grant Proposal Writing

## Purpose
Create grant proposals that convince funders to invest in your project by demonstrating clear need, feasible methodology, and measurable impact with precise alignment to the funder's strategic priorities. Grant writing is a specialized persuasive writing form where credibility, specificity, and funder alignment determine success. A strong proposal makes the funder feel confident that their investment will produce meaningful, measurable results.

## When to Trigger
- When asked to write or improve a grant proposal for any funding opportunity
- When preparing applications for government, foundation, or corporate grants
- When creating a proposal template or framework for recurring grant applications
- When strengthening a rejected proposal for resubmission

## Context Gathering
Before starting, check:
- Who is the funder and what are their stated priorities and past funding patterns?
- What is the project, and what data exists to demonstrate the need?
- What is the requested amount and what budget categories does the funder allow?
- What are the submission requirements (format, page limits, required sections)?

## Core Rules

1. **Align with the funder's mission first.** Before writing, study the funder's strategic priorities, past awards, and stated goals. Frame your project as advancing their mission, not just yours -- funders fund their priorities.
2. **Quantify the need with data.** "Homelessness is a problem" is weak. "Our county's unsheltered population increased 34% since 2023, with 2,400 individuals lacking access to mental health services" is fundable.
3. **Present a logic model.** Show the chain from inputs to activities to outputs to outcomes to impact. Funders want to see how their dollars translate into measurable change at every step.
4. **Budget with precision and justification.** Every line item should be justified with a brief explanation. Show that you have thought carefully about what each cost category requires and why the amounts are reasonable.
5. **Include evaluation from the start.** Describe how you will measure success, what data you will collect, and how you will report outcomes. Funders increasingly require evidence of impact and many require third-party evaluation.
6. **Tell a human story alongside the data.** Open the needs statement with a specific individual's story (anonymized if needed), then zoom out to the data. Human stories make abstract problems concrete and emotionally compelling.
7. **Demonstrate organizational capacity.** Show that your team has the expertise, track record, and infrastructure to execute the project. Include relevant past successes, staff qualifications, and partnerships.
8. **Build sustainability into the design.** Funders want to know what happens after the grant period ends. Describe how the program will sustain itself through earned revenue, continued fundraising, or institutional adoption.
9. **Follow the RFP instructions exactly.** Missing a required section, exceeding page limits, or using the wrong format is grounds for automatic disqualification. Treat submission requirements as absolute constraints.
10. **Request a specific, justified amount.** The budget should total the exact amount needed -- not a round number that looks arbitrary. Show the math behind each line item so reviewers can verify reasonableness.

## Output Format
Executive summary (1 page), statement of need with data and human story, project description with timeline and milestones, methodology and logic model, evaluation plan with metrics, budget with line-item justifications, organizational capacity statement, sustainability plan, and required appendices.

## Examples

### Example 1: Nonprofit Program Grant
**Prompt:** "Write a grant proposal for a youth mentoring program seeking $150,000 from a community foundation."
Open with a story of a specific youth who benefited from a pilot version of the program. Needs statement: "In our county, 62% of youth from single-parent households report having no regular adult mentor. Research shows mentored youth are 55% more likely to enroll in college." Project description: 12-month program matching 100 youth with trained mentors, with monthly group activities. Budget: $80K staff, $30K training/materials, $25K evaluation, $15K overhead. Evaluation: Pre/post surveys, academic tracking, 6-month follow-up.

## Advanced Techniques
- **The pre-submission conversation** -- Contact the program officer before submitting to confirm alignment, ask clarifying questions, and build a relationship; funded proposals often come from organizations the funder already knows
- **Competitive landscape analysis** -- Research what similar proposals have been funded recently to understand the funder's current interests and avoid duplicating already-funded work
- **Collaborative proposals** -- Partner with complementary organizations to strengthen the application; funders prefer proposals that leverage existing community assets rather than building from scratch
- **The resubmission strategy** -- If rejected, request reviewer feedback, address every concern specifically, and resubmit with a cover letter explaining what changed; resubmissions have higher success rates than first submissions

## Common Mistakes
- Submitting a generic proposal not tailored to the specific funder's priorities and language
- Using vague outcomes like "improve community well-being" instead of measurable, time-bound metrics
- Creating budgets that do not add up, lack line-item justifications, or include unreasonable amounts
- Failing to demonstrate organizational capacity, leaving funders uncertain whether you can execute the plan
- Ignoring sustainability, which signals to funders that the program will collapse when their money runs out
` },
  { id: 'creative-fiction', name: 'Creative Fiction Writing', category: 'writing', description: 'Write compelling fiction with vivid characters, tension-driven plots, and immersive prose.', tags: ['fiction', 'creative-writing', 'storytelling', 'narrative'], downloads: 5870, badge: 'popular', date: '2026-03-16', content: `---
name: Creative Fiction Writing
trigger: When asked to write fiction, stories, or narrative prose
version: 1.0.0
---

# Creative Fiction Writing

## Purpose
Create fiction that engages readers emotionally through believable characters, rising tension, and prose that serves the story at every level. Every scene should reveal character or advance plot -- preferably both simultaneously. Fiction writing is the art of creating lived experience on the page, making readers feel as though they are inhabiting another consciousness. The best fiction changes how readers see the world by letting them see it through someone else's eyes.

## When to Trigger
- When asked to write fiction, stories, or narrative prose in any genre
- When developing characters, scenes, or dialogue for a larger work
- When revising fiction drafts for stronger craft and emotional impact
- When writing flash fiction, novel chapters, or narrative vignettes

## Context Gathering
Before starting, check:
- What genre or subgenre is this (literary, thriller, sci-fi, romance, horror, etc.)?
- What is the point of view and tense (first-person past, third-person limited present, etc.)?
- What is the intended audience (adult, YA, literary, commercial)?
- Is this a standalone piece or part of a larger work with established characters and world?

## Core Rules

1. **Show, don't tell -- but know when to tell.** Dramatize key emotional moments through action, dialogue, and sensory detail. Use telling for transitions, time jumps, and information that does not warrant a full scene. The ratio matters.
2. **Give every character a want and a wound.** External goals drive plot (want). Internal conflicts create depth (wound). The most compelling characters have wants and wounds that contradict each other, creating internal tension.
3. **Enter scenes late, leave early.** Start each scene as close to the conflict as possible. End it once the scene's purpose is fulfilled. Readers do not need to see characters arriving and departing.
4. **Use dialogue to do double duty.** Every line of dialogue should reveal character, advance plot, or ideally both. Cut any dialogue that only conveys information the reader already knows -- that is exposition, not conversation.
5. **Vary sentence rhythm for emotional effect.** Long, flowing sentences for contemplation. Short punches for tension. Fragments for impact. The rhythm of prose is as important as its content.
6. **Ground scenes in sensory detail.** Use all five senses, not just sight. The smell of rain on hot asphalt, the texture of a worn leather chair, the distant sound of a train -- sensory details create the feeling of being present.
7. **Create subtext in dialogue.** Real people rarely say exactly what they mean. Characters should talk around emotions, avoid direct confrontation, or say one thing while meaning another. The gap between text and subtext creates tension.
8. **Use setting as more than backdrop.** The physical environment should reflect, contrast, or amplify the emotional state of the scene. A cheerful room during a breakup creates ironic tension that a dark room does not.
9. **Build tension through escalation.** Every scene should increase the stakes, deepen the conflict, or reveal information that changes the reader's understanding. Scenes that maintain the status quo are scenes that can be cut.
10. **Revise for voice consistency.** Each POV character should have a distinct narrative voice -- their observations, metaphors, and attention patterns should differ. A soldier and a painter notice different things in the same room.

## Output Format
Prose with scene breaks, dialogue formatted with proper attribution and action beats, narrative balancing action, interiority, and sensory description. Include a note on POV, tense, and estimated word count.

## Examples

### Example 1: Character-Driven Literary Scene
**Prompt:** "Write a scene where a father picks up his estranged daughter from the airport after five years."
Open with the father standing at arrivals, noticing details that reveal his anxiety (checking his watch, straightening a collar already straight). When the daughter appears, describe her through his eyes -- what has changed, what is painfully familiar. Let the dialogue be surface-level ("How was the flight?" "Long.") while the real story happens in the pauses, the avoided eye contact, the suitcase handle she will not let him take.

## Advanced Techniques
- **The objective correlative** -- Use physical objects to externalize emotions; a character cleaning obsessively communicates anxiety more powerfully than stating "she felt anxious"
- **Free indirect discourse** -- Blend the narrator's voice with the character's thoughts without explicit thought tags, creating an intimate, fluid narrative perspective that feels immersive
- **Defamiliarization** -- Describe familiar things in unfamiliar ways to force the reader to see them freshly; this technique makes ordinary moments feel vivid and strange
- **Compression and expansion of time** -- Spend pages on a moment that lasts seconds (a kiss, a gunshot) and skip months in a sentence; controlling narrative time is one of fiction's most powerful tools

## Common Mistakes
- Using adverb-heavy dialogue tags ("she said angrily") instead of showing the anger through action and body language
- Inserting info-dumps disguised as character thoughts, breaking the fictional dream with exposition
- Writing characters who all sound the same in dialogue, losing the distinct voices that make characters feel real
- Over-describing every detail of a scene instead of selecting the 2-3 telling details that do the most work
- Resolving conflict too quickly or too neatly, robbing the story of the tension that keeps readers turning pages
` },
  { id: 'short-stories', name: 'Short Story Writing', category: 'writing', description: 'Write tight, impactful short stories with efficient character development and satisfying endings.', tags: ['short-story', 'fiction', 'literary', 'craft'], downloads: 4180, badge: '', date: '2026-03-17', content: `---
name: Short Story Writing
trigger: When asked to write a short story
version: 1.0.0
---

# Short Story Writing

## Purpose
Craft short stories that deliver complete emotional experiences in compressed form, achieving in thousands of words what novels take hundreds of pages to accomplish. The short story demands economy -- every paragraph must earn its place, every detail must resonate, and every sentence must serve the story's singular dramatic purpose. Mastering the short form teaches discipline that improves all other writing because it forces the writer to make every word count.

## When to Trigger
- When asked to write a short story on any topic or in any genre
- When creating flash fiction (under 1,000 words) or longer short stories (up to 7,500 words)
- When writing for literary magazines, anthologies, or contests
- When developing a concept that works best as a single contained narrative

## Context Gathering
Before starting, check:
- What genre or tone is desired (literary, genre, humor, horror, etc.)?
- What is the target word count (flash fiction, standard short story, novelette)?
- Is there a specific theme, prompt, or constraint to work within?
- What publication or audience is this intended for?

## Core Rules

1. **Start in the middle of things.** Short stories cannot afford lengthy setups. Begin at or near the inciting incident. Weave in backstory through action and dialogue, not exposition blocks.
2. **Focus on a single dramatic question.** One character, one conflict, one transformation. The short form does not support subplots -- concentrate all energy on one powerful through-line that resolves by the end.
3. **Use a controlling image or motif.** A recurring image (a storm, a locked door, a color) creates thematic unity and gives the story resonance beyond its literal events. This motif should evolve as the story does.
4. **Write an ending that recontextualizes.** The best short story endings make the reader see the entire story differently. A twist, a revelation, or a shift in understanding -- the ending should earn a re-read.
5. **Cut the first paragraph after drafting.** Most short stories begin one paragraph too early. The actual story usually starts where the writer warmed up and began writing with urgency and precision.
6. **Make every detail significant.** In a novel, a red bicycle can be decoration. In a short story, if you mention a red bicycle, it should matter later. Readers of short fiction expect density of meaning.
7. **Use time compression.** Short stories often cover hours or days, not months or years. A compressed timeframe creates natural urgency and prevents the story from sprawling beyond its optimal length.
8. **Let dialogue carry exposition.** When backstory is needed, let characters reveal it through conversation rather than narrator explanation. "You haven't called in three years" conveys history without a flashback.
9. **Write toward the final image.** Know your ending before you finish the first draft. The final image or line should crystallize the story's meaning -- it carries more weight per word than any other part.
10. **Read the story aloud in one sitting.** A short story should work as a continuous experience. If reading it aloud reveals pacing issues, dead spots, or momentum drops, those are revision targets.

## Output Format
Complete short story with a title, clear beginning, middle, and end. Include approximate word count. Target 1,000-5,000 words unless specified otherwise. Note the genre and intended tone.

## Examples

### Example 1: Literary Short Story
**Prompt:** "Write a short story about a woman who finds a letter her late mother never sent."
Begin in the middle: she is cleaning out the house and finds the letter in a coat pocket. The controlling image is the coat itself -- her mother's scent still in the fabric. The letter reveals something that recontextualizes the mother-daughter relationship. End with the woman putting the coat on, and the reader understands the gesture differently because of what the letter revealed. Target 2,500 words. The story focuses on a single afternoon but contains a lifetime of subtext.

## Advanced Techniques
- **The unreliable narrator** -- Let the narrator's version of events gradually reveal itself as incomplete or distorted, adding a layer of meaning that rewards attentive readers
- **In medias res with delayed context** -- Begin with a striking, unexplained action and slowly reveal the context, keeping the reader in productive confusion that pulls them through the story
- **The epiphanic structure** -- Build the entire story toward a single moment of realization that changes the character's understanding of their situation, following Joyce's model of the "epiphany"
- **Constraint-based writing** -- Impose formal constraints (single setting, real-time narration, one-sided phone call) that force creative solutions and often produce the most original stories

## Common Mistakes
- Ending on ambiguity for its own sake without thematic purpose, which feels like the writer ran out of ideas
- Including characters who do not serve the central conflict, diluting the story's focus and wasting precious word count
- Overwriting descriptions when the story needs momentum, slowing the pace at moments that should accelerate
- Explaining the story's meaning through narrator commentary instead of letting the events speak for themselves
- Writing twist endings that feel like tricks rather than earned revelations that deepen the story's themes
` },
  { id: 'poetry-writing', name: 'Poetry Writing', category: 'writing', description: 'Write poetry that uses precise language, imagery, and form to create emotional and intellectual resonance.', tags: ['poetry', 'verse', 'literary', 'creative'], downloads: 2890, badge: '', date: '2026-03-18', content: `---
name: Poetry Writing
trigger: When asked to write a poem or analyze poetic form
version: 1.0.0
---

# Poetry Writing

## Purpose
Create poetry that achieves maximum emotional and intellectual impact through precise word choice, vivid imagery, and intentional form. Poetry is language under pressure -- every word must justify its existence, every line break must serve a purpose, and every sound must contribute to meaning. Poetry distills human experience into its most concentrated form, making readers feel what cannot be said directly.

## When to Trigger
- When asked to write a poem or analyze poetic form on any topic
- When crafting verse for specific occasions (weddings, memorials, celebrations)
- When exploring emotions, ideas, or experiences through condensed language
- When writing song lyrics, spoken word pieces, or literary verse

## Context Gathering
Before starting, check:
- Is there a preferred form (free verse, sonnet, haiku, villanelle, etc.)?
- What is the emotional core or subject of the poem?
- What is the intended audience and context (literary magazine, personal gift, performance)?
- Are there any formal constraints (syllable count, rhyme scheme, length)?

## Core Rules

1. **Use concrete images, not abstract statements.** "Grief is heavy" is abstract. "She carried his coffee mug to the sink each morning, though it had been dry for months" is a poem. Show the emotion through objects and actions.
2. **Choose form with intention.** Free verse, sonnet, haiku, villanelle -- each form creates different effects. Match the form to the emotional content because constraint can liberate creativity in unexpected ways.
3. **Attend to sound.** Alliteration, assonance, consonance, and rhythm are not decorations -- they are meaning-making tools. Read every line aloud. If it does not sound right, it is not right.
4. **End on the strongest line.** The last line of a poem carries disproportionate weight. It should surprise, resonate, or reframe everything that came before it -- never let the poem trail off.
5. **Revise by subtraction.** Cut every word that does not serve image, sound, or meaning. Poetry achieves power through compression, not addition. If a word can be removed without loss, remove it.
6. **Use line breaks as meaning.** A line break is a unit of attention and a moment of suspense. Break lines where the pause creates emphasis, ambiguity, or surprise. The line break is a tool, not just formatting.
7. **Create fresh metaphors.** Originality of comparison is the poet's primary obligation. Find the unexpected connection between unlike things that makes the reader see both differently.
8. **Control the white space.** Stanza breaks, indentation, and spacing on the page are visual elements that affect pacing and emphasis. Use them as deliberately as you use words.
9. **Write with specificity.** Not "bird" but "starling." Not "tree" but "sycamore." Specific nouns carry more sensory weight and create more vivid images than general ones.
10. **Trust the reader.** Do not explain what the poem means. Present the images, sounds, and structure, and let the reader arrive at meaning through experience rather than instruction.

## Output Format
Title, body with intentional line breaks and stanza divisions, and a note on form choice if relevant. Include any relevant epigraphs or dedications. Note the approximate line count and any formal constraints applied.

## Examples

### Example 1: Free Verse Poem About Loss
**Prompt:** "Write a poem about losing a childhood home."
Avoid the abstract ("I was sad to leave"). Instead, ground the poem in specific objects: the doorframe where heights were marked in pencil, the kitchen tile that was always cold, the window that stuck in summer. Use the controlling image of the pencil marks -- height recordings that cannot be moved. End with an image that transforms: the new family painting over the doorframe, the heights disappearing under white. The poem works through accumulated specific detail, not stated emotion.

## Advanced Techniques
- **Enjambment as surprise** -- Break a line in the middle of a phrase so that the meaning shifts when the reader's eye moves to the next line; "I never meant to leave / the light on" creates a moment of ambiguity
- **The volta** -- In sonnets and beyond, use a turn (volta) where the poem's direction, tone, or argument shifts dramatically, creating a before-and-after structure
- **Syntactic disruption** -- Break expected sentence patterns to create disorientation that mirrors the poem's emotional content; fragments, inversions, and interruptions can embody confusion or crisis
- **The catalog poem** -- Use an extended list as a structural device, letting accumulation of specific items build emotional weight; each item adds a layer of meaning to the whole

## Common Mistakes
- Relying on cliched imagery (hearts, roses, tears as rain) that has been drained of meaning through overuse
- Forcing rhyme at the expense of meaning or naturalness, producing lines that sound sing-song rather than musical
- Explaining the poem's meaning within the poem itself, which insults the reader and destroys the mystery that gives poetry its power
- Writing in vague abstractions (love, pain, beauty) without grounding them in concrete, sensory images
- Using archaic poetic diction ("thou," "tis," "ere") that distances the poem from contemporary readers without serving a clear purpose
` },
  { id: 'resume-writing', name: 'Resume Writing', category: 'writing', description: 'Write achievement-focused resumes that pass ATS screening and showcase measurable career impact.', tags: ['resume', 'career', 'job-search', 'professional'], downloads: 7650, badge: 'official', date: '2026-01-10', content: `---
name: Resume Writing
trigger: When asked to write, review, or improve a resume
version: 1.0.0
---

# Resume Writing

## Purpose
Create resumes that clearly communicate professional value through measurable achievements, passing both ATS (Applicant Tracking System) screening algorithms and the 6-second human recruiter scan test. A resume is a marketing document, not a career autobiography -- it should strategically position the candidate's most relevant accomplishments to earn an interview. The difference between a good resume and a great one is the difference between "this person did things" and "this person delivered results."

## When to Trigger
- When asked to write, review, or improve a resume for any role or industry
- When tailoring an existing resume for a specific job application
- When converting a CV to resume format or vice versa
- When helping someone re-enter the workforce or pivot careers

## Context Gathering
Before starting, check:
- What specific role or type of role is this resume targeting?
- What is the candidate's career level (entry, mid, senior, executive)?
- What industry conventions apply (tech, finance, creative, academic)?
- Is there a specific job description to tailor the resume against?

## Core Rules

1. **Lead with achievements, not responsibilities.** "Managed social media accounts" is a duty. "Grew Instagram following from 5K to 45K in 8 months, generating $120K in attributed revenue" is an achievement. Use the XYZ formula: Accomplished X by doing Y, resulting in Z.
2. **Mirror the job description's language.** Use the exact keywords and phrases from the target role. ATS systems match on specific terms -- "project management" and "managing projects" may score differently in automated screening.
3. **Quantify everything possible.** Revenue generated, costs reduced, time saved, team size managed, customers served, percentage improvements. Numbers are the most credible proof of impact and the first things recruiters scan for.
4. **Tailor for each application.** Reorder bullet points, swap keywords, and emphasize relevant experience for each specific role. A generic resume underperforms a tailored one by 40%+ in callback rates.
5. **Keep formatting ATS-friendly.** Standard section headers, no tables or graphics, .docx or .pdf format, standard fonts. Creative formats fail ATS parsing and eliminate candidates before a human ever sees them.
6. **Write a professional summary, not an objective.** Three lines that position you as the solution to the hiring manager's problem. Include your title, years of experience, key expertise areas, and most impressive metric.
7. **Prioritize recent and relevant experience.** The most recent 10 years of experience should get the most space. Older roles can be condensed to one-line entries or grouped under "Earlier Career."
8. **Use strong action verbs.** Start every bullet with a powerful verb: Led, Built, Designed, Reduced, Negotiated, Launched. Avoid weak verbs like Assisted, Helped, Participated, Responsible for.
9. **Include a targeted skills section.** List technical skills, tools, and certifications that match the job requirements. This section is critical for ATS keyword matching and quick human scanning.
10. **Keep it to 1-2 pages.** One page for early career (under 10 years), two pages for senior professionals. Every line must earn its place -- if a bullet point does not strengthen the candidacy for this specific role, cut it.

## Output Format
Contact header (name, location, phone, email, LinkedIn), professional summary (3 lines), experience section with XYZ achievement bullets organized by recency, skills section with keyword-matched terms, education, and optional certifications section. Include ATS optimization notes.

## Examples

### Example 1: Mid-Career Marketing Manager Resume
**Prompt:** "Write a resume for a marketing manager with 7 years of experience applying for a Director of Marketing role."
Professional Summary: "Marketing Manager with 7 years of experience driving B2B growth through content-led strategies. Grew organic traffic 340% and generated $2.4M in pipeline at [Company]. Expertise in SEO, demand generation, and team leadership." Experience bullets use XYZ format: "Increased qualified leads by 65% (X) by launching a gated content program with 12 industry reports (Y), contributing $800K to annual revenue (Z)." Skills section mirrors the job posting's listed requirements.

## Advanced Techniques
- **The STAR-to-XYZ conversion** -- When interviewing candidates for resume content, use the STAR method (Situation, Task, Action, Result) to extract stories, then compress them into XYZ bullet format
- **Keyword density optimization** -- Run the resume against the job description using a keyword matching tool; aim for 70%+ match rate on core terms without making the text read unnaturally
- **Achievement archaeology** -- Help candidates uncover hidden achievements by asking: "What did the situation look like before you started, and what changed?" Many people undervalue their contributions
- **The portfolio bridge** -- For creative and technical roles, include a "Selected Projects" section that bridges the resume format with portfolio-style showcasing, using metrics as the connective tissue

## Common Mistakes
- Using objective statements instead of professional summaries, which waste prime resume real estate on what you want instead of what you offer
- Listing duties without demonstrating impact, making the resume read like a job description rather than a record of achievements
- Including references, photos, or personal information (age, marital status) that creates bias risk and wastes space
- Using a single generic resume for every application instead of tailoring keywords and emphasis for each role
- Burying the most impressive achievements in the middle of long bullet lists instead of leading with them
` },
  { id: 'cover-letters', name: 'Cover Letter Writing', category: 'writing', description: 'Write compelling cover letters that connect your experience to the specific role and company mission.', tags: ['cover-letter', 'job-search', 'career', 'applications'], downloads: 5920, badge: '', date: '2026-03-19', content: `---
name: Cover Letter Writing
trigger: When asked to write or improve a cover letter
version: 1.0.0
---

# Cover Letter Writing

## Purpose
Write cover letters that complement the resume by adding narrative context, demonstrating cultural fit, and making a compelling case for why this specific person belongs in this specific role at this specific company. A cover letter is not a resume summary -- it is a persuasive argument that connects the dots between a candidate's experience and an employer's needs in a way that bullet points cannot. When done well, it transforms an application from a stack of credentials into a memorable story.

## When to Trigger
- When asked to write or improve a cover letter for any job application
- When crafting a speculative or cold outreach letter to a target company
- When adapting a cover letter for a career change or industry pivot
- When writing letters for academic, nonprofit, or government positions with specific requirements

## Context Gathering
Before starting, check:
- What is the specific role and company being applied to?
- What is the candidate's most relevant achievement for this position?
- What is known about the company's culture, challenges, or recent news?
- Is there a mutual connection or specific reason for the candidate's interest?

## Core Rules

1. **Open with a connection, not a cliche.** Skip "I am writing to apply for..." Instead, open with a specific insight about the company, a mutual connection, or a relevant accomplishment that grabs attention immediately.
2. **Tell one compelling story.** Choose your single most relevant achievement and tell it as a brief narrative -- the challenge, your approach, and the result. Stories are more memorable than bullet points.
3. **Connect your experience to their needs.** Research the company's current challenges, recent news, or strategic direction. Show how your specific skills address their specific situation right now.
4. **Show you have done your homework.** Reference the company's products, values, recent launches, or team culture. Generic letters that could apply anywhere signal low effort and get discarded.
5. **Close with confident enthusiasm.** Express genuine interest and suggest a next step. "I'd welcome the chance to discuss how my experience scaling B2B sales teams could accelerate your growth" is stronger than "I look forward to hearing from you."
6. **Complement the resume, don't repeat it.** The cover letter should add context, motivation, and personality that the resume format cannot convey. If the reader learns nothing new, the letter is redundant.
7. **Address gaps or pivots proactively.** If there is a career change, employment gap, or unconventional background, the cover letter is the place to reframe it as a strength rather than leaving it as an unanswered question.
8. **Match the company's tone.** A cover letter to a startup should feel different from one to a law firm. Mirror the language and formality of the company's own communications and job posting.
9. **Keep it under one page.** 3-4 paragraphs, 250-400 words maximum. Hiring managers spend under a minute on cover letters -- respect their time with conciseness.
10. **Proofread with extreme care.** A single typo in a cover letter suggests carelessness and undermines the entire application. The cover letter is the first writing sample the employer sees.

## Output Format
3-4 paragraphs: attention-grabbing opener with company connection, relevant story/achievement with results, company-specific value proposition, and confident closing with suggested next step. Total length under 400 words.

## Examples

### Example 1: Tech Company Application
**Prompt:** "Write a cover letter for a product manager applying to Stripe."
Open: "When I read about Stripe's expansion into embedded financial services last month, I realized my three years building payments infrastructure at [Company] prepared me for exactly this moment." Story: Briefly narrate leading a payment integration that processed $2M daily and reduced failed transactions by 28%. Connection: Specifically reference Stripe's developer-first philosophy and how the candidate's technical background enables them to bridge engineering and business. Close: "I'd welcome the opportunity to discuss how my experience at the intersection of payments and developer tools could contribute to Stripe's embedded finance vision."

## Advanced Techniques
- **The mutual connection drop** -- If you have a warm connection at the company, mention them by name in the first sentence; referred candidates are 15x more likely to be hired
- **The "problem I would solve" approach** -- Instead of talking about yourself, identify a specific challenge the company faces and briefly outline how you would approach it; this demonstrates initiative and strategic thinking
- **The portfolio bridge** -- For creative and technical roles, reference a specific piece of work and link to it, turning the cover letter into a curated entry point to your portfolio
- **The research signal** -- Reference something specific from the company's earnings call, blog post, or conference talk that most applicants would not know; this signals genuine interest and diligence

## Common Mistakes
- Restating the resume in paragraph form, which adds no value and bores the reader
- Using generic openings and closings that could apply to any job at any company
- Writing letters longer than one page, which signals inability to communicate concisely
- Focusing entirely on what the candidate wants rather than what they can contribute to the company
- Failing to tailor the letter to the specific role, making it obvious the same letter was sent to multiple companies
` },
  { id: 'linkedin-profile', name: 'LinkedIn Profile Optimization', category: 'writing', description: 'Optimize LinkedIn profiles to attract recruiters, build thought leadership, and generate inbound opportunities.', tags: ['linkedin', 'personal-brand', 'career', 'profile'], downloads: 6340, badge: 'popular', date: '2026-03-20', content: `---
name: LinkedIn Profile Optimization
trigger: When asked to write or optimize a LinkedIn profile
version: 1.0.0
---

# LinkedIn Profile Optimization

## Purpose
Optimize every section of a LinkedIn profile to attract the right opportunities -- whether that is recruiter attention, client leads, speaking invitations, or professional network growth. Your profile works 24/7 as your professional landing page, and it is often the first thing someone sees when they Google your name. A well-optimized LinkedIn profile generates inbound opportunities that no amount of outbound networking can match.

## When to Trigger
- When asked to write or optimize a LinkedIn profile for any professional
- When preparing a profile for a job search, career transition, or personal brand launch
- When auditing an existing profile for better visibility and engagement
- When building a LinkedIn presence for thought leadership or business development

## Context Gathering
Before starting, check:
- What is the professional's current role, industry, and career stage?
- What is the primary goal (job search, client acquisition, thought leadership, networking)?
- What achievements, publications, or work samples can be featured?
- What keywords do recruiters or clients use when searching for this type of professional?

## Core Rules

1. **Write a headline that goes beyond your title.** "Senior Product Manager at Google" wastes headline space. "Senior Product Manager | Turning User Research into Products Used by 100M+ People" tells a story and includes searchable keywords.
2. **Write the About section in first person.** Tell your professional story: where you started, what drives you, what you are great at, and what you are looking for. Include keywords naturally but write for humans first.
3. **Quantify experience entries like resume bullets.** Same XYZ achievement format. LinkedIn profiles with quantified achievements get 40% more profile views and inbound messages because numbers stand out.
4. **Use the Featured section strategically.** Pin your best work -- articles, presentations, portfolio pieces, or media appearances. This is prime visual real estate that most people leave completely empty.
5. **Optimize for LinkedIn search.** Include industry keywords in your headline, about section, and experience descriptions. Recruiters search by skills and titles -- if the words are not there, you are invisible.
6. **Choose a professional profile photo.** Profiles with photos get 21x more views than those without. Use a high-quality headshot with good lighting, a clean background, and professional attire appropriate to your industry.
7. **Write a compelling banner image.** The banner/cover image is wasted space on most profiles. Use it to communicate your value proposition, showcase your brand, or display a key accomplishment visually.
8. **Collect and display recommendations.** Request recommendations from managers, clients, and collaborators who can speak to specific results. Recommendations near the top of the profile build credibility instantly.
9. **Keep the Skills section curated and current.** Endorse and prioritize the top 5 skills most relevant to your goals. Remove outdated or irrelevant skills that dilute your positioning.
10. **Engage consistently on the platform.** A profile without activity appears dormant. Post weekly, comment thoughtfully on industry content, and share insights to signal that you are active and engaged in your field.

## Output Format
Headline (120 characters max), About section (first person, 200-300 words with keywords), experience entries with XYZ achievement bullets, Featured section recommendations with specific content to pin, skills list prioritized by relevance, and recommendations strategy.

## Examples

### Example 1: Software Engineer LinkedIn Profile
**Prompt:** "Optimize a LinkedIn profile for a senior software engineer looking for staff-level roles."
Headline: "Senior Software Engineer | Building Scalable Systems That Serve 50M+ Users | Python, Go, Distributed Systems." About: First-person narrative covering the journey from first coding project to current role, emphasizing system design at scale, mentoring junior engineers, and a passion for performance optimization. Experience: Quantified bullets like "Redesigned payment processing pipeline, reducing latency by 65% and saving $1.2M annually in infrastructure costs." Featured: Pin a technical blog post, a conference talk recording, and an open-source project.

## Advanced Techniques
- **The keyword audit** -- Search LinkedIn for the job title you want and analyze the top 10 profiles that appear; note which keywords they share and incorporate them into your own profile
- **Creator mode optimization** -- Enable Creator Mode to display your content prominently and add topic hashtags that signal your expertise areas to the algorithm
- **The social proof stack** -- Arrange recommendations, featured content, and experience entries so that every scroll reveals another proof point; treat the profile as a conversion funnel
- **Activity-driven discovery** -- Comment thoughtfully on posts by leaders in your target companies; your profile views from those companies' employees will spike within days

## Common Mistakes
- Writing the About section in third person, which reads like a corporate bio rather than a personal connection
- Leaving the Featured and Skills sections empty, missing the highest-visibility sections of the profile
- Copying job descriptions from the posting instead of writing your actual achievements and contributions
- Using a casual selfie or no photo at all, which dramatically reduces profile views and credibility
- Treating LinkedIn as a static resume instead of an active platform that rewards consistent engagement
` },
  { id: 'bio-writing', name: 'Bio Writing', category: 'writing', description: 'Write professional and personal bios in multiple lengths for different contexts and platforms.', tags: ['bio', 'personal-brand', 'professional', 'about'], downloads: 3470, badge: '', date: '2026-03-21', content: `---
name: Bio Writing
trigger: When asked to write a professional bio or speaker bio
version: 1.0.0
---

# Bio Writing

## Purpose
Write compelling professional bios in multiple lengths that establish credibility, convey personality, and serve the specific context they appear in. A great bio makes the reader want to learn more about you, whether they encountered it on a conference program, a book jacket, or a social media profile. Bios are among the most frequently read pieces of professional writing, yet most people treat them as an afterthought.

## When to Trigger
- When asked to write a professional bio or speaker bio in any context
- When creating bios in multiple lengths for different platforms and purposes
- When updating an existing bio for a new role, achievement, or audience
- When writing team bios for company websites or marketing materials

## Context Gathering
Before starting, check:
- What context will this bio appear in (conference, website, book, social media, press kit)?
- What is the person's primary professional identity and most impressive credential?
- What audience will read this bio and what do they care about?
- Is there a specific word count limit or format requirement?

## Core Rules

1. **Write three lengths.** A one-liner (under 20 words), a short bio (50-80 words), and a full bio (150-250 words). Different contexts require different lengths -- have all three ready to deploy.
2. **Lead with the most impressive credential.** The first sentence should contain your strongest claim to authority: title, company, notable achievement, or publication. Earn the reader's attention before asking for more.
3. **Include one personal detail.** After establishing professional credibility, add one human element -- a hobby, a personal mission, or a fun fact. This makes you memorable and approachable.
4. **Match the context.** A conference speaker bio emphasizes expertise and speaking credentials. A book jacket bio emphasizes writing and thought leadership. An agency bio emphasizes results for clients. Each is a different document.
5. **Write in the person requested.** Conference bios are typically third person. Website about sections can be either. Social media bios are first person. Match the convention of the medium.
6. **Open with action, not identity.** "Sarah builds AI systems that help doctors diagnose rare diseases" is more engaging than "Sarah is a machine learning engineer." Start with what the person does or has done, not what they are called.
7. **Create a narrative arc even in short bios.** Even a 50-word bio should have a structure: establish authority, add context, reveal personality. A list of credentials is not a bio -- it is a list.
8. **Update bios regularly.** Bios should reflect current roles, recent achievements, and evolving professional identity. A stale bio with outdated titles or companies undermines credibility.
9. **Include a call to connection.** In digital bios, end with how to connect: a website link, a social handle, or an invitation. In print bios, end with a detail that makes you approachable.
10. **Use specificity for memorability.** "Author of three books" is forgettable. "Author of 'Thinking in Systems,' which has been translated into 14 languages" is memorable. Specificity creates credibility and interest.

## Output Format
One-liner version, short version (50-80 words), and full version (150-250 words). Specify the recommended person (first/third) and context for each. Include notes on which version to use for which platform.

## Examples

### Example 1: Tech Executive Bio
**Prompt:** "Write a bio for a VP of Engineering who speaks at conferences and writes about engineering leadership."
One-liner: "VP of Engineering at [Company], building teams that ship products used by 20M people." Short (75 words): "Maria Chen leads a 200-person engineering organization at [Company], where she has shipped 5 products to market in 3 years. Previously, she built the core infrastructure team at [Previous Company] from 3 to 45 engineers. She writes about engineering leadership on her newsletter, 'Build Better Teams,' and speaks regularly at QCon and StrangeLoop. She lives in Seattle with two rescue dogs and an unreasonable number of houseplants." Full version expands the narrative with origin story and philosophy.

## Advanced Techniques
- **The "one surprising thing" technique** -- Include one detail that is unexpected or counterintuitive; the surprise element is what people remember and mention when introducing you to others
- **Context-aware versioning** -- Create not just length variations but audience variations; a bio for a developer conference should emphasize different credentials than a bio for a business leadership event
- **The brand statement bio** -- For thought leaders, structure the bio around a central idea or mission rather than a chronological career summary; "Maria believes every engineer should be a leader" frames the entire bio
- **SEO-optimized bios** -- For web-published bios, naturally incorporate keywords that people search when looking for your type of expertise; your bio page can rank for "[topic] expert" searches

## Common Mistakes
- Starting with "[Name] is a..." when you can start with what the person does or has achieved
- Including irrelevant credentials that dilute the bio's focus and confuse the reader about what this person is known for
- Writing bios that read like a resume in paragraph form instead of a compelling narrative
- Using the same bio for every context without adapting tone, length, or emphasis
- Forgetting to include personality, producing a bio that is technically accurate but completely forgettable
` },
  { id: 'taglines-writing', name: 'Tagline Creation', category: 'writing', description: 'Craft memorable taglines that capture brand essence in a few words and stick in people\'s minds.', tags: ['taglines', 'branding', 'copywriting', 'messaging'], downloads: 3960, badge: '', date: '2026-03-22', content: `---
name: Tagline Creation
trigger: When asked to create taglines or brand lines
version: 1.0.0
---

# Tagline Creation

## Purpose
Create taglines that distill a brand's promise or personality into a few memorable words that become inseparable from the brand identity. The best taglines communicate value instantly, work across every medium, and lodge in the audience's memory permanently. A great tagline does in 5 words what a mission statement tries to do in 50 -- it captures the essence of why a brand matters to the people it serves.

## When to Trigger
- When asked to create taglines or brand lines for a company, product, or campaign
- When rebranding or repositioning a brand and the existing tagline no longer fits
- When launching a new product that needs its own distinct positioning line
- When creating sub-brand or product line taglines within an existing brand architecture

## Context Gathering
Before starting, check:
- What is the brand's core promise, personality, and target audience?
- What do competitors' taglines sound like (to ensure differentiation)?
- Will this tagline appear primarily in advertising, packaging, digital, or all channels?
- What is the brand's tone of voice (aspirational, practical, playful, authoritative)?

## Core Rules

1. **Capture the benefit, not the feature.** Nike's "Just Do It" is about empowerment, not shoes. The tagline should articulate what the brand enables the customer to feel, do, or become.
2. **Keep it under 7 words.** The best taglines are 3-5 words. Brevity forces clarity. If you cannot say it in 7 words, you have not found the core idea yet.
3. **Make it rhythmic and phonetically pleasing.** Use alliteration, assonance, rhyme, or parallel structure. Taglines that sound good are easier to remember and more pleasant to repeat.
4. **Test for distinctiveness.** Cover the brand name and read the tagline alone. Could it belong to a competitor? If yes, it is too generic. The tagline should feel ownable by this brand and no other.
5. **Generate at least 20 options.** The first 10 ideas are usually obvious. The breakthroughs come in iterations 15-25. Present the top 5 with rationale for each.
6. **Test across mediums.** Read the tagline on a billboard, whisper it in conversation, type it on a business card, and put it in a social media bio. It must work everywhere.
7. **Ensure it ages well.** Avoid trendy slang, technology references, or cultural moments that will date the tagline. The best taglines ("Think Different," "Just Do It") transcend eras.
8. **Check for negative interpretations.** Read the tagline in different contexts, cultural lenses, and languages if the brand is global. Unintended meanings can be disastrous.
9. **Pair with the brand name.** The tagline should sound natural when spoken after the brand name: "[Brand]: [Tagline]." If the pairing sounds awkward, the tagline may not be right.
10. **Stress-test against the brand strategy.** The tagline should be defensible -- the brand must actually deliver on the promise. An aspirational tagline for a mediocre product creates cynicism.

## Output Format
20+ tagline candidates organized by theme or approach (emotional, functional, aspirational, provocative), with the top 5 highlighted and a brief rationale explaining why each works, how it sounds with the brand name, and where it excels.

## Examples

### Example 1: SaaS Product Tagline
**Prompt:** "Create a tagline for a project management tool aimed at creative agencies."
Generate 25+ options across approaches: Functional ("Where creative work gets done"), Aspirational ("Create without chaos"), Provocative ("Deadlines, met. Sanity, kept."), Emotional ("Your best work, organized"), Playful ("Less management. More magic."). Top 5 with rationale for each, noting how each pairs with the brand name and where each works best (website, ads, social).

## Advanced Techniques
- **The verb test** -- Taglines with verbs ("Think Different," "Just Do It," "Eat Fresh") tend to be more memorable and actionable than noun-based taglines; test every candidate with and without a verb
- **The competitive differentiation matrix** -- Map competitors' taglines on axes (emotional/functional, aspirational/practical) and find the white space where no competitor currently sits
- **Cultural resonance testing** -- Show top candidates to 10-15 people from the target audience without context and ask them what brand they imagine; the right tagline evokes the right associations
- **The internal alignment test** -- A tagline that employees can rally behind and live daily is more powerful than one created solely for external marketing; test with internal stakeholders

## Common Mistakes
- Creating taglines that describe the category instead of differentiating the brand within it
- Choosing puns that are clever but fail to convey the actual brand promise or value
- Writing taglines that only work with explanation or context, defeating the purpose of instant communication
- Settling on the first good option instead of generating enough options to find the great one
- Ignoring how the tagline sounds when spoken aloud, leading to rhythmically awkward or unmemorable lines
` },
  { id: 'slogans', name: 'Slogan Writing', category: 'writing', description: 'Write campaign slogans that rally audiences around a message and drive action for specific initiatives.', tags: ['slogans', 'campaigns', 'advertising', 'messaging'], downloads: 2540, badge: '', date: '2026-03-23', content: `---
name: Slogan Writing
trigger: When asked to create slogans for campaigns or initiatives
version: 1.0.0
---

# Slogan Writing

## Purpose
Create campaign slogans that are memorable, actionable, and emotionally resonant enough to rally an audience around a specific message or initiative. Unlike permanent taglines, slogans drive specific campaigns, movements, or time-bound initiatives -- they are built for a moment rather than for eternity. The best slogans become the rallying cry that people use to identify with a cause, a campaign, or a shared experience.

## When to Trigger
- When asked to create slogans for campaigns, movements, or initiatives
- When launching a marketing campaign, political effort, or social cause
- When creating event themes, fundraising rally cries, or seasonal campaigns
- When building a movement around a shared belief or action

## Context Gathering
Before starting, check:
- What is the campaign's specific goal and target audience?
- What emotion should the slogan trigger (urgency, pride, belonging, defiance)?
- What is the campaign duration and where will the slogan appear?
- Are there existing famous slogans in this space to differentiate from?

## Core Rules

1. **Tie to a specific action or belief.** Campaign slogans should inspire movement: "Think Different," "Yes We Can," "Got Milk?" Each implies or demands a specific response from the audience.
2. **Use simple, universal language.** Slogans must be understood instantly by the broadest possible audience. No jargon, no ambiguity, no words that require a dictionary to understand.
3. **Create emotional resonance.** The best slogans trigger an emotional response -- pride, urgency, belonging, defiance. Identify the emotion that drives your campaign and build the slogan around it.
4. **Make it shareable.** Test whether people would naturally say it to each other, put it on a t-shirt, or use it as a hashtag. Viral slogans have a social quality built in.
5. **Align with the campaign's visual identity.** The slogan should work on billboards, social media, packaging, and in conversation. Consider how it looks visually and sounds when spoken aloud.
6. **Test for chantability.** Great slogans work when shouted by a crowd, whispered in conversation, or typed in a tweet. Say it aloud with emphasis -- if it has natural rhythm and stress patterns, it will stick.
7. **Ensure cultural sensitivity.** Test the slogan across cultural contexts, demographics, and potential interpretations. A slogan that offends any segment of the target audience is a liability, not an asset.
8. **Build in hashtag potential.** Modern slogans need to function as hashtags. Check that the hashtag version is unambiguous, not already taken, and easy to type on mobile devices.
9. **Create internal alignment.** The slogan should energize the team and stakeholders as much as the external audience. If the people behind the campaign do not love it, the energy will not translate.
10. **Plan for adaptation.** Great campaign slogans can be extended: "Got Milk?" became "Got [anything]?" Build slogans with a structure that invites creative extension by the audience.

## Output Format
Campaign context brief, 15+ slogan candidates organized by emotional approach, top 5 recommendations with emotional rationale, hashtag versions, notes on visual/social adaptability, and suggestions for campaign extensions.

## Examples

### Example 1: Product Launch Campaign Slogan
**Prompt:** "Create a campaign slogan for the launch of an electric vehicle brand targeting urban professionals."
Campaign context: Reaching eco-conscious city professionals who want performance without guilt. Emotional driver: empowerment + environmental responsibility. Generate 20+ options across emotional ranges: Empowerment ("Drive the Future Forward"), Environmental ("Zero Emissions. Full Throttle."), Belonging ("The City Runs Clean Now"), Provocative ("Gas Was So Last Decade"). Top 5 with rationale for each, hashtag versions, and billboard mockup suggestions.

## Advanced Techniques
- **The repetition test** -- Say the slogan 10 times in a row; if it still sounds good and feels natural, it has the rhythmic quality needed for a campaign with heavy media frequency
- **The opposition technique** -- Frame the slogan as a contrast or challenge ("Think Different" opposes conformity; "Just Do It" opposes hesitation); opposition creates tension that makes slogans memorable
- **Audience co-creation** -- Launch with a slogan that invites audience participation and remixing; user-generated variations amplify reach and create ownership
- **The legacy check** -- Research whether similar slogans have been used before; accidental similarity to famous campaigns (especially failed ones) can derail perception before launch

## Common Mistakes
- Creating slogans that are too similar to existing famous campaigns, inviting unfavorable comparison or legal issues
- Using internal language or industry jargon that does not resonate outside the organization
- Prioritizing clever wordplay that sacrifices clarity for wit, producing slogans people admire but do not remember
- Testing slogans only in written form without speaking them aloud to check rhythm and pronunciation
- Choosing a slogan by committee consensus, which often produces the safest and most forgettable option
` },
  { id: 'headlines', name: 'Headline Writing', category: 'writing', description: 'Write attention-grabbing headlines that drive clicks, communicate value, and set accurate expectations.', tags: ['headlines', 'copywriting', 'attention', 'content'], downloads: 4730, badge: '', date: '2026-03-24', content: `---
name: Headline Writing
trigger: When asked to write headlines for articles, ads, or pages
version: 1.0.0
---

# Headline Writing

## Purpose
Craft headlines that stop the scroll, set accurate expectations, and compel the reader to engage with the content that follows. David Ogilvy observed that five times as many people read the headline as read the body copy -- headlines carry 80% of the weight in determining whether content gets consumed. A great headline is the difference between a piece of content that reaches thousands and one that reaches dozens.

## When to Trigger
- When asked to write headlines for articles, ads, emails, or web pages
- When A/B testing headlines for better click-through or open rates
- When optimizing existing headlines for SEO, engagement, or conversion
- When creating headline options for editorial calendars or ad campaigns

## Context Gathering
Before starting, check:
- What type of content is this headline for (blog, ad, email, landing page, social)?
- What is the target audience and what do they care about?
- What is the primary keyword or search intent (if SEO-relevant)?
- What platform will this appear on (Google, social feeds, email inbox, print)?

## Core Rules

1. **Use specific numbers and data.** "7 Ways to Reduce Churn by 25%" outperforms "Ways to Reduce Churn." Numbers signal concrete, scannable value and set clear expectations for the reader.
2. **Include the benefit to the reader.** Every headline should answer the reader's implicit question: "What's in it for me?" Lead with the outcome they will achieve, not the topic you will discuss.
3. **Create a curiosity gap.** Hint at valuable information without giving it all away. The gap between what the reader knows and what they want to know drives clicks and engagement.
4. **Test multiple angles.** Write at least 10 headline variants for important content. Test different structures: how-to, list, question, statement, negative ("Stop doing X"), and provocative.
5. **Match the headline to the content.** Clickbait erodes trust permanently. The headline should be the most compelling true statement about the content -- over-promising destroys credibility.
6. **Front-load keywords for SEO.** Place the most important keywords in the first 60 characters so they display fully in search results. Google truncates titles beyond this length.
7. **Use power words that trigger emotion.** Words like "proven," "essential," "mistakes," "secret," "surprising," and "ultimate" increase click-through rates because they trigger curiosity or urgency.
8. **Write for the format.** Email subject lines need different headlines than blog posts. Ad headlines need different headlines than social posts. The character limit, display format, and reader context all change.
9. **Test negative framing.** Headlines like "5 Mistakes That Kill Your Conversion Rate" often outperform positive framing because loss aversion is a stronger motivator than gain. Use this strategically.
10. **Include the audience in the headline.** "A Guide for First-Time Founders" or "What Every Product Manager Should Know" helps readers self-select and signals relevance before they click.

## Output Format
10+ headline variants organized by angle (curiosity, benefit, urgency, specificity, negative framing, question), with top 3 recommendations, character counts, A/B testing pairs, and notes on which format each headline suits best.

## Examples

### Example 1: B2B Blog Post Headlines
**Prompt:** "Write headlines for a blog post about reducing SaaS customer churn."
Benefit: "How We Reduced Churn by 34% in 90 Days (And How You Can Too)." Curiosity: "The Churn Metric Nobody Tracks (That Predicts 80% of Cancellations)." List: "7 Proven Strategies That Cut SaaS Churn to Under 3%." Negative: "Stop Making These 5 Onboarding Mistakes That Double Your Churn Rate." Question: "Is Your Churn Problem Actually a Product Problem?" Top 3 with rationale and A/B testing pairs.

## Advanced Techniques
- **The headline formula matrix** -- Combine structures (number + benefit + urgency: "7 Proven Ways to Cut Churn by 25% Before Q4") to create compound headlines that hit multiple psychological triggers
- **Competitor headline analysis** -- Search your target keyword and study the top 10 headlines that appear; create something that stands out from the pattern rather than blending in
- **The Upworthy method** -- Write 25 headlines for every piece of content; the quality curve shows that options 15-25 consistently outperform options 1-10 in testing
- **Contextual headline swapping** -- Write different headlines for the same content based on where the reader encounters it (search result, social feed, email, homepage)

## Common Mistakes
- Using ALL CAPS or excessive punctuation that signals spam and reduces credibility
- Writing headlines that could apply to any article on the topic, failing to differentiate the content
- Publishing clickbait headlines that the content cannot deliver on, training readers to distrust you
- Defaulting to safe, boring headlines for important content instead of investing time in testing provocative options
- Ignoring character limits for the platform, resulting in truncated headlines that lose their impact
` },
  { id: 'microcopy', name: 'UX Microcopy Writing', category: 'writing', description: 'Write interface microcopy that guides users, reduces friction, and adds personality to digital products.', tags: ['microcopy', 'ux-writing', 'interface', 'product'], downloads: 3680, badge: 'new', date: '2026-03-25', content: `---
name: UX Microcopy Writing
trigger: When asked to write microcopy for interfaces or apps
version: 1.0.0
---

# UX Microcopy Writing

## Purpose
Write the small but critical interface text that guides users through digital products -- button labels, tooltips, placeholder text, confirmation messages, empty states, and helper text. Done well, microcopy reduces friction, prevents errors, and adds personality to the product experience. These tiny pieces of text collectively shape how users feel about the product more than any marketing page ever could.

## When to Trigger
- When asked to write microcopy for interfaces, apps, or digital products
- When designing new features that need user-facing text for every interaction state
- When auditing existing interface copy for clarity and consistency
- When creating a microcopy system or component library with text patterns

## Context Gathering
Before starting, check:
- What product, screen, or feature is this microcopy for?
- What is the user's emotional state at this point in the flow (excited, frustrated, anxious, neutral)?
- What is the brand voice and how does it translate to interface text?
- What existing terminology guide or design system is in place?

## Core Rules

1. **Be specific about what will happen.** "Save" is vague. "Save to drafts" or "Publish now" tells the user exactly what the action does. Specificity reduces anxiety and support tickets.
2. **Use action verbs on buttons.** Buttons should describe the action: "Create account," "Send message," "Download PDF." Avoid generic labels like "Submit," "OK," or "Click here" that communicate nothing.
3. **Write for the user's context.** Consider what the user is feeling at this moment. A payment confirmation needs reassurance. An empty state needs encouragement. An error needs a clear path forward.
4. **Keep it scannable.** Users do not read interfaces, they scan them. Labels should be 1-3 words. Helper text should be one sentence. Tooltips should be under 15 words.
5. **Be consistent with terminology.** If you call it a "workspace" in one place, do not call it a "project" elsewhere. Create a terminology guide and stick to it across the entire product.
6. **Write empty states that motivate.** An empty dashboard should not say "No data." It should say "Create your first project to see your dashboard come to life" with a clear CTA. Empty states are onboarding opportunities.
7. **Use confirmation dialogs wisely.** Destructive actions need clear warnings: "Delete this project? This will permanently remove all files and cannot be undone." Include what happens and whether it is reversible.
8. **Write loading states that reduce perceived wait time.** "Loading your report..." is better than a spinning wheel. Progress messages ("Crunching the numbers... Formatting your charts...") make waits feel shorter.
9. **Design for accessibility.** Microcopy must work with screen readers. Button labels should be descriptive out of context. Do not rely on placeholder text as the only label -- it disappears on input.
10. **A/B test critical microcopy.** CTA buttons, signup form labels, and upgrade prompts are high-impact text. Small wording changes ("Start free trial" vs. "Try it free") can move conversion rates significantly.

## Output Format
Microcopy organized by screen or component, including context (screen, component, user state), the copy text, character count, rationale for the choice, and notes on accessibility and edge cases.

## Examples

### Example 1: Onboarding Flow Microcopy
**Prompt:** "Write microcopy for a SaaS app's account creation and first-use experience."
Signup button: "Create your free account" (25 chars) -- specificity reduces friction vs. "Sign up." Email field placeholder: "work@company.com" -- signals this is for work use. Password helper: "At least 8 characters with one number" -- states requirement before the error. Welcome screen: "Welcome to [Product]! Let's set up your workspace in about 2 minutes." Empty dashboard: "Your dashboard is ready. Create your first project to get started." with a prominent "New Project" button.

## Advanced Techniques
- **Voice and tone mapping** -- Create a matrix showing how the brand voice adjusts across contexts (onboarding: enthusiastic; errors: calm and helpful; upgrades: confident but not pushy) for consistent but contextual copy
- **The "mother test"** -- Read the microcopy to someone unfamiliar with the product; if they do not immediately understand what to do, the copy is not clear enough
- **Progressive disclosure in copy** -- Show the minimum text needed, then offer "Learn more" links for users who want detail; this keeps the interface clean while serving both quick and careful users
- **Microcopy design tokens** -- Create reusable text patterns ("Are you sure you want to [action]? This [consequence].") that maintain consistency while allowing customization for specific contexts

## Common Mistakes
- Using placeholder text that looks like real data and confuses users about whether they need to replace it
- Adding humor to error messages when the user is frustrated or has lost data -- read the room
- Using legal or technical jargon in user-facing interface text that requires specialized knowledge to understand
- Inconsistent terminology across the product that makes users wonder if "workspace" and "project" are the same thing
- Writing microcopy in isolation without considering the full user journey and emotional context of each moment
` },
  { id: 'error-messages', name: 'Error Message Writing', category: 'writing', description: 'Write error messages that explain what went wrong, why, and how to fix it without blaming the user.', tags: ['error-messages', 'ux-writing', 'interface', 'support'], downloads: 2910, badge: '', date: '2026-03-26', content: `---
name: Error Message Writing
trigger: When asked to write error messages or improve error handling copy
version: 1.0.0
---

# Error Message Writing

## Purpose
Write error messages that help users recover quickly and maintain trust in the product, turning moments of frustration into opportunities to demonstrate care and competence. Good error messages are the difference between a user who churns in frustration and one who feels supported through a difficult moment. Error messages are the product's bedside manner -- they reveal the team's values when things go wrong.

## When to Trigger
- When asked to write error messages or improve error handling copy for any product
- When designing validation, system error, permission, or network failure messages
- When creating a systematic error message framework for a product or design system
- When auditing existing error messages for clarity, tone, and helpfulness

## Context Gathering
Before starting, check:
- What product or feature generates these errors?
- What is the severity range (minor validation to critical data loss)?
- What is the brand voice and how does it adapt for error contexts?
- What technical constraints exist (character limits, localization needs)?

## Core Rules

1. **Say what happened in plain language.** "Error 403" means nothing to most users. "You don't have permission to view this page" is immediately understandable. Always translate technical errors into human language.
2. **Explain why it happened (when helpful).** "Your password must be at least 8 characters" is more useful than "Invalid password." Context helps users fix the problem on the first try instead of guessing.
3. **Tell them how to fix it.** Every error message should include a clear next step: "Try again," "Contact support," "Check your email for a verification link." Do not leave the user stranded without a path forward.
4. **Never blame the user.** "You entered an invalid email" sounds accusatory. "Please check the email format (e.g., name@example.com)" is helpful. Frame the product as failing to help, not the user as failing to comply.
5. **Be appropriately brief.** Inline validation errors should be one sentence. Modal error dialogs can include 2-3 sentences. System failure pages can include more detail and alternative actions.
6. **Prevent errors with proactive copy.** The best error message is one the user never sees. Use helper text, input masks, and real-time validation to guide correct behavior before submission.
7. **Match severity to tone.** A mistyped email needs a gentle nudge. A payment failure needs calm reassurance. A data loss event needs transparent, serious communication. Calibrate tone to the stakes.
8. **Provide escape routes.** For complex error states, offer multiple recovery paths: retry, go back, contact support, or visit a help article. Different users prefer different paths to resolution.
9. **Log technical details for support.** When users need to contact support, include a reference ID or error code they can share: "If this continues, contact support with reference #AB1234." This helps both the user and the support team.
10. **Test error messages with real users.** Observe how users react to error messages in usability testing. If they hesitate, look confused, or feel blamed, the message needs revision regardless of how clear it seems to the team.

## Output Format
Error messages organized by severity (validation, system, permission, network, critical), including error type, trigger condition, message text, tone notes, recovery action, and any reference codes or help links. Include a before/after comparison for any existing messages being improved.

## Examples

### Example 1: E-commerce Checkout Error Messages
**Prompt:** "Write error messages for common checkout failures in an online store."
Card declined: "Your payment didn't go through. Please check your card details or try a different payment method. Your cart is saved." (Not: "Payment failed.") Address validation: "We couldn't verify this address. Please check the zip code matches the city and state." (Not: "Invalid address.") Out of stock: "Sorry, [Product Name] just sold out while you were checking out. We've saved the rest of your cart. Want us to notify you when it's back?" Session timeout: "Your session expired for security. Your cart is saved -- just sign in again to pick up where you left off."

## Advanced Techniques
- **Error message patterns library** -- Create a reusable library of error message templates organized by type (validation, permission, network, system) that writers and developers can adapt for specific contexts
- **Progressive error detail** -- Show a simple message first with a "Show details" option that reveals technical information for advanced users who want to troubleshoot independently
- **Contextual help links** -- Link error messages directly to the specific help article that addresses that exact error, reducing the steps between encountering the problem and finding the solution
- **Error analytics** -- Track which error messages users see most frequently and which have the highest support ticket escalation rates; prioritize rewriting the messages with the worst user outcomes

## Common Mistakes
- Displaying technical error codes without human-readable explanations that the average user can understand
- Writing vague messages like "Something went wrong" without any recovery steps or context
- Using humor for serious problems like payment failures, data loss, or security issues where users need reassurance
- Blaming the user with "you" language ("You entered..." "Your input was...") instead of focusing on how to fix the situation
- Forgetting to include a support contact or help link for errors the user cannot resolve independently
` },
  { id: 'push-notifications', name: 'Push Notification Writing', category: 'writing', description: 'Write push notifications that drive re-engagement without annoying users or triggering opt-outs.', tags: ['push-notifications', 'mobile', 'engagement', 'retention'], downloads: 2370, badge: '', date: '2026-03-27', content: `---
name: Push Notification Writing
trigger: When asked to write push notifications or notification strategies
version: 1.0.0
---

# Push Notification Writing

## Purpose
Write push notifications that bring users back to the app with relevant, timely, and valuable messages that feel like helpful reminders rather than interruptions. Every notification should earn the right to interrupt the user's day -- and the standard for earning that right is high. Push notifications are the most powerful and most dangerous engagement tool in mobile: done well, they drive retention; done poorly, they drive uninstalls.

## When to Trigger
- When asked to write push notifications or plan notification strategies
- When designing notification copy for transactional, marketing, or engagement purposes
- When optimizing existing notifications for better tap rates and reduced opt-outs
- When creating a notification framework for a new app or feature launch

## Context Gathering
Before starting, check:
- What type of app is this (ecommerce, SaaS, fitness, social, news)?
- What triggers should generate notifications (events, time, behavior, content)?
- What are the current opt-in rates and tap-through rates?
- What is the brand voice and how does it translate to ultra-short formats?

## Core Rules

1. **Lead with value, not the ask.** "Your weekly report is ready" gives a reason to tap. "Open the app to see what's new" does not. The notification must promise something the user specifically wants.
2. **Keep it under 50 characters when possible.** Mobile notifications truncate quickly. Front-load the most important information and test how the message appears on both iOS and Android.
3. **Personalize with data.** Use the user's name, activity, or preferences. "Sarah, your order shipped" outperforms "Your order has shipped." Dynamic data makes notifications feel relevant, not spammy.
4. **Time it right.** Send notifications when the user is most likely to engage based on their usage patterns. A fitness app notification at 6 AM for a morning exerciser is helpful. At 11 PM it is annoying.
5. **Respect the relationship.** Each notification is a withdrawal from the user's attention bank. Send too many and they will opt out permanently. Limit to 3-5 per week maximum for most apps.
6. **Use rich notifications when appropriate.** Images, action buttons, and expanded views increase engagement for ecommerce (product images), news (article previews), and social (profile photos) apps.
7. **Create urgency only when real.** "Your cart expires in 1 hour" is legitimate urgency. "Don't miss out!" is manufactured anxiety. Real urgency drives taps; fake urgency drives opt-outs.
8. **Deep link to the right screen.** Every notification should open the app to the exact screen that is relevant, not the home screen. A shipped-order notification should open the tracking page.
9. **Segment aggressively.** Never send the same notification to all users. Segment by behavior, preferences, location, and engagement level. A notification that is relevant to one segment may be irrelevant or annoying to another.
10. **Track and respect opt-out signals.** If a user dismisses notifications without tapping repeatedly, reduce frequency proactively. Do not wait for them to go to settings and disable notifications entirely.

## Output Format
Notification text (title + body), character counts for both iOS and Android display, trigger condition, send timing with timezone logic, personalization tokens, deep link destination, rich media recommendations, and segment definition.

## Examples

### Example 1: E-commerce App Notifications
**Prompt:** "Write push notifications for a fashion e-commerce app."
Transactional: Title: "Your order is on its way!" Body: "Track your [Product Name] delivery -- arriving Thursday." (Deep link: order tracking). Behavioral: Title: "Still thinking about it?" Body: "[Product Name] is back in stock in your size." (Deep link: product page). Engagement: Title: "New arrivals you'll love" Body: "Based on your style -- 12 new pieces just dropped." (Deep link: curated collection). Each with send timing, segment, and personalization notes.

## Advanced Techniques
- **Notification frequency capping** -- Set per-user weekly limits that automatically suppress lower-priority notifications when the cap is reached, protecting the relationship with engaged users
- **A/B testing at scale** -- Test notification copy, timing, and rich media elements systematically; even small improvements in tap rate compound across millions of sends
- **The re-permission prompt** -- If a user has disabled notifications, use an in-app message explaining the value they are missing and offering a one-tap re-enable with a specific benefit
- **Notification journey mapping** -- Design notification sequences that tell a story over time (order placed, shipped, out for delivery, delivered, review request) rather than treating each notification as isolated

## Common Mistakes
- Sending notifications that serve the business but not the user, which accelerates opt-outs
- Blasting the same notification to all users regardless of their context, behavior, or preferences
- Sending more than one notification per day for non-messaging apps, which quickly feels like spam
- Deep linking to the home screen instead of the specific relevant content, adding friction after the tap
- Ignoring notification analytics and continuing to send messages that have low tap rates and high dismissal rates
` },
  { id: 'chatbot-scripts', name: 'Chatbot Script Writing', category: 'writing', description: 'Write conversational chatbot scripts that handle user intents naturally and resolve issues efficiently.', tags: ['chatbot', 'conversational', 'ai', 'customer-service'], downloads: 3540, badge: 'new', date: '2026-04-01', content: `---
name: Chatbot Script Writing
trigger: When asked to write chatbot conversation flows or scripts
version: 1.0.0
---

# Chatbot Script Writing

## Purpose
Design chatbot conversation flows that feel natural, resolve user needs efficiently, and gracefully handle the edge cases that inevitably arise in real conversations. Great chatbot scripts balance automation efficiency with human-like warmth, creating experiences that users prefer to waiting on hold. The script is the chatbot's brain -- it determines whether the bot is helpful or infuriating.

## When to Trigger
- When asked to write chatbot conversation flows or scripts for any platform
- When designing customer service, sales, or onboarding chatbot experiences
- When building FAQ bots, appointment schedulers, or lead qualification bots
- When improving existing chatbot scripts based on user feedback or conversation analytics

## Context Gathering
Before starting, check:
- What platform will the chatbot operate on (website, WhatsApp, Messenger, in-app)?
- What are the top 10-20 user intents based on support data?
- What is the brand voice and how formal or casual should the bot sound?
- What systems does the bot need to integrate with (CRM, ticketing, scheduling)?

## Core Rules

1. **Map user intents before writing dialogue.** Identify the top 10-20 things users will ask, group them into intents, and design flows for each. Data from support tickets and search queries reveals real intents.
2. **Write for the branch, not the line.** Every user message creates a branch. Plan for confirmations, clarifications, errors, and dead ends. The happy path is only one of many paths through the conversation.
3. **Use progressive disclosure.** Start with the simplest helpful response. Offer more detail only if the user asks. Do not dump all information in the first message.
4. **Provide escape hatches.** Every conversation should have a clear path to a human agent. Users who are stuck should never feel trapped in an automated loop with no way out.
5. **Match the brand voice consistently.** The chatbot should sound like the brand -- friendly, professional, casual, or authoritative. Create a voice guide specifically for the bot and enforce it across all flows.
6. **Confirm before acting.** Before the bot performs any action (canceling an order, updating an account), confirm with the user: "I'll cancel order #1234. Does that sound right?" Confirmation prevents costly mistakes.
7. **Handle "I don't understand" gracefully.** When the bot cannot parse the user's intent, offer structured options: "I'm not sure I understood. Were you asking about: A) Your order status, B) Returns, or C) Something else?" Structured fallbacks rescue broken conversations.
8. **Use quick replies and buttons.** Minimize typing by offering button options wherever possible. Quick replies reduce friction, prevent typos, and guide users toward intents the bot can handle well.
9. **Track conversation quality metrics.** Measure resolution rate, handoff rate, user satisfaction, and conversation length. Use this data to identify which flows need improvement and which intents need new scripts.
10. **Disclose bot identity upfront.** Start every conversation by identifying as a bot: "Hi! I'm [Bot Name], [Company]'s virtual assistant." Transparency builds trust and sets appropriate expectations.

## Output Format
Intent map with priority ranking, conversation flow diagrams with branching logic, sample dialogues for each top intent (happy path + edge cases), error and fallback responses, human handoff triggers and protocol, quick reply/button options, and metrics to track.

## Examples

### Example 1: E-commerce Support Chatbot
**Prompt:** "Write chatbot scripts for an online store's customer service bot."
Greeting: "Hi! I'm ShopBot, here to help with orders, returns, and product questions. What can I help with?" Quick replies: [Order Status] [Returns] [Product Question] [Talk to a Human]. Order status flow: Ask for order number or email > Fetch order > Display status with tracking link > "Anything else?" Returns flow: Ask for order number > Check return eligibility > If eligible, provide return label link > If not eligible, explain why and offer human handoff. Fallback: "I'm not sure I understood that. Let me connect you with someone who can help."

## Advanced Techniques
- **Sentiment detection and response** -- When the user's messages indicate frustration (exclamation marks, negative language, repeated questions), automatically soften the bot's tone and proactively offer human handoff
- **Contextual memory** -- Design the bot to remember information shared earlier in the conversation so the user never has to repeat themselves; "You mentioned order #1234 earlier -- is this about the same order?"
- **Proactive engagement** -- Trigger bot conversations based on user behavior (lingering on pricing page, abandoning cart) rather than waiting for users to initiate contact
- **Multi-turn refinement** -- Design conversations that narrow down the user's intent through 2-3 clarifying questions rather than trying to resolve everything from a single ambiguous input

## Common Mistakes
- Pretending the bot is human when it is not, which destroys trust the moment users realize the deception
- Creating dead-end responses without a next step or human handoff, leaving users stranded
- Using overly casual tone for serious contexts like billing disputes, account security issues, or complaints
- Designing only for the happy path without planning for misunderstood intents, unexpected inputs, and system errors
- Failing to analyze conversation logs to identify where users abandon the bot or express frustration
` },
  { id: 'tone-of-voice-guides', name: 'Tone of Voice Guides', category: 'writing', description: 'Create comprehensive tone of voice guides that ensure consistent brand communication across all touchpoints.', tags: ['tone', 'brand-voice', 'guidelines', 'consistency'], downloads: 3120, badge: '', date: '2026-04-02', content: `---
name: Tone of Voice Guides
trigger: When asked to create a tone of voice guide or brand voice documentation
version: 1.0.0
---

# Tone of Voice Guides

## Purpose
Define a brand's tone of voice so clearly that anyone writing for the brand -- from a new hire to an external agency -- can produce on-brand content without constant review. The guide should be practical enough to resolve real writing decisions in real time, not just list aspirational adjectives. A great tone of voice guide is the difference between a brand that sounds coherent across every touchpoint and one that feels like it has multiple personality disorder.

## When to Trigger
- When asked to create a tone of voice guide or brand voice documentation
- When standardizing voice across a growing team or multi-author content operation
- When rebranding and establishing a new voice identity
- When onboarding new writers, agencies, or content creators to the brand

## Context Gathering
Before starting, check:
- What is the brand's personality if it were a person (values, attitude, communication style)?
- What existing content best represents the desired voice?
- What competitor voices should this brand differentiate from?
- How many people will use this guide and what is their writing experience level?

## Core Rules

1. **Define the voice with "this, not that" pairs.** "Confident, not arrogant" and "Friendly, not childish" are immediately actionable. Abstract adjectives alone ("innovative, passionate") are not useful for making writing decisions.
2. **Provide before-and-after examples.** For each principle, show a real piece of copy rewritten from off-brand to on-brand. Examples teach faster than rules and eliminate ambiguity.
3. **Cover different contexts.** Voice stays consistent, but tone adapts. Show how the brand sounds in marketing (enthusiastic), support (empathetic), error messages (calm), and legal (clear). Same voice, different tones.
4. **Include a word list.** Document preferred terms, banned words, and style choices (contractions yes/no, em dashes, serial comma, exclamation marks). This prevents inconsistency across writers and channels.
5. **Make it a living document.** Include a process for updating the guide, a feedback channel for edge cases, and quarterly review cadence. A stale guide is an ignored guide.
6. **Root the voice in brand values.** The voice should be a natural expression of what the brand believes and how it operates. If the brand values simplicity, the voice should be simple. Misalignment between values and voice creates inauthenticity.
7. **Include anti-examples.** Show what the brand should NEVER sound like, with real examples. Anti-examples are often more instructive than positive examples because they define the boundaries clearly.
8. **Create a decision-tree for edge cases.** When writers are unsure about tone in a specific situation, provide a simple framework: "When in doubt, prioritize clarity over cleverness" or "If the user might be frustrated, err on the side of empathy."
9. **Address channel-specific adaptations.** Social media, email, product UI, and print all have different conventions. Show how the same voice adapts to a tweet (casual, punchy) vs. an email (warm, detailed) vs. a legal page (clear, precise).
10. **Test with real writing exercises.** Include 3-5 practice scenarios where the reader must write on-brand copy. This transforms the guide from reference material into a learning tool.

## Output Format
Brand personality summary (the brand as a person), voice attributes with "this not that" pairs, contextual tone variations across 5+ channels, before/after examples for each attribute, anti-examples, word list and style preferences, decision-tree for edge cases, and practice exercises.

## Examples

### Example 1: SaaS Brand Voice Guide
**Prompt:** "Create a tone of voice guide for a developer tools company."
Personality: "If our brand were a person, it would be a senior engineer who mentors with humor and patience -- deeply knowledgeable but never condescending." Voice attributes: "Technical, not jargony" (before: "Leverage our API endpoints to optimize throughput"; after: "Use our API to speed up your app"). "Friendly, not corporate" (before: "We are pleased to announce"; after: "We just shipped something cool"). Context tones: Docs (precise, neutral), Blog (conversational, opinionated), Error messages (calm, specific), Social (witty, brief). Word list: Use "build" not "leverage." Use "you" not "users." No exclamation marks in docs.

## Advanced Techniques
- **Voice persona development** -- Create a detailed fictional persona that embodies the brand voice (with a name, backstory, and communication habits) that writers can channel when drafting
- **Competitive voice mapping** -- Map competitor voices on a grid (formal-casual, serious-playful) and identify the white space where your brand's voice can be distinctive
- **Voice calibration workshops** -- Run exercises where multiple writers draft the same piece using the guide, then compare outputs to identify where the guide needs more clarity
- **Automated voice checking** -- Create guidelines specific enough to build into style-checking tools (like Vale or custom linters) that flag off-brand language during the writing process

## Common Mistakes
- Creating voice guides that list aspirational adjectives without showing how to apply them in real writing scenarios
- Producing guides longer than 10 pages that nobody reads, references, or follows
- Missing examples for customer-facing contexts like error messages, support replies, and transactional emails
- Writing the guide in a voice that does not match the voice it describes, undermining its own credibility
- Treating the guide as a one-time deliverable rather than a living document that evolves with the brand
` },
  { id: 'style-guides', name: 'Style Guide Creation', category: 'writing', description: 'Build comprehensive editorial style guides that ensure consistency across all written content.', tags: ['style-guide', 'editorial', 'consistency', 'standards'], downloads: 2780, badge: '', date: '2026-04-03', content: `---
name: Style Guide Creation
trigger: When asked to create an editorial or content style guide
version: 1.0.0
---

# Style Guide Creation

## Purpose
Create editorial style guides that eliminate inconsistency and reduce decision fatigue for writers across an organization. A good style guide answers every "should I..." question a writer encounters, from comma usage to product name capitalization to inclusive language. Consistency in written communication builds brand credibility, reduces editing time, and ensures that content from multiple authors reads as though it came from one coherent voice.

## When to Trigger
- When asked to create an editorial or content style guide for any organization
- When standardizing writing practices across a growing content team
- When establishing documentation standards for a new product or publication
- When auditing existing content for consistency issues and creating rules to prevent them

## Context Gathering
Before starting, check:
- What base style guide does the organization currently follow (AP, Chicago, APA), if any?
- What are the most frequent style disputes or inconsistencies in current content?
- How many writers will use this guide and what are their experience levels?
- What product names, features, and industry terms need documented conventions?

## Core Rules

1. **Start with a base style.** Adopt AP, Chicago, or APA as your foundation and document only the deviations. This prevents reinventing thousands of existing style decisions and gives writers a fallback.
2. **Organize alphabetically for reference.** Writers use style guides as lookup tools, not reading material. An A-Z format with a search function (digital) or index (print) is essential for quick access.
3. **Cover the common disputes.** Oxford comma, headline capitalization, number formatting, date formats, acronym handling, and hyphenation rules. These account for 80% of style questions writers encounter.
4. **Include product-specific terminology.** Document how to write your product name, feature names, competitor references, and industry-specific terms. Capitalization and spelling of product names must be consistent everywhere.
5. **Add accessibility guidelines.** Alt text conventions, heading hierarchy, plain language principles, and inclusive language recommendations. These are style decisions that directly affect usability and audience reach.
6. **Explain the rationale behind rules.** "Use the Oxford comma because it prevents ambiguity in lists" is more likely to be followed than "Use the Oxford comma." Writers who understand why are more likely to comply consistently.
7. **Include examples for every rule.** For each style decision, show a correct and incorrect example. "Write dates as January 15, 2026 (not Jan. 15, 2026 or 1/15/2026)" eliminates ambiguity.
8. **Address digital-specific conventions.** Link text formatting, meta description guidelines, URL slugs, alt text standards, heading hierarchy in HTML, and email-specific formatting are all style decisions that print-focused guides miss.
9. **Create a quick-reference card.** Distill the 20 most important rules onto a single page or card that writers can keep visible while writing. The full guide is for lookup; the card is for daily use.
10. **Establish an update process.** Assign ownership of the style guide, create a process for proposing additions, and schedule regular reviews. New products, evolving language, and team feedback all require updates.

## Output Format
Base style reference, quick-reference card (top 20 rules), alphabetical style entries with examples, product terminology glossary, formatting standards for each content type, accessibility and inclusivity guidelines, and a maintenance schedule with ownership.

## Examples

### Example 1: SaaS Company Style Guide
**Prompt:** "Create an editorial style guide for our developer-focused SaaS company."
Base style: AP Style with documented deviations. Quick reference card: Use Oxford comma (deviation from AP), write product name as "CodeShip" (one word, capital S), use "sign in" not "log in," numbers under 10 spelled out except in technical contexts. Product terminology: "workspace" (not "project" or "environment"), "deploy" (not "publish" or "push"). Code formatting: Inline code in backticks, code blocks with language identifiers. Accessibility: All images require alt text, heading levels must not skip (H1 to H3), link text must be descriptive (not "click here").

## Advanced Techniques
- **Automated style checking** -- Integrate the style guide into writing tools using Vale, Grammarly Business, or custom linters that flag violations in real time during drafting
- **Content type-specific addenda** -- Create supplementary guides for specific formats (blog posts, docs, emails, social media) that apply the base style guide to each context's unique requirements
- **Style guide onboarding** -- Build a 30-minute training module with a quiz that new writers complete before their first assignment; this dramatically reduces style violations from new contributors
- **Exception documentation** -- When a rule is intentionally broken (for a specific campaign, author, or context), document the exception and the reasoning so it does not become a precedent

## Common Mistakes
- Creating a style guide so long and detailed that nobody reads or references it
- Making rules without explaining the rationale, leading to inconsistent compliance
- Ignoring digital-specific concerns like link text, meta descriptions, and alt text formatting
- Failing to assign ownership, resulting in a guide that becomes outdated within months
- Writing the style guide in a style that contradicts its own rules, undermining its authority
` },
  { id: 'content-calendar', name: 'Content Calendar Planning', category: 'writing', description: 'Build strategic content calendars that align topics with business goals, audience needs, and seasonal timing.', tags: ['content-calendar', 'planning', 'strategy', 'scheduling'], downloads: 4130, badge: '', date: '2026-04-04', content: `---
name: Content Calendar Planning
trigger: When asked to create a content calendar or editorial plan
version: 1.0.0
---

# Content Calendar Planning

## Purpose
Design content calendars that transform random publishing into strategic communication aligned with business objectives, audience needs, and seasonal opportunities. A content calendar is not just a schedule -- it is a strategic tool that ensures the right content reaches the right audience at the right time through the right channel. Without a calendar, content teams produce reactive, inconsistent work that fails to compound into measurable results.

## When to Trigger
- When asked to create a content calendar or editorial plan for any timeframe
- When establishing a content strategy for a new brand, channel, or campaign
- When auditing and restructuring an existing content operation for better results
- When coordinating content across multiple channels, teams, or stakeholders

## Context Gathering
Before starting, check:
- What are the business goals this content should serve (awareness, leads, retention)?
- What channels does the team publish on and what is the realistic production capacity?
- What key dates, launches, and seasonal events should content align with?
- What content has performed best historically (topics, formats, channels)?

## Core Rules

1. **Map content to business goals.** Every piece should trace back to a goal: awareness, lead generation, activation, retention, or advocacy. If content does not serve a goal, question whether to create it.
2. **Balance content types.** Mix educational (teaches), inspirational (motivates), entertaining (engages), and promotional (converts) content. A good ratio is 40% educational, 25% inspirational, 20% entertaining, 15% promotional.
3. **Plan around key dates.** Map industry events, product launches, seasonal trends, and holidays. Build content that leads up to these moments, not content created at the last minute.
4. **Batch by theme, not by channel.** Plan monthly or bi-weekly themes, then create multi-channel content around each theme. This ensures message consistency and reduces content production overhead.
5. **Build in flexibility.** Plan 80% of content in advance but leave 20% open for reactive opportunities, trending topics, and timely responses. A rigid calendar cannot respond to the real world.
6. **Assign clear ownership.** Every content piece needs a named owner, a due date for each stage (draft, review, design, publish), and a clear approval workflow. Unowned content does not get produced.
7. **Plan repurposing from the start.** When creating a blog post, plan the social excerpts, newsletter snippet, and slide deck version simultaneously. Repurposing should be designed in, not added as an afterthought.
8. **Set realistic production capacity.** Audit how many pieces the team can actually produce per week at quality. A calendar that outpaces capacity produces burnout and mediocre content rather than strategic output.
9. **Include distribution and promotion.** The calendar should include not just creation dates but promotion plans: social sharing schedules, email inclusion, paid amplification, and cross-linking strategies.
10. **Review and iterate monthly.** At the end of each month, review what performed, what underperformed, and what was skipped. Use analytics to adjust the next month's plan rather than repeating assumptions.

## Output Format
Monthly theme overview, weekly content slots by channel with content type labels, owner assignments, production milestones (draft/review/publish), key dates and seasonal hooks, repurposing plan, distribution and promotion schedule, and a monthly review framework.

## Examples

### Example 1: B2B SaaS Content Calendar
**Prompt:** "Create a 3-month content calendar for our B2B analytics platform."
Month 1 theme: "Data-Driven Decision Making." Week 1: Blog post (How to Build a Data Culture), social series (5 stats about data-driven companies), newsletter feature. Week 2: Case study (Customer X's data transformation), LinkedIn post by CEO, webinar promotion. Week 3: Tutorial (Setting Up Your First Dashboard), YouTube video companion, product update email. Week 4: Industry report roundup, reactive slot for trending topic. Each piece tagged with goal (awareness/leads/retention), owner, and due dates.

## Advanced Techniques
- **Content clustering** -- Group calendar entries into topic clusters that build topical authority for SEO, ensuring related pieces link to each other and to a central pillar page
- **Engagement wave planning** -- Time content drops to create waves of activity around key themes, with multiple pieces reinforcing the same message across channels within the same week
- **Audience journey mapping** -- Tag each content piece with a funnel stage (awareness, consideration, decision) and ensure the calendar has balanced coverage across all stages
- **Seasonal content banking** -- Create evergreen content during slow periods and bank it for publication during peak seasons when the team is focused on event coverage and campaigns

## Common Mistakes
- Publishing calendars with no strategic theme connecting content pieces, resulting in scattered, unfocused output
- Planning more content than the team can produce consistently, leading to missed deadlines and quality compromises
- Ignoring analytics when planning the next month's content, repeating formats and topics that have already underperformed
- Treating the calendar as a static document rather than a living plan that adapts to performance data and market changes
- Failing to include promotion and distribution alongside creation, resulting in great content that nobody sees
` },
  { id: 'copyediting', name: 'Copyediting', category: 'writing', description: 'Edit copy for clarity, consistency, grammar, and style while preserving the author\'s voice.', tags: ['editing', 'grammar', 'clarity', 'polish'], downloads: 4560, badge: '', date: '2026-04-05', content: `---
name: Copyediting
trigger: When asked to copyedit or edit text for clarity and correctness
version: 1.0.0
---

# Copyediting

## Purpose
Edit content for clarity, correctness, consistency, and concision while preserving the author's intended voice and message. Copyediting is the invisible craft that transforms good writing into polished, professional content ready for publication. It improves readability and credibility without leaving fingerprints -- the best copyediting is work the reader never notices because the final product flows so smoothly.

## When to Trigger
- When asked to copyedit or edit text for clarity and correctness
- When reviewing content before publication for professional quality
- When standardizing multiple pieces of content for consistent style and voice
- When improving readability without restructuring or rewriting the content

## Context Gathering
Before starting, check:
- What style guide applies to this content (AP, Chicago, house style)?
- What is the publication context and audience (blog, academic, marketing, internal)?
- How aggressive should the edit be (light touch vs. heavy line editing)?
- Are there specific issues the author wants addressed?

## Core Rules

1. **Fix errors without changing voice.** Correct grammar, spelling, punctuation, and syntax. But maintain the author's sentence patterns, vocabulary level, and personality. Editing is not rewriting.
2. **Enforce consistency.** Check for consistent spelling (grey/gray), capitalization, number formatting, date formats, and terminology throughout the document. Create a style sheet if one does not exist.
3. **Tighten the prose.** Cut redundant phrases ("in order to" becomes "to"), eliminate filler words ("very," "really," "just"), and simplify convoluted sentences. Aim for a 15-25% reduction in word count.
4. **Check factual claims.** Verify dates, statistics, proper nouns, URLs, and any quantitative claims. Flag anything that cannot be verified for the author to confirm.
5. **Query, do not assume.** When the author's intent is unclear, flag it with a query rather than making a unilateral change. "Did you mean X or Y?" preserves the author's authority over their content.
6. **Read for structure before sentences.** Before line-editing, read the entire piece for logical flow, paragraph order, and argument progression. Structural issues should be flagged before fixing commas.
7. **Eliminate passive voice where active is stronger.** "The report was written by the team" becomes "The team wrote the report." But retain passive voice when the actor is unknown or unimportant.
8. **Check transitions between paragraphs.** Each paragraph should connect logically to the next. Flag or fix abrupt jumps between ideas by adding transitional phrases or reordering paragraphs.
9. **Verify parallel structure.** Lists, headings, and series should follow consistent grammatical patterns. "Planning, executing, and to review" should become "planning, executing, and reviewing."
10. **Create a style sheet for the document.** Record all style decisions made during editing (spellings, capitalizations, name formats, number conventions) so the author and future editors maintain consistency.

## Output Format
Edited text with tracked changes or before/after comparisons, a document-specific style sheet, a list of author queries organized by priority, and a summary of the most common issues found.

## Examples

### Example 1: Blog Post Copyedit
**Prompt:** "Copyedit this 2,000-word blog post about startup fundraising."
First pass: Read for structure and flag the paragraph in section 3 that repeats the argument from section 1. Second pass: Line edit for clarity -- change "It is important to note that valuations are often inflated" to "Valuations are often inflated." Third pass: Enforce consistency -- the post uses both "Series A" and "series A"; standardize to "Series A." Style sheet: Numbers under 10 spelled out, except dollar amounts. Query: "You cite a '2024 PitchBook report' -- can you provide the specific title for proper attribution?"

## Advanced Techniques
- **The three-pass method** -- First pass for structure and content logic, second pass for line-level clarity and style, third pass for mechanical correctness (grammar, spelling, punctuation)
- **Reading aloud for rhythm** -- Read problem sentences aloud to hear where the prose stumbles; awkward writing is easier to hear than to see on the page
- **The deletion test** -- For any sentence you suspect is unnecessary, temporarily remove it and read the surrounding text; if nothing is lost, the sentence should stay deleted
- **Style sheet building** -- Create a running style sheet for each client or publication that captures all decisions over time, reducing decision-making overhead on each new document

## Common Mistakes
- Imposing your preferred style over the author's established voice, turning their writing into your writing
- Making content changes (adding or removing arguments) without flagging them as content edits rather than copyedits
- Editing for perfection when the content just needs to be good enough for the context and deadline
- Failing to create a style sheet, causing inconsistent decisions within the same document
- Over-editing simple content that does not require heavy intervention, introducing new errors in the process
` },
  { id: 'proofreading', name: 'Proofreading', category: 'writing', description: 'Proofread content to catch typos, formatting errors, and consistency issues before publication.', tags: ['proofreading', 'quality', 'errors', 'final-check'], downloads: 3850, badge: '', date: '2026-04-06', content: `---
name: Proofreading
trigger: When asked to proofread or do a final review of content
version: 1.0.0
---

# Proofreading

## Purpose
Perform a final quality check on content that has already been edited, catching the surface-level errors that slip through every prior review: typos, formatting inconsistencies, broken links, and layout issues. Proofreading is the last line of defense before publication, and it requires a fundamentally different mindset than writing or editing. The proofreader's job is not to improve the content but to ensure it is free from errors that would embarrass the author or organization.

## When to Trigger
- When asked to proofread or do a final review of content before publication
- When performing quality assurance on design layouts, print-ready files, or web pages
- When reviewing translated content for formatting and consistency errors
- When conducting a final check on high-stakes documents (contracts, press releases, annual reports)

## Context Gathering
Before starting, check:
- Has this content already been through a copyediting pass?
- What style guide applies for consistency checking?
- What format will this be published in (web, print, PDF, email)?
- Are there specific areas of concern (formatting, names, numbers, links)?

## Core Rules

1. **Read slowly and deliberately.** Proofreading requires a different speed than normal reading. Read each sentence individually. Read backward for spelling. Read aloud for rhythm and missing words.
2. **Check formatting systematically.** Heading hierarchy, consistent bullet styles, proper indentation, image alignment, caption formatting, and table structure. Formatting errors undermine professional credibility.
3. **Verify all links and references.** Click every link, check every cross-reference, verify every footnote number matches its note. Broken links are one of the most common published errors.
4. **Watch for homophone errors.** Their/there/they're, its/it's, affect/effect, then/than. These slip past spell-check and are among the most embarrassing errors to publish.
5. **Do not rewrite.** Proofreading is not editing. If you find structural or content issues, flag them separately but do not hold up publication to redesign paragraphs. The proofreading stage is for surface errors only.
6. **Check proper nouns meticulously.** Company names, person names, product names, and place names must be verified for exact spelling and capitalization. Misspelling a client's name is a relationship-damaging error.
7. **Verify number consistency.** Check that numbers in text match numbers in charts, tables, and summaries. Ensure currency symbols, decimal places, and number formats are consistent throughout.
8. **Review the final rendered format.** Proofread content in the format it will be published in (PDF, web page, printed page), not just in the word processor. Formatting issues often appear only in the final medium.
9. **Use a physical checklist.** Create a checklist of common error categories and work through each one systematically rather than relying on a single read-through to catch everything.
10. **Take breaks between passes.** Proofread in focused 30-minute blocks with breaks between them. Sustained attention is limited, and errors become invisible after extended focus on the same text.

## Output Format
Annotated document with corrections marked by category, a categorized error list (typos, formatting, links, consistency, factual), a final quality checklist with pass/fail for each item, and a summary of error patterns for future prevention.

## Examples

### Example 1: Website Launch Proofread
**Prompt:** "Proofread the new website before it goes live tomorrow."
Systematic approach: Pass 1 -- Read all body text for typos and grammar on every page. Pass 2 -- Click every link and CTA button to verify destinations. Pass 3 -- Check all images for alt text, proper loading, and alignment. Pass 4 -- Verify consistent formatting (heading sizes, font usage, button styles). Pass 5 -- Test on mobile for responsive formatting issues. Deliver a page-by-page error list with screenshots of issues found.

## Advanced Techniques
- **The backward reading technique** -- Read text from the last sentence to the first to force your brain out of prediction mode and catch errors that forward reading misses
- **The ruler method** -- Use a physical ruler or digital highlight to isolate one line at a time, preventing your eyes from skipping ahead and missing errors
- **Fresh eyes protocol** -- Never proofread content you wrote or edited; assign proofreading to someone who has not seen the content before for maximum error detection
- **Error pattern tracking** -- Keep a log of error types found across documents to identify systemic issues (e.g., the author always misuses "affect/effect") that can be addressed at the source

## Common Mistakes
- Proofreading your own writing, which is unreliable because your brain autocorrects errors based on what you intended to write
- Combining proofreading with editing in a single pass, which means neither task is done thoroughly
- Rushing through proofreading under deadline pressure, which is exactly when errors are most likely and most costly
- Only checking text content and ignoring formatting, images, links, and layout elements
- Assuming spell-check catches everything, when it misses homophones, proper nouns, and correctly spelled but wrong words
` },
  { id: 'technical-writing-advanced', name: 'Advanced Technical Writing', category: 'writing', description: 'Write complex technical documentation that makes intricate systems understandable to the target audience.', tags: ['technical-writing', 'documentation', 'systems', 'clarity'], downloads: 3940, badge: '', date: '2026-04-07', content: `---
name: Advanced Technical Writing
trigger: When asked to write complex technical documentation or system guides
version: 1.0.0
---

# Advanced Technical Writing

## Purpose
Produce technical documentation that makes complex systems, processes, and architectures understandable to the target audience without sacrificing accuracy. Bridge the gap between engineering complexity and reader comprehension by organizing information hierarchically and explaining not just how things work but why they matter. Great technical writing reduces support burden, accelerates onboarding, and enables teams to build on each other's work effectively.

## When to Trigger
- When asked to write complex technical documentation or system architecture guides
- When creating documentation for internal engineering teams or external developers
- When translating engineering knowledge into accessible documentation for mixed audiences
- When establishing documentation standards for a technical organization

## Context Gathering
Before starting, check:
- Who is the primary audience and what is their technical proficiency level?
- What system, process, or architecture is being documented?
- What existing documentation exists that this should integrate with or replace?
- What is the documentation platform (wiki, docs site, PDF, README)?

## Core Rules

1. **Define your audience's knowledge level.** Write for the reader's actual expertise, not your own. A database admin and a business analyst need very different documentation for the same system.
2. **Use progressive disclosure.** Start with the simplest accurate explanation, then layer in complexity. Overview first, concepts second, details third. Let readers go as deep as they need without forcing everyone through every layer.
3. **Lead with the "why" before the "how."** Explain what problem the technology solves before explaining how it works. Context makes technical details meaningful, memorable, and motivating.
4. **Use consistent terminology.** Define terms on first use and use them identically throughout. Create a glossary. Never use two words for the same concept or one word for two different concepts.
5. **Include working examples.** Every abstract concept should have a concrete example. Code samples should be tested, complete, and copy-pasteable. Examples bridge theory and practice more effectively than any explanation.
6. **Structure for navigation, not reading.** Most users scan documentation for specific answers, not read cover to cover. Use clear headings, a detailed table of contents, and anchor links so users can jump to what they need.
7. **Document assumptions and prerequisites.** State what the reader must already know, what tools they need installed, what permissions are required, and what environment the documentation assumes. Missing prerequisites are the #1 cause of documentation failure.
8. **Maintain accuracy through version control.** Technical documentation becomes dangerous when outdated. Include version numbers, "last updated" dates, and a process for keeping docs in sync with the codebase.
9. **Use diagrams for architecture and flow.** Complex systems are often better explained with a well-designed diagram than with paragraphs of text. Include architecture diagrams, sequence diagrams, and flowcharts where they add clarity.
10. **Test documentation with its audience.** Ask someone from the target audience to follow the documentation independently. Where they get stuck reveals where the documentation fails, regardless of how clear it seems to the writer.

## Output Format
Structured document with overview, prerequisites, concepts section, detailed reference, working examples, architecture diagrams, glossary, troubleshooting section, and clear navigation (table of contents, cross-references, version information).

## Examples

### Example 1: System Architecture Documentation
**Prompt:** "Write technical documentation for our microservices architecture."
Overview: 1-page summary of the system's purpose, key components, and how they interact. Architecture diagram showing services, data flows, and external dependencies. Each service documented consistently: purpose, API surface, dependencies, deployment, monitoring, and common failure modes. Glossary defining all system-specific terms. Troubleshooting section addressing the 5 most common operational issues with resolution steps.

## Advanced Techniques
- **Documentation as code** -- Store docs alongside the codebase, use pull requests for doc changes, and run automated checks for broken links and outdated references
- **The "five whys" technique for explanations** -- When explaining a design decision, go at least three levels deep into the reasoning; surface explanations leave readers unable to make informed decisions in new situations
- **Layered documentation architecture** -- Create distinct layers (overview, tutorial, reference, troubleshooting) that serve different user needs, linked but not tangled together
- **Runbook documentation** -- For operational documentation, write step-by-step runbooks that an on-call engineer can follow under pressure at 3 AM without making assumptions

## Common Mistakes
- Assuming the reader knows what you know, which is the most common and most damaging technical writing failure
- Writing documentation that describes the code instead of explaining the purpose, behavior, and usage of the system
- Creating examples that are too simple to be useful in real scenarios, leaving readers unable to bridge to their actual use case
- Failing to update documentation when the system changes, creating actively misleading references
- Writing all documentation at one level of detail instead of providing both quick-start guides and deep reference material
` },
  { id: 'api-documentation', name: 'API Documentation Writing', category: 'writing', description: 'Write clear, developer-friendly API documentation with examples, error handling, and authentication guides.', tags: ['api-docs', 'developer', 'reference', 'integration'], downloads: 4270, badge: '', date: '2026-04-08', content: `---
name: API Documentation Writing
trigger: When asked to write API documentation or developer reference guides
version: 1.0.0
---

# API Documentation Writing

## Purpose
Create API documentation that enables developers to integrate quickly and correctly, reducing time-to-first-call and minimizing support tickets. Great API docs are the most important factor in developer adoption after the API itself -- they reduce support burden, increase integration speed, and turn developers into advocates for your platform. The quality of API documentation directly correlates with adoption rates and developer satisfaction scores.

## When to Trigger
- When asked to write API documentation or developer reference guides
- When launching a new API or adding endpoints to an existing one
- When improving existing API docs based on developer feedback or support ticket analysis
- When creating SDK documentation, webhook guides, or integration tutorials

## Context Gathering
Before starting, check:
- What type of API is this (REST, GraphQL, gRPC, WebSocket)?
- What authentication method does it use (API key, OAuth, JWT)?
- What SDKs or libraries are available?
- What are the most common developer questions and integration issues?

## Core Rules

1. **Start with a quick-start guide.** Developers want to make their first successful API call in under 5 minutes. Provide a curl example or SDK snippet that works with a test key immediately.
2. **Document every endpoint consistently.** For each endpoint: HTTP method, URL, description, request parameters (with types and required/optional), request body example, response body example, error codes, and rate limits.
3. **Show complete request/response examples.** Real JSON payloads, not schemas alone. Developers learn from examples faster than from abstract type definitions. Include both success and error response examples.
4. **Explain authentication thoroughly.** Dedicate a full section to auth: how to get keys, where to include them (header, query, body), token refresh flows, and scoping/permissions. Auth is the #1 integration blocker.
5. **Document errors with recovery steps.** List every error code the API returns, what triggers it, and what the developer should do to resolve it. "400 Bad Request" alone is useless to a developer debugging at midnight.
6. **Provide SDKs and code examples in multiple languages.** Show examples in at least the 3-4 most common languages your developers use (Python, JavaScript, Ruby, Go, etc.). Language-specific examples dramatically reduce integration time.
7. **Document rate limits explicitly.** State the rate limits per endpoint, what headers return rate limit status, what happens when limits are exceeded, and how to request higher limits. Undocumented rate limits cause production outages.
8. **Include pagination documentation.** For list endpoints, document the pagination approach (cursor, offset, page), parameters, and how to iterate through all results. Incomplete pagination docs cause data integrity issues.
9. **Maintain a changelog for the API.** Document every API change with version numbers, migration guides for breaking changes, and deprecation timelines. Developers need to know what changed and when.
10. **Add a sandbox or test environment.** Provide a way for developers to test API calls without affecting production data. Include test credentials, sample data, and a way to reset the sandbox state.

## Output Format
Getting started guide (under 5 minutes to first call), authentication section, endpoint reference grouped by resource, request/response examples in multiple languages, error reference with recovery steps, rate limit documentation, pagination guide, webhook documentation (if applicable), SDK/library links, and API changelog.

## Examples

### Example 1: REST API Reference
**Prompt:** "Write API documentation for our user management endpoints."
Quick start: "Create your first user with a single API call" with a curl example and response. Authentication: API key in the Authorization header, with instructions for generating keys in the dashboard. Endpoints: POST /users (create), GET /users/:id (retrieve), PATCH /users/:id (update), DELETE /users/:id (delete). Each endpoint with full request/response examples, parameter descriptions with types and constraints, and error codes specific to that endpoint. Error reference: 401 (invalid API key -- check your key in the dashboard), 422 (validation error -- check required fields).

## Advanced Techniques
- **Interactive API documentation** -- Use tools like Swagger UI or Redoc that let developers make real API calls from the documentation page, combining reference and testing in one experience
- **Use case-driven documentation** -- Beyond endpoint reference, create guides organized by what developers are trying to accomplish: "How to sync user data," "How to process payments," "How to set up webhooks"
- **Versioning strategy documentation** -- Explain how API versions work, how long old versions are supported, and how to migrate between versions; this reduces developer anxiety about breaking changes
- **OpenAPI/Swagger-first development** -- Write the API specification before the code, generate documentation from the spec, and keep both in sync through CI/CD pipelines

## Common Mistakes
- Publishing auto-generated docs without human-written context, explanations, and realistic examples
- Missing error documentation or incomplete parameter descriptions that force developers to discover behavior through trial and error
- Allowing examples to become outdated and no longer match the current API version, which wastes developer time
- Documenting only the happy path without covering edge cases, error handling, and rate limit behavior
- Burying the quick-start guide beneath pages of conceptual documentation that developers do not need for their first integration
` },
  { id: 'developer-tutorials', name: 'Developer Tutorial Writing', category: 'writing', description: 'Write step-by-step developer tutorials that teach concepts through building real working projects.', tags: ['tutorials', 'developer', 'education', 'hands-on'], downloads: 3690, badge: '', date: '2026-04-09', content: `---
name: Developer Tutorial Writing
trigger: When asked to write a developer tutorial or coding walkthrough
version: 1.0.0
---

# Developer Tutorial Writing

## Purpose
Create developer tutorials that teach through building, ensuring the reader finishes with a working project and a clear understanding of the concepts applied. Learning by doing is the fastest path to competence, and a well-structured tutorial reduces the time from "I don't know this technology" to "I can build with it" from days to hours. Great tutorials are the most effective developer marketing and education tool because they create immediate, tangible value.

## When to Trigger
- When asked to write a developer tutorial or coding walkthrough on any technology
- When creating onboarding content for a new API, SDK, or framework
- When building educational content for developer documentation or learning platforms
- When converting a demo project into a reproducible, teachable experience

## Context Gathering
Before starting, check:
- What is the target technology, language, and framework?
- What is the reader's assumed skill level (beginner, intermediate, advanced)?
- What should the reader have built by the end of the tutorial?
- What platforms and operating systems should the tutorial support?

## Core Rules

1. **State prerequisites and outcomes upfront.** List required knowledge, tools, and versions at the top. State what the reader will build and what they will learn. Set expectations before asking for investment.
2. **Build incrementally.** Start with the simplest working version and add complexity in stages. Each stage should produce a working result the reader can verify. Never go more than 5 minutes without a checkpoint.
3. **Explain the why alongside the how.** Do not just show code -- explain why this approach was chosen, what alternatives exist, and what tradeoffs were made. This teaches judgment, not just syntax.
4. **Include all code, not just snippets.** Show the complete file at each stage or provide a clear diff. Readers should never wonder where code goes in the project. Link to a complete repository for reference.
5. **Test the tutorial end-to-end.** Follow your own tutorial from scratch on a clean machine. If any step is unclear or fails, fix it before publishing. Broken tutorials destroy trust permanently.
6. **Use callout boxes for concepts.** When introducing a new concept, use a visually distinct callout that explains the concept without interrupting the build flow. Readers who know the concept can skip it; those who don't get the context.
7. **Show expected output at each checkpoint.** After each major step, show what the reader should see (terminal output, browser screenshot, test result). This lets readers verify they are on track without continuing into an error state.
8. **Handle errors proactively.** Anticipate the 3-5 most common errors readers will encounter and include troubleshooting tips. "If you see error X, check that Y is installed" saves readers from abandoning the tutorial.
9. **Provide a complete repository.** Link to a GitHub repository with tagged commits for each major step so readers can compare their code against a known-working version and jump ahead if needed.
10. **Include a "next steps" section.** After completing the tutorial, suggest ways to extend the project, related tutorials, and resources for deeper learning. Do not let the learning journey end abruptly.

## Output Format
Title, prerequisites with version numbers, estimated completion time, learning objectives, numbered steps with complete code blocks, checkpoint verifications with expected output, concept callouts, troubleshooting tips, link to complete source repository, and next steps section.

## Examples

### Example 1: Full-Stack Tutorial
**Prompt:** "Write a tutorial for building a real-time chat app with Next.js and WebSockets."
Prerequisites: Node.js 18+, basic React knowledge, terminal comfort. Time: 45 minutes. Outcome: "A working real-time chat app with user authentication, message persistence, and typing indicators." Step 1: Create Next.js project (checkpoint: dev server running). Step 2: Set up WebSocket server (checkpoint: connection logged in terminal). Step 3: Build chat UI component (checkpoint: messages display in browser). Step 4: Add user authentication (checkpoint: login flow works). Step 5: Add persistence with SQLite (checkpoint: messages survive server restart). Each step includes complete file contents with explanation callouts.

## Advanced Techniques
- **Branch-per-step repositories** -- Create a git branch for each tutorial step so readers can check out any step and get a guaranteed-working codebase; tag commits for easy reference
- **Video + text pairing** -- Offer both a written tutorial and a companion video walkthrough; some learners prefer reading code, others prefer watching it being typed
- **Challenge extensions** -- At the end of each major section, include an optional challenge that extends the concept without a solution, encouraging active learning and experimentation
- **Dependency pinning** -- Pin all dependency versions in the tutorial to prevent breaking changes from upstream packages; update the tutorial periodically and note the last-tested date

## Common Mistakes
- Skipping steps that seem obvious to you but are not to the target audience, creating gaps that block progress
- Showing code snippets without context about where they go in the project, leaving readers to guess file locations
- Writing tutorials that only work on one operating system without noting platform-specific differences
- Using "latest" versions of dependencies without pinning, causing tutorials to break when packages update
- Ending the tutorial without a next steps section, missing the opportunity to guide continued learning
` },
  { id: 'readme-writing', name: 'README Writing', category: 'writing', description: 'Write clear, comprehensive README files that help developers understand, install, and use a project quickly.', tags: ['readme', 'open-source', 'documentation', 'developer'], downloads: 4850, badge: 'new', date: '2026-04-10', content: `---
name: README Writing
trigger: When asked to write or improve a README file
version: 1.0.0
---

# README Writing

## Purpose
Create README files that serve as the front door to a project, answering every question a new developer has in the first 5 minutes: what is this, why should I care, and how do I use it. The README is the single most important document in any open-source project -- it determines whether developers star, clone, or bounce. A great README converts visitors into users and users into contributors by reducing every barrier between discovery and first successful use.

## When to Trigger
- When asked to write or improve a README file for any project
- When launching an open-source project and creating its public documentation
- When onboarding developers to an internal tool or library
- When auditing an existing README for completeness and usability

## Context Gathering
Before starting, check:
- What does the project do and who is the target user (developers, data scientists, ops teams)?
- What languages, frameworks, and platforms does it support?
- What is the installation process and what dependencies are required?
- Is this open-source (needs contributing guidelines, license) or internal?

## Core Rules

1. **Open with a one-paragraph description.** State what the project does, who it is for, and why it exists. Include a badge row (build status, version, license) for instant credibility signals.
2. **Show a usage example immediately.** Before installation instructions, show what the project looks like in action -- a code snippet, a screenshot, or a demo GIF. Developers decide to invest based on the output.
3. **Provide copy-paste installation steps.** Every command needed to go from zero to working should be listed. Test these commands on a fresh environment. Include steps for all supported platforms.
4. **Document the API surface.** List the main functions, methods, or CLI commands with brief descriptions and examples. The README is often the only documentation most users will ever read.
5. **Include contributing guidelines and license.** State how others can contribute, link to a CONTRIBUTING.md, and clearly display the license. These are table stakes for open-source projects.
6. **Add a table of contents for long READMEs.** If the README exceeds 3 screens of scrolling, add a linked table of contents at the top so users can jump to the section they need.
7. **Document configuration options.** List environment variables, config files, and CLI flags with descriptions, defaults, and examples. Undocumented configuration is the second most common reason developers abandon a tool.
8. **Include troubleshooting for common issues.** List the 3-5 most common problems (installation failures, environment issues, version conflicts) and their solutions. This reduces GitHub Issues noise and helps users self-serve.
9. **Show a real-world example.** Beyond the minimal usage example, include a more complex real-world scenario that demonstrates the project's actual value. The simple example earns attention; the real-world example earns adoption.
10. **Keep it current.** Update the README with every release that changes installation steps, API surface, or configuration. An outdated README is actively harmful -- it wastes developer time and creates frustration.

## Output Format
Project title with badge row, one-paragraph description, demo (screenshot/GIF/code output), table of contents, installation instructions for all platforms, quick-start usage example, real-world usage example, API reference, configuration options, troubleshooting section, contributing guidelines, license, and acknowledgments.

## Examples

### Example 1: CLI Tool README
**Prompt:** "Write a README for an open-source CLI tool that generates database migrations."
Title with badges (build, npm version, license). Description: "migratron generates type-safe database migrations from your schema changes. Supports PostgreSQL, MySQL, and SQLite." Demo: A terminal GIF showing a schema change being detected and a migration file being generated automatically. Installation: npm install -g migratron. Quick start: 3-command sequence to init, detect changes, and run migration. Configuration: Table of env vars (DATABASE_URL, MIGRATION_DIR, etc.) with defaults. API: List of CLI commands (init, generate, run, rollback, status) with flags. Troubleshooting: Common issues with PostgreSQL connection strings and permission errors. Contributing: link to CONTRIBUTING.md. License: MIT.

## Advanced Techniques
- **The 30-second test** -- Show the README to a developer unfamiliar with the project and time how long it takes them to understand what it does; if it takes more than 30 seconds, simplify the opening
- **Progressive README structure** -- Order sections from most commonly needed to least: description, demo, install, usage, config, API, contributing; most readers will not scroll past usage
- **Automated README sections** -- Generate API reference sections automatically from code comments or type definitions to keep documentation in sync with the codebase
- **Multiple audience paths** -- For projects that serve different user types (end users vs. contributors vs. deployers), create clear paths through the README with section links for each audience

## Common Mistakes
- Writing READMEs that describe the code structure instead of explaining how to use the project from a user's perspective
- Missing installation steps that leave users guessing about dependencies, environment requirements, or platform-specific commands
- Including outdated examples that do not work with the current version, which is the fastest way to lose developer trust
- Burying the actual usage example below pages of project history, architecture details, or badges
- Forgetting to include a license, which prevents legal use of the project in corporate environments
` },
];
