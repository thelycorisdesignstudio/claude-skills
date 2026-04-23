export const MARKETING_SKILLS = [
  { id: 'seo-keyword-research', name: 'SEO Keyword Research', category: 'marketing', description: 'Conduct strategic keyword research that uncovers high-intent search terms with achievable competition levels.', tags: ['seo', 'keywords', 'search', 'organic'], downloads: 7120, badge: 'popular', date: '2026-01-05', content: `---
name: SEO Keyword Research
trigger: When asked to research keywords or plan an SEO keyword strategy
version: 1.0.0
---

# SEO Keyword Research

## Purpose
Identify search terms that balance meaningful traffic volume with realistic ranking opportunity. Keyword research is the foundation of organic growth — targeting the wrong terms wastes months of content effort.

## Core Rules

1. **Start with seed topics, not tools.** List the problems your audience searches for, the questions they ask, and the language they use. Then validate with keyword tools, not the other way around.
2. **Prioritize intent over volume.** A 200-volume keyword with purchase intent ("best CRM for agencies pricing") beats a 10K keyword with browsing intent ("what is CRM"). Match keywords to funnel stages.
3. **Assess difficulty realistically.** Check the top 10 results for each target keyword. If page 1 is dominated by high-authority sites with comprehensive content, target a long-tail variant instead.
4. **Cluster keywords by topic.** Group related keywords into topic clusters that can be served by a pillar page and supporting articles. This builds topical authority faster than isolated keyword targeting.
5. **Track keyword cannibalization.** Ensure no two pages target the same primary keyword. Cannibalization splits ranking signals and prevents either page from ranking well. Map one primary keyword per URL.

## Output Format
Keyword list with search volume, keyword difficulty, search intent (informational, navigational, transactional), topic clusters, priority ranking, and content type recommendation for each.

## Things to Avoid
- Targeting only high-volume keywords without considering competition
- Ignoring search intent when selecting keywords
- Treating keyword research as a one-time task rather than ongoing
` },
  { id: 'on-page-seo', name: 'On-Page SEO Optimization', category: 'marketing', description: 'Optimize web pages for search engines with proper title tags, content structure, and technical elements.', tags: ['seo', 'on-page', 'optimization', 'content'], downloads: 6340, badge: 'popular', date: '2026-01-08', content: `---
name: On-Page SEO Optimization
trigger: When asked to optimize a page for search engines or review on-page SEO
version: 1.0.0
---

# On-Page SEO Optimization

## Purpose
Optimize individual web pages to rank higher in search results by aligning content, HTML elements, and user experience with search engine requirements and user intent.

## Core Rules

1. **Optimize the title tag for click-through.** Include the primary keyword near the beginning, keep it under 60 characters, and make it compelling enough to click. The title tag is your search result headline.
2. **Use heading hierarchy intentionally.** One H1 per page containing the primary keyword. H2s for main sections, H3s for subsections. Headers help both search engines and users understand content structure.
3. **Write for featured snippets.** Structure content to directly answer questions in 40-60 word paragraphs, use definition lists, numbered steps, and comparison tables. These formats are more likely to earn position zero.
4. **Optimize images.** Descriptive file names, alt text with keywords (naturally), compressed file sizes, and next-gen formats (WebP, AVIF). Image optimization improves page speed and accessibility simultaneously.
5. **Internal link strategically.** Link to related content using descriptive anchor text. Each page should link to and be linked from at least 3 other pages. Internal links distribute authority and help discovery.

## Output Format
SEO audit checklist with current state, recommended changes for title, meta description, headings, content, images, internal links, and schema markup.

## Things to Avoid
- Keyword stuffing in titles, headers, or body content
- Duplicate meta descriptions across multiple pages
- Neglecting mobile experience when optimizing for desktop search
` },
  { id: 'technical-seo-audit', name: 'Technical SEO Audit', category: 'marketing', description: 'Conduct comprehensive technical SEO audits to identify and fix crawling, indexing, and performance issues.', tags: ['seo', 'technical', 'audit', 'crawling'], downloads: 4580, badge: '', date: '2026-01-12', content: `---
name: Technical SEO Audit
trigger: When asked to perform a technical SEO audit or diagnose indexing issues
version: 1.0.0
---

# Technical SEO Audit

## Purpose
Identify and resolve technical issues that prevent search engines from crawling, indexing, and ranking a website properly. Technical SEO is the foundation — without it, great content cannot perform.

## Core Rules

1. **Check crawl accessibility first.** Review robots.txt for unintentional blocks, ensure XML sitemaps are submitted and error-free, and verify that important pages return 200 status codes. Blocked pages cannot rank.
2. **Audit site speed thoroughly.** Check Core Web Vitals (LCP, FID, CLS) for both mobile and desktop. Identify render-blocking resources, unoptimized images, and slow server response times. Speed is a confirmed ranking factor.
3. **Resolve indexing issues.** Check Google Search Console for coverage errors. Look for accidental noindex tags, canonical tag conflicts, duplicate content, and thin pages that dilute crawl budget.
4. **Verify mobile usability.** Test responsive rendering, tap target sizes, font readability, and mobile-specific crawling. Mobile-first indexing means Google judges your site by its mobile version.
5. **Audit structured data.** Validate schema markup with Google's Rich Results Test. Ensure all structured data is accurate, complete, and matches the visible page content.

## Output Format
Prioritized issue list with severity (critical, high, medium, low), affected URLs, current state, recommended fix, expected impact, and implementation difficulty.

## Things to Avoid
- Auditing without access to Google Search Console and server logs
- Fixing low-priority issues before addressing critical crawl blocks
- Implementing schema markup that does not match actual page content
` },
  { id: 'link-building', name: 'Link Building Strategy', category: 'marketing', description: 'Develop ethical link building strategies that earn high-quality backlinks and boost domain authority.', tags: ['seo', 'backlinks', 'outreach', 'authority'], downloads: 3870, badge: '', date: '2026-01-15', content: `---
name: Link Building Strategy
trigger: When asked to develop a link building strategy or earn backlinks
version: 1.0.0
---

# Link Building Strategy

## Purpose
Build a sustainable backlink profile through strategies that earn links from authoritative, relevant websites. Quality backlinks remain one of the strongest ranking signals in search.

## Core Rules

1. **Create link-worthy content first.** Original research, comprehensive guides, free tools, and data visualizations naturally attract links. The best link building strategy is creating something worth linking to.
2. **Prioritize relevance over authority.** A link from a niche-relevant site with moderate authority often carries more ranking power than a link from a high-authority site in an unrelated field.
3. **Use targeted outreach.** Identify sites that link to similar content and pitch your superior resource. Personalize every outreach email — reference specific content on their site and explain the value for their readers.
4. **Pursue digital PR.** Create newsworthy content (original studies, surveys, expert commentary) and pitch to journalists. HARO, Qwoted, and direct journalist relationships are scalable link sources.
5. **Monitor and disavow toxic links.** Regularly audit your backlink profile for spammy or manipulative links. Use Google's disavow tool for links you cannot get removed that may trigger algorithmic penalties.

## Output Format
Link building roadmap with target sites, outreach templates, content assets to create, timeline, expected link velocity, and tracking metrics.

## Things to Avoid
- Buying links or participating in link schemes (violates Google guidelines)
- Mass outreach with generic templates (low response rate, brand damage)
- Ignoring link relevance in pursuit of high domain authority numbers
` },
  { id: 'local-seo', name: 'Local SEO Optimization', category: 'marketing', description: 'Optimize for local search results to drive foot traffic, phone calls, and local customer acquisition.', tags: ['local-seo', 'google-business', 'maps', 'local'], downloads: 3450, badge: '', date: '2026-01-18', content: `---
name: Local SEO Optimization
trigger: When asked to optimize for local search or improve local visibility
version: 1.0.0
---

# Local SEO Optimization

## Purpose
Improve visibility in local search results, Google Maps, and the local pack. For businesses serving a geographic area, local SEO is often the highest-ROI marketing channel available.

## Core Rules

1. **Claim and optimize Google Business Profile.** Complete every field: categories, hours, photos, services, products, Q&A, and posts. A fully optimized GBP is the single most important local ranking factor.
2. **Build consistent NAP citations.** Name, Address, and Phone number must be identical across every directory, website, and social profile. Inconsistencies confuse search engines and reduce ranking confidence.
3. **Earn Google reviews systematically.** Create a review generation process: post-service email or text with a direct link to the Google review form. Respond to every review, positive and negative, within 48 hours.
4. **Create location-specific content.** Build individual pages for each service area with unique content — local landmarks, customer stories, and area-specific details. Avoid duplicate content across location pages.
5. **Optimize for "near me" and voice search.** Include natural language phrases, question-based content, and mobile-optimized pages. Voice search queries are typically conversational and local.

## Output Format
Local SEO audit with GBP optimization checklist, citation audit, review strategy, content plan for location pages, and local link building opportunities.

## Things to Avoid
- Fake reviews or review gating (violates Google policies)
- Duplicate location pages with only the city name swapped
- Ignoring negative reviews instead of responding professionally
` },
  { id: 'google-ads', name: 'Google Ads Management', category: 'marketing', description: 'Create and optimize Google Ads campaigns that maximize ROAS through strategic bidding, targeting, and ad copy.', tags: ['ppc', 'google-ads', 'sem', 'paid-search'], downloads: 6780, badge: 'popular', date: '2026-01-20', content: `---
name: Google Ads Management
trigger: When asked to create, manage, or optimize Google Ads campaigns
version: 1.0.0
---

# Google Ads Management

## Purpose
Run Google Ads campaigns that generate positive return on ad spend through precise keyword targeting, compelling ad copy, and continuous optimization. Every dollar should be traceable to measurable business outcomes.

## Core Rules

1. **Structure campaigns by intent and budget.** Separate brand, competitor, and non-brand campaigns. Group ad groups by tight keyword themes (10-20 keywords max per group). Structure determines optimization ability.
2. **Write ads that match search intent.** Include the primary keyword in the headline, state the unique value proposition, and use a specific CTA. Ad relevance directly affects Quality Score and cost-per-click.
3. **Use negative keywords aggressively.** Review search term reports weekly and add irrelevant queries as negatives. Negative keywords prevent wasted spend on terms that will never convert.
4. **Optimize landing pages for Quality Score.** The landing page must match the ad's promise, load fast, and have a clear conversion path. Quality Score affects ad position and cost — it is not optional.
5. **Bid based on conversion value, not clicks.** Use target ROAS or target CPA bidding once you have 30+ conversions per month. Manual bidding makes sense only during the learning phase.

## Output Format
Campaign structure, ad group themes, keyword lists with match types, ad copy variants, negative keyword list, bid strategy recommendation, and conversion tracking setup.

## Things to Avoid
- Broad match keywords without sufficient negative keyword coverage
- Sending all traffic to the homepage instead of dedicated landing pages
- Optimizing for clicks or impressions instead of conversions
` },
  { id: 'facebook-meta-ads', name: 'Facebook/Meta Ads', category: 'marketing', description: 'Design and optimize Meta advertising campaigns across Facebook and Instagram for maximum ROAS.', tags: ['facebook', 'meta', 'paid-social', 'advertising'], downloads: 5920, badge: 'popular', date: '2026-01-22', content: `---
name: Facebook/Meta Ads
trigger: When asked to create or optimize Facebook or Instagram ad campaigns
version: 1.0.0
---

# Facebook/Meta Ads

## Purpose
Create Meta ad campaigns that reach the right audiences with compelling creative and convert efficiently. Master the platform's auction dynamics and creative requirements to maximize return on ad spend.

## Core Rules

1. **Structure campaigns using the CBO framework.** Campaign Budget Optimization distributes budget to top-performing ad sets automatically. Create one campaign per objective, with 3-5 ad sets testing different audiences.
2. **Lead with creative, not targeting.** Meta's algorithm is increasingly better at finding the right people when given great creative. Invest 70% of optimization time on ad creative, 30% on audience and bidding.
3. **Test creative systematically.** Run 3-5 ad variants per ad set testing different hooks, formats (video, carousel, static), and value propositions. Kill losers after 1,000 impressions, scale winners.
4. **Use the Conversions API alongside the pixel.** Browser tracking is increasingly limited. Server-side event tracking via CAPI ensures accurate attribution and better algorithm optimization data.
5. **Retarget with content, not just offers.** Retargeting audiences who visited but did not convert should see testimonials, case studies, and objection-handling content — not just discount codes.

## Output Format
Campaign structure, audience definitions, creative brief per ad variant, budget allocation, pixel/CAPI setup checklist, and testing timeline.

## Things to Avoid
- Audience overlap between ad sets (causes self-competition)
- Changing ads during the learning phase (first 50 conversions)
- Using only one ad format without testing alternatives
` },
  { id: 'linkedin-ads', name: 'LinkedIn Advertising', category: 'marketing', description: 'Run LinkedIn ad campaigns that reach B2B decision-makers with precise professional targeting.', tags: ['linkedin', 'b2b', 'paid-social', 'advertising'], downloads: 3640, badge: '', date: '2026-01-25', content: `---
name: LinkedIn Advertising
trigger: When asked to create or optimize LinkedIn ad campaigns
version: 1.0.0
---

# LinkedIn Advertising

## Purpose
Leverage LinkedIn's unique professional targeting to reach B2B decision-makers with high-value offers. LinkedIn's higher CPCs are justified when targeting precision reduces waste and reaches buyers directly.

## Core Rules

1. **Target by job function and seniority, not just title.** Titles vary across companies but job functions are consistent. Layer function + seniority + company size for precise B2B audience building.
2. **Lead with value-first content.** LinkedIn users are not shopping — they are networking and learning. Lead gen forms offering useful content (reports, templates, tools) convert 3-5x better than direct product pitches.
3. **Use Sponsored Content for top-of-funnel.** Single image and video ads in the feed build awareness. Save Message Ads for warm audiences who already know your brand — cold InMail has high unsubscribe rates.
4. **Keep ad copy concise and professional.** LinkedIn audiences respond to clear business value, not hype. State the problem, the solution, and the proof. Introductory text should be under 150 characters to avoid truncation.
5. **Leverage Matched Audiences for retargeting.** Upload customer lists, retarget website visitors, and create lookalikes from your best customers. Matched Audiences reduce CPL significantly compared to cold targeting.

## Output Format
Campaign objective, audience targeting criteria, ad format recommendation, creative brief, budget recommendation with expected CPL range, and A/B test plan.

## Things to Avoid
- Targeting audiences under 50,000 members (limits delivery and increases costs)
- Using the same creative for LinkedIn and Facebook (different audiences, different expectations)
- Ignoring LinkedIn's audience expansion feature (opt out unless testing broad)
` },
  { id: 'tiktok-ads', name: 'TikTok Advertising', category: 'marketing', description: 'Create native-feeling TikTok ad campaigns that blend into the feed and drive performance at scale.', tags: ['tiktok', 'video', 'paid-social', 'gen-z'], downloads: 4230, badge: 'new', date: '2026-03-10', content: `---
name: TikTok Advertising
trigger: When asked to create or optimize TikTok ad campaigns
version: 1.0.0
---

# TikTok Advertising

## Purpose
Run TikTok ad campaigns that feel native to the platform, drive engagement, and convert. TikTok rewards authenticity and entertainment — ads that look like ads underperform dramatically.

## Core Rules

1. **Make TikToks, not ads.** The best-performing TikTok ads are indistinguishable from organic content. Use native editing styles, trending sounds, real people on camera, and vertical 9:16 format.
2. **Hook in the first 2 seconds.** TikTok's scroll speed is faster than any other platform. Open with movement, text overlay, or a provocative question. If the first frame does not stop the thumb, nothing else matters.
3. **Use Spark Ads to amplify organic wins.** Boost organic posts that already have engagement rather than creating new ads from scratch. Spark Ads maintain the social proof (likes, comments) of the original post.
4. **Test volume over perfection.** TikTok creative fatigue is faster than other platforms. Plan to produce 5-10 new creatives per week. Low-fi, authentic content often outperforms polished production.
5. **Leverage TikTok-specific targeting.** Interest-based and behavioral targeting on TikTok differs from Meta. Use their Creative Center to research trending content in your vertical and align ad creative to current trends.

## Output Format
Campaign structure, audience targeting, creative briefs for 5+ ad variants, hook scripts, trending sound recommendations, budget allocation, and testing rotation schedule.

## Things to Avoid
- Repurposing Instagram Reels directly without adapting to TikTok style
- Over-produced ads with obvious branding in the first 3 seconds
- Ignoring the comments section (engagement drives distribution)
` },
  { id: 'retargeting', name: 'Retargeting Campaigns', category: 'marketing', description: 'Build retargeting campaigns that bring back interested visitors with the right message at the right time.', tags: ['retargeting', 'remarketing', 'conversion', 'display'], downloads: 3980, badge: '', date: '2026-01-28', content: `---
name: Retargeting Campaigns
trigger: When asked to set up or optimize retargeting campaigns
version: 1.0.0
---

# Retargeting Campaigns

## Purpose
Design retargeting campaigns that convert warm audiences who have already shown interest but did not complete the desired action. Retargeting bridges the gap between initial interest and final conversion.

## Core Rules

1. **Segment by behavior depth.** Homepage visitors, product page viewers, cart abandoners, and pricing page visitors all need different messages. The deeper the engagement, the more specific the retargeting should be.
2. **Set frequency caps.** Limit impressions to 3-5 per user per day across all retargeting channels. Excessive frequency annoys potential customers and wastes budget on users who have decided not to convert.
3. **Use sequential messaging.** Day 1-3: reinforce the value proposition. Day 4-7: add social proof. Day 8-14: introduce urgency or an incentive. Day 15+: move to brand awareness only.
4. **Exclude converters immediately.** The moment someone converts, remove them from retargeting audiences. Nothing damages brand perception like ads for a product someone just bought.
5. **Cross-channel but not overwhelming.** Coordinate retargeting across display, social, and email so the user sees a cohesive story, not the same banner 50 times on different platforms.

## Output Format
Audience segments with definitions, creative for each segment and stage, frequency caps, exclusion rules, burn pixel setup, and cross-channel coordination plan.

## Things to Avoid
- Retargeting everyone the same way regardless of their engagement level
- Running retargeting without frequency caps (creates ad fatigue)
- Forgetting to burn (remove) converted users from audiences
` },
  { id: 'email-marketing-strategy', name: 'Email Marketing Strategy', category: 'marketing', description: 'Design comprehensive email marketing strategies that drive revenue through segmentation, automation, and optimization.', tags: ['email', 'marketing', 'automation', 'revenue'], downloads: 5470, badge: 'popular', date: '2026-02-01', content: `---
name: Email Marketing Strategy
trigger: When asked to develop an email marketing strategy or improve email performance
version: 1.0.0
---

# Email Marketing Strategy

## Purpose
Build an email marketing program that generates measurable revenue through strategic segmentation, compelling content, and continuous optimization. Email consistently delivers the highest ROI of any marketing channel.

## Core Rules

1. **Segment before you send.** At minimum, segment by engagement level (active, at-risk, dormant), customer lifecycle stage, and purchase history. Segmented campaigns generate 3x more revenue than broadcast sends.
2. **Build core automated flows first.** Welcome series, abandoned cart, post-purchase, and win-back sequences. These 4 flows run 24/7 and typically drive 30-50% of total email revenue.
3. **Optimize for deliverability.** Authenticate with SPF, DKIM, and DMARC. Clean your list quarterly. Monitor sender reputation scores. Emails that land in spam generate zero revenue regardless of content quality.
4. **Test one variable at a time.** Subject lines, send times, content length, CTA placement, and personalization all affect performance. Systematic A/B testing with 10%+ sample sizes produces reliable insights.
5. **Balance campaigns with automations.** Campaigns (one-time sends) drive seasonal revenue. Automations (triggered flows) drive consistent baseline revenue. A healthy program has both working together.

## Output Format
Strategy document with segmentation model, automation flow diagrams, campaign calendar, KPI targets, testing roadmap, and deliverability checklist.

## Things to Avoid
- Sending the same email to your entire list regardless of segment
- Neglecting list hygiene until deliverability problems appear
- Measuring success by opens alone without tracking revenue attribution
` },
  { id: 'drip-campaigns', name: 'Drip Campaign Design', category: 'marketing', description: 'Design automated drip email sequences that nurture leads through each stage of the buying journey.', tags: ['drip', 'automation', 'nurture', 'sequences'], downloads: 3790, badge: '', date: '2026-02-03', content: `---
name: Drip Campaign Design
trigger: When asked to design a drip campaign or email nurture sequence
version: 1.0.0
---

# Drip Campaign Design

## Purpose
Create drip email sequences that deliver the right information at the right time to move prospects through the buying journey. Drip campaigns automate the nurture process that sales teams cannot do manually at scale.

## Core Rules

1. **Map each email to a funnel stage.** Awareness emails educate about the problem. Consideration emails compare solutions. Decision emails provide proof and urgency. Each email should logically follow the previous one.
2. **Set timing based on buyer behavior.** B2B drips can space emails 3-5 days apart. B2C can go faster (1-2 days). Adjust timing based on the complexity of the purchase decision.
3. **Include exit ramps.** If a lead converts mid-sequence, move them to the next appropriate flow. If they disengage, branch them to a re-engagement sequence. No one should receive irrelevant emails.
4. **Personalize beyond the first name.** Reference the lead source, content they downloaded, pages they visited, or their industry. Dynamic content blocks that change based on lead data dramatically improve engagement.
5. **End every email with a single CTA.** Drip emails are not newsletters — they have one job per send. One CTA, one next step, one clear action.

## Output Format
Sequence map with email number, trigger/timing, subject line, content summary, CTA, and exit/branch conditions. Include full copy for each email.

## Things to Avoid
- Drip campaigns with no clear end or graduation criteria
- Sending purely promotional content without providing value first
- Identical drip sequences for different buyer personas
` },
  { id: 'marketing-automation', name: 'Marketing Automation', category: 'marketing', description: 'Implement marketing automation workflows that scale personalized communication across the customer lifecycle.', tags: ['automation', 'workflows', 'martech', 'scaling'], downloads: 4120, badge: '', date: '2026-02-05', content: `---
name: Marketing Automation
trigger: When asked to set up or optimize marketing automation workflows
version: 1.0.0
---

# Marketing Automation

## Purpose
Design and implement marketing automation workflows that deliver personalized experiences at scale. Automation should feel like attentive human communication, not robotic mass messaging.

## Core Rules

1. **Start with the highest-impact workflows.** Welcome series, abandoned cart, lead scoring, and post-purchase follow-up deliver the most revenue per hour invested. Build these before anything else.
2. **Use behavioral triggers, not just time-based.** Website visits, email clicks, form submissions, and product usage events are more meaningful triggers than "3 days after signup." Behavior reveals intent.
3. **Design for the exception, not just the happy path.** What happens when a lead fills out a form but does not open the follow-up? What if they visit pricing 5 times without converting? Plan for edge cases.
4. **Maintain data hygiene.** Automation is only as good as the data feeding it. Validate email addresses at capture, deduplicate contacts, and sync data between CRM and marketing platform regularly.
5. **Measure by revenue influenced, not emails sent.** Track which automations contribute to pipeline and closed revenue. Optimize for business outcomes, not activity metrics.

## Output Format
Workflow diagram with triggers, conditions, actions, and branches. Include entry criteria, exit criteria, wait times, and integration requirements with CRM/data sources.

## Things to Avoid
- Over-automating to the point where prospects feel like a number
- Building complex workflows before the simple ones are working
- Setting up automations without monitoring performance regularly
` },
  { id: 'lead-scoring', name: 'Lead Scoring Models', category: 'marketing', description: 'Build lead scoring models that prioritize sales-ready prospects based on fit and engagement signals.', tags: ['lead-scoring', 'sales', 'qualification', 'crm'], downloads: 3240, badge: '', date: '2026-02-07', content: `---
name: Lead Scoring Models
trigger: When asked to create or improve a lead scoring model
version: 1.0.0
---

# Lead Scoring Models

## Purpose
Create lead scoring models that help sales teams focus on the leads most likely to convert. Scoring separates tire-kickers from buyers using explicit fit data and implicit engagement signals.

## Core Rules

1. **Score on two dimensions: fit and engagement.** Fit scoring uses demographic and firmographic data (company size, industry, job title). Engagement scoring uses behavioral data (pages visited, emails opened, content downloaded).
2. **Weight actions by buying intent.** Pricing page visits and demo requests score higher than blog visits. A 10-point scale might give pricing pages 8 points and blog posts 1 point. Map scores to actual conversion data.
3. **Include negative scoring.** Competitor email domains, student addresses, career page visits, and unsubscribes should deduct points. Not every engaged contact is a good lead.
4. **Set clear threshold tiers.** Define what constitutes a Marketing Qualified Lead (MQL), Sales Accepted Lead (SAL), and Sales Qualified Lead (SQL). Align these definitions with the sales team.
5. **Recalibrate quarterly.** Compare scoring predictions to actual conversion data. If high-scored leads are not converting, the model needs adjustment. Lead scoring is a living system.

## Output Format
Scoring matrix with point values for fit criteria and engagement actions, tier definitions (MQL/SAL/SQL), negative scoring rules, automation triggers at each threshold, and quarterly review process.

## Things to Avoid
- Scoring models built on assumptions without historical conversion data
- Passing leads to sales without clear criteria (damages sales-marketing trust)
- Static scoring models that are never updated based on results
` },
  { id: 'lead-nurturing', name: 'Lead Nurturing Strategy', category: 'marketing', description: 'Develop lead nurturing programs that build trust and guide prospects through long B2B buying cycles.', tags: ['nurturing', 'b2b', 'pipeline', 'trust'], downloads: 2890, badge: '', date: '2026-02-09', content: `---
name: Lead Nurturing Strategy
trigger: When asked to develop a lead nurturing program or strategy
version: 1.0.0
---

# Lead Nurturing Strategy

## Purpose
Design lead nurturing programs that maintain engagement and build trust throughout long buying cycles. Most B2B purchases involve 6-10 decision-makers and take 3-12 months — nurturing keeps you top of mind.

## Core Rules

1. **Map content to the buyer's journey stage.** Awareness stage: educational content. Consideration stage: comparison guides and case studies. Decision stage: demos, trials, and ROI calculators. Do not skip stages.
2. **Nurture the buying committee, not just the lead.** B2B deals involve multiple stakeholders. Create content tracks for end users, technical evaluators, and economic buyers. Each needs different messaging.
3. **Mix channels beyond email.** Combine email nurture with retargeting ads, direct mail for high-value accounts, LinkedIn touchpoints, and event invitations. Multi-channel nurturing outperforms email-only by 3x.
4. **Use content scoring to gauge readiness.** Track which content types prospects consume. White paper downloads signal research. Pricing page visits signal evaluation. Demo requests signal decision readiness.
5. **Align sales and marketing handoffs.** Define exactly when marketing passes a lead to sales, what information transfers, and what happens if sales rejects the lead. Misalignment here leaks pipeline.

## Output Format
Nurture strategy with buyer journey map, content matrix by stage and persona, channel mix, scoring triggers for stage advancement, and sales handoff criteria.

## Things to Avoid
- Sending the same nurture content to all leads regardless of interest or stage
- Nurturing indefinitely without qualification criteria
- Relying solely on email when multi-channel approaches are available
` },
  { id: 'content-marketing', name: 'Content Marketing Strategy', category: 'marketing', description: 'Build a content marketing strategy that attracts, engages, and converts the target audience through valuable content.', tags: ['content', 'strategy', 'inbound', 'attraction'], downloads: 5830, badge: 'popular', date: '2026-02-11', content: `---
name: Content Marketing Strategy
trigger: When asked to develop a content marketing strategy
version: 1.0.0
---

# Content Marketing Strategy

## Purpose
Create a content marketing strategy that generates qualified leads, builds brand authority, and drives organic growth. Content marketing is a long-term investment that compounds — the strategy must be sustainable.

## Core Rules

1. **Define the audience before the content.** Create detailed buyer personas based on real customer research. Document their pain points, information sources, buying triggers, and content preferences.
2. **Build topic clusters, not random posts.** Choose 3-5 pillar topics aligned with your product and audience needs. Create comprehensive pillar pages surrounded by related cluster content. This builds topical authority.
3. **Distribute content actively.** Creation is only 20% of the work. The other 80% is distribution: social sharing, email promotion, community posting, syndication, and paid amplification. A great post nobody sees is worthless.
4. **Measure content by pipeline influence.** Track which content pieces generate leads, influence opportunities, and appear in customer journeys. Vanity metrics (pageviews, social shares) only matter if they correlate with revenue.
5. **Repurpose everything.** A webinar becomes a blog post, a podcast episode, 10 social posts, an infographic, and an email series. Maximize the value of every content investment.

## Output Format
Strategy document with audience personas, topic clusters, content calendar, distribution playbook, measurement framework, and repurposing guidelines.

## Things to Avoid
- Creating content without a clear audience or business purpose
- Publishing without a distribution plan
- Measuring content marketing solely by traffic without tracking conversions
` },
  { id: 'content-distribution', name: 'Content Distribution', category: 'marketing', description: 'Develop multi-channel content distribution plans that maximize reach and engagement for every piece created.', tags: ['distribution', 'amplification', 'channels', 'reach'], downloads: 3170, badge: '', date: '2026-02-13', content: `---
name: Content Distribution
trigger: When asked to create a content distribution plan or amplify content reach
version: 1.0.0
---

# Content Distribution

## Purpose
Ensure every piece of content reaches its intended audience through strategic multi-channel distribution. Great content fails without distribution — build a repeatable system for amplifying reach.

## Core Rules

1. **Apply the 1:5 creation-to-distribution ratio.** For every hour spent creating, spend 5 hours distributing. Share on owned channels, pitch to earned channels, and invest in paid amplification for top content.
2. **Customize for each channel.** A blog post shared on LinkedIn needs a different hook than the same post shared on Twitter or in an email. Adapt the format, length, and angle for each platform's norms.
3. **Time distribution in waves.** Initial launch (day 1), social reshare with different angle (day 3), email to subscribers (day 7), syndication to third-party sites (day 14), and evergreen reshare (month 3+).
4. **Leverage communities and groups.** Share content in relevant Slack communities, Reddit subreddits, Facebook groups, and Discord servers where the target audience gathers. Add value to the community, do not just drop links.
5. **Use paid amplification strategically.** Boost top-performing organic content with paid social or sponsored placement. Let organic metrics identify winners before spending ad budget.

## Output Format
Distribution checklist per content type, channel-specific adaptation templates, timing schedule, community list, paid amplification criteria, and tracking setup.

## Things to Avoid
- Sharing the same copy-paste message across all channels
- Distributing content only once and never revisiting it
- Spamming communities with promotional content without adding value
` },
  { id: 'influencer-outreach', name: 'Influencer Outreach', category: 'marketing', description: 'Plan and execute influencer marketing campaigns with authentic partnerships and measurable ROI.', tags: ['influencer', 'partnerships', 'creators', 'collaboration'], downloads: 4350, badge: '', date: '2026-02-15', content: `---
name: Influencer Outreach
trigger: When asked to plan an influencer marketing campaign or outreach strategy
version: 1.0.0
---

# Influencer Outreach

## Purpose
Build influencer partnerships that authentically introduce your brand to engaged audiences. The best influencer campaigns feel like genuine recommendations, not paid advertisements.

## Core Rules

1. **Prioritize audience alignment over follower count.** A micro-influencer (10K-50K) with an engaged audience in your niche outperforms a mega-influencer with a broad, disengaged following. Check engagement rate, audience demographics, and content relevance.
2. **Personalize outreach with genuine context.** Reference specific content the influencer has created, explain why the partnership is a mutual fit, and offer creative freedom. Mass outreach templates signal low effort.
3. **Define deliverables and metrics upfront.** Specify content format, posting schedule, usage rights, FTC disclosure requirements, and success metrics in the agreement. Ambiguity creates conflict.
4. **Give creative freedom within brand guidelines.** Influencers know their audience better than you do. Provide talking points and brand do-not-cross lines, but let them create content in their authentic voice.
5. **Track with unique attribution.** Custom discount codes, UTM links, and dedicated landing pages per influencer. Without attribution, you cannot measure which partnerships drive results.

## Output Format
Influencer brief with target criteria, outreach templates, partnership terms, creative guidelines, content calendar, attribution tracking setup, and ROI measurement framework.

## Things to Avoid
- Choosing influencers solely based on follower count
- Scripting exact captions that sound nothing like the influencer
- Forgetting FTC disclosure requirements for paid partnerships
` },
  { id: 'affiliate-marketing', name: 'Affiliate Marketing', category: 'marketing', description: 'Build and manage affiliate programs that drive sales through performance-based partner relationships.', tags: ['affiliate', 'partnerships', 'referral', 'commission'], downloads: 3060, badge: '', date: '2026-02-17', content: `---
name: Affiliate Marketing
trigger: When asked to set up or optimize an affiliate marketing program
version: 1.0.0
---

# Affiliate Marketing

## Purpose
Design affiliate programs that attract quality partners, drive incremental sales, and maintain profitability through performance-based commission structures. The best affiliate programs align incentives between brand and partner.

## Core Rules

1. **Set competitive but sustainable commissions.** Research competitor programs and industry benchmarks. SaaS typically pays 20-30% recurring, e-commerce 5-15% per sale. Commission must be attractive enough to motivate but preserve margins.
2. **Recruit quality affiliates proactively.** Do not wait for affiliates to find you. Identify content creators, comparison sites, and industry experts in your space. Personal outreach to top-tier affiliates drives the best results.
3. **Provide comprehensive promotional assets.** Give affiliates landing pages, banner ads, email templates, product images, and talking points. The easier you make it to promote, the more promotion you get.
4. **Enforce brand guidelines.** Prohibit brand bidding (running PPC ads on your brand keywords), misleading claims, and spam. Include these terms in the affiliate agreement and enforce them.
5. **Track and attribute accurately.** Use a reliable affiliate platform (Impact, PartnerStack, ShareASale) with cookie windows appropriate to your sales cycle. Multi-touch attribution prevents over-crediting last-click affiliates.

## Output Format
Program structure (commission tiers, cookie window, payout terms), recruitment strategy, affiliate portal assets, terms and conditions, and performance tracking dashboard specifications.

## Things to Avoid
- Commission structures that incentivize volume over quality
- Allowing affiliates to make claims your product cannot support
- Ignoring affiliate fraud (cookie stuffing, self-referrals)
` },
  { id: 'referral-programs', name: 'Referral Program Design', category: 'marketing', description: 'Design referral programs that turn happy customers into active advocates with incentive-aligned rewards.', tags: ['referral', 'word-of-mouth', 'advocacy', 'growth'], downloads: 3480, badge: '', date: '2026-02-19', content: `---
name: Referral Program Design
trigger: When asked to design or improve a customer referral program
version: 1.0.0
---

# Referral Program Design

## Purpose
Create referral programs that motivate existing customers to refer new ones through well-designed incentives, easy sharing mechanisms, and timely prompts. Word-of-mouth is the most trusted marketing channel.

## Core Rules

1. **Reward both sides.** Double-sided incentives (referrer and referee both receive value) generate 3-5x more referrals than single-sided. The referee reward reduces friction for the new customer to try the product.
2. **Make sharing effortless.** One-click sharing via email, social media, and unique referral links. Pre-written share messages that the referrer can customize. Every additional step loses 50% of potential referrals.
3. **Prompt at peak satisfaction.** Ask for referrals after a positive experience: successful onboarding, a support win, a milestone achievement, or a positive NPS response. Timing dramatically affects participation rates.
4. **Choose the right incentive type.** Cash works for transactional products. Product credits work for subscription services. Exclusive access works for premium brands. Match the incentive to what your customers actually value.
5. **Track the full funnel.** Measure shares, clicks, signups, and conversions per referrer. Identify your top referrers and super-charge them with exclusive rewards or ambassador status.

## Output Format
Program structure (incentives, mechanics, eligibility), sharing flow mockup, trigger points for referral prompts, tracking metrics, and tier system for top referrers.

## Things to Avoid
- Making the sharing process more than 2 clicks
- Incentives so small they do not motivate action
- Prompting for referrals before the customer has experienced value
` },
  { id: 'social-media-strategy', name: 'Social Media Strategy', category: 'marketing', description: 'Develop comprehensive social media strategies that build brand awareness, engagement, and community across platforms.', tags: ['social-media', 'strategy', 'community', 'brand'], downloads: 5140, badge: '', date: '2026-02-21', content: `---
name: Social Media Strategy
trigger: When asked to develop a social media strategy or plan
version: 1.0.0
---

# Social Media Strategy

## Purpose
Create a social media strategy that builds brand presence, engages target audiences, and drives business results. Effective social media requires platform-specific approaches, consistent execution, and community-first thinking.

## Core Rules

1. **Choose platforms based on audience, not trends.** Be excellent on 2-3 platforms rather than mediocre on 6. Go where your audience already spends time. B2B often thrives on LinkedIn and Twitter. B2C may need Instagram, TikTok, or YouTube.
2. **Define content pillars.** Establish 4-5 recurring content themes (education, behind-the-scenes, customer stories, industry commentary, entertainment). Pillars ensure variety while maintaining brand relevance.
3. **Prioritize engagement over broadcasting.** Respond to comments, start conversations, ask questions, and participate in community discussions. Social media is a dialogue, not a megaphone.
4. **Create platform-native content.** Reels for Instagram, threads for Twitter, long-form for LinkedIn, short-form for TikTok. Each platform rewards content that follows its native format and best practices.
5. **Measure what matters for your goal.** Brand awareness: reach and impressions. Engagement: comments and shares. Traffic: click-through rate. Sales: conversion tracking. Choose metrics that align with your objectives.

## Output Format
Platform selection with rationale, content pillars, posting cadence per platform, engagement protocol, content calendar template, and KPI dashboard with targets.

## Things to Avoid
- Posting the same content identically across all platforms
- Chasing follower count instead of engagement quality
- Neglecting community management (comments, DMs, mentions)
` },
  { id: 'community-building', name: 'Community Building', category: 'marketing', description: 'Build and grow brand communities that create loyal advocates and generate organic word-of-mouth growth.', tags: ['community', 'engagement', 'loyalty', 'advocacy'], downloads: 3320, badge: '', date: '2026-02-23', content: `---
name: Community Building
trigger: When asked to build, grow, or manage a brand community
version: 1.0.0
---

# Community Building

## Purpose
Build thriving communities around your brand that create genuine connections between members, drive product advocacy, and generate insights. A strong community is a moat that competitors cannot replicate.

## Core Rules

1. **Define the community's purpose beyond your product.** "A community for our users" is not compelling. "A community where SaaS marketers share growth experiments" gives members a reason to participate beyond being customers.
2. **Seed with founding members.** Recruit 20-50 engaged early members before opening broadly. These founding members set the culture, create initial content, and welcome newcomers.
3. **Establish rituals and rhythms.** Weekly discussions, monthly AMAs, annual meetups, daily prompts. Predictable programming gives members reasons to return and habits to form.
4. **Moderate with clear guidelines.** Publish community rules upfront. Enforce them consistently but with empathy. The quality of moderation determines the quality of the community.
5. **Reward contribution, not consumption.** Recognize members who answer questions, share resources, and welcome newcomers. Badges, spotlights, and exclusive access incentivize the behaviors that make communities valuable.

## Output Format
Community strategy with purpose statement, platform selection, founding member recruitment plan, programming calendar, moderation guidelines, and growth targets.

## Things to Avoid
- Building a community that is just a disguised support forum
- Launching publicly before establishing culture with founding members
- Over-moderating to the point that authentic conversation is stifled
` },
  { id: 'brand-positioning', name: 'Brand Positioning', category: 'marketing', description: 'Define clear brand positioning that differentiates from competitors and resonates with the target audience.', tags: ['brand', 'positioning', 'differentiation', 'strategy'], downloads: 4780, badge: 'official', date: '2026-01-10', content: `---
name: Brand Positioning
trigger: When asked to develop or refine brand positioning
version: 1.0.0
---

# Brand Positioning

## Purpose
Define a clear, defensible market position that tells your target audience why your brand is the best choice for their specific needs. Positioning is the strategic foundation that informs all marketing decisions.

## Core Rules

1. **Use the positioning statement framework.** For [target audience], [brand] is the [category] that [key benefit] because [reason to believe]. This one sentence should guide every marketing decision.
2. **Differentiate on a dimension that matters.** Your point of difference must be something the target audience values and competitors cannot easily claim. Price, convenience, quality, innovation, or niche expertise — pick your battle.
3. **Research the competitive landscape.** Map competitors on a 2x2 matrix using the two dimensions most important to your audience. Find the white space — the position that is both valuable and unoccupied.
4. **Test positioning with real customers.** Positioning hypotheses need validation. Run message tests, landing page experiments, and customer interviews. Market response matters more than internal consensus.
5. **Commit and be consistent.** Effective positioning requires consistent reinforcement across every touchpoint. Changing positioning frequently confuses the market and wastes the investment in building associations.

## Output Format
Positioning statement, competitive landscape map, key differentiators with proof points, messaging pillars, and implementation guidelines across channels.

## Things to Avoid
- Positioning based on what you wish the market valued instead of what it actually values
- Trying to be everything to everyone (dilutes positioning)
- Changing positioning frequently without market data supporting the shift
` },
  { id: 'brand-messaging', name: 'Brand Messaging Framework', category: 'marketing', description: 'Create a brand messaging framework that ensures consistent, compelling communication across all channels.', tags: ['messaging', 'brand', 'communication', 'framework'], downloads: 3950, badge: '', date: '2026-02-25', content: `---
name: Brand Messaging Framework
trigger: When asked to develop brand messaging or a messaging framework
version: 1.0.0
---

# Brand Messaging Framework

## Purpose
Build a messaging framework that gives everyone in the organization a clear guide for communicating the brand's value. Consistent messaging builds recognition and trust over time.

## Core Rules

1. **Start with the value proposition.** One sentence that explains what you do, for whom, and why it matters. This is the root of all messaging — every other message should branch from this.
2. **Create audience-specific messaging.** Different personas care about different benefits. Map messages to each persona with their specific pain points, desired outcomes, and language preferences.
3. **Define a message hierarchy.** Primary message (the one thing everyone must know), secondary messages (supporting benefits), and proof points (evidence for each claim). This hierarchy guides emphasis in every piece of content.
4. **Include proof points for every claim.** Statistics, case studies, awards, certifications, and customer quotes. Claims without proof are opinions — and prospects do not buy opinions.
5. **Write messaging, not copy.** The framework provides the what-to-say, not the how-to-say-it. It should be adaptable to any channel: website, sales decks, social media, PR, and advertising.

## Output Format
Value proposition, audience personas with pain points, message hierarchy per persona, proof points, competitive messaging, and elevator pitch versions (10-second, 30-second, 60-second).

## Things to Avoid
- Messaging that focuses on features instead of customer outcomes
- Different departments using conflicting value propositions
- Claims without supporting evidence
` },
  { id: 'competitive-positioning', name: 'Competitive Positioning', category: 'marketing', description: 'Analyze competitors and craft positioning that highlights your unique advantages in the market.', tags: ['competitive', 'positioning', 'differentiation', 'analysis'], downloads: 3560, badge: '', date: '2026-02-27', content: `---
name: Competitive Positioning
trigger: When asked to analyze competitors or develop competitive positioning
version: 1.0.0
---

# Competitive Positioning

## Purpose
Understand the competitive landscape deeply enough to position your brand in a way that is defensible, differentiated, and compelling. Win by choosing the right battle, not by fighting every battle.

## Core Rules

1. **Map the competitive landscape comprehensively.** Identify direct competitors, indirect competitors, and substitute solutions. Customers compare you to all of these, even if you only consider direct competitors.
2. **Analyze competitors across multiple dimensions.** Features, pricing, positioning, messaging, target audience, distribution channels, and customer sentiment. Use their own websites, G2/Capterra reviews, and customer interviews.
3. **Find your wedge.** Identify the specific use case, audience segment, or value dimension where you can be the undisputed best choice. Being #1 for a specific need beats being #3 overall.
4. **Create battle cards for sales.** For each major competitor, document their strengths, weaknesses, common objections they raise about you, and your best responses. Equip sales with specific talk tracks.
5. **Monitor continuously.** Set up alerts for competitor launches, pricing changes, and messaging shifts. Competitive intelligence is not a one-time project — it is an ongoing practice.

## Output Format
Competitive landscape map, individual competitor profiles, feature comparison matrix, battle cards for sales, positioning recommendations, and monitoring setup.

## Things to Avoid
- Focusing only on feature comparison while ignoring positioning and perception
- Attacking competitors directly in marketing (it rarely works)
- Copying competitor strategies instead of finding your unique angle
` },
  { id: 'go-to-market', name: 'Go-to-Market Strategy', category: 'marketing', description: 'Develop comprehensive go-to-market strategies that align product, marketing, and sales for successful launches.', tags: ['gtm', 'launch', 'strategy', 'growth'], downloads: 5670, badge: 'popular', date: '2026-03-01', content: `---
name: Go-to-Market Strategy
trigger: When asked to develop a go-to-market strategy
version: 1.0.0
---

# Go-to-Market Strategy

## Purpose
Create a go-to-market plan that coordinates product, marketing, sales, and success teams to enter a market or launch a product effectively. A GTM strategy answers who to sell to, how to reach them, and what to say.

## Core Rules

1. **Define the target segment precisely.** Narrow is better than broad for initial GTM. Identify the ideal customer profile (ICP) based on company size, industry, tech stack, pain points, and buying behavior.
2. **Choose the right GTM motion.** Self-serve (product-led growth) for low ACV. Sales-assisted for mid-market. Enterprise sales for high ACV. Hybrid combinations are possible but add complexity.
3. **Align messaging to buyer journey.** Map the content, channels, and touchpoints for each stage: awareness, consideration, decision. Different GTM motions require different messaging strategies.
4. **Set realistic launch milestones.** Pre-launch (beta users, content creation, partner alignment), launch week (PR, product hunt, email blast), and post-launch (optimization, scaling, feedback loops).
5. **Define success metrics by timeframe.** Week 1: awareness metrics. Month 1: activation and pipeline. Quarter 1: revenue and retention. Annual: market share and profitability.

## Output Format
GTM strategy with ICP definition, market sizing, GTM motion, channel strategy, messaging framework, launch timeline, budget allocation, and metric targets.

## Things to Avoid
- Targeting too broad a market initially (focus wins)
- Launching without sales enablement materials ready
- Assuming one GTM motion works for all market segments
` },
  { id: 'product-launch', name: 'Product Launch Planning', category: 'marketing', description: 'Plan and execute product launches that generate buzz, drive adoption, and hit revenue targets.', tags: ['launch', 'product', 'campaign', 'coordination'], downloads: 4890, badge: '', date: '2026-03-03', content: `---
name: Product Launch Planning
trigger: When asked to plan a product launch or new feature release
version: 1.0.0
---

# Product Launch Planning

## Purpose
Orchestrate product launches that maximize initial impact and sustain momentum post-launch. A great launch creates awareness, drives trial, and converts early adopters into advocates.

## Core Rules

1. **Tier your launch by impact.** Not every release deserves a full launch. Tier 1: new product (full campaign). Tier 2: major feature (blog + email + social). Tier 3: minor update (release notes + in-app). Match effort to impact.
2. **Build pre-launch buzz.** Waitlists, teaser content, beta access, and influencer previews create anticipation. A launch with a warm audience outperforms a cold launch every time.
3. **Coordinate across all channels simultaneously.** Website update, email blast, social posts, PR outreach, paid ads, in-app announcements, and sales enablement should all go live in a coordinated window.
4. **Prepare sales and support.** Brief sales on positioning, common questions, and competitive comparisons. Prepare support with FAQs, known issues, and escalation paths. Launches fail when front-line teams are not ready.
5. **Plan the post-launch equally.** The launch day is just the beginning. Plan week 1 follow-up content, user onboarding, feedback collection, and optimization sprints. Sustained execution after launch drives most of the revenue.

## Output Format
Launch brief with tier classification, pre-launch timeline, launch day checklist by channel, stakeholder assignments, sales enablement kit, and post-launch optimization plan.

## Things to Avoid
- Launching on a Friday or before a holiday (limits response ability)
- Assuming the product sells itself without marketing support
- Neglecting post-launch activity and momentum
` },
  { id: 'pr-strategy', name: 'PR Strategy', category: 'marketing', description: 'Develop public relations strategies that earn media coverage, build credibility, and shape public perception.', tags: ['pr', 'media', 'press', 'reputation'], downloads: 2870, badge: '', date: '2026-03-05', content: `---
name: PR Strategy
trigger: When asked to develop a PR strategy or media relations plan
version: 1.0.0
---

# PR Strategy

## Purpose
Build a PR strategy that earns meaningful media coverage, positions leadership as industry authorities, and shapes the brand narrative in the public eye. PR builds credibility that advertising cannot buy.

## Core Rules

1. **Lead with newsworthy stories.** Journalists cover news, not marketing. Frame your message as a trend story, a data-backed insight, a contrarian take, or a human interest angle. Answer "Why should readers care now?"
2. **Build journalist relationships before you need them.** Follow reporters who cover your space. Engage with their work. Offer expert commentary on industry trends without asking for coverage. Relationships yield better placements than cold pitches.
3. **Create a press toolkit.** Company fact sheet, founder bios, high-res images, brand guidelines, and pre-approved executive quotes. When a journalist is on deadline, being ready with assets wins placements.
4. **Pitch the angle, not the product.** "We launched a new feature" is not a story. "Remote teams waste 40% of meeting time — here's the data and what to do about it" is a story that can mention your product naturally.
5. **Measure beyond impressions.** Track media quality (tier of publication, relevance of audience), message pull-through (did they include your key messages?), and downstream impact (traffic, pipeline, brand sentiment).

## Output Format
PR strategy with key messages, target media list by tier, story angles, pitch templates, press kit contents, spokesperson prep notes, and measurement framework.

## Things to Avoid
- Mass emailing press releases to irrelevant journalists
- Pitching without a newsworthy angle or timely hook
- Measuring PR success solely by the number of mentions
` },
  { id: 'media-kit', name: 'Media Kit Creation', category: 'marketing', description: 'Create professional media kits that give journalists and partners everything they need in one package.', tags: ['media-kit', 'press', 'brand-assets', 'pr'], downloads: 2140, badge: '', date: '2026-03-07', content: `---
name: Media Kit Creation
trigger: When asked to create a media kit or press kit
version: 1.0.0
---

# Media Kit Creation

## Purpose
Assemble a media kit that provides journalists, partners, and event organizers with everything they need to feature your brand accurately and attractively. A complete media kit accelerates coverage by removing friction.

## Core Rules

1. **Include a one-page company overview.** Mission, founding story, key metrics (users, revenue range, growth), and market position. Journalists need the highlight reel, not the annual report.
2. **Provide multiple logo formats.** Full color, black, white, and icon-only versions in SVG, PNG, and EPS. Include clear space requirements and color codes. Specify minimum size and usage guidelines.
3. **Write pre-approved executive bios.** 50-word and 150-word versions for each key executive. Include headshots in high resolution (300dpi, 1MB+). Journalists will use these verbatim.
4. **Include product screenshots and lifestyle images.** High-resolution, professionally shot images that tell a visual story. Label each image with a suggested caption and alt text.
5. **Add recent press coverage and data.** Links to notable press mentions, key statistics, and any original research. Social proof from existing coverage makes new journalists more confident in featuring you.

## Output Format
Downloadable media kit with company overview, logo package with guidelines, executive bios and headshots, product imagery, key statistics, and press contact information.

## Things to Avoid
- Low-resolution images that cannot be used in print
- Outdated statistics or executive information
- Overly promotional language that journalists cannot use as-is
` },
  { id: 'event-marketing', name: 'Event Marketing', category: 'marketing', description: 'Plan and execute event marketing strategies that drive registrations, engagement, and post-event conversions.', tags: ['events', 'conferences', 'tradeshows', 'experiential'], downloads: 3090, badge: '', date: '2026-03-09', content: `---
name: Event Marketing
trigger: When asked to plan event marketing or conference strategy
version: 1.0.0
---

# Event Marketing

## Purpose
Design event marketing strategies that maximize ROI from conferences, trade shows, and hosted events. Events are high-investment channels that require meticulous planning to deliver measurable business results.

## Core Rules

1. **Set specific event goals.** Leads to capture, meetings to book, partnerships to establish, or brand impressions to make. Generic "brand awareness" goals prevent meaningful ROI measurement.
2. **Plan the full lifecycle.** Pre-event promotion (email campaigns, social announcements, appointment setting), during-event execution (booth design, talk tracks, lead capture), and post-event follow-up (segmented outreach, content recap).
3. **Train the booth team.** Everyone staffing the booth should know the qualifying questions, demo flow, lead capture process, and follow-up protocol. A well-trained team converts 3x more leads than an untrained one.
4. **Create event-exclusive content.** Special offers, limited-access demos, or exclusive research for event attendees. Exclusivity drives booth traffic and gives attendees a reason to engage.
5. **Follow up within 48 hours.** Event leads go cold fast. Send personalized follow-ups referencing the specific conversation within 2 business days. Automate tier 2-3 leads, personalize tier 1.

## Output Format
Event plan with goals, pre/during/post activities, booth design brief, staff training guide, lead capture workflow, follow-up sequence, and ROI tracking metrics.

## Things to Avoid
- Attending events without clear goals or lead capture processes
- Delaying follow-up beyond 48 hours after the event
- Spending the entire budget on booth design with nothing left for promotion
` },
  { id: 'webinar-planning', name: 'Webinar Planning & Promotion', category: 'marketing', description: 'Plan, promote, and execute webinars that attract registrants, deliver value, and generate qualified leads.', tags: ['webinar', 'virtual-events', 'lead-gen', 'education'], downloads: 3740, badge: '', date: '2026-03-11', content: `---
name: Webinar Planning & Promotion
trigger: When asked to plan or promote a webinar
version: 1.0.0
---

# Webinar Planning & Promotion

## Purpose
Execute webinars that attract the right audience, deliver genuine educational value, and convert attendees into qualified leads. Webinars are one of the most effective B2B lead generation channels when done well.

## Core Rules

1. **Choose topics that solve real problems.** "Product Demo" is not a webinar topic. "How to Reduce Customer Churn by 30% in 90 Days" is. The topic should be valuable even without your product.
2. **Promote across multiple channels over 2-3 weeks.** Email sequences, social posts, partner promotion, paid ads, and website banners. Registrations accumulate over time — a single email is not enough.
3. **Optimize for the 40% who will not attend live.** Record everything, send the replay within 24 hours, and create a follow-up sequence for no-shows. The replay often generates more leads than the live event.
4. **Engage the audience every 5-7 minutes.** Polls, Q&A prompts, chat questions, and interactive elements prevent drop-off. A 45-minute monologue will lose 50% of attendees by minute 20.
5. **Follow up based on engagement level.** Hot leads (attended, asked questions, clicked CTA) get personal outreach. Warm leads (attended, stayed) get a nurture sequence. Cold leads (registered, no-show) get the replay and a different offer.

## Output Format
Webinar brief with topic, speakers, promotion timeline, email sequence, slide outline, engagement plan, replay strategy, and segmented follow-up sequences.

## Things to Avoid
- Webinars that are thinly disguised product demos
- Promoting only via email to the existing list (no new leads)
- Treating all registrants the same regardless of engagement
` },
  { id: 'podcast-marketing', name: 'Podcast Marketing', category: 'marketing', description: 'Develop podcast marketing strategies for growing audience, monetization, and leveraging guest appearances.', tags: ['podcast', 'audio', 'content', 'audience-growth'], downloads: 2680, badge: '', date: '2026-03-13', content: `---
name: Podcast Marketing
trigger: When asked to grow a podcast audience or leverage podcasts for marketing
version: 1.0.0
---

# Podcast Marketing

## Purpose
Use podcasts as a marketing channel — whether hosting your own or appearing as a guest. Podcasts build deep audience relationships through long-form, intimate content consumption.

## Core Rules

1. **Define your podcast's unique angle.** The niche is crowded. Your show needs a clear differentiator: a unique format, a specific audience, a contrarian perspective, or exclusive guest access.
2. **Optimize for discoverability.** Keyword-rich titles and descriptions, consistent publishing schedule, cross-promotion with other shows, and presence on all major platforms (Apple, Spotify, YouTube, RSS).
3. **Repurpose every episode aggressively.** Each episode should yield blog posts, social clips (30-60 second highlights), newsletter content, quote graphics, and audiograms. Maximize the value of production effort.
4. **Use guest appearances strategically.** Being a guest on relevant podcasts puts you in front of established audiences. Prepare a one-sheet with topic ideas, bio, and headshot to make booking easy.
5. **Build a listener community.** Create a Discord, Slack, or email list where listeners can continue the conversation. Community transforms passive listeners into active advocates.

## Output Format
Podcast strategy with show concept, episode format, guest outreach plan, promotion playbook, repurposing workflow, and growth metrics.

## Things to Avoid
- Starting a podcast without a clear differentiation strategy
- Publishing inconsistently (kills algorithmic favor and listener habits)
- Ignoring YouTube as a podcast distribution channel
` },
  { id: 'video-marketing', name: 'Video Marketing Strategy', category: 'marketing', description: 'Build a video marketing strategy that drives awareness, engagement, and conversion across platforms.', tags: ['video', 'youtube', 'content', 'visual'], downloads: 4470, badge: '', date: '2026-03-15', content: `---
name: Video Marketing Strategy
trigger: When asked to develop a video marketing strategy
version: 1.0.0
---

# Video Marketing Strategy

## Purpose
Create a video marketing strategy that leverages the most engaging content format across platforms. Video drives higher engagement, better retention, and stronger emotional connection than any other medium.

## Core Rules

1. **Match video format to funnel stage.** Short-form (15-60s) for awareness on social. Mid-form (2-10min) for consideration on YouTube. Long-form (10-30min) for decision-stage webinars and demos.
2. **Prioritize the first 3 seconds.** Across every platform, the opening moment determines whether the video gets watched. Hook with movement, text, or a provocative statement immediately.
3. **Create for platform-native consumption.** Vertical 9:16 for TikTok/Reels/Shorts. Horizontal 16:9 for YouTube. Square 1:1 for feed posts. Repurposing does not mean uploading the same file everywhere.
4. **Build a consistent series format.** Series create viewing habits and subscriber loyalty. A recurring format (weekly tips, monthly interviews, daily challenges) is more sustainable than one-off viral attempts.
5. **Optimize for accessibility.** Always include captions — 85% of social video is watched without sound. Use descriptive visuals and clear audio for viewers with different accessibility needs.

## Output Format
Video strategy with content pillars, format specifications per platform, production workflow, publishing calendar, distribution plan, and performance metrics.

## Things to Avoid
- Over-investing in production quality at the expense of publishing volume
- Creating video content without a distribution plan for each platform
- Ignoring video SEO (titles, descriptions, tags, thumbnails)
` },
  { id: 'growth-hacking', name: 'Growth Hacking', category: 'marketing', description: 'Apply growth hacking methodologies to find scalable acquisition channels through rapid experimentation.', tags: ['growth', 'experimentation', 'acquisition', 'scaling'], downloads: 5340, badge: '', date: '2026-03-17', content: `---
name: Growth Hacking
trigger: When asked to develop growth strategies or run growth experiments
version: 1.0.0
---

# Growth Hacking

## Purpose
Find scalable, repeatable growth channels through rapid experimentation and data-driven decision-making. Growth hacking prioritizes speed and learning over perfection and process.

## Core Rules

1. **Define your North Star metric.** Choose one metric that best captures the value you deliver to customers (weekly active users, revenue per user, activated accounts). All experiments should move this metric.
2. **Run experiments in weekly sprints.** Prioritize experiments using the ICE framework (Impact, Confidence, Ease). Launch 3-5 experiments per week. Kill losers fast, double down on winners.
3. **Focus on the full funnel.** Acquisition gets attention, but activation, retention, revenue, and referral (AARRR) often have higher leverage. A 10% retention improvement usually beats a 10% acquisition improvement.
4. **Instrument everything.** You cannot improve what you do not measure. Set up analytics, event tracking, and conversion funnels before running experiments. Data quality is non-negotiable.
5. **Document and share learnings.** Keep an experiment log with hypothesis, test design, results, and conclusions. Failed experiments teach as much as successful ones — but only if documented.

## Output Format
Growth model, experiment backlog prioritized by ICE score, weekly sprint plan, analytics requirements, and experiment documentation template.

## Things to Avoid
- Random tactics without a systematic experimentation framework
- Focusing only on top-of-funnel acquisition
- Running experiments without clear success criteria defined upfront
` },
  { id: 'viral-loops', name: 'Viral Loop Design', category: 'marketing', description: 'Design viral loops and product mechanics that turn users into distribution channels for organic growth.', tags: ['viral', 'product-led', 'loops', 'organic-growth'], downloads: 2750, badge: '', date: '2026-03-19', content: `---
name: Viral Loop Design
trigger: When asked to design viral mechanics or improve viral coefficient
version: 1.0.0
---

# Viral Loop Design

## Purpose
Engineer product mechanics where existing users naturally bring in new users through normal product usage. Viral loops create exponential growth when the viral coefficient (K-factor) exceeds 1.0.

## Core Rules

1. **Embed sharing into the core experience.** The best viral loops are inseparable from the product's value. Calendly's scheduling link, Loom's video share, and Figma's collaboration invite are viral because they are the product.
2. **Minimize friction in every step.** Map the viral loop: user action, invitation/share, recipient experience, and conversion. Remove every unnecessary click, form field, and decision point at each stage.
3. **Make the recipient's first experience valuable.** The person receiving the share or invite must immediately see value. If they land on a signup wall before experiencing the product, the loop breaks.
4. **Calculate and optimize K-factor.** K = (invitations per user) x (conversion rate per invitation). Track both components separately. A K-factor above 0.5 meaningfully accelerates growth even if it does not reach 1.0.
5. **Incentivize the right moment.** Prompt sharing when the user has just experienced value (completed a task, achieved a result), not during onboarding when they have not yet seen the benefit.

## Output Format
Viral loop diagram, K-factor calculation, step-by-step user flow, friction audit per step, optimization experiments, and benchmark targets.

## Things to Avoid
- Forcing sharing that does not add value for the recipient
- Measuring viral growth without tracking the full loop conversion
- Spammy invitation mechanics that damage brand reputation
` },
  { id: 'cro', name: 'Conversion Rate Optimization', category: 'marketing', description: 'Systematically improve conversion rates through data analysis, hypothesis testing, and user experience optimization.', tags: ['cro', 'conversion', 'optimization', 'testing'], downloads: 5120, badge: 'popular', date: '2026-03-20', content: `---
name: Conversion Rate Optimization
trigger: When asked to improve conversion rates or optimize a funnel
version: 1.0.0
---

# Conversion Rate Optimization

## Purpose
Increase the percentage of visitors who take desired actions through systematic testing and optimization. CRO extracts more value from existing traffic — it is often higher ROI than generating more traffic.

## Core Rules

1. **Diagnose before prescribing.** Analyze analytics data (where do users drop off?), heatmaps (what do they interact with?), session recordings (where do they struggle?), and user feedback (what do they say?) before forming hypotheses.
2. **Prioritize by impact and traffic.** Optimize high-traffic pages first. A 1% improvement on a page with 100K monthly visitors has 10x the impact of a 10% improvement on a 1K-visitor page.
3. **Test one variable at a time.** A/B tests must isolate the variable being tested. Changing the headline, button color, and layout simultaneously makes it impossible to know what drove the result.
4. **Run tests to statistical significance.** Use a 95% confidence level minimum. Calculate required sample size before starting. Do not peek at results daily and stop early — this introduces bias.
5. **Document and build on learnings.** Each test produces insights whether it wins or loses. Build a testing library that informs future hypotheses and prevents retesting known answers.

## Output Format
CRO audit with data analysis, prioritized hypothesis list, test designs with success criteria, required sample sizes, and a testing roadmap.

## Things to Avoid
- Making changes based on opinions without testing
- Stopping tests before reaching statistical significance
- Testing cosmetic changes when fundamental value proposition issues exist
` },
  { id: 'ab-testing-marketing', name: 'A/B Testing for Marketing', category: 'marketing', description: 'Design and execute rigorous A/B tests that produce statistically valid insights for marketing decisions.', tags: ['ab-testing', 'experimentation', 'statistics', 'optimization'], downloads: 3680, badge: '', date: '2026-03-21', content: `---
name: A/B Testing for Marketing
trigger: When asked to design or analyze A/B tests for marketing
version: 1.0.0
---

# A/B Testing for Marketing

## Purpose
Run statistically rigorous A/B tests that produce reliable insights for marketing optimization. Proper testing methodology prevents costly decisions based on random noise disguised as data.

## Core Rules

1. **Start with a clear hypothesis.** "Changing X to Y will increase Z by N% because [reason]." Without a hypothesis, you are exploring, not testing — and exploration needs different methodology.
2. **Calculate sample size before starting.** Use a power calculator with your current conversion rate, minimum detectable effect, and desired confidence level. Running tests without adequate sample size wastes time.
3. **Randomize and split properly.** Users must be randomly assigned and see only one variant for the test duration. Cookie-based splitting, not session-based, ensures consistent experiences.
4. **Measure the right metric.** Your primary metric should be the action closest to revenue (purchases, signups, qualified leads). Secondary metrics (clicks, time on page) are informational but should not determine the winner.
5. **Wait for full cycles.** Run tests for at least 1-2 full business cycles (typically 2 weeks minimum) to account for day-of-week and time-of-month effects.

## Output Format
Test hypothesis, sample size calculation, test design (variants, split ratio, duration), primary and secondary metrics, analysis plan, and decision criteria.

## Things to Avoid
- Calling tests early based on exciting preliminary results
- Testing too many variants simultaneously (dilutes sample per variant)
- Ignoring segment-level effects in aggregate results
` },
  { id: 'landing-page-optimization', name: 'Landing Page Optimization', category: 'marketing', description: 'Optimize landing pages for maximum conversion through systematic testing of copy, layout, and UX elements.', tags: ['landing-page', 'optimization', 'conversion', 'ux'], downloads: 4950, badge: '', date: '2026-03-22', content: `---
name: Landing Page Optimization
trigger: When asked to optimize or improve a landing page
version: 1.0.0
---

# Landing Page Optimization

## Purpose
Maximize landing page conversion rates through systematic optimization of messaging, design, and user experience. A well-optimized landing page can double conversion rates without increasing traffic spend.

## Core Rules

1. **Ensure message match.** The landing page headline and content must directly match the ad, email, or link that brought the visitor. Disconnect between the traffic source and landing page kills conversion rates.
2. **Optimize above the fold.** The hero section must communicate value proposition, show social proof, and present a CTA — all without scrolling. Test hero layouts rigorously, as they have the highest conversion impact.
3. **Reduce form friction.** Every additional form field reduces conversions by 5-10%. Ask only for what is necessary at this stage. Use progressive profiling to collect more data over time.
4. **Use directional cues.** Arrows, eye gaze in photos, and visual flow should guide the visitor's attention toward the CTA. Heat maps reveal where attention actually goes versus where you want it.
5. **Speed matters.** Every second of load time reduces conversions by 7%. Optimize images, minimize scripts, and use a CDN. Test mobile load speed specifically.

## Output Format
Landing page audit with heatmap analysis, above-fold optimization, copy recommendations, form optimization, speed improvements, and A/B test priorities.

## Things to Avoid
- Navigation links that give visitors escape routes off the landing page
- Stock photos that do not represent your actual product or customer
- Loading speed over 3 seconds on mobile
` },
  { id: 'funnel-optimization', name: 'Funnel Optimization', category: 'marketing', description: 'Analyze and optimize conversion funnels to reduce drop-off at each stage and increase end-to-end conversion.', tags: ['funnel', 'optimization', 'conversion', 'analytics'], downloads: 4310, badge: '', date: '2026-03-23', content: `---
name: Funnel Optimization
trigger: When asked to analyze or optimize a conversion funnel
version: 1.0.0
---

# Funnel Optimization

## Purpose
Identify and fix the biggest conversion leaks in your marketing and sales funnel. Improving the weakest stage of the funnel has more impact than improving any already-strong stage.

## Core Rules

1. **Visualize the full funnel with actual numbers.** Map every stage from first touch to closed deal with real conversion rates. The biggest percentage drop-off indicates the highest-leverage optimization opportunity.
2. **Fix the leakiest stage first.** If 70% drop off between landing page and signup, that is your priority — not optimizing the 5% drop between pricing and checkout. Work on the biggest leak regardless of position.
3. **Analyze by segment.** Aggregate funnel data hides segment-level insights. Break down by traffic source, device, geography, and persona. One segment may convert at 5% while another converts at 0.5%.
4. **Add micro-conversions between stages.** If there is a big gap between stage A and stage B, add an intermediate step. Progress bars, email capture before full signup, or free trials bridge long conversion gaps.
5. **Reduce time-in-stage.** Speed matters for funnels. Measure how long prospects stay at each stage. Automated nurture, retargeting, and urgency elements reduce decision time and prevent drop-off.

## Output Format
Funnel visualization with conversion rates per stage, drop-off analysis, segment breakdown, optimization recommendations ordered by impact, and implementation roadmap.

## Things to Avoid
- Optimizing top-of-funnel when the real leak is mid-funnel
- Analyzing funnel data only in aggregate without segmentation
- Adding funnel stages that increase friction without adding value
` },
  { id: 'customer-journey-mapping', name: 'Customer Journey Mapping', category: 'marketing', description: 'Map complete customer journeys to identify pain points, opportunities, and moments that matter most.', tags: ['journey-map', 'customer-experience', 'touchpoints', 'insights'], downloads: 4670, badge: 'new', date: '2026-04-01', content: `---
name: Customer Journey Mapping
trigger: When asked to map or analyze the customer journey
version: 1.0.0
---

# Customer Journey Mapping

## Purpose
Create detailed customer journey maps that reveal the actual experience customers have across all touchpoints. Journey maps expose gaps between what you intend and what customers actually experience.

## Core Rules

1. **Map from the customer's perspective, not the company's.** Document what the customer thinks, feels, does, and needs at each stage. Internal process maps are not journey maps — the customer's experience is the subject.
2. **Include emotional highs and lows.** Plot the emotional arc alongside the functional journey. Moments of delight, frustration, confusion, and relief are the most important insights for improvement.
3. **Document all touchpoints and channels.** Website, email, chat, phone, social media, in-person, and third-party review sites. Customers do not think in channels — they think in experiences.
4. **Identify moments of truth.** Find the 3-5 moments that disproportionately influence customer perception and loyalty. These are where investment in experience improvement has the highest return.
5. **Validate with real customer data.** Use interviews, surveys, support tickets, and analytics to build the map — not assumptions. Journey maps based on internal guesses are fiction.

## Output Format
Visual journey map with stages, customer actions, touchpoints, emotional curve, pain points, opportunities, and prioritized improvement recommendations.

## Things to Avoid
- Building journey maps in a conference room without customer input
- Creating one generic map when different personas have different journeys
- Mapping the journey without assigning ownership for improvements
` },
  { id: 'marketing-analytics', name: 'Marketing Analytics', category: 'marketing', description: 'Build marketing analytics frameworks that connect marketing activities to business outcomes and inform budget decisions.', tags: ['analytics', 'measurement', 'data', 'roi'], downloads: 4980, badge: '', date: '2026-04-03', content: `---
name: Marketing Analytics
trigger: When asked to set up marketing analytics or measurement frameworks
version: 1.0.0
---

# Marketing Analytics

## Purpose
Build measurement frameworks that connect marketing activities to revenue outcomes. Good analytics transforms marketing from a cost center into a provable growth engine.

## Core Rules

1. **Define KPIs at every funnel stage.** Awareness (reach, impressions), consideration (engagement, traffic), conversion (leads, signups), revenue (pipeline, closed deals), and retention (churn, LTV). Measure the full picture.
2. **Set up proper attribution before scaling spend.** Implement UTM parameters, conversion tracking pixels, and CRM integration. Without attribution, you cannot know which channels drive results.
3. **Build dashboards for different audiences.** Executives need revenue metrics and trends. Marketing managers need channel performance and experiment results. Specialists need tactical metrics for daily optimization.
4. **Separate leading and lagging indicators.** Lagging indicators (revenue, churn) tell you what happened. Leading indicators (MQL velocity, engagement rates) predict what will happen. Track both for complete visibility.
5. **Review weekly, report monthly, strategize quarterly.** Weekly check-ins catch anomalies. Monthly reports show trends. Quarterly reviews inform strategy shifts. Match review cadence to the decision timeline.

## Output Format
Measurement framework with KPIs by stage, attribution model, dashboard specifications, reporting templates, and review cadence.

## Things to Avoid
- Reporting vanity metrics (impressions, followers) without connecting to business outcomes
- Analyzing channels in isolation without understanding cross-channel effects
- Making strategic decisions based on less than 30 days of data
` },
  { id: 'attribution-modeling-marketing', name: 'Attribution Modeling', category: 'marketing', description: 'Implement marketing attribution models that accurately credit channels for their contribution to conversions.', tags: ['attribution', 'analytics', 'multi-touch', 'measurement'], downloads: 3190, badge: '', date: '2026-04-05', content: `---
name: Attribution Modeling
trigger: When asked to set up or improve marketing attribution
version: 1.0.0
---

# Attribution Modeling

## Purpose
Implement attribution models that fairly credit marketing touchpoints for their role in driving conversions. Accurate attribution prevents over-investing in last-touch channels and under-investing in awareness drivers.

## Core Rules

1. **Understand the common models.** Last-touch (credits final interaction), first-touch (credits discovery), linear (equal credit), time-decay (more credit to recent), position-based (40/20/40 to first, middle, last). Each has strengths and biases.
2. **Choose the model that matches your buying cycle.** Short sales cycles (B2C, low ACV) can work with last-touch. Long cycles (B2B, high ACV) need multi-touch models to credit awareness and nurture appropriately.
3. **Implement tracking infrastructure first.** UTM parameters on all links, conversion pixels on key pages, CRM integration to track lead source through to closed revenue. Attribution is only as good as the data feeding it.
4. **Compare models side by side.** Run the same data through multiple attribution models and compare results. If a channel looks valuable under every model, invest confidently. If results vary wildly, investigate further.
5. **Account for offline and dark social.** Not every touchpoint is trackable. Surveys ("how did you hear about us?"), post-purchase attribution questions, and brand lift studies fill gaps that digital tracking misses.

## Output Format
Attribution model recommendation with rationale, implementation requirements, tracking setup guide, model comparison analysis, and reporting dashboard specifications.

## Things to Avoid
- Relying solely on last-click attribution for multi-touch buying journeys
- Ignoring channels that influence but do not directly convert (podcasts, brand, events)
- Treating attribution as set-and-forget without periodic model evaluation
` },
  { id: 'cac-ltv-optimization', name: 'CAC/LTV Optimization', category: 'marketing', description: 'Optimize customer acquisition cost and lifetime value ratios to build sustainable, profitable growth.', tags: ['cac', 'ltv', 'unit-economics', 'profitability'], downloads: 3870, badge: '', date: '2026-04-07', content: `---
name: CAC/LTV Optimization
trigger: When asked to optimize CAC, LTV, or unit economics
version: 1.0.0
---

# CAC/LTV Optimization

## Purpose
Optimize the ratio between customer acquisition cost (CAC) and lifetime value (LTV) to ensure profitable, sustainable growth. A healthy LTV:CAC ratio (3:1 or better) is the foundation of a scalable business.

## Core Rules

1. **Calculate CAC fully loaded.** Include all sales and marketing costs: ad spend, salaries, tools, content production, events, and overhead. Partial CAC calculations create false confidence in channel profitability.
2. **Segment LTV by cohort and channel.** Aggregate LTV hides critical variation. Customers from organic search may have 2x the LTV of customers from paid social. Channel-level LTV informs budget allocation.
3. **Reduce CAC through efficiency, not just cuts.** Improve conversion rates, shorten sales cycles, increase organic traffic share, and optimize ad targeting. Cutting spend often reduces revenue proportionally.
4. **Increase LTV through retention and expansion.** Reducing churn by 5% can increase LTV by 25-95%. Upsell, cross-sell, and usage-based expansion also increase LTV without increasing acquisition cost.
5. **Track CAC payback period.** How many months until a customer's revenue covers their acquisition cost? A payback period under 12 months is healthy for SaaS. Over 18 months signals cash flow risk.

## Output Format
Current CAC and LTV calculations by segment, LTV:CAC ratio analysis, CAC reduction opportunities, LTV improvement strategies, payback period tracking, and optimization roadmap.

## Things to Avoid
- Calculating CAC without including all sales and marketing costs
- Comparing LTV:CAC ratios without accounting for payback period
- Optimizing CAC so aggressively that lead quality degrades
` },
  { id: 'budget-allocation', name: 'Marketing Budget Allocation', category: 'marketing', description: 'Allocate marketing budgets across channels based on performance data, business stage, and growth targets.', tags: ['budget', 'allocation', 'planning', 'roi'], downloads: 3540, badge: '', date: '2026-04-08', content: `---
name: Marketing Budget Allocation
trigger: When asked to allocate marketing budget or plan marketing spend
version: 1.0.0
---

# Marketing Budget Allocation

## Purpose
Allocate marketing budget across channels and initiatives to maximize return on investment. Budget allocation decisions determine growth trajectory — small allocation shifts can dramatically change outcomes.

## Core Rules

1. **Base allocation on data, not habit.** Review channel-level CAC, LTV, and ROAS before allocating. Last year's budget split is not a strategy — it is inertia. Start from performance data.
2. **Apply the 70/20/10 framework.** 70% to proven channels generating reliable ROI. 20% to scaling channels showing promise. 10% to experimental channels that could become the next growth driver.
3. **Budget by business objective.** Growth-stage companies allocate more to acquisition. Retention-stage companies invest more in customer marketing. Match budget distribution to your strategic priority.
4. **Plan for seasonality.** Front-load spend before high-conversion periods (industry events, buying seasons). Reduce spend during known slow periods. Budget should flex with demand, not be distributed evenly.
5. **Reserve budget for opportunities.** Hold 5-10% of budget unallocated for unexpected opportunities — a viral moment, a competitor's stumble, or a partnership that appears mid-quarter.

## Output Format
Annual budget by channel, quarterly breakdown, allocation rationale with performance data, scenario modeling (optimistic/base/conservative), and reallocation triggers.

## Things to Avoid
- Allocating budget equally across channels regardless of performance
- Spending the entire budget in Q1 without reserves for later opportunities
- Ignoring brand spending entirely in favor of performance marketing
` },
  { id: 'market-research', name: 'Market Research', category: 'marketing', description: 'Conduct market research that reveals customer needs, competitive dynamics, and market opportunities.', tags: ['research', 'insights', 'analysis', 'strategy'], downloads: 4240, badge: '', date: '2026-04-09', content: `---
name: Market Research
trigger: When asked to conduct market research or competitive analysis
version: 1.0.0
---

# Market Research

## Purpose
Gather and analyze market data that informs strategic decisions about product development, positioning, and go-to-market approach. Good research reduces the risk of building things nobody wants.

## Core Rules

1. **Combine qualitative and quantitative research.** Interviews reveal why customers behave as they do. Surveys reveal how many behave that way. Neither alone tells the full story.
2. **Talk to at least 15 customers.** Qualitative insights stabilize around 12-15 interviews. Fewer risks missing critical patterns. More produces diminishing returns unless you are segmenting by persona.
3. **Ask about behavior, not intentions.** "Would you use this?" is unreliable. "Tell me about the last time you faced this problem" reveals real behavior. Past actions predict future behavior better than stated preferences.
4. **Size the market with bottom-up math.** Top-down TAM figures (from analyst reports) are starting points. Bottom-up calculations (number of potential customers x expected revenue per customer) are more actionable.
5. **Analyze competitors through customer eyes.** Read customer reviews, not just competitor websites. G2, Capterra, Reddit, and Twitter reveal what customers actually think, not what competitors want you to believe.

## Output Format
Research report with methodology, key findings, customer insights (with quotes), competitive landscape, market sizing, opportunity analysis, and strategic recommendations.

## Things to Avoid
- Conducting research to confirm existing beliefs rather than discover truth
- Relying solely on secondary research without talking to customers
- Market sizing based only on top-down analyst reports
` },
  { id: 'nps-implementation', name: 'NPS Implementation', category: 'marketing', description: 'Implement Net Promoter Score programs that generate actionable customer insights and drive improvements.', tags: ['nps', 'customer-feedback', 'loyalty', 'measurement'], downloads: 2560, badge: '', date: '2026-04-10', content: `---
name: NPS Implementation
trigger: When asked to implement NPS or improve customer satisfaction measurement
version: 1.0.0
---

# NPS Implementation

## Purpose
Implement a Net Promoter Score program that goes beyond the number to generate actionable insights. NPS is valuable only when it drives specific improvements to customer experience.

## Core Rules

1. **Ask at the right moment.** Send NPS surveys after key milestones: 30 days post-signup, after a support interaction, post-purchase, or quarterly for long-term customers. Timing affects response quality.
2. **Always ask the follow-up question.** The score alone is not actionable. "What is the primary reason for your score?" reveals what to fix (detractors), maintain (passives), and amplify (promoters).
3. **Close the loop with respondents.** Contact detractors within 48 hours to understand and address their concerns. Thank promoters and ask for referrals or reviews. Closing the loop improves retention by 10-15%.
4. **Segment and trend the data.** Track NPS by customer segment, product tier, tenure, and support interaction history. Month-over-month trends matter more than any single snapshot.
5. **Connect NPS to business outcomes.** Correlate NPS scores with retention rates, expansion revenue, and referral behavior. This quantifies the business value of improving customer satisfaction.

## Output Format
Survey design, distribution strategy, follow-up workflows by score segment, reporting dashboard, trend analysis framework, and action planning template.

## Things to Avoid
- Treating NPS as a vanity metric without acting on the feedback
- Surveying too frequently and causing survey fatigue
- Ignoring passives (score 7-8) who are at risk of becoming detractors
` },
  { id: 'customer-feedback', name: 'Customer Feedback Systems', category: 'marketing', description: 'Build systematic customer feedback programs that capture, analyze, and act on voice-of-customer data.', tags: ['feedback', 'voice-of-customer', 'insights', 'improvement'], downloads: 3150, badge: '', date: '2026-04-11', content: `---
name: Customer Feedback Systems
trigger: When asked to set up customer feedback collection or voice-of-customer programs
version: 1.0.0
---

# Customer Feedback Systems

## Purpose
Design feedback systems that continuously capture customer sentiment, surface actionable insights, and feed improvements back into product and service delivery. Systematic feedback prevents flying blind.

## Core Rules

1. **Collect feedback at every major touchpoint.** Post-purchase, post-support, post-onboarding, in-app, and periodic check-ins. Different touchpoints reveal different insights about the customer experience.
2. **Use multiple feedback channels.** Surveys, in-app feedback widgets, support ticket analysis, social media monitoring, review sites, and customer interviews. Each channel captures different customer voices.
3. **Categorize and quantify qualitative feedback.** Tag feedback by theme (product, support, pricing, onboarding) and sentiment. Transform unstructured feedback into analyzable data to identify patterns.
4. **Prioritize by frequency and impact.** A complaint mentioned by 50% of customers about a core workflow is higher priority than a suggestion from 2% about a nice-to-have feature.
5. **Close the feedback loop publicly.** When you fix something based on feedback, tell customers. "You asked, we built" communications increase satisfaction and future feedback participation.

## Output Format
Feedback collection plan by touchpoint, channel mix, categorization taxonomy, analysis framework, prioritization model, and communication templates for closing the loop.

## Things to Avoid
- Collecting feedback without a process to analyze and act on it
- Only listening to the loudest customers while ignoring the silent majority
- Treating all feedback equally without weighting by frequency and impact
` },
  { id: 'brand-audit', name: 'Brand Audit', category: 'marketing', description: 'Conduct comprehensive brand audits that evaluate brand health, consistency, and competitive positioning.', tags: ['brand', 'audit', 'health', 'assessment'], downloads: 2780, badge: '', date: '2026-04-12', content: `---
name: Brand Audit
trigger: When asked to conduct a brand audit or assess brand health
version: 1.0.0
---

# Brand Audit

## Purpose
Evaluate the current state of a brand across all touchpoints, channels, and stakeholder perceptions. A brand audit identifies gaps between intended brand identity and actual market perception.

## Core Rules

1. **Audit internal and external brand expression.** Review website, social media, email, advertising, packaging, sales materials, and internal communications. Inconsistencies across touchpoints dilute brand equity.
2. **Survey brand perception.** Interview customers, employees, and partners about what the brand means to them. Compare their perception to the intended positioning. The gap is your opportunity.
3. **Benchmark against competitors.** Evaluate how competitors present themselves visually, verbally, and strategically. Identify where your brand blends in and where it stands out.
4. **Assess visual and verbal consistency.** Check logo usage, color consistency, typography adherence, tone of voice consistency, and messaging alignment across all materials. Document every deviation.
5. **Score brand health metrics.** Track aided/unaided awareness, brand sentiment, share of voice, brand search volume, and Net Promoter Score. Quantitative metrics make brand health tangible.

## Output Format
Brand audit report with visual identity review, messaging analysis, perception survey results, competitive benchmark, consistency scorecard, and prioritized recommendations.

## Things to Avoid
- Auditing only digital presence while ignoring physical touchpoints
- Relying on internal opinions instead of external customer perception
- Presenting findings without actionable recommendations
` },
  { id: 'rebrand-strategy', name: 'Rebrand Strategy', category: 'marketing', description: 'Plan and execute brand refreshes or full rebrands that strengthen market position without losing existing equity.', tags: ['rebrand', 'brand-refresh', 'identity', 'transformation'], downloads: 2350, badge: 'new', date: '2026-04-02', content: `---
name: Rebrand Strategy
trigger: When asked to plan a rebrand or brand refresh
version: 1.0.0
---

# Rebrand Strategy

## Purpose
Plan rebrands that strengthen market position, reflect evolved business reality, and resonate with target audiences — without destroying the brand equity already built. Rebrands are high-stakes initiatives that require careful strategy.

## Core Rules

1. **Diagnose before redesigning.** Understand why a rebrand is needed: market evolution, audience shift, merger, negative associations, or outgrown identity. The reason shapes the approach (refresh vs. full rebrand).
2. **Preserve what works.** Audit existing brand equity — what do customers value about the current brand? Retain elements that carry positive associations. Evolution beats revolution for most established brands.
3. **Involve stakeholders early.** Employees, customers, partners, and board members all have perspectives. Early input prevents expensive surprises and builds buy-in for the change.
4. **Plan the rollout meticulously.** Create a phased transition plan covering digital properties, physical materials, legal changes, internal communication, and external announcement. Missed touchpoints create a fractured brand experience.
5. **Prepare a communication narrative.** Explain the why behind the change to all audiences. Customers need reassurance that what they value will not change. Employees need to understand and embody the new brand.

## Output Format
Rebrand brief with diagnosis, stakeholder input summary, brand strategy (positioning, personality, visual direction), rollout timeline, communication plan, and budget estimate.

## Things to Avoid
- Rebranding to fix problems that a new logo cannot solve (product issues, culture issues)
- Launching a rebrand without employee alignment and training
- Changing everything at once without preserving recognizable brand elements
` },
  { id: 'social-listening', name: 'Social Listening', category: 'marketing', description: 'Implement social listening programs that monitor brand mentions, industry trends, and competitive activity.', tags: ['social-listening', 'monitoring', 'sentiment', 'intelligence'], downloads: 2930, badge: '', date: '2026-04-13', content: `---
name: Social Listening
trigger: When asked to set up social listening or monitor brand mentions
version: 1.0.0
---

# Social Listening

## Purpose
Monitor and analyze online conversations to understand brand perception, detect emerging trends, and respond to opportunities and threats in real time. Social listening turns public conversation into strategic intelligence.

## Core Rules

1. **Monitor beyond your brand name.** Track your brand, product names, competitors, industry keywords, key personnel, and common misspellings. Set up alerts for your brand plus negative sentiment terms.
2. **Categorize mentions by intent.** Separate customer service issues (respond urgently), brand mentions (engage), competitive mentions (analyze), and industry discussions (join). Different categories require different responses.
3. **Track sentiment trends over time.** Single mentions are noise. Sentiment trends over weeks and months reveal real shifts in perception. Correlate sentiment changes with marketing activities, product launches, or PR events.
4. **Feed insights to relevant teams.** Product feedback goes to product. Competitive intelligence goes to strategy. Customer complaints go to support. Social listening is valuable only when insights reach decision-makers.
5. **Respond with protocol.** Define response guidelines: what requires a response, who responds, what tone to use, and when to escalate. Consistency in response builds trust, even on social platforms.

## Output Format
Monitoring setup with keywords and platforms, categorization framework, sentiment tracking dashboard, alert rules, response protocol, and monthly insight report template.

## Things to Avoid
- Monitoring without defined response protocols
- Treating all mentions equally regardless of influence or sentiment
- Using social listening only for reactive crisis management instead of proactive insights
` },
  { id: 'influencer-analytics', name: 'Influencer Analytics', category: 'marketing', description: 'Measure and analyze influencer marketing performance to optimize partnerships and prove ROI.', tags: ['influencer', 'analytics', 'roi', 'measurement'], downloads: 2410, badge: '', date: '2026-04-14', content: `---
name: Influencer Analytics
trigger: When asked to measure influencer campaign performance or analyze influencer ROI
version: 1.0.0
---

# Influencer Analytics

## Purpose
Measure the true performance and ROI of influencer partnerships beyond vanity metrics. Accurate analytics inform which partnerships to scale, adjust, or end.

## Core Rules

1. **Track engagement rate over follower count.** Engagement rate (likes + comments / followers) is a better predictor of campaign performance. Benchmarks: Instagram 1-5%, TikTok 3-9%, YouTube 2-5%.
2. **Implement unique tracking per influencer.** Custom UTM links, unique discount codes, and dedicated landing pages per influencer. Without unique tracking, attribution is guesswork.
3. **Measure cost per acquisition, not cost per impression.** CPM is an awareness metric. CPA (cost per sale or lead attributed to the influencer) is the metric that determines ROI.
4. **Analyze audience authenticity.** Use tools to check for fake followers, engagement pods, and bot activity. An influencer with 50% fake followers costs you real money for artificial metrics.
5. **Calculate total campaign ROI.** Include all costs: influencer fees, product gifting, shipping, agency fees, and internal management time. Compare total cost to total attributed revenue over a defined window.

## Output Format
Influencer scorecards with engagement rates, audience authenticity scores, campaign tracking links, performance by content type, CPA analysis, and ROI calculation per partnership.

## Things to Avoid
- Judging influencer performance solely by likes and comments
- Running campaigns without unique tracking per influencer
- Ignoring long-tail content performance (posts continue driving results for months)
` },
  { id: 'marketing-reporting', name: 'Marketing Reporting', category: 'marketing', description: 'Build marketing reports that communicate results clearly and drive data-informed decisions across the organization.', tags: ['reporting', 'dashboards', 'communication', 'insights'], downloads: 3620, badge: 'official', date: '2026-01-15', content: `---
name: Marketing Reporting
trigger: When asked to create marketing reports or dashboards
version: 1.0.0
---

# Marketing Reporting

## Purpose
Create marketing reports that transform raw data into clear narratives that drive decisions. A great report does not just show what happened — it explains why it happened and what to do next.

## Core Rules

1. **Lead with insights, not data.** Start every report with 3-5 key takeaways and recommended actions. Executives want "what should we do?" before "what happened." Put the data tables in the appendix.
2. **Match metrics to the audience.** C-suite: revenue, pipeline, CAC, LTV. Marketing leadership: channel performance, conversion rates, campaign ROI. Specialists: tactical metrics, test results, daily trends.
3. **Show trends, not snapshots.** A metric in isolation is meaningless. Show month-over-month and year-over-year trends, benchmark comparisons, and goal progress. Context makes data actionable.
4. **Explain anomalies proactively.** If a metric spiked or dropped, explain why before anyone asks. Anticipating questions builds credibility and shows analytical depth.
5. **Include a forward-looking section.** Report on the past, but plan for the future. Include upcoming tests, campaign plans, and predicted outcomes. This positions marketing as strategic, not just reactive.

## Output Format
Executive summary with key insights and recommendations, channel performance dashboard, campaign results, trend analysis, anomaly explanations, and next period preview.

## Things to Avoid
- Reports that dump data without interpretation or recommendations
- Monthly reports that take longer to create than the insights are worth
- Hiding poor performance instead of explaining it with a recovery plan
` },
];
