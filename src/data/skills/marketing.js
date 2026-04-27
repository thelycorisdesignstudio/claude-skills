export const MARKETING_SKILLS = [
  { id: 'seo-keyword-research', name: 'SEO Keyword Research', category: 'marketing', description: 'Conduct strategic keyword research that uncovers high-intent search terms with achievable competition levels.', tags: ['seo', 'keywords', 'search', 'organic'], downloads: 7120, badge: 'popular', date: '2026-01-05', content: `---
name: SEO Keyword Research
trigger: When asked to research keywords or plan an SEO keyword strategy
version: 1.0.0
---

# SEO Keyword Research

## Purpose
Identify search terms that balance meaningful traffic volume with realistic ranking opportunity, guiding content creation toward topics your audience actively searches for. Keyword research is the foundation of organic growth — targeting the wrong terms wastes months of content effort. A well-executed keyword strategy aligns every page on your site with a specific search intent and competitive opportunity.

## When to Trigger
- Planning new content or blog post topics
- Launching a new product or service page that needs organic traffic
- Auditing existing content for missed keyword opportunities
- Entering a new market or vertical and need to understand search demand

## Context Gathering
Before starting, check:
- What is the site's current domain authority and competitive standing?
- Which pages already rank and for what terms (Google Search Console data)?
- What are the primary business goals — lead generation, e-commerce sales, brand awareness?
- Who is the target audience and what language do they use to describe their problems?

## Core Rules

1. **Start with seed topics, not tools.** List the problems your audience searches for, the questions they ask, and the language they use. Then validate with keyword tools, not the other way around. This ensures your keyword strategy is rooted in real customer needs rather than tool-generated suggestions.
2. **Prioritize intent over volume.** A 200-volume keyword with purchase intent ("best CRM for agencies pricing") beats a 10K keyword with browsing intent ("what is CRM"). Match keywords to funnel stages because intent alignment is what drives conversions from organic traffic.
3. **Assess difficulty realistically.** Check the top 10 results for each target keyword. If page 1 is dominated by high-authority sites with comprehensive content, target a long-tail variant instead. Use metrics like Domain Rating of ranking pages and content depth to gauge actual difficulty beyond tool scores.
4. **Cluster keywords by topic.** Group related keywords into topic clusters that can be served by a pillar page and supporting articles. This builds topical authority faster than isolated keyword targeting and signals expertise to search engines.
5. **Track keyword cannibalization.** Ensure no two pages target the same primary keyword. Cannibalization splits ranking signals and prevents either page from ranking well. Map one primary keyword per URL and audit quarterly.
6. **Analyze SERP features for each target.** Check whether the SERP shows featured snippets, People Also Ask, video carousels, or local packs. The presence of these features changes your content format strategy and click-through expectations.
7. **Incorporate seasonal and trending data.** Use Google Trends to identify search volume fluctuations throughout the year. Plan content creation 2-3 months ahead of seasonal peaks to allow time for indexing and ranking.
8. **Validate with competitor gap analysis.** Identify keywords your competitors rank for that you do not. These gaps represent proven demand that your site is missing, and they are often easier wins than entirely new keyword targets.
9. **Document keyword-to-URL mapping.** Maintain a living spreadsheet that maps every target keyword to a specific URL. This prevents duplication, tracks progress, and serves as the single source of truth for SEO strategy.
10. **Revisit and refresh quarterly.** Search behavior evolves, new competitors enter, and algorithm updates shift rankings. Treat keyword research as an ongoing program, not a one-time project.

## Output Format
Deliver a structured keyword list with search volume, keyword difficulty score, search intent classification (informational, navigational, commercial, transactional), topic cluster assignment, priority ranking, content type recommendation (blog post, landing page, comparison page, guide), and SERP feature opportunities. Include a keyword-to-URL mapping document and a quarterly review schedule.

## Examples

### Example 1: SaaS Project Management Tool
**Prompt:** "Research keywords for a project management SaaS targeting mid-market teams."
Start with seed topics like "project management for teams," "task tracking software," and "team collaboration tools." Cluster into pillar topics: project management methodology, team productivity, and software comparison. Prioritize commercial-intent terms like "best project management software for agencies" over informational terms like "what is project management."

## Advanced Techniques
- **Keyword difficulty arbitrage** — Find keywords where difficulty scores are misleadingly low because existing content is thin or outdated, creating ranking opportunities for comprehensive content.
- **Search intent layering** — Combine multiple intent signals (commercial + informational) in a single piece, such as "how to choose a CRM" which serves both educational and buying-stage needs.
- **SERP similarity analysis** — Group keywords that return substantially overlapping SERPs, as Google treats them as the same topic and one page can rank for the entire cluster.
- **Zero-volume keyword targeting** — Target highly specific long-tail queries with no recorded volume that aggregate into meaningful traffic and often convert at very high rates.

## Common Mistakes
- Targeting only high-volume keywords without considering competition, leading to months of effort with no page-one rankings
- Ignoring search intent when selecting keywords, resulting in content that ranks but does not convert
- Treating keyword research as a one-time task rather than an ongoing process that adapts to market changes
- Relying on a single keyword tool without cross-referencing data from Google Search Console, competitor analysis, and SERP review
- Building content around keywords without checking if existing pages already target them, causing internal cannibalization
` },
  { id: 'on-page-seo', name: 'On-Page SEO Optimization', category: 'marketing', description: 'Optimize web pages for search engines with proper title tags, content structure, and technical elements.', tags: ['seo', 'on-page', 'optimization', 'content'], downloads: 6340, badge: 'popular', date: '2026-01-08', content: `---
name: On-Page SEO Optimization
trigger: When asked to optimize a page for search engines or review on-page SEO
version: 1.0.0
---

# On-Page SEO Optimization

## Purpose
Optimize individual web pages to rank higher in search results by aligning content structure, HTML elements, and user experience with both search engine requirements and user intent. On-page SEO is the most directly controllable ranking factor and often delivers quick wins. Every page should be engineered to satisfy the specific query it targets while signaling relevance to crawlers.

## When to Trigger
- Publishing a new page or blog post that needs to rank organically
- Auditing existing pages that have lost rankings or underperform expectations
- Preparing content updates for pages that rank on page 2 and could reach page 1
- Reviewing pages after a Google algorithm update causes ranking shifts

## Context Gathering
Before starting, check:
- What is the primary keyword target and its current ranking position?
- What does the SERP look like for this keyword (featured snippets, People Also Ask, video)?
- How does the page's content compare in depth and quality to the current top 3 results?
- What is the page's current Core Web Vitals performance on mobile and desktop?

## Core Rules

1. **Optimize the title tag for click-through.** Include the primary keyword near the beginning, keep it under 60 characters, and make it compelling enough to click. The title tag is your search result headline and directly impacts both ranking and CTR.
2. **Use heading hierarchy intentionally.** One H1 per page containing the primary keyword. H2s for main sections, H3s for subsections. Headers help both search engines and users understand content structure, and they frequently appear as jump links in SERPs.
3. **Write for featured snippets.** Structure content to directly answer questions in 40-60 word paragraphs, use definition lists, numbered steps, and comparison tables. These formats are more likely to earn position zero, which captures significant click share.
4. **Optimize images thoroughly.** Use descriptive file names, alt text with keywords placed naturally, compressed file sizes, and next-gen formats like WebP or AVIF. Image optimization improves page speed, accessibility, and provides ranking opportunities in Google Image search.
5. **Internal link strategically.** Link to related content using descriptive anchor text that includes relevant keywords. Each page should link to and be linked from at least 3 other pages, distributing authority and aiding crawler discovery.
6. **Write compelling meta descriptions.** Keep them under 155 characters, include the primary keyword, and add a clear value proposition or call to action. While not a direct ranking factor, meta descriptions significantly influence click-through rate from SERPs.
7. **Optimize URL structure.** Use short, descriptive URLs that include the primary keyword. Avoid dynamic parameters, excessive subdirectories, and non-descriptive slugs. Clean URLs improve both user experience and crawler efficiency.
8. **Implement schema markup.** Add relevant structured data (FAQ, HowTo, Article, Product, Review) to enhance SERP appearance with rich results. Schema does not directly boost rankings but increases visibility and click-through rate.
9. **Ensure content comprehensiveness.** Cover the topic more thoroughly than competing pages by addressing related subtopics, common questions, and edge cases. Content depth signals expertise and satisfies a broader range of search intents within a single page.
10. **Optimize for Core Web Vitals.** Ensure LCP under 2.5 seconds, FID under 100ms, and CLS under 0.1. Page experience signals are confirmed ranking factors and directly impact user engagement metrics.

## Output Format
Deliver an SEO audit checklist covering current state and recommended changes for title tag, meta description, URL, heading structure, content depth, images, internal links, schema markup, and page speed. Include priority ranking for each recommendation and expected impact on rankings.

## Examples

### Example 1: E-commerce Product Category Page
**Prompt:** "Optimize our running shoes category page for 'best running shoes for flat feet'."
Rewrite the H1 to include the target keyword naturally, restructure the page to lead with a curated comparison section that targets the featured snippet, add FAQ schema for common questions about arch support, and optimize product images with descriptive alt text. Ensure internal links connect to individual shoe review pages and the foot type guide.

## Advanced Techniques
- **NLP entity optimization** — Use Google's NLP API to identify the entities in top-ranking content and ensure your page covers the same semantic territory with equivalent or greater depth.
- **Content gap filling** — Compare your page's subtopics against the top 5 ranking pages to find sections or questions they cover that you have missed.
- **Dynamic internal linking** — Implement programmatic internal links based on content relationships to ensure new pages automatically receive links from relevant existing pages.
- **Progressive enhancement for Core Web Vitals** — Lazy-load below-fold images, defer non-critical JavaScript, and implement critical CSS inlining to improve LCP without sacrificing functionality.

## Common Mistakes
- Keyword stuffing in titles, headers, or body content, which triggers over-optimization penalties and degrades user experience
- Duplicate meta descriptions across multiple pages, wasting the opportunity to differentiate each page's SERP appearance
- Neglecting mobile experience when optimizing for desktop search, despite Google using mobile-first indexing
- Ignoring the actual SERP layout and features for the target keyword, leading to content formats that cannot win position zero
- Over-optimizing for search engines at the expense of readability and user engagement, which ultimately harms dwell time and rankings
` },
  { id: 'technical-seo-audit', name: 'Technical SEO Audit', category: 'marketing', description: 'Conduct comprehensive technical SEO audits to identify and fix crawling, indexing, and performance issues.', tags: ['seo', 'technical', 'audit', 'crawling'], downloads: 4580, badge: '', date: '2026-01-12', content: `---
name: Technical SEO Audit
trigger: When asked to perform a technical SEO audit or diagnose indexing issues
version: 1.0.0
---

# Technical SEO Audit

## Purpose
Identify and resolve technical issues that prevent search engines from crawling, indexing, and ranking a website properly. Technical SEO is the foundation that enables all other SEO efforts — without it, even the best content cannot perform. A comprehensive technical audit uncovers hidden issues that silently suppress organic visibility and waste crawl budget.

## When to Trigger
- A site experiences a sudden drop in organic traffic or indexed pages
- Launching a new website, migrating domains, or redesigning site architecture
- Preparing for a large-scale content investment that depends on organic discoverability
- Google Search Console reports coverage errors, crawl anomalies, or Core Web Vitals failures

## Context Gathering
Before starting, check:
- Do you have access to Google Search Console, server logs, and the hosting environment?
- Has the site undergone recent changes such as migrations, redesigns, or CMS updates?
- What is the site's size and structure (number of pages, depth of hierarchy, use of JavaScript rendering)?
- Are there known issues already flagged by the development or content team?

## Core Rules

1. **Check crawl accessibility first.** Review robots.txt for unintentional blocks, ensure XML sitemaps are submitted and error-free, and verify that important pages return 200 status codes. Blocked pages cannot rank no matter how good the content is.
2. **Audit site speed thoroughly.** Check Core Web Vitals (LCP, INP, CLS) for both mobile and desktop. Identify render-blocking resources, unoptimized images, and slow server response times. Speed is a confirmed ranking factor and directly impacts user engagement.
3. **Resolve indexing issues.** Check Google Search Console for coverage errors. Look for accidental noindex tags, canonical tag conflicts, duplicate content, and thin pages that dilute crawl budget and confuse ranking signals.
4. **Verify mobile usability.** Test responsive rendering, tap target sizes, font readability, and mobile-specific crawling. Mobile-first indexing means Google judges your site by its mobile version, making mobile issues critical ranking blockers.
5. **Audit structured data.** Validate schema markup with Google's Rich Results Test. Ensure all structured data is accurate, complete, and matches the visible page content to avoid manual actions.
6. **Analyze crawl budget efficiency.** For large sites (10K+ pages), review server logs to understand how Googlebot allocates crawl budget. Identify wasted crawls on low-value pages, parameter URLs, or redirect chains that consume budget meant for important pages.
7. **Check HTTPS and security configuration.** Verify that all pages serve over HTTPS, mixed content warnings are resolved, HSTS headers are in place, and the SSL certificate is valid. Security is a ranking signal and a trust signal.
8. **Audit redirect chains and broken links.** Identify redirect chains longer than 2 hops, 404 errors on pages with backlinks, and soft 404s that waste crawl budget. Clean redirect architecture preserves link equity and improves crawl efficiency.
9. **Review international and hreflang setup.** For multi-language or multi-region sites, verify hreflang tags are correctly implemented, self-referencing, and reciprocal. Incorrect hreflang causes the wrong language version to appear in search results.
10. **Validate JavaScript rendering.** If the site relies on client-side rendering, verify that Googlebot can render all critical content. Use the URL Inspection tool to compare rendered HTML against source HTML and identify content invisible to crawlers.

## Output Format
Deliver a prioritized issue list with severity classification (critical, high, medium, low), affected URLs with quantities, current state description, recommended fix with implementation steps, expected ranking impact, and implementation difficulty. Include a timeline recommendation and dependencies between fixes.

## Examples

### Example 1: E-commerce Site Migration Audit
**Prompt:** "We migrated from Magento to Shopify last month and lost 40% of organic traffic."
Start by checking redirect mapping completeness — compare the old sitemap against the new one and verify every old URL returns a 301 to the correct new URL. Check for redirect chains, canonical tag changes, and lost structured data. Audit Google Search Console for crawl errors, indexing drops, and mobile usability issues introduced by the new theme.

## Advanced Techniques
- **Log file analysis** — Parse server access logs to see exactly which pages Googlebot crawls, how frequently, and which return errors, revealing crawl budget waste invisible to standard tools.
- **Rendering comparison testing** — Use Puppeteer or similar tools to compare server-rendered HTML against client-rendered HTML at scale, catching JavaScript rendering failures before Googlebot encounters them.
- **Orphan page detection** — Cross-reference sitemap URLs against internally linked URLs to find pages that exist but are unreachable through navigation, making them nearly invisible to crawlers.
- **Edge SEO implementation** — Use CDN-level workers (Cloudflare Workers, Fastly VCL) to implement SEO fixes like redirects, hreflang injection, and meta tag modifications without requiring development deployments.

## Common Mistakes
- Auditing without access to Google Search Console and server logs, which means missing the most critical diagnostic data
- Fixing low-priority issues like meta description length before addressing critical crawl blocks that prevent pages from being indexed entirely
- Implementing schema markup that does not match actual page content, risking manual actions from Google
- Treating the audit as a one-time project rather than establishing ongoing monitoring for technical health
- Ignoring JavaScript rendering issues on sites that rely heavily on client-side frameworks, leaving content invisible to search engines
` },
  { id: 'link-building', name: 'Link Building Strategy', category: 'marketing', description: 'Develop ethical link building strategies that earn high-quality backlinks and boost domain authority.', tags: ['seo', 'backlinks', 'outreach', 'authority'], downloads: 3870, badge: '', date: '2026-01-15', content: `---
name: Link Building Strategy
trigger: When asked to develop a link building strategy or earn backlinks
version: 1.0.0
---

# Link Building Strategy

## Purpose
Build a sustainable backlink profile through strategies that earn links from authoritative, relevant websites without violating search engine guidelines. Quality backlinks remain one of the strongest ranking signals in search, and a deliberate link building strategy accelerates the timeline for competitive keywords. The goal is to create a diverse, natural-looking link profile that compounds domain authority over time.

## When to Trigger
- A site has strong content but lacks the authority to rank for competitive terms
- Planning a content marketing initiative and want to maximize organic reach
- Recovering from a link penalty or cleaning up a toxic backlink profile
- Entering a new market where competitors have established link advantages

## Context Gathering
Before starting, check:
- What is the site's current Domain Rating or Domain Authority compared to competitors?
- What does the existing backlink profile look like (anchor text distribution, referring domain quality)?
- What content assets already exist that could attract links with proper promotion?
- What is the team's capacity for content creation and outreach execution?

## Core Rules

1. **Create link-worthy content first.** Original research, comprehensive guides, free tools, and data visualizations naturally attract links. The best link building strategy is creating something genuinely worth linking to because it fills a gap in existing coverage.
2. **Prioritize relevance over authority.** A link from a niche-relevant site with moderate authority often carries more ranking power than a link from a high-authority site in an unrelated field. Relevance signals topical expertise to search engines.
3. **Use targeted outreach.** Identify sites that link to similar content and pitch your superior resource. Personalize every outreach email by referencing specific content on their site and explaining the value for their readers. Personalized outreach converts at 5-15x the rate of templates.
4. **Pursue digital PR.** Create newsworthy content such as original studies, surveys, and expert commentary, then pitch to journalists. HARO, Qwoted, and direct journalist relationships are scalable link sources that also build brand credibility.
5. **Monitor and disavow toxic links.** Regularly audit your backlink profile for spammy or manipulative links. Use Google's disavow tool for links you cannot get removed that may trigger algorithmic penalties or suppress rankings.
6. **Diversify link types and sources.** Build a mix of editorial links, resource page links, guest contributions, digital PR mentions, and community-earned links. Over-reliance on any single tactic creates a fragile and pattern-detectable profile.
7. **Leverage broken link building.** Find broken links on relevant sites that point to content similar to yours. Notify the webmaster and suggest your resource as a replacement, providing genuine value while earning a link.
8. **Build relationships, not just links.** Invest in genuine relationships with editors, bloggers, and industry peers. Long-term relationships yield repeat link opportunities and referrals that cold outreach cannot replicate.
9. **Track competitor link acquisition.** Monitor where competitors earn new links using tools like Ahrefs or Moz. Competitor backlink analysis reveals linkable content formats, responsive publications, and outreach-friendly editors in your niche.
10. **Measure link quality, not just quantity.** Evaluate links by referring domain relevance, authority, traffic, and editorial context. Ten links from relevant, trafficked sites outperform one hundred links from low-quality directories.

## Output Format
Deliver a link building roadmap with target site lists organized by tier, personalized outreach templates, content assets to create for link attraction, a timeline with monthly link velocity targets, tracking metrics, and a backlink audit of the current profile. Include an anchor text strategy and disavow recommendations if applicable.

## Examples

### Example 1: B2B SaaS Link Building Campaign
**Prompt:** "Build a link strategy for our HR software company targeting 'employee engagement' keywords."
Create a data-driven industry report on employee engagement trends using proprietary customer data. Identify 50 HR publications, blogs, and resource pages that link to similar research. Execute personalized outreach offering exclusive data access and expert commentary. Supplement with guest contributions to top HR industry publications targeting the topic cluster.

## Advanced Techniques
- **Skyscraper 2.0 technique** — Find content that has earned many links, create a significantly better version, then reach out to everyone linking to the inferior original with your improved resource.
- **Data-driven digital PR** — Analyze proprietary data to produce newsworthy statistics that journalists can cite, creating a renewable source of high-authority editorial links.
- **Strategic guest posting** — Contribute genuinely valuable content to publications where your target audience reads, focusing on building author authority rather than just acquiring a backlink.
- **HARO automation** — Set up filtered HARO alerts for relevant queries and maintain a library of pre-written expert quotes that can be customized quickly, enabling rapid response to journalist requests.

## Common Mistakes
- Buying links or participating in link schemes, which violates Google guidelines and risks severe penalties that can take months to recover from
- Mass outreach with generic templates, resulting in low response rates, spam complaints, and brand reputation damage
- Ignoring link relevance in pursuit of high domain authority numbers, leading to an unnatural profile that does not move rankings
- Neglecting anchor text diversity by over-optimizing exact-match anchors, which triggers algorithmic penalties
- Treating link building as a separate activity from content strategy instead of integrating them into a unified organic growth program
` },
  { id: 'local-seo', name: 'Local SEO Optimization', category: 'marketing', description: 'Optimize for local search results to drive foot traffic, phone calls, and local customer acquisition.', tags: ['local-seo', 'google-business', 'maps', 'local'], downloads: 3450, badge: '', date: '2026-01-18', content: `---
name: Local SEO Optimization
trigger: When asked to optimize for local search or improve local visibility
version: 1.0.0
---

# Local SEO Optimization

## Purpose
Improve visibility in local search results, Google Maps, and the local pack to drive foot traffic, phone calls, and local customer acquisition. For businesses serving a geographic area, local SEO is often the highest-ROI marketing channel available because it captures high-intent searchers at the moment they need a local solution. Dominating local search creates a durable competitive advantage that is difficult for new entrants to displace.

## When to Trigger
- A local business needs more foot traffic, calls, or direction requests
- Opening a new location and need to establish local search presence quickly
- Google Business Profile performance has plateaued or declined
- Competing against local businesses that dominate the map pack

## Context Gathering
Before starting, check:
- Is the Google Business Profile claimed, verified, and currently managed?
- How many locations need optimization, and do they share a brand or operate independently?
- What is the current review count and average rating compared to local competitors?
- Are there existing citation inconsistencies or duplicate GBP listings?

## Core Rules

1. **Claim and optimize Google Business Profile.** Complete every field: primary and secondary categories, hours, photos (interior, exterior, team, products), services, products, Q&A, and posts. A fully optimized GBP is the single most important local ranking factor and controls how you appear in Maps.
2. **Build consistent NAP citations.** Name, Address, and Phone number must be identical across every directory, website, and social profile. Inconsistencies confuse search engines and reduce ranking confidence, so audit and correct discrepancies across all platforms.
3. **Earn Google reviews systematically.** Create a review generation process with post-service email or text containing a direct link to the Google review form. Respond to every review, positive and negative, within 48 hours because response rate and recency are ranking signals.
4. **Create location-specific content.** Build individual pages for each service area with unique content including local landmarks, customer stories, and area-specific details. Generic pages with only the city name swapped are seen as thin content by Google.
5. **Optimize for "near me" and voice search.** Include natural language phrases, question-based content, and mobile-optimized pages. Voice search queries are typically conversational and local, and they increasingly drive discovery for service businesses.
6. **Build local backlinks.** Earn links from local newspapers, chamber of commerce, local business associations, sponsorships, and community event pages. Local links signal geographic relevance that national backlinks cannot provide.
7. **Post regularly to Google Business Profile.** Weekly GBP posts with offers, events, or updates signal an active business and provide fresh content that can influence local rankings. Treat your GBP like a social media profile.
8. **Optimize for Google Maps categories.** Choose the most specific primary category available and add all relevant secondary categories. Category selection directly impacts which searches trigger your listing in the map pack.
9. **Manage and respond to Q&A proactively.** Seed your GBP Q&A section with common customer questions and answers before others do. Unanswered questions or inaccurate answers from random users damage conversion.
10. **Track local ranking with geo-grid tools.** Standard rank trackers do not capture local ranking variation by neighborhood. Use geo-grid tools to see how rankings change across the service area and identify weak zones.

## Output Format
Deliver a local SEO audit with GBP optimization checklist, citation audit and cleanup plan, review generation strategy with templates, content plan for location pages, local link building opportunities, GBP posting calendar, and geo-grid ranking analysis. Include competitor comparison for the local pack.

## Examples

### Example 1: Multi-Location Dental Practice
**Prompt:** "Optimize local SEO for our 5 dental office locations across the metro area."
Audit each GBP listing for completeness and consistency, ensure NAP is identical across 40+ directory sites per location, create unique location pages with neighborhood-specific content and patient testimonials, and implement a review generation workflow triggered after each appointment. Set up geo-grid tracking to monitor map pack rankings across each service area.

## Advanced Techniques
- **GBP category stacking** — Add all legitimately relevant secondary categories to expand the range of searches that trigger your listing, then monitor which categories drive the most impressions.
- **Local schema markup** — Implement LocalBusiness schema with geo-coordinates, service areas, and aggregate review ratings to strengthen the connection between your website and GBP listing.
- **Review velocity optimization** — Time review requests to coincide with positive customer moments (successful procedure, project completion) to maximize both response rate and sentiment quality.
- **Hyperlocal content strategy** — Create content targeting neighborhood-level keywords and topics that larger competitors overlook, building relevance for the most specific local searches.

## Common Mistakes
- Fake reviews or review gating, which violates Google policies and risks listing suspension
- Duplicate location pages with only the city name swapped, treated as thin content that can suppress all location pages
- Ignoring negative reviews instead of responding professionally, which damages both conversion rate and ranking signals
- Neglecting GBP post activity and Q&A management, leaving the listing stale compared to active competitors
- Using a virtual office or PO box address for GBP when the business does not serve customers at that location, violating guidelines
` },
  { id: 'google-ads', name: 'Google Ads Management', category: 'marketing', description: 'Create and optimize Google Ads campaigns that maximize ROAS through strategic bidding, targeting, and ad copy.', tags: ['ppc', 'google-ads', 'sem', 'paid-search'], downloads: 6780, badge: 'popular', date: '2026-01-20', content: `---
name: Google Ads Management
trigger: When asked to create, manage, or optimize Google Ads campaigns
version: 1.0.0
---

# Google Ads Management

## Purpose
Run Google Ads campaigns that generate positive return on ad spend through precise keyword targeting, compelling ad copy, and continuous optimization. Every dollar should be traceable to measurable business outcomes, and the account structure should enable granular control over budgets and bids. Effective Google Ads management treats the platform as a direct-response system where data quality and systematic testing drive compounding performance improvements.

## When to Trigger
- Launching paid search campaigns for a new product, service, or market
- Optimizing underperforming Google Ads accounts with poor ROAS
- Scaling proven campaigns while maintaining or improving efficiency
- Transitioning from manual bidding to automated bidding strategies

## Context Gathering
Before starting, check:
- What is the monthly budget and target cost-per-acquisition or ROAS goal?
- Is conversion tracking properly set up with accurate value assignment?
- What does the current account structure look like (campaigns, ad groups, keywords)?
- What is the competitive landscape for target keywords (auction insights, competitor ads)?

## Core Rules

1. **Structure campaigns by intent and budget.** Separate brand, competitor, and non-brand campaigns. Group ad groups by tight keyword themes with 10-20 keywords maximum per group. Structure determines optimization ability because budget and bid controls operate at the campaign level.
2. **Write ads that match search intent.** Include the primary keyword in the headline, state the unique value proposition, and use a specific CTA. Ad relevance directly affects Quality Score and cost-per-click, making ad copy a lever for both performance and efficiency.
3. **Use negative keywords aggressively.** Review search term reports weekly and add irrelevant queries as negatives at both campaign and account levels. Negative keywords prevent wasted spend on terms that will never convert and improve Quality Score.
4. **Optimize landing pages for Quality Score.** The landing page must match the ad's promise, load in under 3 seconds, and have a clear conversion path. Quality Score affects ad position and cost, making landing page optimization one of the highest-leverage activities.
5. **Bid based on conversion value, not clicks.** Use target ROAS or target CPA bidding once you have 30+ conversions per month. Manual bidding makes sense only during the learning phase or for very low-volume campaigns.
6. **Implement comprehensive conversion tracking.** Track all valuable actions including purchases, form submissions, phone calls, and chat initiations. Assign accurate conversion values to enable value-based bidding. Without complete tracking, the algorithm optimizes on incomplete data.
7. **Use ad extensions exhaustively.** Sitelinks, callouts, structured snippets, call extensions, location extensions, and price extensions increase ad real estate and click-through rate. Extensions are free to add and directly improve Quality Score.
8. **Test ad copy continuously.** Run at least 3 responsive search ad variants per ad group. Pin critical messages to headline 1 when needed, but allow Google's machine learning to optimize combinations. Replace underperformers monthly.
9. **Segment performance analysis.** Review data by device, location, time of day, audience, and search term. Apply bid adjustments to high and low performing segments rather than making account-wide changes that obscure segment-level opportunities.
10. **Audit search partner and display expansion.** Search Partners and Display Network expansion are enabled by default and often underperform. Review their contribution separately and disable if they degrade overall ROAS.

## Output Format
Deliver a campaign structure document with campaign and ad group hierarchy, keyword lists with match types, ad copy variants for each ad group, negative keyword lists, bid strategy recommendations with required conversion volume, extension setup, conversion tracking implementation plan, and a weekly optimization checklist.

## Examples

### Example 1: B2B SaaS Lead Generation
**Prompt:** "Set up Google Ads for our project management tool targeting mid-market companies."
Structure three campaigns: brand terms (exact match, lowest CPA), competitor terms (modified broad, comparison landing pages), and non-brand terms (phrase and exact match, feature-specific ad groups). Create ad groups around themes like "project management for teams," "task tracking software," and "team collaboration tool." Build dedicated landing pages for each ad group theme with messaging matching the search intent.

## Advanced Techniques
- **Auction insights competitive analysis** — Monitor impression share, overlap rate, and outranking share against top competitors to inform bid strategy and identify competitive pressure changes.
- **Customer match audience layering** — Upload CRM lists to create customer match audiences, then layer them as observation audiences on search campaigns to bid more aggressively for known prospects.
- **Offline conversion import** — Import CRM-tracked conversions (closed deals, qualified opportunities) back into Google Ads to optimize bidding toward revenue rather than just form submissions.
- **Scripts for automated monitoring** — Deploy Google Ads scripts to automatically pause keywords exceeding CPA thresholds, flag landing page errors, and alert on budget pacing anomalies.

## Common Mistakes
- Broad match keywords without sufficient negative keyword coverage, causing budget to drain on irrelevant searches
- Sending all traffic to the homepage instead of dedicated landing pages matched to ad group themes
- Optimizing for clicks or impressions instead of conversions, which maximizes spend without driving business outcomes
- Making too many changes during the algorithm's learning phase, which resets optimization progress and delays smart bidding effectiveness
- Ignoring search term reports for weeks, allowing wasted spend to accumulate on irrelevant queries
` },
  { id: 'facebook-meta-ads', name: 'Facebook/Meta Ads', category: 'marketing', description: 'Design and optimize Meta advertising campaigns across Facebook and Instagram for maximum ROAS.', tags: ['facebook', 'meta', 'paid-social', 'advertising'], downloads: 5920, badge: 'popular', date: '2026-01-22', content: `---
name: Facebook/Meta Ads
trigger: When asked to create or optimize Facebook or Instagram ad campaigns
version: 1.0.0
---

# Facebook/Meta Ads

## Purpose
Create Meta ad campaigns that reach the right audiences with compelling creative and convert efficiently across Facebook and Instagram placements. Mastering the platform's auction dynamics, creative requirements, and measurement infrastructure is essential to maximize return on ad spend. Meta's advantage lies in its ability to find high-intent users at scale when fed quality creative and conversion data.

## When to Trigger
- Launching paid social campaigns on Facebook or Instagram for the first time
- Optimizing existing Meta ad campaigns that are not meeting ROAS targets
- Scaling ad spend while maintaining or improving cost-per-acquisition
- Setting up conversion tracking infrastructure including pixel and Conversions API

## Context Gathering
Before starting, check:
- Is the Meta Pixel installed correctly and firing on all key conversion events?
- What is the monthly ad budget and target CPA or ROAS goal?
- What creative assets are available (video, images, UGC, testimonials)?
- Is the Conversions API (CAPI) configured for server-side event tracking?

## Core Rules

1. **Structure campaigns using the CBO framework.** Campaign Budget Optimization distributes budget to top-performing ad sets automatically. Create one campaign per objective, with 3-5 ad sets testing different audiences, allowing the algorithm to find the most efficient delivery.
2. **Lead with creative, not targeting.** Meta's algorithm is increasingly effective at finding the right people when given great creative. Invest 70% of optimization time on ad creative and 30% on audience and bidding because creative quality is now the primary performance lever.
3. **Test creative systematically.** Run 3-5 ad variants per ad set testing different hooks, formats (video, carousel, static, UGC), and value propositions. Kill losers after 1,000 impressions, scale winners, and maintain a fresh creative pipeline to combat fatigue.
4. **Use the Conversions API alongside the pixel.** Browser tracking is increasingly limited by privacy changes. Server-side event tracking via CAPI ensures accurate attribution and provides the algorithm with better optimization data for smarter delivery.
5. **Retarget with content, not just offers.** Retargeting audiences who visited but did not convert should see testimonials, case studies, and objection-handling content rather than just discount codes. Content-based retargeting builds trust that leads to higher-quality conversions.
6. **Leverage Advantage+ Shopping Campaigns for e-commerce.** Meta's Advantage+ campaigns use machine learning to automate audience targeting and creative optimization. For e-commerce with a product catalog, Advantage+ often outperforms manual campaign structures.
7. **Segment audiences by funnel stage.** Separate cold prospecting (interest-based and lookalike), warm retargeting (website visitors, engagers), and hot retargeting (cart abandoners, past purchasers). Each stage requires different creative messaging and bid strategies.
8. **Optimize for the right conversion event.** Choose the conversion event that is most meaningful to your business (purchase, lead, initiated checkout). If your event volume is too low for optimization (under 50 per week), optimize for an event higher in the funnel.
9. **Monitor ad frequency closely.** Track frequency by ad set and replace creatives when frequency exceeds 3.0 for cold audiences or 5.0 for retargeting. High frequency causes ad fatigue, increases costs, and can generate negative brand sentiment.
10. **Use UTM parameters and external analytics.** Do not rely solely on Meta's reported conversions. Use UTM-tagged links and Google Analytics or your analytics platform to cross-validate performance and understand the true contribution of Meta campaigns.

## Output Format
Deliver a campaign structure document with CBO setup, audience definitions for each funnel stage, creative briefs per ad variant with hook scripts and format specifications, budget allocation by campaign, pixel and CAPI setup checklist, testing timeline, and a creative refresh schedule.

## Examples

### Example 1: DTC E-commerce Product Launch
**Prompt:** "Launch Meta ads for our new sustainable skincare line targeting women 25-45."
Set up an Advantage+ Shopping Campaign with the product catalog alongside a manual prospecting campaign using interest stacking (sustainability, clean beauty, skincare enthusiasts). Create 5 video variants: founder story, before/after UGC, ingredient spotlight, customer testimonial, and unboxing. Launch with broad targeting and let the algorithm optimize delivery based on purchase event data.

## Advanced Techniques
- **Creative testing framework** — Isolate variables by testing one element at a time: hook (first 3 seconds), body (messaging angle), and CTA. This reveals which creative components drive performance rather than testing entire ads as monolithic units.
- **Value-based lookalike audiences** — Build lookalike audiences from your highest-LTV customers rather than all customers, training the algorithm to find prospects who resemble your best buyers.
- **Dynamic Creative Optimization (DCO)** — Supply multiple headlines, images, descriptions, and CTAs in a single ad, letting Meta's algorithm assemble the best combination for each impression.
- **Incrementality testing with holdout groups** — Run conversion lift studies using Meta's built-in tools to measure the true incremental impact of campaigns beyond what would have happened organically.

## Common Mistakes
- Audience overlap between ad sets causing self-competition that drives up costs and confuses the algorithm
- Changing ads during the learning phase (first 50 conversions per ad set) which resets optimization and wastes budget
- Using only one ad format without testing alternatives, missing the creative formats that resonate with different audience segments
- Over-relying on Meta's attribution window without cross-validating with server-side analytics
- Neglecting creative refresh schedules until performance degrades significantly from ad fatigue
` },
  { id: 'linkedin-ads', name: 'LinkedIn Advertising', category: 'marketing', description: 'Run LinkedIn ad campaigns that reach B2B decision-makers with precise professional targeting.', tags: ['linkedin', 'b2b', 'paid-social', 'advertising'], downloads: 3640, badge: '', date: '2026-01-25', content: `---
name: LinkedIn Advertising
trigger: When asked to create or optimize LinkedIn ad campaigns
version: 1.0.0
---

# LinkedIn Advertising

## Purpose
Leverage LinkedIn's unique professional targeting to reach B2B decision-makers with high-value offers at the exact moment they are in a professional mindset. LinkedIn's higher CPCs are justified when targeting precision reduces waste and reaches buyers directly, making it the most efficient platform for high-ACV B2B products. The platform excels at account-based marketing and pipeline generation for enterprise sales cycles.

## When to Trigger
- Running B2B lead generation campaigns targeting specific job roles or company types
- Supporting an account-based marketing strategy with targeted awareness and lead gen
- Promoting thought leadership content to establish executive authority in a niche
- Launching a new B2B product and need to reach decision-makers at target accounts

## Context Gathering
Before starting, check:
- What is the ideal customer profile (job function, seniority, company size, industry)?
- What is the average deal size and acceptable cost-per-lead for this product?
- Is the LinkedIn Insight Tag installed on the website for retargeting and conversion tracking?
- What content assets are available for lead magnets (reports, templates, tools, webinars)?

## Core Rules

1. **Target by job function and seniority, not just title.** Titles vary across companies but job functions are consistent. Layer function + seniority + company size for precise B2B audience building that reaches the right decision-makers regardless of title conventions.
2. **Lead with value-first content.** LinkedIn users are not shopping — they are networking and learning. Lead gen forms offering useful content such as reports, templates, and tools convert 3-5x better than direct product pitches because they exchange value before asking for commitment.
3. **Use Sponsored Content for top-of-funnel.** Single image and video ads in the feed build awareness with professional audiences. Save Message Ads for warm audiences who already know your brand because cold InMail has high unsubscribe rates and can damage brand perception.
4. **Keep ad copy concise and professional.** LinkedIn audiences respond to clear business value, not hype or emotional triggers. State the problem, the solution, and the proof in professional language. Introductory text should be under 150 characters to avoid truncation on mobile.
5. **Leverage Matched Audiences for retargeting.** Upload customer lists, retarget website visitors, and create lookalikes from your best customers. Matched Audiences reduce CPL significantly compared to cold targeting and allow personalized messaging based on prior engagement.
6. **Use Lead Gen Forms for maximum conversion.** LinkedIn's native Lead Gen Forms pre-populate with profile data, dramatically reducing friction compared to landing page forms. Test Lead Gen Forms against website conversion and compare lead quality, not just volume.
7. **Implement account-based targeting.** Upload target account lists and layer them with job function targeting to reach specific people at specific companies. ABM campaigns on LinkedIn deliver the most precise B2B targeting available on any advertising platform.
8. **Optimize for pipeline, not just leads.** Integrate LinkedIn conversion tracking with your CRM to measure which campaigns generate opportunities and revenue. Optimize toward downstream metrics rather than CPL alone, as cheap leads that never convert waste more budget.
9. **Test Document Ads for engagement.** Document Ads (carousel-style content in the feed) allow users to preview content without leaving LinkedIn, generating high engagement rates and quality leads who have already consumed your message before submitting a form.
10. **Budget for LinkedIn's premium pricing.** Expect CPCs of $5-15 and CPLs of $50-200 depending on targeting specificity. Budget recommendations should account for these costs and justify them against deal size and pipeline value.

## Output Format
Deliver a campaign plan with objectives, audience targeting criteria with estimated audience size, ad format recommendations by funnel stage, creative briefs with copy and imagery specifications, budget recommendation with expected CPL and CPO ranges, Lead Gen Form fields, and an A/B test plan covering audiences, creative, and ad formats.

## Examples

### Example 1: Enterprise SaaS Lead Generation
**Prompt:** "Generate qualified leads for our cybersecurity platform targeting CISOs at enterprise companies."
Target job function: Information Technology + seniority: VP and C-Suite + company size: 1,000+ employees + industry: Financial Services, Healthcare, Technology. Create a Sponsored Content campaign promoting a gated industry threat report with a Lead Gen Form. Retarget report downloaders with a case study ad driving to a demo booking page. Layer an ABM campaign targeting the top 500 accounts with personalized messaging.

## Advanced Techniques
- **Engagement retargeting funnels** — Build sequential retargeting audiences based on ad engagement (video viewers, Lead Gen Form openers who did not submit, company page visitors) to create a multi-touch nurture on-platform.
- **Company page content amplification** — Boost high-performing organic posts from executives' profiles as Thought Leader Ads to combine personal authority with paid reach.
- **Revenue attribution with CRM sync** — Connect LinkedIn Campaign Manager to your CRM via HubSpot or Salesforce integration to track influenced pipeline and closed revenue per campaign.
- **Predictive audience expansion** — Use LinkedIn's predictive audiences built from conversion data rather than demographic lookalikes for more accurate targeting of prospects likely to convert.

## Common Mistakes
- Targeting audiences under 50,000 members, which limits delivery and drives up costs due to restricted auction competition
- Using the same creative for LinkedIn and Facebook without adapting tone and format to LinkedIn's professional context
- Ignoring LinkedIn's audience expansion feature, which is enabled by default and can dilute targeting precision if not explicitly opted out
- Measuring success by CPL alone without tracking lead-to-opportunity conversion rates, which often reveals that cheaper leads are lower quality
- Over-targeting with too many layered criteria, creating audiences so small they cannot deliver efficiently
` },
  { id: 'tiktok-ads', name: 'TikTok Advertising', category: 'marketing', description: 'Create native-feeling TikTok ad campaigns that blend into the feed and drive performance at scale.', tags: ['tiktok', 'video', 'paid-social', 'gen-z'], downloads: 4230, badge: 'new', date: '2026-03-10', content: `---
name: TikTok Advertising
trigger: When asked to create or optimize TikTok ad campaigns
version: 1.0.0
---

# TikTok Advertising

## Purpose
Run TikTok ad campaigns that feel native to the platform, drive engagement, and convert at scale by embracing authenticity and entertainment over polish. TikTok rewards content that blends seamlessly into the For You Page — ads that look like ads underperform dramatically. The platform's unique algorithm and younger demographic demand a fundamentally different creative approach than any other advertising channel.

## When to Trigger
- Launching paid campaigns on TikTok for the first time and need platform-specific strategy
- Scaling TikTok ad spend beyond initial testing phases
- Adapting existing paid social creative for TikTok's native format and audience expectations
- Targeting Gen Z or millennial audiences where TikTok is a primary discovery platform

## Context Gathering
Before starting, check:
- Is the TikTok Pixel installed and tracking conversion events correctly?
- What is the target demographic and how does it align with TikTok's user base?
- Are there existing organic TikTok posts or UGC that could be amplified as Spark Ads?
- What is the creative production capacity for generating 5-10 new variants per week?

## Core Rules

1. **Make TikToks, not ads.** The best-performing TikTok ads are indistinguishable from organic content. Use native editing styles, trending sounds, real people on camera, and vertical 9:16 format because the algorithm and users both penalize content that feels corporate or produced.
2. **Hook in the first 2 seconds.** TikTok's scroll speed is faster than any other platform. Open with movement, text overlay, or a provocative question. If the first frame does not stop the thumb, the rest of the creative is irrelevant regardless of quality.
3. **Use Spark Ads to amplify organic wins.** Boost organic posts that already have engagement rather than creating new ads from scratch. Spark Ads maintain the social proof of the original post and consistently outperform standard In-Feed ads on both CTR and conversion.
4. **Test volume over perfection.** TikTok creative fatigue is faster than other platforms with typical creative lifespan of 7-14 days. Plan to produce 5-10 new creatives per week. Low-fi, authentic content often outperforms polished production.
5. **Leverage TikTok-specific targeting.** Interest-based and behavioral targeting on TikTok differs fundamentally from Meta. Use TikTok Creative Center to research trending content in your vertical and align ad creative to current trends for maximum relevance.
6. **Structure hooks as curiosity gaps.** The most effective TikTok hooks create an information gap that can only be resolved by watching the full video. Phrases like "I can't believe this worked" or "Stop scrolling if you..." consistently drive completion rates.
7. **Use creator partnerships for ad content.** TikTok creators understand the platform's culture better than most brands. Whitelist creator content as ads or use TikTok Creator Marketplace to commission native-feeling content at scale.
8. **Optimize for TikTok's auction.** TikTok's algorithm rewards engagement velocity. Ads that generate early likes, comments, and shares receive more favorable CPMs. Design content that invites interaction, not just passive viewing.
9. **Implement multiple conversion events.** Set up ViewContent, AddToCart, InitiateCheckout, and CompletePayment events. If purchase volume is too low for optimization, optimize for an upper-funnel event and retarget converters separately.
10. **Monitor comments and engage actively.** TikTok's algorithm weighs comment activity heavily in distribution decisions. Respond to comments on ads with pinned responses, follow-up videos, and community engagement to extend ad reach organically.

## Output Format
Deliver a campaign structure with audience targeting by funnel stage, creative briefs for 5+ ad variants with specific hook scripts and shot lists, trending sound recommendations, creator partnership criteria, budget allocation by campaign objective, testing rotation schedule, and a weekly creative refresh workflow.

## Examples

### Example 1: DTC Beauty Brand Campaign
**Prompt:** "Launch TikTok ads for our new serum targeting women 18-30 who follow skincare trends."
Create 8 ad variants: 3 UGC-style before/after videos, 2 GRWM (Get Ready With Me) integrations, 1 "dermatologist reacts" format, 1 ingredient breakdown with text overlay, and 1 duet-style comparison. Use Spark Ads to boost the top organic post. Hook each video within 1.5 seconds using a curiosity-driven opening. Test broad interest targeting against skincare-specific behavioral targeting.

## Advanced Techniques
- **TikTok Creative Center mining** — Analyze top-performing ads in your vertical from the Creative Center to reverse-engineer winning hooks, formats, and messaging patterns before creating new content.
- **Comment-driven iteration** — Monitor ad comments to identify common questions, objections, and requests, then create follow-up content that addresses them directly, turning comments into a creative feedback loop.
- **Sound-first creative development** — Start creative development from trending sounds rather than scripted messaging, building the visual narrative around audio that already has algorithmic momentum.
- **Hashtag challenge amplification** — Create branded hashtag challenges with paid amplification to generate massive user participation and UGC that can be repurposed as future ad content.

## Common Mistakes
- Repurposing Instagram Reels directly without adapting to TikTok's distinct style, pacing, and cultural references
- Over-produced ads with obvious branding in the first 3 seconds, which signals "advertisement" and triggers immediate scrolling
- Ignoring the comments section, where active engagement drives algorithmic distribution and provides a secondary conversion touchpoint
- Using static images or carousel formats that do not leverage TikTok's video-first algorithm and user expectations
- Applying Meta's campaign structure and testing methodology without adapting to TikTok's different learning phase requirements and creative lifecycle
` },
  { id: 'retargeting', name: 'Retargeting Campaigns', category: 'marketing', description: 'Build retargeting campaigns that bring back interested visitors with the right message at the right time.', tags: ['retargeting', 'remarketing', 'conversion', 'display'], downloads: 3980, badge: '', date: '2026-01-28', content: `---
name: Retargeting Campaigns
trigger: When asked to set up or optimize retargeting campaigns
version: 1.0.0
---

# Retargeting Campaigns

## Purpose
Design retargeting campaigns that convert warm audiences who have already shown interest but did not complete the desired action, using segmented messaging that matches their level of engagement. Retargeting bridges the gap between initial interest and final conversion by keeping your brand present during the consideration phase. When executed properly, retargeting delivers the highest ROAS of any paid channel because you are reaching people who already know you.

## When to Trigger
- Setting up retargeting infrastructure for a site that currently has none
- Improving conversion rates from existing website traffic without increasing ad spend
- Reducing cart abandonment rates for e-commerce stores
- Building multi-touch advertising funnels that nurture prospects to conversion

## Context Gathering
Before starting, check:
- What tracking pixels and audience pools are currently in place (Meta, Google, LinkedIn)?
- What is the average consideration period between first visit and conversion?
- What is the current conversion rate by traffic source and landing page?
- What creative assets are available for different retargeting segments (testimonials, case studies, offers)?

## Core Rules

1. **Segment by behavior depth.** Homepage visitors, product page viewers, cart abandoners, and pricing page visitors all need different messages. The deeper the engagement, the more specific and direct the retargeting should be because behavior depth reveals intent level.
2. **Set frequency caps.** Limit impressions to 3-5 per user per day across all retargeting channels. Excessive frequency annoys potential customers, wastes budget on users who have decided not to convert, and creates negative brand associations.
3. **Use sequential messaging.** Day 1-3: reinforce the value proposition. Day 4-7: add social proof and testimonials. Day 8-14: introduce urgency or an incentive. Day 15+: move to brand awareness only. This progression matches the natural decision-making arc.
4. **Exclude converters immediately.** The moment someone converts, remove them from retargeting audiences using burn pixels. Nothing damages brand perception faster than repeatedly advertising a product someone just purchased.
5. **Cross-channel but not overwhelming.** Coordinate retargeting across display, social, and email so the user sees a cohesive story rather than the same banner 50 times on different platforms. Unified frequency management prevents cross-channel bombardment.
6. **Match creative to abandonment reason.** Cart abandoners may need shipping cost reassurance or price guarantees. Pricing page visitors may need ROI proof or competitive comparisons. Generic retargeting ignores the specific objection that caused the drop-off.
7. **Set audience window lengths strategically.** Short windows (1-7 days) for high-intent actions like cart abandonment. Longer windows (14-30 days) for early-funnel visitors. Windows beyond 30 days should use brand awareness messaging only.
8. **Test dynamic vs. static retargeting.** For e-commerce, dynamic retargeting showing the exact products viewed typically outperforms static ads. For B2B, personalized messaging by page category often works better than dynamic product feeds.
9. **Layer retargeting with email remarketing.** Coordinate ad retargeting with triggered email sequences for subscribers who abandon. The combination of channels reinforces the message while each channel reaches people the other might miss.
10. **Analyze view-through conversions separately.** Retargeting often influences conversions without receiving the last click. Track view-through conversions with a short attribution window (1 day) to understand the true influence of retargeting on your conversion funnel.

## Output Format
Deliver audience segment definitions with pixel event triggers, creative briefs for each segment and messaging stage, frequency cap rules, exclusion lists and burn pixel setup, audience window configurations, cross-channel coordination plan, and a measurement framework distinguishing click-through and view-through attribution.

## Examples

### Example 1: SaaS Free Trial Retargeting
**Prompt:** "Set up retargeting for our project management tool to convert pricing page visitors who did not start a free trial."
Segment into three audiences: pricing page viewers (high intent, show comparison charts and ROI calculator), feature page viewers (medium intent, show customer success stories and specific use case demos), and blog readers (low intent, show educational content and free trial CTA). Use sequential messaging over 14 days with frequency caps of 4 impressions per day. Exclude anyone who starts a trial or schedules a demo.

## Advanced Techniques
- **Predictive audience scoring** — Use machine learning models to score retargeting audiences by predicted conversion probability, then allocate higher bids to high-probability segments and lower bids to long-shot segments.
- **Cross-device retargeting unification** — Use people-based tracking (Meta's cross-device graph, Google's signed-in users) to maintain retargeting continuity as users switch between mobile and desktop.
- **Suppression audience optimization** — Beyond excluding converters, suppress users who have visited your returns/refund page, competitor comparison pages, or shown other negative intent signals to avoid wasting spend.
- **Creative fatigue monitoring** — Set up automated alerts when click-through rates drop by more than 20% from baseline, indicating the audience has seen the creative too many times and a refresh is needed.

## Common Mistakes
- Retargeting everyone the same way regardless of their engagement level, wasting budget on one-size-fits-all messaging
- Running retargeting without frequency caps, creating ad fatigue that turns warm prospects into brand detractors
- Forgetting to burn converted users from audiences, displaying irrelevant ads that damage post-purchase experience
- Using the same retargeting creative for months without refresh, causing click-through rates to crater from repeated exposure
- Neglecting cross-channel frequency coordination, resulting in users seeing your retargeting ads on every website and social platform simultaneously
` },
  { id: 'email-marketing-strategy', name: 'Email Marketing Strategy', category: 'marketing', description: 'Design comprehensive email marketing strategies that drive revenue through segmentation, automation, and optimization.', tags: ['email', 'marketing', 'automation', 'revenue'], downloads: 5470, badge: 'popular', date: '2026-02-01', content: `---
name: Email Marketing Strategy
trigger: When asked to develop an email marketing strategy or improve email performance
version: 1.0.0
---

# Email Marketing Strategy

## Purpose
Build an email marketing program that generates measurable revenue through strategic segmentation, compelling content, and continuous optimization across both automated flows and campaigns. Email consistently delivers the highest ROI of any marketing channel, averaging $36-42 for every $1 spent. A mature email program becomes a predictable revenue engine that compounds in value as the list grows and segmentation deepens.

## When to Trigger
- Building an email marketing program from scratch or overhauling an underperforming one
- Planning the annual email marketing strategy and campaign calendar
- Diagnosing declining email performance metrics (open rates, click rates, revenue per send)
- Evaluating or migrating email service providers and marketing automation platforms

## Context Gathering
Before starting, check:
- What is the current list size, growth rate, and engagement distribution (active vs. dormant)?
- Which automated flows are already running and what revenue do they generate?
- What email service provider is in use and what are its segmentation and automation capabilities?
- Are SPF, DKIM, and DMARC authentication protocols properly configured?

## Core Rules

1. **Segment before you send.** At minimum, segment by engagement level (active, at-risk, dormant), customer lifecycle stage, and purchase history. Segmented campaigns generate 3x more revenue than broadcast sends because relevance drives conversion.
2. **Build core automated flows first.** Welcome series, abandoned cart, post-purchase, and win-back sequences are the four essential flows. These run 24/7 and typically drive 30-50% of total email revenue with minimal ongoing effort.
3. **Optimize for deliverability.** Authenticate with SPF, DKIM, and DMARC. Clean your list quarterly by removing hard bounces and chronically unengaged contacts. Monitor sender reputation scores because emails that land in spam generate zero revenue regardless of content quality.
4. **Test one variable at a time.** Subject lines, send times, content length, CTA placement, and personalization all affect performance. Systematic A/B testing with 10%+ sample sizes produces reliable insights that compound when applied across campaigns.
5. **Balance campaigns with automations.** Campaigns (one-time sends) drive seasonal revenue and engagement. Automations (triggered flows) drive consistent baseline revenue. A healthy program has both working together with clear ownership and cadence.
6. **Personalize beyond the first name.** Use behavioral data (pages viewed, products browsed, content downloaded), purchase history, and lifecycle stage to dynamically personalize content blocks, product recommendations, and offers within emails.
7. **Optimize send frequency by segment.** High-engagement subscribers can receive more frequent sends. Low-engagement subscribers should receive fewer, more targeted emails. Frequency mismanagement is the leading cause of unsubscribes and spam complaints.
8. **Design for mobile first.** Over 60% of email opens happen on mobile devices. Use single-column layouts, large tap targets, short subject lines (under 40 characters), and preview text that complements the subject line.
9. **Track revenue attribution rigorously.** Connect email platform data with e-commerce or CRM revenue tracking. Measure revenue per email, revenue per subscriber, and attributed revenue per flow and campaign to understand true economic contribution.
10. **Implement a sunset policy.** Define criteria for when unengaged subscribers are suppressed from sends. A strict sunset policy protects deliverability, improves engagement metrics, and reduces costs on volume-priced platforms.

## Output Format
Deliver a strategy document with segmentation model and segment definitions, automation flow diagrams for all core sequences, campaign calendar with themes and cadence, KPI targets by segment, testing roadmap with hypothesis priorities, deliverability checklist, and platform configuration recommendations.

## Examples

### Example 1: E-commerce Email Program Overhaul
**Prompt:** "Our email open rates have dropped from 25% to 15% over the past 6 months and revenue per send is declining."
Start with a deliverability audit: verify authentication records, check sender reputation on Google Postmaster, and analyze the engagement distribution of the list. Implement a sunset policy to suppress subscribers who have not opened in 90 days. Rebuild the welcome series with a 5-email sequence. Launch a win-back flow targeting 60-90 day dormant subscribers with a compelling offer before suppressing them.

## Advanced Techniques
- **Predictive send time optimization** — Use machine learning to send each email at the time each individual subscriber is most likely to open, typically improving open rates by 10-20% over batch sends.
- **RFM segmentation** — Segment customers by Recency, Frequency, and Monetary value to create hyper-targeted campaigns for your best customers, at-risk segments, and reactivation targets.
- **Behavioral trigger expansion** — Go beyond standard triggers to build flows based on browse abandonment, price drop alerts, back-in-stock notifications, and milestone celebrations.
- **Deliverability warm-up protocols** — When migrating ESPs or sending from new IPs, implement a structured warm-up plan that gradually increases send volume over 4-6 weeks to establish sender reputation.

## Common Mistakes
- Sending the same email to the entire list regardless of segment, resulting in low engagement rates that damage sender reputation over time
- Neglecting list hygiene until deliverability problems appear, at which point recovery requires weeks of reduced sending and audience rebuilding
- Measuring success by opens alone without tracking click-through rates, conversion rates, and revenue attribution per campaign and flow
- Over-sending to the entire list and then wondering why unsubscribe rates are climbing and inbox placement is declining
- Building complex automation workflows before the foundational four flows (welcome, cart abandonment, post-purchase, win-back) are optimized and generating consistent revenue
` },
  { id: 'drip-campaigns', name: 'Drip Campaign Design', category: 'marketing', description: 'Design automated drip email sequences that nurture leads through each stage of the buying journey.', tags: ['drip', 'automation', 'nurture', 'sequences'], downloads: 3790, badge: '', date: '2026-02-03', content: `---
name: Drip Campaign Design
trigger: When asked to design a drip campaign or email nurture sequence
version: 1.0.0
---

# Drip Campaign Design

## Purpose
Create drip email sequences that deliver the right information at the right time to move prospects through the buying journey at scale. Drip campaigns automate the nurture process that sales teams cannot do manually for every lead, ensuring consistent follow-up that builds trust and guides decision-making. A well-designed drip sequence feels like a helpful conversation rather than a series of marketing emails.

## When to Trigger
- Setting up lead nurture sequences for newly captured leads
- Designing onboarding email flows for new users or customers
- Building educational sequences to warm cold leads for sales handoff
- Creating re-engagement campaigns for dormant subscribers or trial users

## Context Gathering
Before starting, check:
- What is the lead source and what content or action triggered their entry into the sequence?
- What is the typical sales cycle length and decision-making complexity for this product?
- What buyer personas will enter this sequence and do they need different messaging tracks?
- What conversion action should the drip campaign ultimately drive (demo, purchase, upgrade)?

## Core Rules

1. **Map each email to a funnel stage.** Awareness emails educate about the problem. Consideration emails compare solutions. Decision emails provide proof and urgency. Each email should logically follow the previous one to create a coherent narrative arc.
2. **Set timing based on buyer behavior.** B2B drips can space emails 3-5 days apart. B2C can go faster at 1-2 days. Adjust timing based on the complexity of the purchase decision and engagement signals between emails.
3. **Include exit ramps.** If a lead converts mid-sequence, move them to the next appropriate flow immediately. If they disengage, branch them to a re-engagement sequence. No one should receive irrelevant emails that damage their perception of your brand.
4. **Personalize beyond the first name.** Reference the lead source, content they downloaded, pages they visited, or their industry. Dynamic content blocks that change based on lead data dramatically improve engagement and make automated emails feel individually crafted.
5. **End every email with a single CTA.** Drip emails are not newsletters — they have one job per send. One CTA, one next step, one clear action. Multiple CTAs split attention and reduce conversion on all of them.
6. **Write compelling subject lines for each email.** The best drip content is useless if emails are not opened. Test curiosity-driven, benefit-focused, and urgency-based subject lines. Personalized subject lines improve open rates by 20-30%.
7. **Front-load value before asking.** The first 2-3 emails should provide genuine value with no hard sell. Educational content, templates, and insights build reciprocity. Only introduce product-specific messaging after value has been established.
8. **Design for progressive engagement.** Each email should ask for a slightly larger commitment than the last. Start with a blog read, then a resource download, then a webinar registration, then a demo request. Gradual escalation matches natural decision-making.
9. **Include plain-text variants.** Test plain-text emails against HTML designs. In many B2B contexts, plain-text emails from a named sender feel more personal and achieve higher reply rates than branded HTML templates.
10. **Measure and optimize by email position.** Track open rate, click rate, and conversion rate for each email in the sequence. Identify where engagement drops off and optimize or remove weak emails rather than accepting declining performance through the sequence.

## Output Format
Deliver a complete sequence map with email number, trigger or timing condition, subject line, preview text, content summary, CTA with destination URL, exit and branch conditions, and full draft copy for each email. Include segment entry criteria and a testing plan for subject lines and send timing.

## Examples

### Example 1: B2B SaaS Trial Nurture Sequence
**Prompt:** "Design a drip campaign for users who started a free trial of our analytics platform but haven't activated."
Build a 7-email sequence over 14 days. Email 1 (day 0): welcome with quick-start guide and one key feature to try. Email 2 (day 2): case study showing results similar customers achieved. Email 3 (day 4): video walkthrough of the most-used feature. Email 4 (day 7): social proof with customer count and NPS score. Email 5 (day 9): address common objections with FAQ format. Email 6 (day 11): introduce upgrade incentive. Email 7 (day 14): final reminder with urgency. Exit ramp: if user activates at any point, move to the post-activation engagement flow.

## Advanced Techniques
- **Behavioral branching** — Create conditional paths within the drip based on email engagement (opens, clicks) and website behavior (feature usage, pricing page visits) to deliver increasingly personalized sequences.
- **AI-driven send time optimization** — Let machine learning determine the optimal send time for each individual recipient rather than using a fixed schedule, improving open rates by adapting to individual habits.
- **Multi-channel drip integration** — Complement email drips with triggered SMS messages, in-app notifications, and retargeting ads to create a coordinated multi-touch nurture experience.
- **Dynamic content insertion** — Use merge fields that pull in product-specific content, usage data, or industry benchmarks relevant to each recipient, making each email feel custom-written.

## Common Mistakes
- Drip campaigns with no clear end or graduation criteria, leaving leads in limbo or continuing to receive dated content indefinitely
- Sending purely promotional content without providing value first, which trains recipients to ignore your emails and erodes engagement over time
- Identical drip sequences for different buyer personas, missing the opportunity to address persona-specific pain points, language, and objections
- Failing to include exit ramps when leads convert or disengage mid-sequence, resulting in irrelevant emails that damage trust
- Never optimizing the sequence after launch, treating drip campaigns as set-and-forget instead of iterating based on performance data
` },
  { id: 'marketing-automation', name: 'Marketing Automation', category: 'marketing', description: 'Implement marketing automation workflows that scale personalized communication across the customer lifecycle.', tags: ['automation', 'workflows', 'martech', 'scaling'], downloads: 4120, badge: '', date: '2026-02-05', content: `---
name: Marketing Automation
trigger: When asked to set up or optimize marketing automation workflows
version: 1.0.0
---

# Marketing Automation

## Purpose
Design and implement marketing automation workflows that deliver personalized experiences at scale across the entire customer lifecycle. Automation should feel like attentive human communication, not robotic mass messaging, by using behavioral signals to trigger the right message at the right moment. The goal is to build a system where every significant customer action receives an appropriate, timely response without requiring manual intervention.

## When to Trigger
- Implementing a marketing automation platform for the first time
- Expanding automation beyond basic email into multi-channel orchestration
- Auditing and optimizing existing workflows that have stagnated or underperform
- Integrating marketing automation with CRM, product analytics, or customer success tools

## Context Gathering
Before starting, check:
- What marketing automation platform is in use and what are its capabilities and limitations?
- What data sources are available (CRM, product usage, website analytics, support tickets)?
- Which manual marketing processes currently consume the most team time?
- What existing automations are running and what is their performance baseline?

## Core Rules

1. **Start with the highest-impact workflows.** Welcome series, abandoned cart, lead scoring, and post-purchase follow-up deliver the most revenue per hour invested. Build these foundational automations before attempting complex multi-branch workflows.
2. **Use behavioral triggers, not just time-based.** Website visits, email clicks, form submissions, and product usage events are more meaningful triggers than "3 days after signup." Behavior reveals intent in ways that time alone cannot capture.
3. **Design for the exception, not just the happy path.** What happens when a lead fills out a form but does not open the follow-up? What if they visit pricing 5 times without converting? Plan for edge cases because they often represent the highest-value optimization opportunities.
4. **Maintain data hygiene.** Automation is only as good as the data feeding it. Validate email addresses at capture, deduplicate contacts, and sync data between CRM and marketing platform regularly to prevent broken workflows and irrelevant messaging.
5. **Measure by revenue influenced, not emails sent.** Track which automations contribute to pipeline and closed revenue. Optimize for business outcomes rather than activity metrics because high send volumes with low conversion represent waste, not productivity.
6. **Implement proper entry and exit criteria.** Every workflow needs clear rules for who enters, who is excluded, and what triggers exit. Without these guardrails, contacts can receive duplicate messages or get stuck in loops.
7. **Build wait steps and throttling.** Prevent contacts from receiving too many automated messages in a short window by implementing global frequency rules and appropriate wait times between workflow actions.
8. **Version and document all workflows.** Maintain documentation of each workflow's purpose, trigger conditions, branch logic, and exit criteria. Marketing automation becomes unmaintainable when only the original builder understands how workflows function.
9. **Test workflows end-to-end before launch.** Send test contacts through every branch of every workflow. Verify that triggers fire correctly, conditions evaluate properly, and content renders as expected. Broken automations send wrong messages at scale.
10. **Review and prune quarterly.** Audit all active workflows quarterly for relevance, performance, and conflicts. Disable workflows that no longer align with business objectives or that have degraded in performance.

## Output Format
Deliver workflow diagrams with triggers, conditions, actions, and branches for each automation. Include entry and exit criteria, wait times, frequency caps, integration requirements with CRM and data sources, testing checklists, and performance benchmarks for each workflow.

## Examples

### Example 1: Multi-Channel Lead Nurture Automation
**Prompt:** "Build an automation that nurtures enterprise leads from whitepaper download to demo booking."
Design a workflow triggered by whitepaper download. Day 0: send confirmation email with the resource. Day 2: if they visited the pricing page, trigger a sales notification and send a case study email. Day 5: send an invite to a related webinar. Day 8: if they have not booked a demo, send a personalized video from an SDR. Day 12: final CTA with a limited-time consultation offer. Branch exits: book a demo (move to sales follow-up flow), unsubscribe (remove and flag), or complete sequence (add to monthly newsletter).

## Advanced Techniques
- **Lead-to-account matching** — Automatically match new leads to existing accounts in the CRM and trigger account-based workflows when multiple contacts from the same company engage.
- **Engagement velocity scoring** — Score contacts not just on total engagement but on the speed of engagement, identifying rapidly warming leads who should be fast-tracked to sales.
- **Predictive lifecycle automation** — Use machine learning models to predict which contacts are likely to convert or churn, then trigger preemptive workflows based on predictive scores rather than waiting for behavioral triggers.
- **Cross-object workflow triggers** — Build automations that trigger based on CRM object changes (deal stage movement, support ticket resolution, product usage milestones) to create true lifecycle orchestration beyond marketing events.

## Common Mistakes
- Over-automating to the point where prospects feel like a number, losing the personal touch that drives conversion in high-value relationships
- Building complex workflows before the simple foundational ones are working reliably and generating proven returns
- Setting up automations without monitoring performance regularly, allowing broken or underperforming workflows to run unnoticed for months
- Failing to coordinate between overlapping workflows, causing contacts to receive conflicting or redundant messages from different automations
- Treating automation as a replacement for human judgment rather than as a tool that frees humans to focus on high-value interactions
` },
  { id: 'lead-scoring', name: 'Lead Scoring Models', category: 'marketing', description: 'Build lead scoring models that prioritize sales-ready prospects based on fit and engagement signals.', tags: ['lead-scoring', 'sales', 'qualification', 'crm'], downloads: 3240, badge: '', date: '2026-02-07', content: `---
name: Lead Scoring Models
trigger: When asked to create or improve a lead scoring model
version: 1.0.0
---

# Lead Scoring Models

## Purpose
Create lead scoring models that help sales teams focus their limited time on the leads most likely to convert, using a combination of explicit fit data and implicit engagement signals. Scoring separates tire-kickers from buyers by quantifying purchase readiness on a consistent scale. An effective scoring model increases sales productivity, improves conversion rates, and strengthens the sales-marketing relationship by ensuring only qualified leads are passed to revenue teams.

## When to Trigger
- Sales teams complain about lead quality or spend too much time on unqualified leads
- Marketing generates high volume of leads but conversion to opportunity is low
- Implementing or optimizing a marketing automation platform with scoring capabilities
- Aligning sales and marketing on what constitutes a qualified lead

## Context Gathering
Before starting, check:
- What CRM and marketing automation platforms are in use and do they support scoring natively?
- Is there historical data on which lead characteristics and behaviors correlate with closed deals?
- How does the sales team currently qualify leads and what criteria do they value most?
- What is the current lead volume and what percentage currently converts to opportunity?

## Core Rules

1. **Score on two dimensions: fit and engagement.** Fit scoring uses demographic and firmographic data such as company size, industry, and job title. Engagement scoring uses behavioral data like pages visited, emails opened, and content downloaded. Both dimensions are necessary because a perfect-fit lead with no engagement is not ready, and a highly engaged bad-fit lead will not close.
2. **Weight actions by buying intent.** Pricing page visits and demo requests score higher than blog visits. A 10-point scale might give pricing pages 8 points and blog posts 1 point. Map scores to actual conversion data to ensure weights reflect real buying behavior.
3. **Include negative scoring.** Competitor email domains, student addresses, career page visits, and unsubscribes should deduct points. Not every engaged contact is a good lead, and negative scoring prevents bad-fit contacts from accumulating enough points to trigger sales outreach.
4. **Set clear threshold tiers.** Define what constitutes a Marketing Qualified Lead (MQL), Sales Accepted Lead (SAL), and Sales Qualified Lead (SQL). Align these definitions with the sales team through collaborative workshops, not unilateral decisions.
5. **Recalibrate quarterly.** Compare scoring predictions to actual conversion data. If high-scored leads are not converting, the model needs adjustment. Lead scoring is a living system that must evolve with changing buyer behavior and market conditions.
6. **Implement score decay.** Reduce scores over time for contacts who stop engaging. A lead who scored 80 points three months ago but has not interacted since is not as valuable as a lead who scored 60 points this week. Time decay prevents stale leads from clogging the pipeline.
7. **Separate explicit and implicit scores visually.** Report fit score and engagement score separately rather than as a single blended number. This helps sales understand whether a lead is a good fit who needs nurturing or an engaged lead who may not be the right customer.
8. **Validate with closed-loop reporting.** Track MQLs through to closed-won and closed-lost outcomes. Analyze which scoring attributes and thresholds predict actual revenue, then refine the model based on this closed-loop data.
9. **Account for multi-threading.** In B2B, multiple contacts from the same account may engage. Implement account-level scoring that aggregates individual contact scores to identify buying committees forming across an organization.
10. **Document and communicate the model.** Publish the scoring criteria, thresholds, and rationale in a shared document that both sales and marketing reference. Transparency builds trust and ensures everyone understands why leads are prioritized the way they are.

## Output Format
Deliver a scoring matrix with point values for fit criteria and engagement actions, tier definitions with exact threshold numbers (MQL, SAL, SQL), negative scoring rules with deduction values, score decay rules, automation triggers at each threshold, closed-loop reporting setup, and a quarterly review process with calibration criteria.

## Examples

### Example 1: B2B SaaS Lead Scoring Model
**Prompt:** "Create a lead scoring model for our enterprise CRM product targeting mid-market companies."
Build fit scoring: VP+ title (+15), Director (+10), Manager (+5). Company size 100-1000 employees (+10), relevant industry (+8). Build engagement scoring: demo request (+25), pricing page visit (+15), case study download (+10), webinar attendance (+8), blog visit (+2), email open (+1). Negative scoring: competitor domain (-50), student email (-30), careers page visit (-10). Set MQL threshold at 40 points with both fit and engagement minimums.

## Advanced Techniques
- **Predictive lead scoring** — Use machine learning models trained on historical conversion data to generate scoring models that automatically identify non-obvious patterns and update weights without manual recalibration.
- **Intent data integration** — Layer third-party intent data from providers like Bombora or G2 to identify accounts actively researching your product category, adding an intent dimension to traditional fit and engagement scoring.
- **Propensity modeling** — Build models that predict not just conversion probability but expected deal size and sales cycle length, enabling sales teams to prioritize by expected revenue rather than just likelihood to close.
- **Multi-model scoring** — Maintain separate scoring models for different products, segments, or GTM motions rather than forcing one universal model to serve all use cases.

## Common Mistakes
- Scoring models built on assumptions without historical conversion data, resulting in arbitrary weights that do not predict actual buying behavior
- Passing leads to sales without clear threshold criteria, which damages sales-marketing trust and leads to sales ignoring marketing-sourced leads
- Static scoring models that are never updated based on results, causing the model to drift out of alignment with actual buyer behavior over time
- Over-complicating the model with too many scoring attributes before validating that the foundational model works accurately
- Blending fit and engagement into a single score without visibility into which dimension is driving the total, making it impossible to diagnose scoring accuracy
` },
  { id: 'lead-nurturing', name: 'Lead Nurturing Strategy', category: 'marketing', description: 'Develop lead nurturing programs that build trust and guide prospects through long B2B buying cycles.', tags: ['nurturing', 'b2b', 'pipeline', 'trust'], downloads: 2890, badge: '', date: '2026-02-09', content: `---
name: Lead Nurturing Strategy
trigger: When asked to develop a lead nurturing program or strategy
version: 1.0.0
---

# Lead Nurturing Strategy

## Purpose
Design lead nurturing programs that maintain engagement and build trust throughout long buying cycles by delivering relevant content and touchpoints at each stage of the decision process. Most B2B purchases involve 6-10 decision-makers and take 3-12 months, making consistent nurturing essential for staying top of mind. Effective nurturing transforms marketing from a lead generation function into a pipeline acceleration engine that shortens sales cycles and increases close rates.

## When to Trigger
- Building nurture programs for B2B products with long, complex buying cycles
- Leads are stalling between marketing qualification and sales engagement
- Sales reports that leads are "not ready" when handed over from marketing
- Expanding from single-contact nurture to account-based buying committee engagement

## Context Gathering
Before starting, check:
- What is the average sales cycle length and how many stakeholders are typically involved?
- What content assets already exist mapped to each stage of the buyer journey?
- What channels does the target audience engage with beyond email (LinkedIn, events, communities)?
- How are leads currently handed off between marketing and sales, and what is the acceptance rate?

## Core Rules

1. **Map content to the buyer's journey stage.** Awareness stage: educational content about the problem. Consideration stage: comparison guides and case studies. Decision stage: demos, trials, and ROI calculators. Do not skip stages because premature sales pressure drives prospects away.
2. **Nurture the buying committee, not just the lead.** B2B deals involve multiple stakeholders with different concerns. Create content tracks for end users, technical evaluators, and economic buyers. Each needs different messaging that addresses their specific role in the decision.
3. **Mix channels beyond email.** Combine email nurture with retargeting ads, direct mail for high-value accounts, LinkedIn touchpoints, and event invitations. Multi-channel nurturing outperforms email-only by 3x because it reaches prospects in their preferred context.
4. **Use content scoring to gauge readiness.** Track which content types prospects consume. White paper downloads signal research. Pricing page visits signal evaluation. Demo requests signal decision readiness. Content consumption patterns reveal buying stage more accurately than time-based assumptions.
5. **Align sales and marketing handoffs.** Define exactly when marketing passes a lead to sales, what information transfers, and what happens if sales rejects the lead. Misalignment here leaks pipeline and erodes the trust between teams.
6. **Implement stage-based nurture cadence.** Early-stage leads can be nurtured weekly. Mid-stage leads warrant more frequent, targeted touches. Late-stage leads need immediate, personalized engagement. Match communication frequency to buying urgency.
7. **Create re-engagement paths for stalled leads.** Build specific workflows for leads who stop engaging at each stage. A lead who went cold during consideration needs different re-engagement than one who dropped off during awareness.
8. **Personalize by industry and use case.** Generic nurture content underperforms industry-specific messaging by 2-3x. Create content variants and dynamic blocks that speak to the specific challenges and terminology of each target vertical.
9. **Track nurture velocity.** Measure how long leads spend at each stage and the content interactions that correlate with stage advancement. Use this data to optimize the nurture sequence and identify content gaps that are stalling progression.
10. **Enable sales with nurture intelligence.** When a lead graduates to sales, provide the full nurture history including content consumed, pages visited, and engagement timeline. This context allows sales to have informed conversations rather than starting from scratch.

## Output Format
Deliver a nurture strategy with a buyer journey map, content matrix organized by stage and persona, channel mix with specific tactics per channel, scoring triggers for stage advancement, re-engagement paths for stalled leads, sales handoff criteria with information package, and a measurement framework tracking nurture velocity and pipeline influence.

## Examples

### Example 1: Enterprise Software Nurture Program
**Prompt:** "Design a nurture program for our enterprise data analytics platform with a 6-month average sales cycle."
Map a three-track nurture for the buying committee: technical track (architecture docs, security whitepapers, integration guides) for IT evaluators, value track (case studies, ROI calculators, benchmark reports) for business sponsors, and vision track (industry trends, analyst reports, executive briefings) for C-suite decision-makers. Set up LinkedIn retargeting for engaged accounts and direct mail for high-scoring leads. Define MQL handoff at engagement score 50+ with both fit and behavioral qualification.

## Advanced Techniques
- **Account-based nurture orchestration** — Coordinate nurture touches across all known contacts at a target account, ensuring the buying committee receives complementary messaging that builds a unified case for your solution.
- **Predictive stage advancement** — Use machine learning to predict when leads are ready to advance to the next stage based on engagement patterns, enabling proactive outreach rather than reactive follow-up.
- **Sales-marketing co-nurture** — Design workflows where marketing automation and sales outreach alternate in a coordinated sequence, combining scale with personal touch for high-value prospects.
- **Content gap analysis** — Map content consumption data against stage progression to identify where leads stall and what content types would address the specific objections or questions at that stage.

## Common Mistakes
- Sending the same nurture content to all leads regardless of interest, stage, or persona, resulting in irrelevant messaging that accelerates disengagement
- Nurturing indefinitely without qualification criteria or graduation triggers, keeping leads in limbo instead of progressing them toward a decision
- Relying solely on email when multi-channel approaches are available and significantly more effective for complex B2B buying decisions
- Ignoring the buying committee and nurturing only the original lead, failing to influence the other 5-9 stakeholders who will participate in the decision
- Treating nurture as a marketing-only function without coordinating with sales on timing, messaging, and handoff protocols
` },
  { id: 'content-marketing', name: 'Content Marketing Strategy', category: 'marketing', description: 'Build a content marketing strategy that attracts, engages, and converts the target audience through valuable content.', tags: ['content', 'strategy', 'inbound', 'attraction'], downloads: 5830, badge: 'popular', date: '2026-02-11', content: `---
name: Content Marketing Strategy
trigger: When asked to develop a content marketing strategy
version: 1.0.0
---

# Content Marketing Strategy

## Purpose
Create a content marketing strategy that generates qualified leads, builds brand authority, and drives compounding organic growth over time. Content marketing is a long-term investment where each piece of content adds to a growing library that attracts, educates, and converts your target audience. The strategy must be sustainable in production cadence, defensible against competition, and measurable in its contribution to revenue.

## When to Trigger
- Building a content marketing program from scratch for a new brand or product
- Overhauling an existing content strategy that produces volume but not results
- Aligning content creation with SEO strategy, product launches, or market expansion
- Justifying content marketing investment to leadership with a clear measurement framework

## Context Gathering
Before starting, check:
- Who is the target audience and what are their primary pain points, questions, and information sources?
- What content already exists and how is it performing (traffic, leads, pipeline influence)?
- What is the team's content production capacity (writers, designers, video, frequency)?
- What are the primary business goals content needs to support (leads, awareness, SEO, sales enablement)?

## Core Rules

1. **Define the audience before the content.** Create detailed buyer personas based on real customer research. Document their pain points, information sources, buying triggers, and content preferences. Content created without a defined audience is a shot in the dark.
2. **Build topic clusters, not random posts.** Choose 3-5 pillar topics aligned with your product and audience needs. Create comprehensive pillar pages surrounded by related cluster content. This builds topical authority with search engines faster than isolated keyword targeting.
3. **Distribute content actively.** Creation is only 20% of the work. The other 80% is distribution: social sharing, email promotion, community posting, syndication, and paid amplification. A great post nobody sees generates zero business value.
4. **Measure content by pipeline influence.** Track which content pieces generate leads, influence opportunities, and appear in customer journeys. Vanity metrics like pageviews and social shares only matter if they correlate with revenue.
5. **Repurpose everything.** A webinar becomes a blog post, a podcast episode, 10 social posts, an infographic, and an email series. Maximize the value of every content investment by extracting multiple formats from a single core asset.
6. **Create a sustainable editorial cadence.** Publish consistently at a pace the team can maintain indefinitely. Two excellent posts per week beats five mediocre posts that burn out the team within a quarter.
7. **Differentiate through depth or angle.** Avoid creating "me too" content that repeats what already exists. Win by going deeper (more comprehensive), going contrarian (different perspective), or going original (proprietary data, unique experience).
8. **Align content to the full funnel.** Balance top-of-funnel awareness content with mid-funnel consideration content and bottom-funnel conversion content. Most teams over-index on awareness content and under-invest in the content that directly supports sales conversations.
9. **Build a content moat with proprietary data.** Original research, customer benchmarks, and internal data analyses create content that competitors cannot replicate. Proprietary data content earns more backlinks, shares, and citation links.
10. **Audit and update existing content regularly.** Review top-performing content quarterly to keep statistics current, links working, and information accurate. Content decay is real, and maintaining existing winners is often higher ROI than creating new pieces.

## Output Format
Deliver a strategy document with audience personas, topic clusters with pillar and cluster content mapped, editorial calendar with production cadence, distribution playbook by channel, measurement framework connecting content to pipeline, repurposing workflows, and a content audit schedule for existing assets.

## Examples

### Example 1: B2B SaaS Content Strategy
**Prompt:** "Build a content marketing strategy for our HR tech startup targeting VP-level HR leaders."
Define the persona: VP of People at companies with 200-2000 employees, struggling with remote team engagement and retention. Build three topic clusters: employee engagement measurement, remote team culture, and HR technology evaluation. Create quarterly cornerstone research reports with proprietary survey data. Supplement with weekly blog posts, bi-weekly LinkedIn articles from the CEO, and monthly webinars featuring customer stories. Measure by content-influenced pipeline and demo requests attributed to content touchpoints.

## Advanced Techniques
- **Content-led SEO strategy** — Build every content piece around a validated keyword target, ensuring that organic traffic compounds over time and each piece contributes to the topical authority cluster.
- **Programmatic content at scale** — Create templatized content for long-tail variations (city pages, comparison pages, integration pages) that can be produced systematically for high-volume coverage.
- **Content scoring models** — Assign engagement scores to content based on time on page, scroll depth, and conversion events to identify which content types and topics resonate most with high-intent audiences.
- **Sales content feedback loop** — Build a process where sales teams report which content prospects ask for, cite, or find most useful, then feed those insights back into the editorial calendar.

## Common Mistakes
- Creating content without a clear audience or business purpose, resulting in articles that attract traffic but not the right traffic
- Publishing without a distribution plan, leaving high-quality content to languish with minimal readership
- Measuring content marketing solely by traffic without tracking lead generation, pipeline influence, and revenue attribution
- Trying to cover too many topics instead of building deep authority in a focused set of pillar topics
- Abandoning the strategy after 3-6 months because content marketing compounds over time and early results underrepresent long-term value
` },
  { id: 'content-distribution', name: 'Content Distribution', category: 'marketing', description: 'Develop multi-channel content distribution plans that maximize reach and engagement for every piece created.', tags: ['distribution', 'amplification', 'channels', 'reach'], downloads: 3170, badge: '', date: '2026-02-13', content: `---
name: Content Distribution
trigger: When asked to create a content distribution plan or amplify content reach
version: 1.0.0
---

# Content Distribution

## Purpose
Ensure every piece of content reaches its intended audience through strategic multi-channel distribution that maximizes reach and engagement. Great content fails without distribution because organic discovery alone is insufficient in today's oversaturated content landscape. Building a repeatable, systematic distribution process transforms content from a cost center into a compounding asset that generates returns long after publication.

## When to Trigger
- Publishing new content that needs to reach beyond the existing audience
- Building a repeatable distribution system for ongoing content operations
- Auditing why high-quality content is underperforming on traffic and engagement
- Maximizing ROI from expensive content assets like research reports or video series

## Context Gathering
Before starting, check:
- What channels does the target audience actively use for content discovery?
- What is the current distribution workflow and where does content promotion typically stop?
- What is the budget available for paid amplification of top content?
- Which communities, groups, and industry publications accept contributed or syndicated content?

## Core Rules

1. **Apply the 1:5 creation-to-distribution ratio.** For every hour spent creating, spend 5 hours distributing. Share on owned channels, pitch to earned channels, and invest in paid amplification for top content because the best content in the world generates zero value if nobody sees it.
2. **Customize for each channel.** A blog post shared on LinkedIn needs a different hook than the same post shared on Twitter or in an email. Adapt the format, length, and angle for each platform's norms to respect the audience's context and expectations.
3. **Time distribution in waves.** Initial launch on day 1, social reshare with different angle on day 3, email to subscribers on day 7, syndication to third-party sites on day 14, and evergreen reshare at month 3 and beyond. Staggered distribution captures different audience segments at different times.
4. **Leverage communities and groups.** Share content in relevant Slack communities, Reddit subreddits, Facebook groups, and Discord servers where the target audience gathers. Add value to the community with commentary and context rather than just dropping links.
5. **Use paid amplification strategically.** Boost top-performing organic content with paid social or sponsored placement. Let organic metrics identify winners before spending ad budget, ensuring you amplify proven content rather than gambling on new pieces.
6. **Build a promotion network of allies.** Develop relationships with peers, complementary brands, and industry voices who will share your content with their audiences. Reciprocal promotion multiplies reach without ad spend.
7. **Repurpose for native formats.** Transform each piece into channel-native formats: Twitter threads, LinkedIn carousels, Instagram stories, TikTok clips, and email newsletters. Each format reaches audiences who would never click a blog link.
8. **Syndicate to third-party platforms.** Republish content on Medium, LinkedIn Articles, industry publications, and relevant aggregators with canonical links pointing back to the original. Syndication extends reach while preserving SEO credit.
9. **Track distribution performance per channel.** Use UTM parameters on every shared link to understand which channels, formats, and messages drive the most traffic and conversions. Data-informed distribution improves efficiency over time.
10. **Build an evergreen republishing calendar.** Identify content that remains relevant over time and schedule periodic reshares with fresh angles, updated data, or current event hooks. Evergreen content can generate traffic for years with periodic redistribution.

## Output Format
Deliver a distribution checklist per content type, channel-specific adaptation templates with example copy, a wave timing schedule, community and syndication target lists, paid amplification criteria with budget thresholds, UTM tracking conventions, and an evergreen republishing calendar.

## Examples

### Example 1: Research Report Distribution Campaign
**Prompt:** "Distribute our annual State of Remote Work report to maximize downloads and media coverage."
Launch with a press release and journalist outreach on day 1, highlighting 3 surprising statistics. Same day: email to subscribers with a summary and download link. Day 2-3: LinkedIn posts from executives sharing key findings. Day 4-7: Twitter thread series covering individual data points. Day 7-14: guest posts on industry blogs referencing the data. Day 14+: paid promotion on LinkedIn targeting HR leaders. Ongoing: pitch journalists who cover related topics, offering exclusive data cuts.

## Advanced Techniques
- **Content atomization** — Break a single long-form piece into dozens of micro-content pieces, each optimized for a specific channel, to maximize the surface area of distribution from one production investment.
- **Employee advocacy programs** — Equip employees with pre-written social posts and sharing tools to amplify content through their personal networks, multiplying organic reach by the size of the team.
- **Algorithmic timing optimization** — Use platform analytics to identify when your specific audience is most active on each channel, scheduling distribution to coincide with peak engagement windows.
- **Collaborative content distribution** — Partner with complementary brands or co-authors to cross-promote content to both audiences, effectively doubling distribution reach at zero additional cost.

## Common Mistakes
- Sharing the same copy-paste message across all channels, which ignores platform norms and audience expectations
- Distributing content only once and never revisiting it, leaving long-term value on the table for evergreen pieces
- Spamming communities with promotional content without adding value, which gets you banned and damages brand reputation
- Relying entirely on organic social reach without paid amplification, which limits distribution to existing followers
- Failing to track distribution channels with UTM parameters, making it impossible to know which efforts actually drive results
` },
  { id: 'influencer-outreach', name: 'Influencer Outreach', category: 'marketing', description: 'Plan and execute influencer marketing campaigns with authentic partnerships and measurable ROI.', tags: ['influencer', 'partnerships', 'creators', 'collaboration'], downloads: 4350, badge: '', date: '2026-02-15', content: `---
name: Influencer Outreach
trigger: When asked to plan an influencer marketing campaign or outreach strategy
version: 1.0.0
---

# Influencer Outreach

## Purpose
Build influencer partnerships that authentically introduce your brand to engaged audiences through creators who have earned trust in your target market. The best influencer campaigns feel like genuine recommendations rather than paid advertisements because the creator genuinely uses and believes in the product. Effective influencer marketing combines the trust of word-of-mouth with the scale of paid media.

## When to Trigger
- Launching a new product and want to build awareness through trusted voices
- Entering a new market or demographic where the brand has low awareness
- Building social proof and user-generated content for marketing channels
- Supplementing paid advertising with creator-driven content that feels authentic

## Context Gathering
Before starting, check:
- What is the target audience demographic and which creators do they follow and trust?
- What is the budget for influencer partnerships (fees, product gifting, production support)?
- What content formats perform best for the product (video reviews, tutorials, lifestyle integration)?
- Are there existing brand advocates or customers with influence who could be formalized as partners?

## Core Rules

1. **Prioritize audience alignment over follower count.** A micro-influencer with 10K-50K engaged followers in your niche outperforms a mega-influencer with a broad, disengaged following. Check engagement rate, audience demographics, and content relevance before making contact.
2. **Personalize outreach with genuine context.** Reference specific content the influencer has created, explain why the partnership is a mutual fit, and offer creative freedom. Mass outreach templates signal low effort and result in low response rates.
3. **Define deliverables and metrics upfront.** Specify content format, posting schedule, revision process, usage rights, FTC disclosure requirements, and success metrics in the agreement. Ambiguity creates conflict and misaligned expectations.
4. **Give creative freedom within brand guidelines.** Influencers know their audience better than you do. Provide talking points, key messages, and brand do-not-cross lines, but let them create content in their authentic voice because over-scripted content underperforms.
5. **Track with unique attribution.** Custom discount codes, UTM links, and dedicated landing pages per influencer enable precise performance measurement. Without unique attribution, you cannot determine which partnerships drive results.
6. **Vet audience authenticity before committing.** Use tools like HypeAuditor, Modash, or Social Blade to check for fake followers, engagement pods, and bot activity. An influencer with 40% fake followers costs real money for artificial reach.
7. **Build long-term ambassador relationships.** One-off posts generate less impact than ongoing partnerships where the influencer becomes a genuine brand advocate. Ambassador programs build deeper audience trust and more consistent content production.
8. **Negotiate usage rights explicitly.** Specify whether you can repurpose influencer content for paid ads, website, email, and other channels. Whitelisting rights (running ads from the influencer's account) are especially valuable and should be negotiated separately.
9. **Create a standardized brief template.** Provide every influencer with a consistent brief covering product information, key messages, content requirements, brand guidelines, disclosure requirements, and timeline. Clear briefs reduce revision cycles and miscommunication.
10. **Measure beyond immediate sales.** Track content impressions, engagement, follower growth, website traffic, branded search volume lift, and content repurposing value in addition to direct sales attribution. Influencer marketing creates value across multiple dimensions.

## Output Format
Deliver an influencer campaign brief with target criteria (platform, follower range, engagement rate, niche), outreach templates, partnership terms and contract outline, creative guidelines and brief template, content calendar, attribution tracking setup per influencer, ROI measurement framework, and a scoring rubric for evaluating potential partners.

## Examples

### Example 1: DTC Fitness Supplement Launch
**Prompt:** "Plan an influencer campaign to launch our new protein powder targeting fitness enthusiasts aged 22-35."
Identify 20 micro-influencers (15K-75K followers) on Instagram and TikTok in the fitness and nutrition space with engagement rates above 4%. Send personalized outreach referencing their content and offer a 3-month ambassador deal including product supply, affiliate commission, and a flat monthly fee. Brief each creator on key product differentiators (clean ingredients, taste, mixability) but let them choose the content format. Track with unique discount codes and UTM links to a dedicated landing page.

## Advanced Techniques
- **Influencer content repurposing pipeline** — Build a workflow that turns top-performing influencer content into paid ads (whitelisted ads), email creative, website testimonials, and social proof assets, multiplying the value of each partnership.
- **Influencer seeding at scale** — Send products to 100+ micro-influencers without formal partnership agreements, generating organic mentions from those who genuinely love the product while identifying top performers for formal deals.
- **Cross-platform influencer strategy** — Work with creators who are active on multiple platforms to produce platform-specific content for each, maximizing reach and allowing performance comparison across channels.
- **Competitor influencer poaching** — Identify influencers currently working with competitors and pitch a compelling counter-offer, leveraging their existing audience familiarity with your product category.

## Common Mistakes
- Choosing influencers solely based on follower count without evaluating engagement quality, audience demographics, or content relevance
- Scripting exact captions that sound nothing like the influencer's natural voice, resulting in inauthentic content that audiences immediately recognize as sponsored
- Forgetting FTC disclosure requirements for paid partnerships, which exposes both the brand and the influencer to legal liability
- Expecting immediate ROI from influencer campaigns without accounting for the brand awareness and trust-building value that compounds over time
- Failing to secure content usage rights, missing the opportunity to repurpose high-performing influencer content across owned and paid channels
` },
  { id: 'affiliate-marketing', name: 'Affiliate Marketing', category: 'marketing', description: 'Build and manage affiliate programs that drive sales through performance-based partner relationships.', tags: ['affiliate', 'partnerships', 'referral', 'commission'], downloads: 3060, badge: '', date: '2026-02-17', content: `---
name: Affiliate Marketing
trigger: When asked to set up or optimize an affiliate marketing program
version: 1.0.0
---

# Affiliate Marketing

## Purpose
Design affiliate programs that attract quality partners, drive incremental sales, and maintain profitability through performance-based commission structures. The best affiliate programs align incentives between brand and partner so that both succeed when customers get value. A well-managed affiliate channel can become a significant revenue driver with lower customer acquisition costs than paid advertising because you only pay for results.

## When to Trigger
- Launching an affiliate program for a product with proven product-market fit
- Scaling an existing affiliate program beyond initial partners
- Optimizing commission structures and partner mix for profitability
- Migrating affiliate platforms or restructuring the partner program

## Context Gathering
Before starting, check:
- What are the product margins and what commission rate is sustainable while remaining competitive?
- What affiliate platforms do competitors use and what commission rates do they offer?
- What is the average sales cycle length and how does that affect attribution window requirements?
- What content creators, review sites, and industry experts already mention or link to the product organically?

## Core Rules

1. **Set competitive but sustainable commissions.** Research competitor programs and industry benchmarks. SaaS typically pays 20-30% recurring, e-commerce 5-15% per sale. Commission must be attractive enough to motivate quality affiliates while preserving enough margin to remain profitable.
2. **Recruit quality affiliates proactively.** Do not wait for affiliates to find you. Identify content creators, comparison sites, and industry experts in your space. Personal outreach to top-tier affiliates drives the best results because the best affiliates are selective about partnerships.
3. **Provide comprehensive promotional assets.** Give affiliates landing pages, banner ads, email templates, product images, and talking points. The easier you make it to promote, the more promotion you get, and the more on-brand that promotion stays.
4. **Enforce brand guidelines.** Prohibit brand bidding on your keywords, misleading claims, and spam tactics. Include these terms in the affiliate agreement and enforce them consistently, because non-compliant affiliates damage brand reputation and inflate acquisition costs.
5. **Track and attribute accurately.** Use a reliable affiliate platform such as Impact, PartnerStack, or ShareASale with cookie windows appropriate to your sales cycle. Multi-touch attribution prevents over-crediting last-click affiliates at the expense of content-first partners.
6. **Tier your affiliate program.** Create performance tiers with escalating commission rates and exclusive benefits for top performers. Tiered programs incentivize affiliates to invest more effort and reward those who drive the most valuable customers.
7. **Onboard affiliates with training.** Provide a structured onboarding that covers your product, target audience, key differentiators, and conversion optimization tips. Educated affiliates produce better content and higher conversion rates.
8. **Monitor for fraud continuously.** Watch for cookie stuffing, click injection, self-referrals, and incentivized traffic. Use platform fraud detection tools and manually review suspicious patterns. Undetected fraud inflates costs and corrupts attribution data.
9. **Optimize landing pages for affiliate traffic.** Create dedicated landing pages for affiliate campaigns that acknowledge the referral source and continue the narrative from the affiliate's content. Generic landing pages create a disconnect that reduces conversion.
10. **Communicate regularly with partners.** Send monthly newsletters with product updates, promotional opportunities, top-performing content examples, and commission earnings. Active communication keeps affiliates engaged and promotes continued promotion.

## Output Format
Deliver a program structure document covering commission tiers and rates, cookie window and attribution model, payout terms and schedule, recruitment strategy with target partner list, affiliate portal assets and onboarding materials, terms and conditions, fraud prevention protocols, and performance tracking dashboard specifications.

## Examples

### Example 1: SaaS Affiliate Program Launch
**Prompt:** "Launch an affiliate program for our $99/month marketing analytics tool."
Set base commission at 25% recurring for 12 months (approximately $297 per annual customer). Create two tiers: Standard (25% recurring) and Premium (30% recurring + dedicated account manager) for affiliates driving 10+ conversions per month. Recruit from marketing bloggers, YouTube reviewers covering martech, and comparison sites like G2 and Capterra. Provide co-branded landing pages, demo videos, and feature comparison sheets. Set 60-day cookie window matching the average evaluation period.

## Advanced Techniques
- **Affiliate content collaboration** — Co-create content with top affiliates by providing exclusive product access, data, or expert interviews that enhance their content while ensuring accurate product representation.
- **Sub-affiliate network management** — Recruit super-affiliates who manage their own networks of smaller affiliates, expanding reach through established relationships while centralizing management.
- **Performance-based commission escalation** — Implement dynamic commissions that increase automatically as affiliates hit volume milestones within a rolling period, creating a gamification effect that drives continued effort.
- **Affiliate-to-customer pipeline integration** — Connect affiliate attribution to CRM data to measure not just initial conversions but also the lifetime value and retention rates of affiliate-sourced customers.

## Common Mistakes
- Commission structures that incentivize volume over quality, attracting affiliates who drive low-value customers that churn quickly
- Allowing affiliates to make claims your product cannot support, creating legal liability and customer dissatisfaction
- Ignoring affiliate fraud such as cookie stuffing and self-referrals, which inflates costs and corrupts performance data
- Setting cookie windows too short for the actual sales cycle, failing to credit affiliates who influence long consideration periods
- Neglecting affiliate communication and relationship management, causing top performers to shift their promotion to more engaged competitor programs
` },
  { id: 'referral-programs', name: 'Referral Program Design', category: 'marketing', description: 'Design referral programs that turn happy customers into active advocates with incentive-aligned rewards.', tags: ['referral', 'word-of-mouth', 'advocacy', 'growth'], downloads: 3480, badge: '', date: '2026-02-19', content: `---
name: Referral Program Design
trigger: When asked to design or improve a customer referral program
version: 1.0.0
---

# Referral Program Design

## Purpose
Create referral programs that motivate existing customers to refer new ones through well-designed incentives, frictionless sharing mechanisms, and strategically timed prompts. Word-of-mouth is the most trusted marketing channel, and a structured referral program systematizes what would otherwise happen sporadically. The best referral programs become self-sustaining growth engines where each new customer brings in the next.

## When to Trigger
- Building a referral program for a product with proven customer satisfaction
- Optimizing an existing referral program with low participation or conversion rates
- Seeking lower-CAC acquisition channels to complement paid marketing
- Designing customer advocacy and ambassador programs for loyal users

## Context Gathering
Before starting, check:
- What is the current NPS score and what percentage of customers would recommend the product?
- What incentive types (cash, credits, upgrades, exclusive access) do customers value most?
- What is the average customer lifetime value to determine sustainable referral reward amounts?
- Are there existing organic referrals happening and what motivates those customers to share?

## Core Rules

1. **Reward both sides.** Double-sided incentives where referrer and referee both receive value generate 3-5x more referrals than single-sided programs. The referee reward reduces friction for the new customer to try the product and signals generosity.
2. **Make sharing effortless.** Enable one-click sharing via email, social media, and unique referral links. Provide pre-written share messages that the referrer can customize. Every additional step loses approximately 50% of potential referrals.
3. **Prompt at peak satisfaction.** Ask for referrals after a positive experience such as successful onboarding, a support win, a milestone achievement, or a positive NPS response. Timing dramatically affects participation rates because people share when they feel good.
4. **Choose the right incentive type.** Cash works for transactional products. Product credits work for subscription services. Exclusive access works for premium brands. Match the incentive to what your customers actually value, not what is cheapest to provide.
5. **Track the full funnel.** Measure shares, clicks, signups, and conversions per referrer. Identify your top referrers and supercharge them with exclusive rewards or ambassador status because referral activity follows a power law distribution.
6. **Set meaningful reward amounts.** Calculate the maximum referral reward as a fraction of customer LTV (typically 10-25%). Rewards that are too small fail to motivate, while rewards that are too generous attract gaming behavior.
7. **Reduce friction for the referred friend.** The referee should land on a personalized page that explains the offer, mentions the referrer by name, and makes it easy to take the first step. Personal connection increases conversion by 2-3x over generic landing pages.
8. **Create urgency in the referral offer.** Time-limited bonuses for the referee (extra discount for signing up within 7 days) and milestone rewards for the referrer (bonus after 3 successful referrals) create urgency that drives action.
9. **Surface the program at natural touchpoints.** Embed referral prompts in transactional emails, account dashboards, post-purchase confirmations, and mobile app screens. Visibility drives participation more than one-time launch announcements.
10. **Build a referral program feedback loop.** Survey referrers and referees to understand what motivates sharing, what the experience is like, and what would make them refer more. Iterate the program based on participant feedback rather than assumptions.

## Output Format
Deliver a program structure covering incentive types and amounts for both sides, sharing mechanics with flow mockups, trigger points for referral prompts across all customer touchpoints, tracking metrics for the full referral funnel, tier system for top referrers with escalating rewards, and a testing plan for incentive types and prompt timing.

## Examples

### Example 1: SaaS Referral Program
**Prompt:** "Design a referral program for our $49/month project management tool with 85 NPS."
Create a double-sided program: referrer gets one month free ($49 credit), referee gets 20% off first 3 months. Embed referral prompt in the dashboard after the user completes their first project successfully. Provide one-click sharing via email and LinkedIn with a personalized message. Create a tier system: 1-2 referrals = Silver (standard rewards), 3-5 = Gold (2 months free per referral), 6+ = Ambassador (lifetime 20% discount plus early access to new features). Track shares, clicks, signups, trials started, and paid conversions per referrer.

## Advanced Techniques
- **Viral coefficient optimization** — Calculate and optimize K-factor (referrals per customer multiplied by referral conversion rate) as the primary program metric, focusing on the specific step in the loop with the largest drop-off.
- **Referral program gamification** — Introduce leaderboards, achievement badges, and milestone celebrations to make referring feel rewarding beyond the financial incentive, tapping into social motivation.
- **Contextual referral prompts** — Use behavioral data to trigger referral requests at the precise moment of peak satisfaction (completed a project, hit a usage milestone, received a compliment from a teammate) for maximum conversion.
- **Referral attribution across channels** — Track referral influence even when the friend does not use the referral link by matching email domains, company associations, and self-reported attribution surveys.

## Common Mistakes
- Making the sharing process more than 2 clicks, which eliminates the majority of potential referrals due to friction
- Incentives so small they do not motivate action, resulting in a program that exists on paper but generates no meaningful referral volume
- Prompting for referrals before the customer has experienced value, creating a negative impression during a critical onboarding window
- Failing to personalize the referee's landing experience, treating referred visitors the same as cold traffic
- Launching the program without a plan for ongoing promotion and optimization, letting participation decay after the initial announcement
` },
  { id: 'social-media-strategy', name: 'Social Media Strategy', category: 'marketing', description: 'Develop comprehensive social media strategies that build brand awareness, engagement, and community across platforms.', tags: ['social-media', 'strategy', 'community', 'brand'], downloads: 5140, badge: '', date: '2026-02-21', content: `---
name: Social Media Strategy
trigger: When asked to develop a social media strategy or plan
version: 1.0.0
---

# Social Media Strategy

## Purpose
Create a social media strategy that builds meaningful brand presence, engages target audiences, and drives measurable business results across selected platforms. Effective social media requires platform-specific approaches, consistent execution, and community-first thinking rather than broadcasting. A strong social presence builds brand equity, drives organic discovery, and creates a direct communication channel with customers and prospects.

## When to Trigger
- Building a social media presence for a new brand or product from scratch
- Auditing and restructuring an existing social media strategy that lacks results
- Expanding to new social platforms and need a platform-specific approach
- Aligning social media efforts with broader marketing objectives and measurement

## Context Gathering
Before starting, check:
- Where does the target audience spend their time online and what content do they engage with?
- What is the team's capacity for content creation, community management, and engagement?
- What are the primary business objectives social media should support (awareness, leads, sales, support)?
- What are competitors doing on social media and where are the gaps or opportunities?

## Core Rules

1. **Choose platforms based on audience, not trends.** Be excellent on 2-3 platforms rather than mediocre on 6. Go where your audience already spends time because platform selection determines the ceiling of your social strategy's impact.
2. **Define content pillars.** Establish 4-5 recurring content themes such as education, behind-the-scenes, customer stories, industry commentary, and entertainment. Pillars ensure variety while maintaining brand relevance and make content planning systematic.
3. **Prioritize engagement over broadcasting.** Respond to comments, start conversations, ask questions, and participate in community discussions. Social media is a dialogue, not a megaphone, and algorithms reward accounts that generate genuine interaction.
4. **Create platform-native content.** Reels for Instagram, threads for Twitter/X, long-form posts and carousels for LinkedIn, short-form video for TikTok. Each platform rewards content that follows its native format because repurposed content underperforms native content.
5. **Measure what matters for your goal.** Brand awareness: reach and impressions. Engagement: comments and shares. Traffic: click-through rate. Sales: conversion tracking. Choose metrics that align with your specific objectives rather than chasing all metrics.
6. **Establish a consistent brand voice.** Define the personality, tone, and language style for each platform. Consistency builds recognition. A brand that sounds different on every post confuses followers and dilutes identity.
7. **Plan for real-time engagement.** Allocate time daily for reactive engagement: responding to trending topics, participating in conversations, and responding to mentions. Planned content is the backbone, but real-time engagement drives the most meaningful connections.
8. **Build a content batching and scheduling system.** Batch-create content weekly or bi-weekly and schedule in advance to maintain consistency. Reserve 20-30% of posting slots for timely, reactive content that cannot be planned ahead.
9. **Leverage user-generated content.** Encourage and reshare customer content featuring your product. UGC is more trusted than brand content, costs nothing to produce, and gives customers the recognition that deepens loyalty.
10. **Conduct monthly performance reviews.** Analyze which content types, topics, formats, and posting times generate the best results. Double down on what works, cut what does not, and continuously experiment with new approaches.

## Output Format
Deliver a platform selection matrix with rationale, content pillars with example post ideas per pillar, posting cadence per platform, engagement protocol with response time targets, content calendar template, brand voice guidelines per platform, and a KPI dashboard with monthly targets.

## Examples

### Example 1: B2B SaaS Social Strategy
**Prompt:** "Develop a social media strategy for our B2B analytics platform targeting marketing directors."
Focus on LinkedIn (primary) and Twitter/X (secondary). Content pillars: data-driven marketing insights (educational), customer success stories (social proof), product feature highlights (promotional, max 20% of content), industry trend commentary (thought leadership), and team culture posts (humanizing). Post 4x per week on LinkedIn (Tuesday-Friday, 8-10am) and 2x daily on Twitter. Engage in marketing analytics hashtag conversations and CMO-focused LinkedIn groups. Measure by engagement rate, website clicks, and demo requests attributed to social.

## Advanced Techniques
- **Social listening-driven content** — Use social listening tools to identify trending topics, common questions, and sentiment shifts in your niche, then create content that directly addresses what your audience is discussing.
- **Employee advocacy amplification** — Equip team members with shareable content and personal branding support, multiplying organic reach through their collective networks without additional ad spend.
- **Social-first content creation** — Design content specifically for social distribution rather than creating blog posts and adapting them, resulting in native-feeling content that performs better in platform algorithms.
- **Community-led social strategy** — Build a private community (Slack, Discord, or Facebook Group) around your brand where super-fans create content, provide product feedback, and generate organic advocacy.

## Common Mistakes
- Posting the same content identically across all platforms, ignoring each platform's unique format, audience, and algorithmic preferences
- Chasing follower count instead of engagement quality, accumulating a large but disengaged audience that depresses algorithmic reach
- Neglecting community management by not responding to comments, DMs, and mentions, which signals disinterest and discourages future engagement
- Posting inconsistently with bursts of activity followed by long silences, which confuses algorithms and erodes audience expectations
- Over-indexing on promotional content instead of maintaining a healthy mix where value-first content dominates
` },
  { id: 'community-building', name: 'Community Building', category: 'marketing', description: 'Build and grow brand communities that create loyal advocates and generate organic word-of-mouth growth.', tags: ['community', 'engagement', 'loyalty', 'advocacy'], downloads: 3320, badge: '', date: '2026-02-23', content: `---
name: Community Building
trigger: When asked to build, grow, or manage a brand community
version: 1.0.0
---

# Community Building

## Purpose
Build thriving communities around your brand that create genuine connections between members, drive product advocacy, generate customer insights, and form a competitive moat that competitors cannot replicate. A strong community reduces churn, generates word-of-mouth, and provides a constant stream of product feedback. The goal is to create a space where members derive value from each other, not just from your brand.

## When to Trigger
- Launching a brand community for the first time around a product or mission
- Reviving a stagnant community with declining engagement and membership
- Transitioning from scattered customer conversations to a centralized community platform
- Building a community-led growth strategy as a primary acquisition channel

## Context Gathering
Before starting, check:
- What shared identity, challenge, or interest unites the potential community members beyond using the product?
- What platform are potential members already using for professional or interest-based conversations?
- What resources are available for ongoing community management (dedicated manager, part-time, volunteer-led)?
- Are there existing pockets of community activity (Slack groups, subreddits, Facebook groups) that could be formalized?

## Core Rules

1. **Define the community's purpose beyond your product.** "A community for our users" is not compelling. "A community where SaaS marketers share growth experiments" gives members a reason to participate that transcends their relationship with your brand.
2. **Seed with founding members.** Recruit 20-50 engaged early members before opening broadly. These founding members set the culture, create initial content, and welcome newcomers, establishing the behavioral norms that shape all future interactions.
3. **Establish rituals and rhythms.** Weekly discussions, monthly AMAs, annual meetups, and daily prompts create predictable programming that gives members reasons to return and habits to form around the community.
4. **Moderate with clear guidelines.** Publish community rules upfront and enforce them consistently but with empathy. The quality of moderation determines the quality of the community because one toxic member can drive away hundreds of good ones.
5. **Reward contribution, not consumption.** Recognize members who answer questions, share resources, and welcome newcomers. Badges, spotlights, and exclusive access incentivize the behaviors that make communities valuable and self-sustaining.
6. **Create a clear onboarding experience.** New member welcome messages, introductory threads, mentor assignments, and getting-started guides reduce the intimidation of joining an established community and accelerate time-to-first-contribution.
7. **Measure community health beyond size.** Track active members (monthly), posts per member, response time, member retention, and sentiment rather than just total members. A 500-member community with 60% monthly active rate is healthier than a 5,000-member community with 5% activity.
8. **Enable member-to-member value exchange.** The most sustainable communities are those where members help each other rather than relying on the brand for all content and answers. Facilitate peer connections, mentorship, and collaboration.
9. **Integrate community insights into business operations.** Systematically capture product feedback, feature requests, pain points, and success stories from community conversations. Route these insights to product, marketing, and customer success teams.
10. **Scale with volunteer leadership.** Identify and empower community champions who can moderate discussions, host events, and welcome newcomers. Volunteer leaders scale community management without proportionally increasing costs.

## Output Format
Deliver a community strategy with purpose statement, platform selection with rationale, founding member recruitment plan, onboarding workflow, programming calendar with recurring events, moderation guidelines and escalation procedures, community health metrics and targets, and a plan for scaling through volunteer leadership.

## Examples

### Example 1: Developer Community for API Platform
**Prompt:** "Build a developer community around our API platform to drive adoption and reduce support load."
Choose Discord as the platform (preferred by developers for real-time discussion). Recruit 30 founding members from the most active API users and open-source contributors. Establish weekly "Show and Tell" where developers demo what they have built with the API. Create channels organized by use case (integrations, automation, data analysis) rather than support topics. Launch a monthly hackathon challenge with prizes. Recognize top contributors with "Community Champion" badges and early access to beta features.

## Advanced Techniques
- **Community-led growth loops** — Design mechanics where community activity naturally generates discoverable content (public forums, SEO-indexed discussions) that attracts new members organically.
- **Community data integration** — Connect community activity data to CRM profiles to enrich customer understanding, identify at-risk accounts, and discover expansion opportunities based on community engagement patterns.
- **Tiered membership models** — Create multiple levels of community access (free, premium, VIP) to segment by engagement and willingness to invest, generating community revenue while providing differentiated value.
- **Cross-community partnerships** — Partner with complementary communities for joint events, content swaps, and member cross-pollination, expanding reach while providing fresh value to existing members.

## Common Mistakes
- Building a community that is just a disguised support forum, providing no peer-to-peer value or member identity beyond being a customer
- Launching publicly before establishing culture with founding members, allowing the initial tone to be set by random early arrivals
- Over-moderating to the point that authentic conversation is stifled, creating a sanitized space that feels corporate rather than community-driven
- Underinvesting in ongoing community management, assuming the community will be self-sustaining from day one without dedicated facilitation
- Measuring community success only by member count without tracking engagement quality, retention, and business impact metrics
` },
  { id: 'brand-positioning', name: 'Brand Positioning', category: 'marketing', description: 'Define clear brand positioning that differentiates from competitors and resonates with the target audience.', tags: ['brand', 'positioning', 'differentiation', 'strategy'], downloads: 4780, badge: 'official', date: '2026-01-10', content: `---
name: Brand Positioning
trigger: When asked to develop or refine brand positioning
version: 1.0.0
---

# Brand Positioning

## Purpose
Define a clear, defensible market position that tells your target audience why your brand is the best choice for their specific needs among all available alternatives. Positioning is the strategic foundation that informs all marketing decisions, messaging, and creative direction. When positioning is strong, every marketing tactic becomes more effective because it builds on a consistent, differentiated foundation.

## When to Trigger
- Launching a new brand or product into a competitive market
- Repositioning an existing brand that has lost differentiation or relevance
- Entering a new market segment where the current positioning does not resonate
- Post-merger or acquisition when brand identities need to be reconciled

## Context Gathering
Before starting, check:
- Who is the target audience and what do they value most when choosing in this category?
- How do competitors currently position themselves and where are the gaps?
- What are the brand's genuine strengths that can be credibly claimed and defended?
- What does existing customer research reveal about why people choose the brand over alternatives?

## Core Rules

1. **Use the positioning statement framework.** For [target audience], [brand] is the [category] that [key benefit] because [reason to believe]. This one sentence should guide every marketing decision and serve as the litmus test for strategic alignment.
2. **Differentiate on a dimension that matters.** Your point of difference must be something the target audience values and competitors cannot easily claim. Price, convenience, quality, innovation, or niche expertise — pick the battle where you can win.
3. **Research the competitive landscape.** Map competitors on a 2x2 matrix using the two dimensions most important to your audience. Find the white space where a valuable and unoccupied position exists.
4. **Test positioning with real customers.** Positioning hypotheses need validation. Run message tests, landing page experiments, and customer interviews. Market response matters more than internal consensus because positioning lives in the customer's mind.
5. **Commit and be consistent.** Effective positioning requires consistent reinforcement across every touchpoint. Changing positioning frequently confuses the market and wastes the investment in building mental associations.
6. **Ground positioning in customer language.** Use the exact words and phrases customers use to describe their problems and desired outcomes. Internal jargon and aspirational language fail to resonate because they do not match how buyers think and search.
7. **Ensure the positioning is defensible.** Choose a position you can back with proof points, capabilities, or structural advantages that competitors cannot quickly replicate. Positioning without defensibility invites imitation.
8. **Align positioning across the organization.** Every team from sales to support to product must understand and reinforce the positioning. Inconsistent positioning across touchpoints fragments the brand's mental real estate.
9. **Create positioning guardrails.** Define what the brand explicitly is not, what it does not do, and who it does not serve. Clear boundaries are as important as the positioning itself because they prevent dilution.
10. **Revisit positioning when market conditions shift.** Major competitive moves, market disruptions, or significant audience evolution may require repositioning. Review positioning annually against current market reality.

## Output Format
Deliver a positioning statement, competitive landscape map (2x2 matrix), key differentiators with proof points, messaging pillars derived from positioning, brand guardrails (what we are not), and implementation guidelines for applying positioning across channels, sales materials, and product experience.

## Examples

### Example 1: B2B SaaS Positioning Against Incumbent
**Prompt:** "Position our customer support AI platform against Zendesk and Intercom."
Research reveals mid-market companies value fast implementation and AI accuracy but feel underserved by enterprise-focused incumbents. Position: "For growing SaaS companies, [Brand] is the customer support platform that resolves 60% of tickets with AI from day one, because our pre-trained models eliminate the months of setup required by legacy platforms." Differentiate on the axes of implementation speed and AI resolution accuracy. Map Zendesk as high feature breadth but slow setup, Intercom as conversational but low AI automation.

## Advanced Techniques
- **Jobs-to-be-done positioning** — Frame positioning around the job the customer is hiring the product to do rather than features or categories, creating a more durable and resonant position.
- **Category creation** — When existing categories do not serve your strengths, create a new category where you are the default leader, defining the evaluation criteria rather than competing on someone else's terms.
- **Positioning through narrative** — Build a compelling origin story and market narrative that makes your positioning feel inevitable rather than chosen, creating emotional resonance alongside rational differentiation.
- **Dynamic positioning testing** — Run continuous landing page tests with different positioning angles against paid traffic to empirically measure which positioning drives the highest conversion rates and lowest CAC.

## Common Mistakes
- Positioning based on what you wish the market valued instead of what it actually values, creating a message that feels irrelevant to buyers
- Trying to be everything to everyone, which dilutes positioning to the point where the brand stands for nothing distinctive
- Changing positioning frequently without market data supporting the shift, confusing customers and wasting brand-building investment
- Choosing a positioning that competitors can easily copy or already claim, leading to a "me too" perception
- Developing positioning in a conference room without customer input, research, or competitive analysis
` },
  { id: 'brand-messaging', name: 'Brand Messaging Framework', category: 'marketing', description: 'Create a brand messaging framework that ensures consistent, compelling communication across all channels.', tags: ['messaging', 'brand', 'communication', 'framework'], downloads: 3950, badge: '', date: '2026-02-25', content: `---
name: Brand Messaging Framework
trigger: When asked to develop brand messaging or a messaging framework
version: 1.0.0
---

# Brand Messaging Framework

## Purpose
Build a messaging framework that gives everyone in the organization a clear, consistent guide for communicating the brand's value across every channel and customer interaction. Consistent messaging builds recognition and trust over time by reinforcing the same core story from different angles. The framework should be flexible enough to adapt to any format while ensuring that every piece of communication ladders up to a unified brand narrative.

## When to Trigger
- Developing foundational brand messaging for a new company or product
- Aligning messaging across departments that have drifted into conflicting narratives
- Preparing for a major launch, rebrand, or market expansion that requires updated messaging
- Onboarding new marketing team members or agency partners who need messaging guidance

## Context Gathering
Before starting, check:
- What is the current value proposition and does it resonate with customers based on feedback or research?
- What are the primary buyer personas and what language do they use to describe their problems?
- What competitive claims is the market making and how does the brand differentiate?
- What proof points exist (data, testimonials, certifications, awards) to back up messaging claims?

## Core Rules

1. **Start with the value proposition.** One sentence that explains what you do, for whom, and why it matters. This is the root of all messaging — every other message should branch from this core statement.
2. **Create audience-specific messaging.** Different personas care about different benefits. Map messages to each persona with their specific pain points, desired outcomes, and language preferences because generic messaging resonates with nobody.
3. **Define a message hierarchy.** Primary message (the one thing everyone must know), secondary messages (supporting benefits), and proof points (evidence for each claim). This hierarchy guides emphasis in every piece of content and ensures consistency.
4. **Include proof points for every claim.** Statistics, case studies, awards, certifications, and customer quotes. Claims without proof are opinions, and prospects do not buy opinions. Every benefit assertion needs at least one concrete piece of evidence.
5. **Write messaging, not copy.** The framework provides the what-to-say, not the how-to-say-it. It should be adaptable to any channel including website, sales decks, social media, PR, and advertising without prescribing specific creative execution.
6. **Define brand voice and tone.** Document the personality traits (e.g., confident but not arrogant, expert but accessible) and how tone adjusts for different contexts (support vs. marketing, formal vs. casual). Voice creates the emotional dimension of messaging.
7. **Create competitive messaging guardrails.** Define how to talk about competitors (by name or by category), what claims to make and avoid, and the language that positions you against alternatives without appearing defensive or aggressive.
8. **Build objection-handling messaging.** Anticipate the top 5-7 objections prospects raise and develop pre-approved responses for each. Equip sales, support, and marketing with consistent answers to common pushback.
9. **Include a glossary of terms.** Define key product and industry terms to ensure everyone uses the same language. Glossaries prevent the drift that happens when different teams invent their own vocabulary for the same concepts.
10. **Version and maintain the framework.** Date each version, document changes, and distribute updates to all stakeholders. Messaging frameworks lose value when they are created once and never updated to reflect market evolution.

## Output Format
Deliver a value proposition statement, audience personas with pain points and desired outcomes, message hierarchy per persona (primary, secondary, proof points), competitive messaging with positioning against key alternatives, elevator pitch versions (10-second, 30-second, 60-second), brand voice guidelines, objection-handling scripts, and a glossary of key terms.

## Examples

### Example 1: SaaS Security Platform Messaging
**Prompt:** "Create a messaging framework for our cloud security platform targeting CISOs and security teams."
Value proposition: "[Brand] gives security teams complete visibility and automated response across their entire cloud infrastructure, reducing incident response time from hours to minutes." Persona-specific messaging: CISO (risk reduction, compliance, board-ready reporting), Security Engineer (workflow automation, fewer false positives, tool consolidation), VP Engineering (developer-friendly security, shift-left integration). Proof points: "Customers reduce MTTR by 73%," "Trusted by 300+ enterprises including [logos]," "SOC2 Type II and ISO 27001 certified."

## Advanced Techniques
- **Message testing with paid media** — Run small-budget ad campaigns testing different value propositions and key messages against the target audience to empirically validate which messaging drives the most engagement and conversion.
- **Customer language mining** — Analyze sales call transcripts, support tickets, and review sites to extract the exact phrases customers use to describe their problems, then incorporate that language into the framework.
- **Messaging architecture mapping** — Create a visual hierarchy that shows how every message connects to the core value proposition, ensuring that channel-specific copy always traces back to a strategic pillar.
- **Narrative arc development** — Build a story structure (situation, complication, resolution) that wraps the messaging framework in a compelling narrative that engages emotionally while delivering rational benefits.

## Common Mistakes
- Messaging that focuses on features instead of customer outcomes, listing what the product does rather than why it matters to the buyer
- Different departments using conflicting value propositions, creating a fragmented brand experience that confuses prospects
- Claims without supporting evidence, which erode credibility and give competitors ammunition to question your positioning
- Creating the framework in isolation without input from sales, support, and customer-facing teams who hear objections daily
- Writing messaging that is too abstract or aspirational to be useful in actual content creation, sales conversations, or advertising
` },
  { id: 'competitive-positioning', name: 'Competitive Positioning', category: 'marketing', description: 'Analyze competitors and craft positioning that highlights your unique advantages in the market.', tags: ['competitive', 'positioning', 'differentiation', 'analysis'], downloads: 3560, badge: '', date: '2026-02-27', content: `---
name: Competitive Positioning
trigger: When asked to analyze competitors or develop competitive positioning
version: 1.0.0
---

# Competitive Positioning

## Purpose
Understand the competitive landscape deeply enough to position your brand in a way that is defensible, differentiated, and compelling to your target buyers. The goal is to win by choosing the right battle rather than fighting every battle. Strong competitive positioning helps sales teams win deals, helps marketing create resonant messaging, and helps product teams prioritize features that create defensible differentiation.

## When to Trigger
- Entering a market with established competitors and need to find your angle
- Losing deals to specific competitors and need to understand why and respond
- Preparing sales teams with competitive intelligence for deal conversations
- Conducting regular competitive landscape reviews to inform strategy updates

## Context Gathering
Before starting, check:
- Which competitors appear most frequently in deal cycles and what are the win/loss patterns?
- What do customers and prospects say about competitors in reviews, forums, and sales conversations?
- What is each competitor's apparent target market, pricing model, and positioning strategy?
- What product capabilities genuinely differentiate us versus being table stakes?

## Core Rules

1. **Map the competitive landscape comprehensively.** Identify direct competitors, indirect competitors, and substitute solutions. Customers compare you to all of these, even if you only consider direct competitors, so your positioning must address the full set of alternatives.
2. **Analyze competitors across multiple dimensions.** Evaluate features, pricing, positioning, messaging, target audience, distribution channels, and customer sentiment. Use their websites, G2/Capterra reviews, sales conversations, and customer interviews for the fullest picture.
3. **Find your wedge.** Identify the specific use case, audience segment, or value dimension where you can be the undisputed best choice. Being number one for a specific need beats being number three overall because buyers prefer specialists for critical decisions.
4. **Create battle cards for sales.** For each major competitor, document their strengths, weaknesses, common objections they raise about you, and your best responses. Equip sales with specific talk tracks and competitive positioning they can use in real time.
5. **Monitor continuously.** Set up alerts for competitor launches, pricing changes, messaging shifts, and hiring patterns. Competitive intelligence is not a one-time project — it is an ongoing practice that keeps strategy current.
6. **Analyze win/loss data systematically.** Interview customers who chose you and those who chose a competitor. The patterns in win/loss data reveal positioning strengths and gaps more accurately than internal assumptions.
7. **Map competitor positioning, not just features.** Understand how competitors want to be perceived, what emotions they target, and what narrative they build. Positioning battles are fought in the customer's mind, not in feature comparison tables.
8. **Identify competitive vulnerabilities.** Find the specific scenarios, customer types, or requirements where each competitor is weakest. These vulnerabilities become your offensive positioning opportunities in targeted campaigns and sales plays.
9. **Differentiate your differentiation story.** Do not just claim to be different — explain why the difference matters to the customer's business outcome. "We have feature X and they do not" is weak. "Feature X means you save 10 hours per week on reporting" is strong.
10. **Avoid competitive fixation.** Use competitive intelligence to inform strategy, not dictate it. Reacting to every competitor move creates a reactive brand that follows rather than leads. Stay anchored to your unique value proposition.

## Output Format
Deliver a competitive landscape map with all identified alternatives, individual competitor profiles with strengths and weaknesses, feature comparison matrix, battle cards for sales with objection-handling scripts, positioning recommendations against each major competitor, win/loss analysis summary, and a monitoring setup with alert sources and review cadence.

## Examples

### Example 1: CRM Market Competitive Analysis
**Prompt:** "Analyze our competitive position against Salesforce, HubSpot, and Pipedrive for SMB sales teams."
Map each competitor on ease-of-use vs. feature depth axes. Position against Salesforce (complex, expensive, overkill for SMBs), HubSpot (good free tier but expensive at scale and marketing-first), and Pipedrive (simple but limited reporting). Find the wedge: "built specifically for SMB sales teams who need enterprise-grade reporting without enterprise-grade complexity." Create battle cards for each competitor with specific objections, talk tracks, and proof points.

## Advanced Techniques
- **Competitive content gap analysis** — Identify topics and keywords where competitors rank well but your content is absent, revealing both SEO opportunities and messaging gaps in your competitive positioning.
- **Customer journey competitive mapping** — Map every touchpoint where a prospect encounters competitor messaging during their buying journey and develop counter-positioning content for each stage.
- **Competitive pricing intelligence** — Monitor competitor pricing changes, discounting patterns, and packaging strategies to inform your own pricing strategy and sales negotiation boundaries.
- **Dark horse competitor tracking** — Watch emerging companies and adjacent market entrants that could become significant competitors, enabling early positioning adjustments before they gain traction.

## Common Mistakes
- Focusing only on feature comparison while ignoring positioning, perception, and the emotional dimensions of buying decisions
- Attacking competitors directly in marketing communications, which rarely works and often makes the attacker look insecure
- Copying competitor strategies instead of finding your unique angle, resulting in undifferentiated positioning that gives buyers no reason to choose you
- Creating battle cards that are never updated, leaving sales teams with outdated competitive intelligence that erodes their credibility in deal conversations
- Over-indexing on one dominant competitor while ignoring flanking threats from smaller or adjacent-market players
` },
  { id: 'go-to-market', name: 'Go-to-Market Strategy', category: 'marketing', description: 'Develop comprehensive go-to-market strategies that align product, marketing, and sales for successful launches.', tags: ['gtm', 'launch', 'strategy', 'growth'], downloads: 5670, badge: 'popular', date: '2026-03-01', content: `---
name: Go-to-Market Strategy
trigger: When asked to develop a go-to-market strategy
version: 1.0.0
---

# Go-to-Market Strategy

## Purpose
Create a go-to-market plan that coordinates product, marketing, sales, and customer success teams to enter a market or launch a product with maximum impact and efficiency. A GTM strategy answers three fundamental questions: who to sell to, how to reach them, and what to say. Without a deliberate GTM strategy, even great products fail because they reach the wrong audience through the wrong channels with the wrong message.

## When to Trigger
- Launching a new product or entering a new market segment
- Pivoting an existing product's positioning or target audience
- Expanding into a new geography or industry vertical
- Planning the commercial strategy for a company coming out of stealth or beta

## Context Gathering
Before starting, check:
- What is the product's current maturity level and is there validated product-market fit in any segment?
- What is the average contract value (ACV) and how does that influence the sales motion?
- What existing channels, partnerships, or distribution advantages can be leveraged?
- What is the competitive landscape and how are alternatives currently being sold?

## Core Rules

1. **Define the target segment precisely.** Narrow is better than broad for initial GTM. Identify the ideal customer profile (ICP) based on company size, industry, tech stack, pain points, and buying behavior because focus enables message-market fit.
2. **Choose the right GTM motion.** Self-serve (product-led growth) for low ACV products. Sales-assisted for mid-market. Enterprise sales for high ACV. Hybrid combinations are possible but add complexity that should be managed deliberately.
3. **Align messaging to buyer journey.** Map the content, channels, and touchpoints for each stage from awareness through consideration to decision. Different GTM motions require different messaging strategies and resource allocations.
4. **Set realistic launch milestones.** Plan pre-launch activities (beta users, content creation, partner alignment), launch week execution (PR, Product Hunt, email campaigns), and post-launch optimization (feedback loops, scaling, iteration).
5. **Define success metrics by timeframe.** Week 1: awareness metrics. Month 1: activation and pipeline. Quarter 1: revenue and retention. Annual: market share and profitability. Each timeframe should have specific, measurable targets.
6. **Build sales enablement before launch.** Equip sales with pitch decks, demo scripts, competitive battle cards, objection-handling guides, and case studies before the first lead arrives. Unprepared sales teams waste the most expensive leads.
7. **Validate with a beachhead segment.** Prove the GTM motion with one tightly defined segment before expanding. A concentrated win in one segment is more valuable than shallow traction across many.
8. **Design the pricing and packaging strategy.** Align pricing model (subscription, usage-based, one-time) with the GTM motion and buyer expectations. Pricing is a positioning statement — it signals market segment and value level.
9. **Plan the partner and channel strategy.** Determine whether to sell direct, through partners, through marketplaces, or a combination. Channel strategy should match how your ICP prefers to buy, not just what is easiest to build.
10. **Create a feedback loop from first customers.** Instrument the early customer experience to capture what is working, what is confusing, and what is missing. Early customer feedback should directly inform GTM iteration within the first 90 days.

## Output Format
Deliver a GTM strategy document with ICP definition and sizing, market sizing (TAM, SAM, SOM), GTM motion selection with rationale, channel strategy, messaging framework per buyer persona, launch timeline with milestones, sales enablement materials list, pricing and packaging strategy, budget allocation by channel, and metric targets by timeframe.

## Examples

### Example 1: Product-Led GTM for Developer Tool
**Prompt:** "Create a GTM strategy for our API testing tool targeting individual developers and small engineering teams."
Define ICP: individual developers and team leads at companies with 10-200 engineers, currently using Postman or manual testing. Choose product-led growth motion with a generous free tier and self-serve upgrade. Build organic acquisition through developer content (tutorials, documentation, comparison pages), community presence (Dev.to, Reddit, Hacker News), and integration marketplace listings. Launch on Product Hunt with a special launch offer. Set targets: 5,000 free signups month 1, 5% conversion to paid by month 3, $50K ARR by quarter 2.

## Advanced Techniques
- **GTM motion testing** — Run parallel experiments with different GTM motions (self-serve vs. sales-assisted) for different segments to empirically determine which approach drives better unit economics.
- **Land and expand playbook** — Design a deliberate strategy for initial deal sizes, expansion triggers, and upsell timing that turns small initial deals into larger enterprise contracts over time.
- **Category creation GTM** — When entering a market you are defining, invest heavily in educational content and analyst relations to establish the category framework before competitors can claim the narrative.
- **Ecosystem-led growth** — Build integrations with popular tools in your ICP's tech stack and leverage integration marketplaces as distribution channels that provide built-in intent signals.

## Common Mistakes
- Targeting too broad a market initially, spreading resources thin and failing to achieve dominance in any segment
- Launching without sales enablement materials ready, causing sales teams to scramble and lose early high-intent leads
- Assuming one GTM motion works for all market segments, applying enterprise sales processes to SMB prospects or vice versa
- Skipping pricing strategy in the GTM plan, treating pricing as a finance decision rather than a strategic positioning decision
- Failing to build feedback loops from early customers, missing the opportunity to iterate the GTM approach while the market is still forming its perception
` },
  { id: 'product-launch', name: 'Product Launch Planning', category: 'marketing', description: 'Plan and execute product launches that generate buzz, drive adoption, and hit revenue targets.', tags: ['launch', 'product', 'campaign', 'coordination'], downloads: 4890, badge: '', date: '2026-03-03', content: `---
name: Product Launch Planning
trigger: When asked to plan a product launch or new feature release
version: 1.0.0
---

# Product Launch Planning

## Purpose
Orchestrate product launches that maximize initial impact and sustain momentum through coordinated cross-functional execution. A great launch creates awareness, drives trial, and converts early adopters into advocates who amplify the message. Launch planning is about making the most of a finite attention window — the market gives you one chance to make a first impression, and preparation determines whether that impression converts into lasting traction.

## When to Trigger
- Launching a new product, major feature, or significant update to market
- Planning a coordinated release across marketing, sales, support, and product teams
- Developing a pre-launch buzz strategy for an upcoming product announcement
- Post-mortem analysis of a previous launch to improve future execution

## Context Gathering
Before starting, check:
- What tier is this launch (new product, major feature, minor update) and what resources are justified?
- What is the target audience for this launch and how aware are they of the problem being solved?
- What is the launch timeline and are all dependencies (product readiness, marketing assets, sales training) on track?
- What channels and assets are available for launch promotion?

## Core Rules

1. **Tier your launch by impact.** Not every release deserves a full launch. Tier 1: new product (full cross-channel campaign). Tier 2: major feature (blog, email, social, sales enablement). Tier 3: minor update (release notes plus in-app notification). Match effort and resources to impact.
2. **Build pre-launch buzz.** Waitlists, teaser content, beta access, and influencer previews create anticipation. A launch with a warm, expectant audience outperforms a cold launch because demand has already been seeded.
3. **Coordinate across all channels simultaneously.** Website update, email blast, social posts, PR outreach, paid ads, in-app announcements, and sales enablement should all go live in a coordinated window to create a concentrated moment of visibility.
4. **Prepare sales and support.** Brief sales on positioning, common questions, and competitive comparisons. Prepare support with FAQs, known issues, and escalation paths. Launches fail when front-line teams are not ready for the surge.
5. **Plan the post-launch equally.** Launch day is just the beginning. Plan week 1 follow-up content, user onboarding optimization, feedback collection, and iteration sprints. Sustained execution after launch drives most of the eventual revenue.
6. **Create a single source of truth.** Build a launch brief document that every team references: messaging, timeline, channel assignments, escalation contacts, and success metrics. Confusion during launch execution wastes the window of maximum attention.
7. **Set up tracking before launch.** Ensure analytics, conversion tracking, UTM parameters, and feedback collection tools are in place and tested before launch day. Data gaps during launch are irreplaceable.
8. **Build a contingency plan.** Prepare for common failure scenarios: server overload, negative press, product bugs, or competitive counter-launches. Having pre-written holding statements and escalation procedures prevents panic.
9. **Leverage early adopters as amplifiers.** Give beta users and loyal customers exclusive early access and prepared content they can share. Customer voices are more credible than brand voices during launch.
10. **Conduct a post-launch retrospective.** Within two weeks of launch, review what worked, what did not, what was missed, and what should change for next time. Document learnings in a shared repository for future launches.

## Output Format
Deliver a launch brief with tier classification, pre-launch timeline with milestones, launch day checklist organized by channel and team, stakeholder assignments with RACI matrix, sales enablement kit contents, support preparation materials, contingency plans, post-launch optimization plan with week 1-4 activities, and success metrics with targets.

## Examples

### Example 1: SaaS Major Feature Launch
**Prompt:** "Plan the launch for our new AI-powered reporting feature that is our biggest release this year."
Classify as Tier 1 launch. Pre-launch (4 weeks out): begin teaser campaign on social, recruit 50 beta users for testimonials, brief press under embargo, create demo videos and sales deck. Launch week: publish blog post and press release simultaneously, send segmented email campaign (existing users get feature tutorial, prospects get awareness messaging), run LinkedIn and Twitter campaign, host a live demo webinar. Post-launch: publish customer success stories at week 2, release advanced tutorial at week 3, analyze adoption data and optimize onboarding at week 4.

## Advanced Techniques
- **Staged exclusivity launches** — Release to beta users first, then waitlist signups, then general availability, creating waves of social proof and FOMO at each stage.
- **Launch amplification partnerships** — Coordinate with integration partners, industry influencers, and media outlets to amplify the launch simultaneously, multiplying reach through aligned timing.
- **Real-time launch monitoring dashboard** — Build a live dashboard tracking signups, feature adoption, social mentions, support tickets, and media coverage during launch day to enable real-time response.
- **Launch content atomization** — Pre-create dozens of content variations (social posts, email snippets, ad creative) that can be deployed rapidly based on which messages resonate during the launch window.

## Common Mistakes
- Launching on a Friday or before a holiday, which limits the team's ability to respond to issues, amplify momentum, and engage with early feedback
- Assuming the product sells itself without marketing support, resulting in a technically excellent release that no one hears about
- Neglecting post-launch activity and momentum, treating launch day as the finish line instead of the starting line
- Failing to coordinate timing across teams, resulting in emails going out before the website is updated or sales receiving their first leads before being briefed
- Overinvesting in launch day spectacle while underinvesting in the sustained marketing required to convert awareness into adoption over the following weeks
` },
  { id: 'pr-strategy', name: 'PR Strategy', category: 'marketing', description: 'Develop public relations strategies that earn media coverage, build credibility, and shape public perception.', tags: ['pr', 'media', 'press', 'reputation'], downloads: 2870, badge: '', date: '2026-03-05', content: `---
name: PR Strategy
trigger: When asked to develop a PR strategy or media relations plan
version: 1.0.0
---

# PR Strategy

## Purpose
Build a PR strategy that earns meaningful media coverage, positions leadership as industry authorities, and shapes the brand narrative in the public eye. PR builds credibility that advertising cannot buy because earned media carries implicit endorsement from trusted publications. A strategic PR program creates a steady drumbeat of coverage that builds brand awareness, drives inbound interest, and provides social proof that amplifies all other marketing efforts.

## When to Trigger
- Launching a product or company that needs media coverage to establish credibility
- Building thought leadership positioning for executives in a specific industry
- Managing communications around significant company milestones, funding, or partnerships
- Developing proactive media relationships before a major announcement

## Context Gathering
Before starting, check:
- What is the most newsworthy aspect of the brand or announcement and why should journalists care right now?
- Which publications and journalists cover this space and what stories have they recently written?
- What company assets are available for press (data, executive spokespeople, customer stories)?
- Is there a timely hook or industry trend that the story can be attached to?

## Core Rules

1. **Lead with newsworthy stories.** Journalists cover news, not marketing. Frame your message as a trend story, a data-backed insight, a contrarian take, or a human interest angle. Always answer "Why should readers care about this right now?"
2. **Build journalist relationships before you need them.** Follow reporters who cover your space, engage with their work, and offer expert commentary on industry trends without asking for coverage. Relationships yield better placements than cold pitches because journalists prioritize sources they trust.
3. **Create a press toolkit.** Assemble a company fact sheet, founder bios, high-res images, brand guidelines, and pre-approved executive quotes. When a journalist is on deadline, being ready with professional assets wins placements over competitors who need time to prepare.
4. **Pitch the angle, not the product.** "We launched a new feature" is not a story. "Remote teams waste 40% of meeting time — here is the data and what to do about it" is a story that can mention your product naturally within a valuable narrative.
5. **Measure beyond impressions.** Track media quality (tier of publication, audience relevance), message pull-through (were your key messages included?), and downstream impact (referral traffic, pipeline, branded search lift, sentiment).
6. **Develop a proactive story calendar.** Map potential story angles to industry events, seasonal trends, data release dates, and cultural moments throughout the year. Proactive pitching is more effective than reactive announcements.
7. **Prepare spokespeople for media interactions.** Train executives on message discipline, bridging techniques, and handling tough questions. An unprepared spokesperson can undermine months of relationship building in a single interview.
8. **Leverage owned data for earned media.** Original research, proprietary surveys, and data analyses from your platform create exclusive story angles that journalists cannot get elsewhere, making your pitches more valuable.
9. **Build a rapid response capability.** When industry news breaks, have a process for quickly developing and distributing expert commentary. Speed matters — the first expert to respond often gets the quote.
10. **Coordinate PR with marketing calendar.** Align PR activities with product launches, content campaigns, and events to create reinforcing waves of visibility rather than scattered, disconnected coverage.

## Output Format
Deliver a PR strategy with key messages per story angle, target media list organized by publication tier, pitch templates for each story angle, press kit contents and distribution plan, spokesperson preparation notes, rapid response protocol, proactive story calendar, and a measurement framework with specific KPIs.

## Examples

### Example 1: Series B Funding Announcement
**Prompt:** "Plan the PR strategy for our $30M Series B led by a top-tier VC."
Embargo the announcement with 3-5 top-tier tech publications, offering exclusive data on growth metrics and market opportunity. Prepare the CEO with key messages: market validation, growth trajectory, and product vision. Coordinate with the VC's PR team for co-amplification. Pitch the angle of the market trend the company represents, not just the funding itself. Support with a blog post, social media campaign, and customer testimonial video released the moment the embargo lifts.

## Advanced Techniques
- **Newsjacking** — Monitor breaking industry news and quickly pitch expert commentary or contrarian takes that ride the wave of existing media interest, inserting your brand into stories already being covered.
- **Data-driven PR campaigns** — Produce annual or quarterly reports using proprietary data that become anticipated industry benchmarks, creating renewable media interest and citation links.
- **Tiered embargo strategy** — Give different exclusive angles to different publication tiers (breaking news exclusive to top tier, deep-dive feature to second tier, industry analysis to trade press) to maximize total coverage.
- **PR-driven SEO synergy** — Target PR placements that include backlinks from high-authority domains, amplifying SEO benefits alongside brand awareness from earned media.

## Common Mistakes
- Mass emailing press releases to irrelevant journalists, which burns relationships and gets your emails filtered as spam
- Pitching without a newsworthy angle or timely hook, giving journalists no reason to cover the story now
- Measuring PR success solely by the number of mentions without evaluating publication quality, audience relevance, or downstream business impact
- Neglecting to prepare spokespeople, resulting in unfocused or off-message interviews that miss key positioning points
- Treating PR as an isolated function rather than integrating it with the broader marketing strategy for compounding impact
` },
  { id: 'media-kit', name: 'Media Kit Creation', category: 'marketing', description: 'Create professional media kits that give journalists and partners everything they need in one package.', tags: ['media-kit', 'press', 'brand-assets', 'pr'], downloads: 2140, badge: '', date: '2026-03-07', content: `---
name: Media Kit Creation
trigger: When asked to create a media kit or press kit
version: 1.0.0
---

# Media Kit Creation

## Purpose
Assemble a media kit that provides journalists, partners, and event organizers with everything they need to feature your brand accurately and attractively without requiring additional back-and-forth. A complete media kit accelerates coverage by removing friction from the publishing process. When a journalist is on deadline, the brand with a ready, professional media kit wins the placement over the competitor who needs two days to assemble assets.

## When to Trigger
- Creating a media kit for a new brand or startup preparing for press outreach
- Updating an outdated media kit with current executives, metrics, and imagery
- Preparing for a major launch, funding round, or event where media attention is expected
- Onboarding a PR agency that needs comprehensive brand assets

## Context Gathering
Before starting, check:
- Who are the primary audiences for the media kit (journalists, event organizers, partners, investors)?
- What brand assets currently exist and which are up to date (logos, photos, bios)?
- What key metrics and milestones can be shared publicly?
- What recent press coverage or awards can be included as social proof?

## Core Rules

1. **Include a one-page company overview.** Cover mission, founding story, key metrics (users, revenue range, growth), and market position. Journalists need the highlight reel, not the annual report, so distill the story into scannable essentials.
2. **Provide multiple logo formats.** Include full color, black, white, and icon-only versions in SVG, PNG, and EPS formats. Specify clear space requirements, color codes (HEX, RGB, CMYK), and minimum size usage guidelines.
3. **Write pre-approved executive bios.** Create 50-word and 150-word versions for each key executive. Include headshots in high resolution (300dpi, 1MB minimum). Journalists will use these verbatim, so write them for publication.
4. **Include product screenshots and lifestyle images.** Provide high-resolution, professionally shot images that tell a visual story. Label each image with a suggested caption and alt text to make a journalist's job easier.
5. **Add recent press coverage and data.** Include links to notable press mentions, key statistics, and any original research. Social proof from existing coverage makes new journalists more confident in featuring you.
6. **Create downloadable and web-accessible versions.** Provide the media kit as both a downloadable ZIP archive and a live web page. The web version should be easy to find from the website footer or "Press" page.
7. **Include boilerplate copy.** Write a 50-word and 100-word company description that journalists can drop directly into articles. Different publications need different lengths, and providing both saves time.
8. **Add a brand style quick-reference.** Include the correct company name spelling, product name capitalizations, brand colors, and font names on a single page so that anyone featuring the brand can get details right.
9. **Provide video assets and B-roll.** Include product demo clips, founder interview clips, and office/team B-roll for broadcast and digital video coverage. Video assets dramatically increase the likelihood of multimedia coverage.
10. **Include clear press contact information.** List the PR contact name, email, phone number, and expected response time. Make it obvious who to reach for interview requests, fact-checking, or additional assets.

## Output Format
Deliver a downloadable media kit containing a company overview one-pager, logo package with usage guidelines, executive bios in multiple lengths with headshots, product screenshots and lifestyle imagery, boilerplate copy in multiple lengths, brand style quick-reference, video assets or links, recent press coverage links, key statistics, and press contact information. Include instructions for a web-accessible version.

## Examples

### Example 1: Startup Media Kit for Series A Announcement
**Prompt:** "Create a media kit for our fintech startup ahead of our Series A press outreach."
Build a one-page company overview highlighting the problem, solution, traction metrics (100K users, $5M ARR, 3x YoY growth), and founding team background. Include founder headshots and bios emphasizing relevant industry experience. Provide product screenshots showing the key user interface, logo files in all formats, and a boilerplate paragraph. Add links to 3 recent press mentions and a quote from the lead investor. Host on a branded /press page with a downloadable ZIP.

## Advanced Techniques
- **Dynamic media kit pages** — Build a web-based media kit that auto-updates with the latest metrics, press coverage, and news, eliminating the need for manual updates.
- **Audience-specific kit variants** — Create tailored versions for different audiences: a press-focused kit with story angles, an events kit with speaker bios and talk topics, and a partner kit with co-marketing assets.
- **Visual brand story module** — Include a curated set of images that tell a visual narrative (founding, growth, customers, product evolution) that journalists can use to illustrate feature-length articles.
- **Embargoed asset distribution** — Create a secure, password-protected section for embargoed materials that can be shared with journalists under NDA before public announcements.

## Common Mistakes
- Low-resolution images that cannot be used in print publications, which have 300dpi minimum requirements
- Outdated statistics or executive information that undermines credibility when a journalist fact-checks
- Overly promotional language that journalists cannot use as-is, forcing them to rewrite everything and reducing the chance your key messages survive editing
- Burying the media kit behind contact forms or login walls that create friction when a journalist is on deadline
- Missing file formats that force journalists to request alternatives, adding delay that can cause them to skip your brand entirely
` },
  { id: 'event-marketing', name: 'Event Marketing', category: 'marketing', description: 'Plan and execute event marketing strategies that drive registrations, engagement, and post-event conversions.', tags: ['events', 'conferences', 'tradeshows', 'experiential'], downloads: 3090, badge: '', date: '2026-03-09', content: `---
name: Event Marketing
trigger: When asked to plan event marketing or conference strategy
version: 1.0.0
---

# Event Marketing

## Purpose
Design event marketing strategies that maximize ROI from conferences, trade shows, and hosted events through meticulous planning across the full event lifecycle. Events are high-investment channels where a single day can generate a quarter's worth of pipeline when executed well, or waste tens of thousands of dollars when planned poorly. The strategy must cover pre-event buzz, during-event execution, and post-event conversion to extract maximum value.

## When to Trigger
- Planning attendance at a major industry conference or trade show
- Hosting a proprietary event (user conference, summit, workshop)
- Evaluating which events to invest in for the annual marketing plan
- Optimizing event ROI when current events are not generating sufficient pipeline

## Context Gathering
Before starting, check:
- What is the total budget including booth, travel, swag, sponsorship, and personnel time?
- What are the specific goals (leads, meetings, partnerships, brand visibility)?
- Who from the team will attend and what are their roles during the event?
- What is the expected attendee profile and how does it align with the target buyer?

## Core Rules

1. **Set specific event goals.** Define the number of leads to capture, meetings to book, partnerships to establish, or brand impressions to make. Generic "brand awareness" goals prevent meaningful ROI measurement and accountability.
2. **Plan the full lifecycle.** Pre-event promotion (email campaigns, social announcements, appointment setting), during-event execution (booth design, talk tracks, lead capture), and post-event follow-up (segmented outreach, content recap). Each phase is critical.
3. **Train the booth team.** Everyone staffing the booth should know the qualifying questions, demo flow, lead capture process, and follow-up protocol. A well-trained team converts 3x more leads than an untrained one because engagement quality matters more than foot traffic.
4. **Create event-exclusive content.** Special offers, limited-access demos, or exclusive research for event attendees. Exclusivity drives booth traffic and gives attendees a compelling reason to engage and remember you.
5. **Follow up within 48 hours.** Event leads go cold fast. Send personalized follow-ups referencing the specific conversation within 2 business days. Automate tier 2-3 leads while personalizing tier 1 outreach.
6. **Pre-book meetings before the event.** Use the attendee list to identify target accounts and book meetings in advance. Pre-scheduled meetings have 5x higher conversion rates than chance booth encounters.
7. **Design the booth for conversation, not decoration.** The booth should facilitate qualifying conversations and demos, not just look impressive. Include a semi-private meeting area, visible demo screens, and conversation-starting activations.
8. **Capture leads with qualification data.** Badge scans capture contact info but not intent. Train booth staff to record notes on each lead's pain points, timeline, and interest level immediately after each conversation.
9. **Create content from the event.** Record sessions, interview attendees, take photos, and post social content in real time. Event content serves double duty as both in-the-moment engagement and post-event marketing assets.
10. **Measure event ROI rigorously.** Track total cost (booth, travel, time, swag, sponsorship) against pipeline generated and deals closed within 90 days. Calculate cost per meeting and cost per opportunity to compare against other channels.

## Output Format
Deliver an event plan with specific goals and success metrics, pre-event promotion timeline, during-event playbook with booth design brief and staff roles, staff training guide with qualifying questions and demo flow, lead capture and qualification workflow, post-event follow-up sequences by lead tier, content capture plan, and ROI tracking framework.

## Examples

### Example 1: SaaS Conference Booth Strategy
**Prompt:** "Plan our presence at SaaStr Annual with a $40K total budget targeting VP-level SaaS leaders."
Pre-event (6 weeks out): identify 100 target accounts from the attendee list and begin outreach to book 30 meetings. Create a booth activation: live "SaaS metrics health check" that generates a personalized report. During event: staff the booth with 4 people in shifts, each trained on the 90-second pitch, qualifying questions, and demo flow. Capture leads with badge scan plus a quick qualification form on tablets. Post-event: send personalized follow-up emails within 24 hours segmented by interest level, share the metrics report with all booth visitors, and brief sales on all tier 1 leads with conversation notes.

## Advanced Techniques
- **Account-based event marketing** — Identify target accounts attending the event and create personalized pre-event outreach, custom booth experiences, and executive dinner invitations for VIP prospects.
- **Satellite event strategy** — Host a dinner, breakfast, or workshop adjacent to the main conference to create intimate, high-value interactions with key prospects outside the noisy expo floor.
- **Real-time social amplification** — Assign a team member to live-post on social media throughout the event, creating visibility for those not attending and generating FOMO that drives booth traffic.
- **Event-triggered automation** — Connect lead capture to marketing automation so that follow-up sequences trigger automatically based on qualification data captured at the booth, ensuring immediate and relevant outreach.

## Common Mistakes
- Attending events without clear goals or lead capture processes, resulting in expensive networking trips with no measurable ROI
- Delaying follow-up beyond 48 hours after the event, by which time leads have forgotten the conversation and moved on
- Spending the entire budget on booth design with nothing left for pre-event promotion, staff training, or post-event follow-up
- Failing to train booth staff on qualification questions and lead capture, resulting in pleasant but unproductive conversations
- Treating all event leads equally instead of segmenting by conversation quality and qualification level for appropriate follow-up
` },
  { id: 'webinar-planning', name: 'Webinar Planning & Promotion', category: 'marketing', description: 'Plan, promote, and execute webinars that attract registrants, deliver value, and generate qualified leads.', tags: ['webinar', 'virtual-events', 'lead-gen', 'education'], downloads: 3740, badge: '', date: '2026-03-11', content: `---
name: Webinar Planning & Promotion
trigger: When asked to plan or promote a webinar
version: 1.0.0
---

# Webinar Planning & Promotion

## Purpose
Execute webinars that attract the right audience, deliver genuine educational value, and convert attendees into qualified leads through structured engagement and follow-up. Webinars are one of the most effective B2B lead generation channels when done well, combining thought leadership positioning with direct lead capture. A single well-executed webinar can generate more qualified pipeline than weeks of content marketing.

## When to Trigger
- Planning a webinar series as a core B2B lead generation channel
- Promoting a specific webinar event with a registration and follow-up strategy
- Optimizing webinar conversion rates from registration to attendance to pipeline
- Repurposing webinar content for ongoing marketing use

## Context Gathering
Before starting, check:
- What topic would the target audience find valuable enough to register and attend live?
- Who are the speakers and do they have credibility with the target audience?
- What channels are available for promotion (email list size, social following, partner networks)?
- What webinar platform is in use and what engagement features does it support (polls, Q&A, chat)?

## Core Rules

1. **Choose topics that solve real problems.** "Product Demo" is not a webinar topic. "How to Reduce Customer Churn by 30% in 90 Days" is. The topic should be valuable even without your product, creating genuine educational incentive to attend.
2. **Promote across multiple channels over 2-3 weeks.** Use email sequences, social posts, partner promotion, paid ads, and website banners. Registrations accumulate over time — a single email is never enough to fill a webinar.
3. **Optimize for the 40% who will not attend live.** Record everything, send the replay within 24 hours, and create a follow-up sequence for no-shows. The replay often generates more leads than the live event and extends the content's lifespan indefinitely.
4. **Engage the audience every 5-7 minutes.** Polls, Q&A prompts, chat questions, and interactive elements prevent drop-off. A 45-minute monologue will lose 50% of attendees by minute 20 regardless of content quality.
5. **Follow up based on engagement level.** Hot leads (attended, asked questions, clicked CTA) get personal outreach. Warm leads (attended, stayed) get a nurture sequence. Cold leads (registered, no-show) get the replay and a different offer.
6. **Optimize the registration page for conversion.** Keep the form short (name, email, company, title), highlight speaker credentials, include social proof (attendee count, company logos), and communicate the specific takeaways registrants will gain.
7. **Send strategic reminder sequences.** Send reminders at 1 week, 1 day, 1 hour, and 15 minutes before the webinar. Each reminder should add incremental value (preview of key insights, speaker background, bonus materials) rather than just repeating the time.
8. **Include a clear, timely CTA during the webinar.** Introduce the product or offer naturally at the 30-35 minute mark after delivering value. Use a limited-time or attendee-exclusive offer to create urgency without being pushy.
9. **Repurpose webinar content aggressively.** Transform each webinar into a blog post, social media clips, an email series, an infographic, and a gated on-demand video. One webinar should produce 10+ content assets.
10. **Analyze and improve with each iteration.** Track registration rate by channel, attendance rate, average watch time, engagement metrics, and conversion to pipeline per webinar. Use this data to optimize topics, formats, and promotion for subsequent webinars.

## Output Format
Deliver a webinar brief with topic and learning objectives, speaker bios and preparation notes, promotion timeline with channel-specific tactics, email sequence (invitation, reminders, post-event), slide outline with engagement points marked, replay distribution strategy, segmented follow-up sequences by engagement level, and a repurposing plan for post-webinar content.

## Examples

### Example 1: B2B SaaS Lead Generation Webinar
**Prompt:** "Plan a webinar to generate leads for our marketing analytics platform targeting CMOs."
Topic: "The CMO Dashboard: 7 Metrics That Actually Predict Revenue (and 5 That Waste Your Time)." Feature a panel with a customer CMO and an industry analyst. Promote over 3 weeks via segmented email (CMO-titled contacts), LinkedIn sponsored content targeting marketing leadership, and partner co-promotion with a complementary martech company. During the webinar, include polls on which metrics attendees currently track and a live "dashboard audit" of a volunteer's setup. Follow up: hot leads (attended 30+ min, asked questions) get a personal demo invitation from an AE. Warm leads get a 5-email nurture with individual metric deep-dives. No-shows get the replay with a condensed highlight reel.

## Advanced Techniques
- **Co-hosted webinars for audience expansion** — Partner with complementary brands to co-host webinars, sharing promotion responsibilities and accessing each other's audiences for net-new lead generation.
- **Interactive workshop format** — Replace passive presentations with hands-on workshops where attendees work on their own data or challenges during the session, creating deeper engagement and higher conversion.
- **Webinar-to-sales pipeline automation** — Connect webinar engagement data (attendance duration, poll responses, Q&A activity) directly to CRM records, enabling sales teams to see engagement context alongside lead information.
- **Evergreen webinar funnels** — Convert top-performing webinars into on-demand experiences that run continuously as automated lead generation funnels with simulated live engagement.

## Common Mistakes
- Webinars that are thinly disguised product demos, which cause high registration-to-attendance drop-off and negative brand perception
- Promoting only via email to the existing list, which generates no net-new leads and limits the program's growth impact
- Treating all registrants the same regardless of engagement, missing the opportunity to prioritize outreach to the most interested leads
- Failing to send replay recordings and follow-up content to no-shows, abandoning leads who registered with genuine intent
- Running webinars without interactive elements, resulting in passive viewing experiences that do not build connection or reveal buying signals
` },
  { id: 'podcast-marketing', name: 'Podcast Marketing', category: 'marketing', description: 'Develop podcast marketing strategies for growing audience, monetization, and leveraging guest appearances.', tags: ['podcast', 'audio', 'content', 'audience-growth'], downloads: 2680, badge: '', date: '2026-03-13', content: `---
name: Podcast Marketing
trigger: When asked to grow a podcast audience or leverage podcasts for marketing
version: 1.0.0
---

# Podcast Marketing

## Purpose
Use podcasts as a strategic marketing channel — whether hosting your own show or appearing as a guest on others — to build deep audience relationships through long-form, intimate content consumption. Podcasts create a unique parasocial connection because listeners spend 30-60 minutes with a host's voice, building trust at a pace no other content format can match. A well-positioned podcast becomes a flywheel for thought leadership, lead generation, and community building.

## When to Trigger
- Launching a branded podcast as a content marketing channel
- Developing a guest appearance strategy to reach new audiences through existing shows
- Growing an existing podcast's audience and improving listener engagement
- Repurposing podcast content across other marketing channels for maximum ROI

## Context Gathering
Before starting, check:
- Is the goal to host a podcast or leverage guest appearances, or both?
- What is the unique angle or differentiator the podcast will occupy in a crowded market?
- What production resources are available (recording setup, editing, show notes writing)?
- What existing podcasts does the target audience listen to and what formats resonate with them?

## Core Rules

1. **Define your podcast's unique angle.** The niche is crowded. Your show needs a clear differentiator: a unique format, a specific audience, a contrarian perspective, or exclusive guest access. Without differentiation, a new podcast is invisible.
2. **Optimize for discoverability.** Use keyword-rich titles and descriptions, maintain a consistent publishing schedule, cross-promote with other shows, and ensure presence on all major platforms including Apple, Spotify, YouTube, and RSS.
3. **Repurpose every episode aggressively.** Each episode should yield blog posts, social clips (30-60 second highlights), newsletter content, quote graphics, and audiograms. Maximize the value of every hour of production effort across all channels.
4. **Use guest appearances strategically.** Being a guest on relevant podcasts puts you in front of established audiences immediately. Prepare a one-sheet with topic ideas, bio, and headshot to make booking easy for hosts.
5. **Build a listener community.** Create a Discord, Slack, or email list where listeners can continue the conversation. Community transforms passive listeners into active advocates who promote the show organically.
6. **Optimize the first 90 seconds.** Podcast retention curves drop sharply in the first two minutes. Start with a compelling hook, preview the episode's key insight, and save the intro music and credits for after you have captured attention.
7. **Create a consistent publishing cadence.** Whether weekly, bi-weekly, or daily, consistency matters more than frequency. Podcast algorithms and listener habits both reward reliable publishing schedules.
8. **Invest in audio quality.** A $100 microphone and basic acoustic treatment is the minimum bar. Poor audio quality is the number one reason listeners abandon a new podcast regardless of content quality.
9. **Develop strategic guest selection criteria.** Choose guests who bring audience overlap (they will share the episode), unique expertise (they provide genuine value), or name recognition (they attract new listeners). Not every guest serves all three purposes.
10. **Build a guest-to-customer pipeline.** When hosting, invite guests who are in your target market. The interview becomes a relationship-building conversation that can naturally progress to a business discussion post-recording.

## Output Format
Deliver a podcast strategy with show concept and positioning, episode format and length, publishing schedule, guest outreach plan and criteria, promotion playbook per episode, repurposing workflow with specific deliverables per episode, community building plan, and growth metrics with targets.

## Examples

### Example 1: B2B SaaS Podcast Launch
**Prompt:** "Launch a podcast for our customer success platform targeting VP-level CS leaders."
Show concept: "Churn Fighters" — 30-minute interviews with CS leaders who have built and scaled customer success programs at high-growth companies. Differentiator: each episode includes a specific "playbook" segment where the guest walks through their exact process for a CS challenge. Publish weekly on Tuesdays. Repurpose each episode into a blog post summary, 3 LinkedIn video clips, a newsletter feature, and a downloadable playbook PDF. Invite CS leaders at target accounts as guests to build relationships.

## Advanced Techniques
- **Podcast-led ABM** — Invite decision-makers at target accounts as guests, using the interview as a relationship-building touchpoint that naturally leads to business conversations.
- **Dynamic ad insertion** — Use DAI to monetize back-catalog episodes and test different CTAs across episodes to optimize conversion from listener to lead.
- **Video-first podcast production** — Record every episode on video for YouTube distribution, then extract audio for podcast platforms, social clips for short-form, and transcripts for blog content.
- **Listener intent signals** — Track which episodes specific listeners consume using private RSS feeds for known contacts, then use content consumption patterns to score leads and trigger outreach.

## Common Mistakes
- Starting a podcast without a clear differentiation strategy, launching into a saturated market with no reason for listeners to choose your show
- Publishing inconsistently, which kills algorithmic favor on podcast platforms and breaks the listener habits that drive retention
- Ignoring YouTube as a podcast distribution channel, missing the largest content discovery platform and the growing audience that prefers video podcasts
- Producing episodes without a repurposing plan, leaving 80% of the content's potential value unrealized
- Focusing exclusively on downloads as a success metric without tracking lead generation, relationship building, and brand authority outcomes
` },
  { id: 'video-marketing', name: 'Video Marketing Strategy', category: 'marketing', description: 'Build a video marketing strategy that drives awareness, engagement, and conversion across platforms.', tags: ['video', 'youtube', 'content', 'visual'], downloads: 4470, badge: '', date: '2026-03-15', content: `---
name: Video Marketing Strategy
trigger: When asked to develop a video marketing strategy
version: 1.0.0
---

# Video Marketing Strategy

## Purpose
Create a video marketing strategy that leverages the most engaging content format across platforms to drive awareness, consideration, and conversion. Video drives higher engagement, better retention, and stronger emotional connection than any other medium because it combines visual, auditory, and narrative elements simultaneously. A systematic video strategy that matches format to platform and funnel stage can dominate attention in ways text and static images cannot.

## When to Trigger
- Building a video content strategy for a brand entering video marketing for the first time
- Developing a YouTube channel strategy as a long-term organic growth investment
- Creating a short-form video strategy for TikTok, Instagram Reels, and YouTube Shorts
- Optimizing an existing video program that produces content but lacks strategic direction

## Context Gathering
Before starting, check:
- What platforms does the target audience use for video consumption and discovery?
- What production capabilities exist in-house (camera equipment, editing skills, on-camera talent)?
- What is the budget for video production and how does that constrain format and frequency?
- What existing content assets (blog posts, webinars, podcasts) could be repurposed into video?

## Core Rules

1. **Match video format to funnel stage.** Short-form (15-60s) for awareness on social. Mid-form (2-10min) for consideration on YouTube. Long-form (10-30min) for decision-stage webinars and demos. Format alignment ensures content matches viewer intent at each stage.
2. **Prioritize the first 3 seconds.** Across every platform, the opening moment determines whether the video gets watched. Hook with movement, text overlay, or a provocative statement immediately because scroll behavior is unforgiving.
3. **Create for platform-native consumption.** Vertical 9:16 for TikTok, Reels, and Shorts. Horizontal 16:9 for YouTube. Square 1:1 for feed posts. Repurposing does not mean uploading the same file everywhere — it means adapting for each platform's format.
4. **Build a consistent series format.** Series create viewing habits and subscriber loyalty. A recurring format such as weekly tips, monthly interviews, or daily challenges is more sustainable and algorithmically favorable than one-off viral attempts.
5. **Optimize for accessibility.** Always include captions because 85% of social video is watched without sound. Use descriptive visuals and clear audio for viewers with different accessibility needs, which also improves engagement for all viewers.
6. **Invest in thumbnails and titles for YouTube.** On YouTube, the thumbnail and title are responsible for 80% of a video's click-through rate. Design custom thumbnails with readable text, expressive faces, and high contrast. Test multiple options.
7. **Create a scalable production workflow.** Batch filming, templatize editing, and systematize publishing to maintain consistent output. A video strategy that depends on heroic effort for each piece is not sustainable.
8. **Repurpose long-form into short-form.** Extract 3-5 short-form clips from every long-form video. Identify the most engaging, surprising, or valuable moments and package them as standalone pieces for social platforms.
9. **Optimize video SEO for YouTube.** Write keyword-rich titles and descriptions, add relevant tags, create chapters with timestamps, and include cards and end screens. YouTube is the second-largest search engine and rewards well-optimized content.
10. **Analyze retention curves.** Study audience retention graphs to identify where viewers drop off. Patterns in drop-off points reveal content, pacing, or structural issues that can be fixed to improve future videos.

## Output Format
Deliver a video strategy with content pillars, format specifications per platform (dimensions, length, style), production workflow and batching schedule, publishing calendar, distribution plan per platform, thumbnail and title strategy for YouTube, repurposing workflow, and performance metrics with targets.

## Examples

### Example 1: B2B Software YouTube Channel
**Prompt:** "Build a YouTube strategy for our data analytics platform targeting data analysts and team leads."
Create three content series: "Data Minute" (60-second quick tips, 3x/week), "Deep Dives" (10-15 minute tutorials on specific analyses, 1x/week), and "Data Leaders" (20-minute interviews with data team managers, 2x/month). Optimize each video with keyword-rich titles targeting search queries analysts actually type. Create custom thumbnails with a consistent brand template. Repurpose each Deep Dive into 3 Shorts, a blog post, and a newsletter segment. Target 1,000 subscribers in month 3 and 10,000 by month 12.

## Advanced Techniques
- **Pattern interrupt editing** — Use frequent visual changes (camera angle switches, B-roll cuts, zoom effects, text overlays) every 3-5 seconds in short-form content to maintain attention in high-scroll environments.
- **Video-first content strategy** — Produce video as the primary content format and derive all other content (blog posts, social, email, podcasts) from video rather than the reverse, since video captures the richest source material.
- **Community-driven content planning** — Use YouTube comments, community posts, and polls to let the audience vote on future topics, creating built-in demand before the content is even produced.
- **YouTube Shorts to long-form pipeline** — Use Shorts to attract new viewers and build subscribers, then convert them into long-form viewers through end-screen CTAs and playlist strategies.

## Common Mistakes
- Over-investing in production quality at the expense of publishing volume, resulting in polished videos that publish too rarely to build audience momentum
- Creating video content without a distribution plan for each platform, assuming uploads will be discovered organically
- Ignoring video SEO on YouTube (titles, descriptions, tags, thumbnails), leaving videos invisible in search results
- Using the same video file across all platforms without adapting format, pacing, and hooks for each platform's native experience
- Measuring success only by views without tracking watch time, subscriber conversion, and downstream business impact
` },
  { id: 'growth-hacking', name: 'Growth Hacking', category: 'marketing', description: 'Apply growth hacking methodologies to find scalable acquisition channels through rapid experimentation.', tags: ['growth', 'experimentation', 'acquisition', 'scaling'], downloads: 5340, badge: '', date: '2026-03-17', content: `---
name: Growth Hacking
trigger: When asked to develop growth strategies or run growth experiments
version: 1.0.0
---

# Growth Hacking

## Purpose
Find scalable, repeatable growth channels through rapid experimentation and data-driven decision-making that prioritizes speed and learning over perfection and process. Growth hacking applies the scientific method to marketing: hypothesize, test, measure, and iterate at a pace that traditional marketing cannot match. The objective is to discover the specific levers that drive disproportionate growth for your unique product and market.

## When to Trigger
- A startup needs to find its primary growth channels with limited budget
- Growth has plateaued and the team needs systematic experimentation to find new levers
- Building a growth team or establishing a growth experimentation framework
- Optimizing unit economics across the full AARRR funnel

## Context Gathering
Before starting, check:
- What is the current North Star metric and what are the baseline numbers for each funnel stage?
- Is analytics infrastructure in place to measure experiment outcomes accurately?
- What is the team's capacity for experiment velocity (how many can run simultaneously)?
- What growth channels have been tried, what worked, and what data exists from past efforts?

## Core Rules

1. **Define your North Star metric.** Choose one metric that best captures the value you deliver to customers, such as weekly active users, revenue per user, or activated accounts. All experiments should ultimately move this metric.
2. **Run experiments in weekly sprints.** Prioritize experiments using the ICE framework (Impact, Confidence, Ease). Launch 3-5 experiments per week. Kill losers fast after statistical validity, and double down on winners.
3. **Focus on the full funnel.** Acquisition gets attention, but activation, retention, revenue, and referral (AARRR) often have higher leverage. A 10% retention improvement usually beats a 10% acquisition improvement in lifetime revenue impact.
4. **Instrument everything.** You cannot improve what you do not measure. Set up analytics, event tracking, and conversion funnels before running experiments. Data quality is non-negotiable because bad data produces bad decisions.
5. **Document and share learnings.** Keep an experiment log with hypothesis, test design, results, and conclusions. Failed experiments teach as much as successful ones, but only if documented and shared with the team.
6. **Model growth quantitatively.** Build a growth model that connects inputs (traffic, conversion rates, activation rates) to outputs (revenue, active users). The model reveals which levers have the highest mathematical impact on growth.
7. **Look for compounding channels.** Prioritize channels and tactics that build on themselves over time: SEO compounds with content, virality compounds with users, and community compounds with engagement. Non-compounding channels like paid ads require continuous investment.
8. **Pursue asymmetric experiments.** Focus on experiments where the upside is large and the downside is small. A failed experiment should cost minimal time and money while a successful one could open a major growth channel.
9. **Build growth into the product.** The most powerful growth levers are embedded in the product itself: viral invitations, network effects, user-generated content, and integrations that expose the product to new audiences.
10. **Maintain experiment velocity.** The number of experiments run per month is one of the strongest predictors of growth team effectiveness. Remove bottlenecks that slow experiment deployment, whether technical, organizational, or resource-based.

## Output Format
Deliver a growth model with key metrics and levers, an experiment backlog prioritized by ICE score, weekly sprint plan with experiment assignments, analytics requirements and instrumentation plan, experiment documentation template, and a reporting cadence for sharing learnings across the organization.

## Examples

### Example 1: Early-Stage SaaS Growth Program
**Prompt:** "Build a growth experimentation framework for our product analytics tool that has 500 users and product-market fit signals."
Define North Star metric: weekly active analyzing users. Map the AARRR funnel: Acquisition (blog, SEO, Product Hunt), Activation (first dashboard created within 24 hours), Retention (weekly return rate), Revenue (free-to-paid conversion), Referral (invite rate). Build the ICE-prioritized backlog: test 5 different onboarding flows (high impact, high confidence), experiment with viral sharing of public dashboards (high impact, medium confidence), A/B test pricing page (high impact, low ease). Run 4 experiments per week with a Monday planning and Friday review cadence.

## Advanced Techniques
- **Growth loops over funnels** — Design self-reinforcing growth loops where output from one stage feeds back as input to an earlier stage (user creates content, content attracts visitors, visitors become users), creating compounding growth.
- **Paywall and pricing experiments** — Test different free-to-paid boundaries, trial lengths, feature gates, and pricing tiers as growth levers, since pricing architecture directly controls conversion and revenue.
- **Activation metric optimization** — Identify the "magic number" (the activation event that correlates with long-term retention) and optimize every onboarding element to drive users to that moment faster.
- **Channel-market fit testing** — Systematically test each potential acquisition channel with minimum viable campaigns to identify which channels connect with your specific audience before investing heavily.

## Common Mistakes
- Random tactics without a systematic experimentation framework, making it impossible to learn or scale what works
- Focusing only on top-of-funnel acquisition while ignoring activation, retention, and referral where the highest-leverage opportunities often exist
- Running experiments without clear success criteria defined upfront, leading to ambiguous results and post-hoc rationalization
- Abandoning experiments too early before reaching statistical significance or running them too long past the point of diminishing returns
- Treating growth hacking as a collection of tricks rather than a disciplined scientific process of hypothesis testing and iteration
` },
  { id: 'viral-loops', name: 'Viral Loop Design', category: 'marketing', description: 'Design viral loops and product mechanics that turn users into distribution channels for organic growth.', tags: ['viral', 'product-led', 'loops', 'organic-growth'], downloads: 2750, badge: '', date: '2026-03-19', content: `---
name: Viral Loop Design
trigger: When asked to design viral mechanics or improve viral coefficient
version: 1.0.0
---

# Viral Loop Design

## Purpose
Engineer product mechanics where existing users naturally bring in new users through normal product usage, creating a self-reinforcing growth engine. Viral loops create exponential growth when the viral coefficient (K-factor) exceeds 1.0, meaning each user brings in more than one additional user. Even loops with K-factors below 1.0 meaningfully amplify paid and organic acquisition by adding a multiplier to every user gained through other channels.

## When to Trigger
- Designing product features that have inherent sharing or collaboration mechanics
- Analyzing and optimizing existing viral mechanics that underperform their potential
- Evaluating whether a product's core value proposition can support viral distribution
- Building referral and sharing infrastructure into a product roadmap

## Context Gathering
Before starting, check:
- What actions within the product naturally require or benefit from involving another person?
- What is the current K-factor (if sharing exists) and where in the loop is the biggest drop-off?
- How does the recipient experience the product when they first encounter it through a share?
- What incentives (if any) currently exist for sharing and how effective are they?

## Core Rules

1. **Embed sharing into the core experience.** The best viral loops are inseparable from the product's value. Calendly's scheduling link, Loom's video share, and Figma's collaboration invite are viral because sharing is using the product.
2. **Minimize friction in every step.** Map the viral loop: user action, invitation or share, recipient experience, and conversion. Remove every unnecessary click, form field, and decision point at each stage because each friction point compounds into massive loop decay.
3. **Make the recipient's first experience valuable.** The person receiving the share or invite must immediately see value before being asked to sign up. If they land on a signup wall before experiencing the product, the loop breaks.
4. **Calculate and optimize K-factor.** K equals invitations per user multiplied by conversion rate per invitation. Track both components separately. A K-factor above 0.5 meaningfully accelerates growth even if it does not reach 1.0.
5. **Incentivize the right moment.** Prompt sharing when the user has just experienced value such as completing a task or achieving a result, not during onboarding when they have not yet seen the benefit.
6. **Design for the receiver, not just the sender.** The shared content or invitation must provide clear value or context to the recipient. A generic "Join me on [App]" performs far worse than "Here is the report I created for you."
7. **Track the full loop with granular analytics.** Instrument every step: share initiated, share completed, recipient viewed, recipient engaged, and recipient converted. Identify the step with the largest drop-off and focus optimization there.
8. **Test multiple viral mechanics simultaneously.** Direct invites, public content sharing, embedded product links, and social proof mechanics all work differently. Test multiple approaches to find which loop works best for your product.
9. **Reduce time-to-value for recipients.** The faster a new user reaches their first moment of value, the more likely they are to become a sender themselves, completing the loop. Optimize onboarding specifically for virally acquired users.
10. **Prevent viral mechanics from becoming spam.** Design rate limits, opt-out mechanisms, and quality signals into sharing features. Users who feel their contacts were spammed will churn, destroying long-term growth.

## Output Format
Deliver a viral loop diagram with each step mapped, K-factor calculation with current metrics, step-by-step user flow with conversion rates, friction audit per step with optimization priorities, experiment backlog for loop optimization, and benchmark targets for K-factor improvement.

## Examples

### Example 1: Collaboration Tool Viral Loop
**Prompt:** "Design viral mechanics for our team wiki product to drive organic user growth."
Map the core viral loop: User creates a wiki page, shares it with a teammate for review or editing, teammate views the page (value-first, no signup required to read), teammate wants to edit or comment and creates a free account. Optimize the share step: one-click sharing via link, email, or Slack with a personalized message. Optimize the receiver experience: the shared page loads instantly with full content visible, and the signup prompt appears only when the recipient takes an action that requires an account. Calculate K-factor: if 40% of users share a page weekly, each share averages 2 recipients, and 15% of recipients convert, K = 0.4 x 2 x 0.15 = 0.12. Target K = 0.3 through friction reduction and sharing prompt optimization.

## Advanced Techniques
- **Network effect amplification** — Identify the threshold at which the product becomes significantly more valuable with more users and engineer onboarding to reach that threshold as quickly as possible.
- **Cross-platform viral loops** — Design loops that extend beyond the product to social media, email, and messaging platforms where shared content creates visible brand impressions for non-users.
- **Incentive-layered virality** — Combine intrinsic viral mechanics (sharing is useful) with extrinsic incentives (referral rewards) to amplify K-factor beyond what either approach achieves alone.
- **Viral content mechanics** — Build features that help users create shareable output (reports, graphics, badges, certificates) that naturally includes your brand and product link.

## Common Mistakes
- Forcing sharing that does not add value for the recipient, creating an experience that feels spammy and erodes trust in the sender
- Measuring viral growth without tracking the full loop conversion, missing the specific step where the loop breaks down
- Spammy invitation mechanics that damage brand reputation and cause existing users to reduce sharing activity
- Requiring signup before the recipient experiences value, breaking the loop at the most critical conversion point
- Over-incentivizing sharing volume without quality controls, resulting in low-quality invitations that convert poorly and annoy recipients
` },
  { id: 'cro', name: 'Conversion Rate Optimization', category: 'marketing', description: 'Systematically improve conversion rates through data analysis, hypothesis testing, and user experience optimization.', tags: ['cro', 'conversion', 'optimization', 'testing'], downloads: 5120, badge: 'popular', date: '2026-03-20', content: `---
name: Conversion Rate Optimization
trigger: When asked to improve conversion rates or optimize a funnel
version: 1.0.0
---

# Conversion Rate Optimization

## Purpose
Increase the percentage of visitors who take desired actions through systematic diagnosis, hypothesis formation, and rigorous testing. CRO extracts more value from existing traffic, making it often the highest-ROI marketing investment available because it multiplies the return on every dollar spent driving traffic. A disciplined CRO program creates a compounding advantage where each test improves upon the last.

## When to Trigger
- Landing pages or key conversion points are underperforming industry benchmarks
- Traffic is growing but conversion rates are flat or declining
- Establishing a systematic testing program to replace opinion-based design decisions
- Evaluating a major redesign with quantitative evidence before committing resources

## Context Gathering
Before starting, check:
- What are the current conversion rates at each key funnel step and how do they compare to benchmarks?
- What analytics, heatmap, and session recording tools are currently in place?
- What is the monthly traffic volume on the pages being optimized (determines test feasibility)?
- Have any previous tests been run and what were the results?

## Core Rules

1. **Diagnose before prescribing.** Analyze analytics data (where do users drop off?), heatmaps (what do they interact with?), session recordings (where do they struggle?), and user feedback (what do they say?) before forming hypotheses. Diagnosis prevents wasting test cycles on low-impact changes.
2. **Prioritize by impact and traffic.** Optimize high-traffic pages first. A 1% improvement on a page with 100K monthly visitors has 10x the impact of a 10% improvement on a 1K-visitor page.
3. **Test one variable at a time.** A/B tests must isolate the variable being tested. Changing the headline, button color, and layout simultaneously makes it impossible to know what drove the result, undermining the entire testing program's learnings.
4. **Run tests to statistical significance.** Use a 95% confidence level minimum. Calculate required sample size before starting. Do not peek at results daily and stop early because this introduces selection bias that invalidates results.
5. **Document and build on learnings.** Each test produces insights whether it wins or loses. Build a testing library that informs future hypotheses and prevents retesting known answers.
6. **Focus on value proposition before aesthetics.** A clearer value proposition will always outperform a prettier design. Test messaging, offers, and positioning before colors, fonts, and layout because substance drives conversion more than style.
7. **Optimize the full conversion path.** A landing page test that improves sign-up rate by 20% is wasted if the next step has 80% drop-off. Map and optimize the entire path from first impression to completed conversion.
8. **Use qualitative data to generate hypotheses.** Surveys, user interviews, support tickets, and chat transcripts reveal why users do not convert. Quantitative data shows where they drop off; qualitative data explains the reason.
9. **Account for secondary effects.** A change that increases form submissions by 30% but decreases lead quality by 40% is a net negative. Track downstream metrics alongside the primary test metric.
10. **Build a testing velocity cadence.** Aim for 2-4 tests per month depending on traffic volume. Consistent testing velocity produces compounding improvements that outperform periodic redesign sprints.

## Output Format
Deliver a CRO audit with quantitative data analysis (funnel drop-off, page-level metrics), qualitative insights (user feedback, session recordings), prioritized hypothesis list with expected impact, test designs with success criteria and required sample sizes, a testing roadmap with timeline, and a documentation template for capturing learnings.

## Examples

### Example 1: SaaS Sign-Up Page Optimization
**Prompt:** "Improve the conversion rate on our free trial sign-up page which currently converts at 2.8% from paid traffic."
Diagnose: review heatmaps to see if users scroll past the fold, analyze session recordings for hesitation patterns, and survey bounce traffic with an exit poll. Identify that 65% of visitors never scroll below the hero section and the form asks for 7 fields. Hypothesis 1: reducing the form to 3 fields (name, email, company) will increase sign-up rate by 25%. Hypothesis 2: adding customer logos and a testimonial above the fold will increase conversion by 15%. Run Hypothesis 1 first (higher expected impact, easier implementation).

## Advanced Techniques
- **Bayesian A/B testing** — Use Bayesian statistical methods that provide continuous probability estimates rather than binary pass/fail, enabling faster decision-making with smaller sample sizes.
- **Personalized experience testing** — Test different page variants for different audience segments (by source, device, or persona) rather than one-size-fits-all, uncovering segment-specific conversion drivers.
- **Sequential testing programs** — Design multi-phase testing programs where each test builds on the previous winner, compounding improvements systematically rather than testing in isolation.
- **Revenue-per-visitor optimization** — Optimize for revenue per visitor rather than conversion rate alone, ensuring that changes increase both quantity and quality of conversions.

## Common Mistakes
- Making changes based on opinions, design preferences, or executive requests without testing, which often decreases conversion rates
- Stopping tests before reaching statistical significance, leading to false positives that roll out changes that do not actually perform better
- Testing cosmetic changes like button colors when fundamental value proposition, pricing, or messaging issues are the real conversion barriers
- Running too many simultaneous tests that interact with each other, making it impossible to attribute results to specific changes
- Ignoring mobile optimization when mobile traffic represents 50%+ of visitors and typically converts at lower rates than desktop
` },
  { id: 'ab-testing-marketing', name: 'A/B Testing for Marketing', category: 'marketing', description: 'Design and execute rigorous A/B tests that produce statistically valid insights for marketing decisions.', tags: ['ab-testing', 'experimentation', 'statistics', 'optimization'], downloads: 3680, badge: '', date: '2026-03-21', content: `---
name: A/B Testing for Marketing
trigger: When asked to design or analyze A/B tests for marketing
version: 1.0.0
---

# A/B Testing for Marketing

## Purpose
Run statistically rigorous A/B tests that produce reliable insights for marketing optimization decisions. Proper testing methodology prevents costly decisions based on random noise disguised as data, which is the most expensive mistake in optimization. A disciplined testing program builds a library of validated insights that compounds into a significant competitive advantage over organizations that make changes based on intuition.

## When to Trigger
- Designing A/B tests for landing pages, emails, ads, or pricing
- Establishing a testing methodology and governance framework for a marketing team
- Analyzing completed test results and making implementation decisions
- Resolving internal disagreements about marketing changes with data rather than opinions

## Context Gathering
Before starting, check:
- What is the current conversion rate for the metric being tested and what is the minimum detectable effect that matters?
- What is the weekly traffic or sample volume available for the test?
- What testing platform is in use and does it support proper randomization and statistical analysis?
- Have previous tests been run on this page or element, and what was learned?

## Core Rules

1. **Start with a clear hypothesis.** "Changing X to Y will increase Z by N% because [reason]." Without a hypothesis, you are exploring, not testing, and exploration needs different methodology.
2. **Calculate sample size before starting.** Use a power calculator with your current conversion rate, minimum detectable effect, and desired confidence level (95% minimum). Running tests without adequate sample size wastes time and produces unreliable results.
3. **Randomize and split properly.** Users must be randomly assigned and see only one variant for the test duration. Cookie-based splitting, not session-based, ensures consistent experiences and prevents crossover contamination.
4. **Measure the right metric.** Your primary metric should be the action closest to revenue such as purchases, signups, or qualified leads. Secondary metrics like clicks and time on page are informational but should not determine the winner.
5. **Wait for full cycles.** Run tests for at least 1-2 full business cycles, typically 2 weeks minimum, to account for day-of-week, time-of-month, and payday effects that skew short tests.
6. **Pre-register your analysis plan.** Before the test starts, document the primary metric, the minimum sample size, the confidence level, and the decision criteria. This prevents post-hoc rationalization and cherry-picking of favorable metrics.
7. **Control for external variables.** Ensure nothing else changes during the test that could influence results: no simultaneous campaigns, no seasonal events, no product changes. Uncontrolled variables invalidate test results.
8. **Analyze results by segment.** After evaluating the overall result, check for meaningful differences between segments (device, traffic source, new vs. returning users). A test that is flat overall may be strongly positive for one segment.
9. **Account for practical significance.** A statistically significant 0.1% improvement may not be worth implementing if it adds complexity. Define the minimum improvement threshold that justifies implementation before reviewing results.
10. **Build institutional testing knowledge.** Maintain a central repository of all test results, hypotheses, and learnings. This prevents repeating failed tests and enables new team members to build on existing knowledge.

## Output Format
Deliver a test document with hypothesis statement, sample size calculation with assumptions, test design (variants, split ratio, duration estimate), primary and secondary metrics, pre-registered analysis plan, decision criteria (including minimum practical significance), and a results template for post-test documentation.

## Examples

### Example 1: Email Subject Line A/B Test
**Prompt:** "Test whether benefit-focused or curiosity-focused subject lines drive higher open rates for our weekly newsletter."
Hypothesis: "Curiosity-focused subject lines ('You won't believe what happened to open rates this quarter') will increase open rates by 15% compared to benefit-focused subject lines ('3 tactics that doubled our open rates') because curiosity creates an information gap that motivates opens." Send to a random 50/50 split of the 40,000-subscriber list. Primary metric: open rate. Secondary metric: click-through rate. Run for 3 weekly sends to achieve adequate sample size and control for topic variation. Decision criteria: declare a winner at 95% confidence with a minimum 10% relative improvement.

## Advanced Techniques
- **Sequential testing** — Use sequential analysis methods that allow valid peeking at results without inflating false positive rates, enabling faster decision-making while maintaining statistical rigor.
- **Multi-armed bandit testing** — For high-traffic, time-sensitive tests, use bandit algorithms that automatically shift traffic toward winning variants while still collecting data, reducing opportunity cost.
- **Stratified randomization** — Ensure balanced representation of key segments (device type, traffic source, geography) in each test variant to reduce variance and improve test sensitivity.
- **Long-term holdout groups** — Maintain a persistent control group that does not receive any test treatments to measure the cumulative effect of all optimizations over time.

## Common Mistakes
- Calling tests early based on exciting preliminary results, which inflates false positive rates and leads to implementing changes that do not actually perform better
- Testing too many variants simultaneously, which dilutes sample size per variant and extends the time needed to reach statistical significance
- Ignoring segment-level effects in aggregate results, missing situations where a test harms one segment while helping another
- Using the wrong statistical test for the metric type (applying parametric tests to non-normal distributions or ignoring the multiple comparisons problem)
- Treating every test as pass/fail without extracting directional learnings from inconclusive results that can inform better hypotheses
` },
  { id: 'landing-page-optimization', name: 'Landing Page Optimization', category: 'marketing', description: 'Optimize landing pages for maximum conversion through systematic testing of copy, layout, and UX elements.', tags: ['landing-page', 'optimization', 'conversion', 'ux'], downloads: 4950, badge: '', date: '2026-03-22', content: `---
name: Landing Page Optimization
trigger: When asked to optimize or improve a landing page
version: 1.0.0
---

# Landing Page Optimization

## Purpose
Maximize landing page conversion rates through systematic optimization of messaging, design, and user experience based on data rather than assumptions. A well-optimized landing page can double conversion rates without increasing traffic spend, making it the highest-leverage improvement for any campaign with paid traffic. Every element on the page should serve one purpose: moving the visitor toward the conversion action.

## When to Trigger
- Building new landing pages for ad campaigns, product launches, or lead generation
- Auditing underperforming landing pages with low conversion rates
- Conducting systematic optimization of high-traffic conversion pages
- Testing landing page variants to improve campaign ROAS

## Context Gathering
Before starting, check:
- What is the traffic source and what message or promise brought the visitor to this page?
- What is the current conversion rate and how does it compare to industry benchmarks?
- What data exists from analytics, heatmaps, and session recordings about visitor behavior?
- What is the primary conversion action and what information is the visitor missing to take it?

## Core Rules

1. **Ensure message match.** The landing page headline and content must directly match the ad, email, or link that brought the visitor. Disconnect between the traffic source and landing page kills conversion rates because visitors who feel misled bounce immediately.
2. **Optimize above the fold.** The hero section must communicate the value proposition, show social proof, and present a CTA without requiring scrolling. Test hero layouts rigorously because they have the highest conversion impact of any page section.
3. **Reduce form friction.** Every additional form field reduces conversions by 5-10%. Ask only for what is necessary at this stage and use progressive profiling to collect more data over time as the relationship deepens.
4. **Use directional cues.** Arrows, eye gaze in photos, and visual flow should guide the visitor's attention toward the CTA. Heatmaps reveal where attention actually goes versus where you intend it to go.
5. **Speed matters.** Every second of load time reduces conversions by approximately 7%. Optimize images, minimize scripts, and use a CDN. Test mobile load speed specifically because it is almost always slower than desktop.
6. **Write benefit-driven copy.** Headlines should articulate the visitor's desired outcome, not the product's features. "Double your email revenue in 30 days" outperforms "Advanced email marketing platform" because visitors care about results.
7. **Include social proof near the CTA.** Customer logos, testimonial quotes, review scores, or user counts placed near the conversion action reduce hesitation at the moment of decision. Social proof is most effective when it is specific and relevant.
8. **Eliminate navigation and exit points.** Landing pages should have one job. Remove header navigation, footer links, and any other element that gives visitors an alternative to the CTA. Focused pages convert higher than pages with escape routes.
9. **Design for mobile as the primary experience.** Test and optimize the mobile version first, then adjust for desktop. Mobile traffic typically represents 50-70% of landing page visits and converts at lower rates, making mobile optimization the highest-impact improvement.
10. **Use urgency and scarcity authentically.** Limited-time offers, countdown timers, and availability indicators increase conversion when genuine. Fake urgency damages trust and brand perception when visitors discover the same "limited offer" next week.

## Output Format
Deliver a landing page audit with heatmap analysis, above-fold optimization recommendations, copy recommendations with before/after examples, form optimization plan, speed improvement priorities, social proof placement strategy, mobile-specific optimization, and a prioritized A/B test roadmap.

## Examples

### Example 1: SaaS Demo Request Landing Page
**Prompt:** "Optimize our demo request page that converts at 3.2% from Google Ads traffic."
Audit reveals: headline says "Schedule a Demo" (feature, not benefit), form has 8 fields, no social proof above the fold, and mobile load time is 4.1 seconds. Recommendations: rewrite headline to "See How [Customer] Increased Revenue 40% — Get Your Personalized Demo" (benefit-driven, social proof), reduce form to 4 fields (name, email, company, company size), add customer logos and a testimonial quote above the fold, compress images and defer non-critical scripts to hit 2-second mobile load time. Test headline change first (highest expected impact).

## Advanced Techniques
- **Dynamic landing pages** — Dynamically swap headlines, images, and CTAs based on the referring ad, keyword, or audience segment to create perfect message match at scale without building separate pages.
- **Multi-step forms** — Replace long single-page forms with multi-step wizard flows that show progress. Multi-step forms can increase conversions by 20-50% for complex B2B lead capture.
- **Exit-intent optimization** — Deploy exit-intent popups with a secondary offer (content download, newsletter signup) to capture value from visitors who are about to leave without converting on the primary CTA.
- **Scroll depth-triggered CTAs** — Show different CTAs or offers based on how far the visitor has scrolled, presenting the right conversion opportunity based on engagement level.

## Common Mistakes
- Navigation links that give visitors escape routes off the landing page, diluting conversion by offering alternatives to the primary action
- Stock photos that do not represent your actual product or customer, creating a disconnect that reduces trust and credibility
- Loading speed over 3 seconds on mobile, which causes the majority of mobile visitors to abandon before the page fully renders
- Writing headlines that describe the product rather than the outcome the visitor wants, failing to capture attention or communicate value
- Ignoring the traffic source context when designing the page, creating a generic experience that does not continue the conversation started by the ad or email
` },
  { id: 'funnel-optimization', name: 'Funnel Optimization', category: 'marketing', description: 'Analyze and optimize conversion funnels to reduce drop-off at each stage and increase end-to-end conversion.', tags: ['funnel', 'optimization', 'conversion', 'analytics'], downloads: 4310, badge: '', date: '2026-03-23', content: `---
name: Funnel Optimization
trigger: When asked to analyze or optimize a conversion funnel
version: 1.0.0
---

# Funnel Optimization

## Purpose
Identify and fix the biggest conversion leaks in your marketing and sales funnel through systematic data analysis and targeted optimization. Improving the weakest stage of the funnel has more impact than improving any already-strong stage because the weakest point determines the throughput of the entire system. Funnel optimization is the discipline of finding where value leaks out and plugging those holes in priority order.

## When to Trigger
- Conversion rates are declining across the customer acquisition funnel
- Revenue is not scaling proportionally with traffic increases
- Diagnosing where and why prospects drop off between first touch and purchase
- Building a comprehensive view of the customer acquisition path for optimization planning

## Context Gathering
Before starting, check:
- What is the full funnel definition from first touch to closed deal, and what are conversion rates at each stage?
- What analytics tools are in place and can they track users across the full funnel path?
- What segments (traffic source, device, geography, persona) have enough volume for meaningful analysis?
- What previous optimization efforts have been made and what were their results?

## Core Rules

1. **Visualize the full funnel with actual numbers.** Map every stage from first touch to closed deal with real conversion rates. The biggest percentage drop-off indicates the highest-leverage optimization opportunity.
2. **Fix the leakiest stage first.** If 70% drop off between landing page and signup, that is the priority, not optimizing the 5% drop between pricing and checkout. Work on the biggest leak regardless of its funnel position.
3. **Analyze by segment.** Aggregate funnel data hides segment-level insights. Break down by traffic source, device, geography, and persona. One segment may convert at 5% while another converts at 0.5%, and the fix for each is different.
4. **Add micro-conversions between stages.** If there is a big gap between stage A and stage B, add an intermediate step. Progress bars, email capture before full signup, or free trials bridge long conversion gaps and maintain momentum.
5. **Reduce time-in-stage.** Speed matters for funnels. Measure how long prospects stay at each stage. Automated nurture, retargeting, and urgency elements reduce decision time and prevent the drop-off that comes from delayed engagement.
6. **Calculate the revenue impact of each leak.** Quantify how much revenue is lost at each drop-off point. A 10% improvement at a high-volume stage may be worth more than a 50% improvement at a low-volume stage. Prioritize by dollar impact.
7. **Map abandonment reasons, not just abandonment rates.** Use exit surveys, session recordings, and user interviews to understand why people leave at each stage. The reason determines the fix.
8. **Optimize the transitions between stages.** Often the biggest friction is not within a stage but between stages: the handoff from marketing to sales, from free trial to paid, or from cart to checkout. Smooth transitions preserve momentum.
9. **Track cohort progression over time.** Analyze how different monthly or weekly cohorts move through the funnel over time. Cohort analysis reveals whether the funnel is improving, degrading, or stable across periods.
10. **Set stage-specific conversion targets.** Define benchmark conversion rates for each funnel stage and set improvement targets. Without targets, optimization becomes aimless exploration rather than directed improvement.

## Output Format
Deliver a funnel visualization with conversion rates per stage, drop-off analysis with quantified revenue impact, segment breakdown by traffic source, device, and persona, abandonment reason analysis, optimization recommendations ordered by expected revenue impact, stage-specific conversion targets, and an implementation roadmap.

## Examples

### Example 1: SaaS Free-to-Paid Funnel Optimization
**Prompt:** "Our funnel converts: 100K visitors, 5K signups (5%), 1K activated (20%), 200 paid (20%). Where should we focus?"
The biggest absolute leak is visitor-to-signup at 95% drop-off (95K lost). The biggest proportional leak is signup-to-activation at 80% drop-off (4K lost). However, the revenue impact analysis reveals that improving activation from 20% to 40% would double paid customers (from 200 to 400), while improving visitor-to-signup from 5% to 6% adds only 40 paid customers. Focus on activation first: analyze what activated users do differently, identify the "aha moment," and redesign onboarding to drive users to that moment faster.

## Advanced Techniques
- **Funnel velocity optimization** — Measure and optimize the time between stages, not just the conversion rate. Faster funnel velocity means more conversions per period even at the same percentage rates.
- **Predictive funnel modeling** — Use historical data to build models that predict which prospects are likely to stall or drop off at each stage, enabling proactive intervention before the loss occurs.
- **Dynamic funnel pathing** — Allow different user types to follow different funnel paths based on their behavior, skipping unnecessary stages for high-intent users while nurturing low-intent users through additional steps.
- **Cross-funnel dependency mapping** — Identify how changes in one funnel stage affect downstream stages, preventing optimizations that improve one metric while damaging another.

## Common Mistakes
- Optimizing top-of-funnel when the real leak is mid-funnel, investing in more traffic that will also drop off at the same bottleneck
- Analyzing funnel data only in aggregate without segmentation, missing the segment-specific issues that drive overall underperformance
- Adding funnel stages that increase friction without adding value, making the path to conversion longer without improving conversion quality
- Confusing correlation with causation in funnel analysis, implementing changes based on observed patterns without testing the causal relationship
- Treating funnel optimization as a one-time project rather than an ongoing discipline with regular analysis and testing cadence
` },
  { id: 'customer-journey-mapping', name: 'Customer Journey Mapping', category: 'marketing', description: 'Map complete customer journeys to identify pain points, opportunities, and moments that matter most.', tags: ['journey-map', 'customer-experience', 'touchpoints', 'insights'], downloads: 4670, badge: 'new', date: '2026-04-01', content: `---
name: Customer Journey Mapping
trigger: When asked to map or analyze the customer journey
version: 1.0.0
---

# Customer Journey Mapping

## Purpose
Create detailed customer journey maps that reveal the actual experience customers have across all touchpoints, exposing gaps between intended experience and reality. Journey maps are a diagnostic tool that makes invisible customer friction visible and actionable. By documenting the customer's perspective across every interaction, journey maps align cross-functional teams around a shared understanding of the customer experience and prioritize improvements by impact.

## When to Trigger
- Understanding why customers churn, complain, or fail to adopt key features
- Redesigning the customer experience across multiple touchpoints and departments
- Aligning cross-functional teams (marketing, sales, product, support) around the customer perspective
- Identifying the highest-impact opportunities for customer experience improvement

## Context Gathering
Before starting, check:
- What customer segments or personas need separate journey maps?
- What data sources are available (customer interviews, survey data, analytics, support tickets, NPS)?
- What is the scope of the journey being mapped (full lifecycle or specific phase like onboarding)?
- Who are the internal stakeholders who own different stages of the journey?

## Core Rules

1. **Map from the customer's perspective, not the company's.** Document what the customer thinks, feels, does, and needs at each stage. Internal process maps are not journey maps because the customer's lived experience is the subject.
2. **Include emotional highs and lows.** Plot the emotional arc alongside the functional journey. Moments of delight, frustration, confusion, and relief are the most important insights for improvement because emotions drive loyalty and churn decisions.
3. **Document all touchpoints and channels.** Website, email, chat, phone, social media, in-person, and third-party review sites. Customers do not think in channels — they think in experiences, and the handoffs between channels are often the weakest points.
4. **Identify moments of truth.** Find the 3-5 moments that disproportionately influence customer perception and loyalty. These are where investment in experience improvement has the highest return on customer satisfaction and retention.
5. **Validate with real customer data.** Use interviews, surveys, support tickets, and analytics to build the map rather than internal assumptions. Journey maps based on guesses are fiction that feels productive but produces no real insight.
6. **Map the backstage process alongside the frontstage.** Document the internal processes, systems, and handoffs that support each customer-facing touchpoint. This reveals operational bottlenecks and ownership gaps that cause customer-facing failures.
7. **Include time dimensions.** Note how long each stage takes, how long customers wait between stages, and where delays cause frustration or abandonment. Time is often the most underappreciated dimension of customer experience.
8. **Segment journeys by outcome.** Map separate journeys for customers who succeeded (retained, expanded) and those who failed (churned, complained). Comparing successful and unsuccessful journeys reveals where the experience breaks for some but not others.
9. **Quantify the pain points.** Where possible, attach business metrics to each pain point: support ticket volume, churn correlation, NPS impact, or revenue at risk. Quantification enables business-case prioritization of improvements.
10. **Assign ownership for each improvement.** Every identified gap or opportunity must have a named owner and a timeline. Journey maps without action plans are artifacts, not tools.

## Output Format
Deliver a visual journey map with stages, customer actions and thoughts, touchpoints by channel, emotional curve, pain points with severity ratings, backstage processes, time dimensions, quantified business impact per pain point, prioritized improvement recommendations, and an ownership matrix with timeline.

## Examples

### Example 1: SaaS Customer Onboarding Journey
**Prompt:** "Map the onboarding journey for our project management tool to understand why 60% of users do not activate."
Interview 15 customers who activated and 10 who did not. Map the journey from sign-up through first 30 days. Identify that the emotional curve dips sharply during the "import existing data" step where users encounter a confusing interface and no progress indicator. Discover that users who do not receive the day-2 email with a tutorial video are 3x less likely to activate. Document the moment of truth: "creating their first project with real data" is the activation event that predicts long-term retention. Recommend redesigning the import flow, adding a progress indicator, and ensuring 100% delivery of the onboarding email sequence.

## Advanced Techniques
- **Data-enriched journey mapping** — Overlay behavioral analytics, heatmaps, and session recordings on the journey map to validate qualitative findings with quantitative evidence at each touchpoint.
- **Journey orchestration** — Use the journey map to design automated interventions at critical moments, triggering help content, support outreach, or incentives when customers approach known friction points.
- **Cross-persona journey comparison** — Map the same journey for multiple personas side by side to identify where experiences diverge and where persona-specific solutions are needed.
- **Longitudinal journey tracking** — Establish ongoing journey measurement using triggered surveys and behavioral markers at key moments, turning journey mapping from a periodic exercise into continuous monitoring.

## Common Mistakes
- Building journey maps in a conference room without customer input, producing maps that reflect internal assumptions rather than customer reality
- Creating one generic map when different personas have fundamentally different journeys, masking persona-specific friction points
- Mapping the journey without assigning ownership for improvements, producing a beautiful artifact that leads to no action
- Focusing only on the digital journey while ignoring offline touchpoints, word-of-mouth influence, and third-party interactions
- Treating journey mapping as a one-time project rather than a living document that is updated as the experience evolves
` },
  { id: 'marketing-analytics', name: 'Marketing Analytics', category: 'marketing', description: 'Build marketing analytics frameworks that connect marketing activities to business outcomes and inform budget decisions.', tags: ['analytics', 'measurement', 'data', 'roi'], downloads: 4980, badge: '', date: '2026-04-03', content: `---
name: Marketing Analytics
trigger: When asked to set up marketing analytics or measurement frameworks
version: 1.0.0
---

# Marketing Analytics

## Purpose
Build measurement frameworks that connect marketing activities to revenue outcomes with clarity and rigor. Good analytics transforms marketing from a perceived cost center into a provable growth engine with demonstrable ROI. The goal is to create a data infrastructure that enables real-time optimization, accurate attribution, and confident budget decisions.

## When to Trigger
- Setting up marketing analytics infrastructure for the first time
- Overhauling a measurement framework that tracks activity but not business outcomes
- Building executive dashboards that connect marketing spend to pipeline and revenue
- Evaluating marketing channels for budget reallocation based on performance data

## Context Gathering
Before starting, check:
- What analytics tools are currently in place (Google Analytics, CRM, marketing automation, BI platform)?
- Are UTM parameters, conversion pixels, and CRM integrations properly configured?
- What metrics does leadership currently use to evaluate marketing performance?
- What is the sales cycle length and how does it affect the lag between marketing activity and revenue attribution?

## Core Rules

1. **Define KPIs at every funnel stage.** Awareness (reach, impressions), consideration (engagement, traffic), conversion (leads, signups), revenue (pipeline, closed deals), and retention (churn, LTV). Measure the full picture to understand marketing's complete contribution.
2. **Set up proper attribution before scaling spend.** Implement UTM parameters, conversion tracking pixels, and CRM integration. Without attribution, you cannot know which channels drive results and budget decisions become guesswork.
3. **Build dashboards for different audiences.** Executives need revenue metrics and trends. Marketing managers need channel performance and experiment results. Specialists need tactical metrics for daily optimization. One dashboard cannot serve all needs.
4. **Separate leading and lagging indicators.** Lagging indicators like revenue and churn tell you what happened. Leading indicators like MQL velocity and engagement rates predict what will happen. Track both for complete visibility.
5. **Review weekly, report monthly, strategize quarterly.** Weekly check-ins catch anomalies early. Monthly reports show trends and progress. Quarterly reviews inform strategy shifts. Match review cadence to the decision timeline.
6. **Establish data definitions and consistent naming conventions.** Define what constitutes a "lead," "MQL," "opportunity," and "customer" consistently across all teams and tools. Data definition disagreements cause more analytics problems than technical issues.
7. **Implement marketing-to-revenue attribution.** Connect marketing touchpoints to CRM opportunities and closed revenue. This requires technical integration between marketing automation and CRM, but without it, marketing cannot prove its revenue contribution.
8. **Track marketing efficiency ratios.** Monitor CAC, LTV:CAC ratio, marketing as a percentage of revenue, cost per MQL, and cost per opportunity. Efficiency ratios enable benchmarking against industry standards and historical performance.
9. **Build anomaly detection alerts.** Set up automated alerts for significant metric deviations: conversion rate drops by 20%, traffic spikes unexpectedly, or spend pacing exceeds budget. Early detection prevents small issues from becoming large problems.
10. **Maintain a single source of truth.** Designate one analytics platform or data warehouse as the authoritative source for each metric. When different tools report different numbers, trust erodes and decisions stall.

## Output Format
Deliver a measurement framework with KPIs organized by funnel stage, attribution model recommendation with implementation requirements, dashboard specifications for each audience (executive, manager, specialist), reporting templates with example layouts, data definition glossary, anomaly alert rules, and review cadence documentation.

## Examples

### Example 1: B2B SaaS Marketing Analytics Framework
**Prompt:** "Build a marketing analytics framework for our SaaS company with a 90-day average sales cycle."
Define stage KPIs: awareness (organic traffic, branded search volume, social reach), consideration (content downloads, webinar registrations, demo page visits), conversion (MQLs, SQLs, demos booked), revenue (pipeline created, closed-won revenue, marketing-influenced revenue), retention (NPS, expansion revenue, churn rate). Implement multi-touch attribution given the 90-day cycle. Build three dashboards: executive (monthly revenue attribution, CAC, pipeline coverage), marketing ops (channel performance, MQL velocity, funnel conversion rates), and campaign manager (campaign ROI, A/B test results, content performance).

## Advanced Techniques
- **Marketing mix modeling** — Use statistical models to estimate the contribution of each marketing channel to overall revenue, accounting for cross-channel effects and time lags that digital attribution misses.
- **Incrementality testing** — Run controlled experiments (geographic holdouts, audience exclusions) to measure the true incremental impact of marketing activities beyond what would have happened organically.
- **Revenue cohort analysis** — Analyze customer cohorts by acquisition channel, campaign, and time period to understand how marketing mix changes affect customer quality and lifetime value over time.
- **Automated reporting pipelines** — Build data pipelines that automatically pull from multiple sources, transform data, and populate dashboards, eliminating manual reporting effort and ensuring real-time accuracy.

## Common Mistakes
- Reporting vanity metrics like impressions and followers without connecting them to business outcomes, which undermines marketing's credibility with leadership
- Analyzing channels in isolation without understanding cross-channel effects, leading to budget decisions that optimize individual channels while suboptimizing the total program
- Making strategic decisions based on less than 30 days of data, when seasonal effects, campaign ramp-up periods, and sales cycle lags distort short-term results
- Failing to establish consistent data definitions across teams, causing disagreements about numbers that erode trust in the analytics function
- Building dashboards without establishing a regular review cadence, creating data infrastructure that nobody uses for decision-making
` },
  { id: 'attribution-modeling-marketing', name: 'Attribution Modeling', category: 'marketing', description: 'Implement marketing attribution models that accurately credit channels for their contribution to conversions.', tags: ['attribution', 'analytics', 'multi-touch', 'measurement'], downloads: 3190, badge: '', date: '2026-04-05', content: `---
name: Attribution Modeling
trigger: When asked to set up or improve marketing attribution
version: 1.0.0
---

# Attribution Modeling

## Purpose
Implement attribution models that fairly credit marketing touchpoints for their role in driving conversions, enabling data-informed budget allocation decisions. Accurate attribution prevents over-investing in last-touch channels and under-investing in awareness drivers that initiate the customer journey. Without proper attribution, marketing budgets migrate toward easily measurable channels while the activities that actually generate demand are starved of resources.

## When to Trigger
- Setting up marketing attribution for the first time or replacing a basic last-click model
- Budget allocation decisions require understanding which channels truly drive revenue
- Evaluating the ROI of upper-funnel activities like content, events, and brand campaigns
- Reconciling conflicting performance data from different marketing platforms

## Context Gathering
Before starting, check:
- What is the average sales cycle length and how many touchpoints typically precede a conversion?
- What tracking infrastructure exists (UTM conventions, pixel installations, CRM integration)?
- What channels are currently in use and how is performance currently measured?
- Is there historical data available to model attribution retroactively?

## Core Rules

1. **Understand the common models.** Last-touch credits the final interaction, first-touch credits discovery, linear gives equal credit, time-decay weights recent touches more heavily, and position-based gives 40/20/40 to first, middle, and last. Each model has inherent strengths and biases.
2. **Choose the model that matches your buying cycle.** Short sales cycles for B2C or low ACV can work with last-touch. Long cycles for B2B and high ACV need multi-touch models to credit awareness and nurture touchpoints appropriately.
3. **Implement tracking infrastructure first.** UTM parameters on all links, conversion pixels on key pages, and CRM integration to track lead source through to closed revenue. Attribution is only as good as the data feeding it.
4. **Compare models side by side.** Run the same data through multiple attribution models and compare the results. If a channel looks valuable under every model, invest confidently. If results vary wildly by model, investigate the discrepancy.
5. **Account for offline and dark social.** Not every touchpoint is trackable. Surveys asking "how did you hear about us," post-purchase attribution questions, and brand lift studies fill gaps that digital tracking misses.
6. **Recognize platform bias in self-reported attribution.** Google, Meta, and LinkedIn all tend to over-report their own contribution to conversions. Use an independent attribution tool or your own analytics as the source of truth.
7. **Implement view-through attribution carefully.** View-through conversions (seeing but not clicking an ad before converting) capture real influence but are easily overcounted. Use short view-through windows (1 day) and compare to holdout tests.
8. **Build attribution into the CRM.** Ensure first-touch source, last-touch source, and key touchpoints are captured on opportunity and deal records in the CRM. This enables marketing-to-revenue attribution that follows the full buyer journey.
9. **Use incrementality testing to validate models.** Run geographic holdouts or audience exclusion experiments to measure the true incremental impact of channels. Incrementality testing reveals whether attributed conversions would have happened anyway.
10. **Review and recalibrate attribution quarterly.** As channel mix, sales cycles, and buyer behavior evolve, the attribution model must evolve with them. Schedule quarterly reviews comparing model output to actual business outcomes.

## Output Format
Deliver an attribution model recommendation with rationale, implementation requirements and technical specifications, tracking setup guide (UTM conventions, pixel placement, CRM integration), model comparison analysis showing how results differ across models, self-reported attribution survey design, and a reporting dashboard specification for attribution insights.

## Examples

### Example 1: B2B SaaS Multi-Touch Attribution
**Prompt:** "Implement attribution for our enterprise SaaS product with a 120-day average sales cycle and 8+ touchpoints before close."
Recommend a position-based (U-shaped) model that gives 40% credit to first touch, 40% to the lead creation event, and distributes 20% across intermediate touches. Implement UTM tracking on all links with consistent naming conventions. Integrate Salesforce with marketing automation to capture touchpoints on contact and opportunity records. Add a "How did you hear about us?" field on the demo request form to capture dark social. Run a quarterly comparison of position-based vs. linear vs. time-decay models to identify channels where attribution varies significantly.

## Advanced Techniques
- **Data-driven attribution models** — Use machine learning to analyze all conversion paths and algorithmically determine how much credit each touchpoint deserves based on its actual impact on conversion probability.
- **Holdout-based incrementality testing** — Randomly exclude segments from specific channels to measure the true incremental lift, providing the most accurate picture of channel contribution beyond what attribution models estimate.
- **Cross-device and cross-platform stitching** — Use identity resolution to connect anonymous browsing sessions to known user profiles, creating a more complete picture of the multi-device journey.
- **Attribution decay analysis** — Study how the influence of different touchpoints decays over time to optimize the attribution window length for each channel based on its actual influence duration.

## Common Mistakes
- Relying solely on last-click attribution for multi-touch buying journeys, which over-credits bottom-funnel channels and under-credits awareness and nurture activities
- Ignoring channels that influence but do not directly convert, such as podcasts, events, and brand advertising, systematically undervaluing the activities that generate demand
- Treating attribution as set-and-forget without periodic model evaluation, allowing the model to drift out of alignment with evolving buyer behavior
- Trusting platform-reported attribution numbers without cross-validating against an independent source, leading to inflated channel performance claims
- Over-complicating the attribution model before the basic tracking infrastructure is reliable, building sophisticated analysis on unreliable data
` },
  { id: 'cac-ltv-optimization', name: 'CAC/LTV Optimization', category: 'marketing', description: 'Optimize customer acquisition cost and lifetime value ratios to build sustainable, profitable growth.', tags: ['cac', 'ltv', 'unit-economics', 'profitability'], downloads: 3870, badge: '', date: '2026-04-07', content: `---
name: CAC/LTV Optimization
trigger: When asked to optimize CAC, LTV, or unit economics
version: 1.0.0
---

# CAC/LTV Optimization

## Purpose
Optimize the ratio between customer acquisition cost (CAC) and lifetime value (LTV) to ensure profitable, sustainable growth at every stage of scaling. A healthy LTV:CAC ratio of 3:1 or better is the foundation of a scalable business, and the CAC payback period determines cash flow viability. Understanding unit economics at the channel and segment level is the difference between growing profitably and growing toward insolvency.

## When to Trigger
- Evaluating the unit economics of customer acquisition for budget planning
- Diagnosing why growth is not translating into profitability
- Comparing channel efficiency to determine where to invest marginal budget
- Preparing financial models for fundraising, board presentations, or strategic planning

## Context Gathering
Before starting, check:
- What are the current fully loaded CAC and LTV numbers, and at what granularity are they calculated?
- What is the average customer lifespan and monthly revenue per customer?
- How does CAC and LTV vary by acquisition channel, customer segment, and product tier?
- What is the current churn rate and what expansion revenue exists from upsells and cross-sells?

## Core Rules

1. **Calculate CAC fully loaded.** Include all sales and marketing costs: ad spend, salaries, tools, content production, events, and overhead. Partial CAC calculations create false confidence in channel profitability and lead to bad investment decisions.
2. **Segment LTV by cohort and channel.** Aggregate LTV hides critical variation. Customers from organic search may have 2x the LTV of customers from paid social. Channel-level LTV informs budget allocation far more accurately than blended averages.
3. **Reduce CAC through efficiency, not just cuts.** Improve conversion rates, shorten sales cycles, increase organic traffic share, and optimize ad targeting. Cutting spend often reduces revenue proportionally and is not a sustainable efficiency strategy.
4. **Increase LTV through retention and expansion.** Reducing churn by 5% can increase LTV by 25-95%. Upsell, cross-sell, and usage-based expansion also increase LTV without increasing acquisition cost, making retention the highest-leverage LTV lever.
5. **Track CAC payback period.** Measure how many months until a customer's cumulative revenue covers their acquisition cost. A payback period under 12 months is healthy for SaaS, while over 18 months signals cash flow risk.
6. **Model LTV conservatively.** Use historical churn rates and conservative growth assumptions rather than optimistic projections. Overestimating LTV leads to overspending on acquisition that appears profitable but is not.
7. **Calculate blended and marginal CAC separately.** Blended CAC averages all acquisition costs. Marginal CAC measures the cost of acquiring the next customer. Marginal CAC typically rises as you scale and is the metric that determines whether scaling further is profitable.
8. **Factor in gross margin.** LTV should be calculated using gross margin rather than revenue to reflect the actual economic value of a customer. A $100/month customer with 80% gross margin contributes $80/month to LTV.
9. **Benchmark against industry standards.** SaaS LTV:CAC of 3:1 is healthy. E-commerce of 2:1+ is typical. Marketplaces vary widely. Benchmarks provide context for whether your ratios indicate health or concern.
10. **Build a unit economics dashboard.** Make CAC, LTV, LTV:CAC ratio, payback period, and gross margin visible in a real-time dashboard segmented by channel and cohort. Unit economics should inform every budget and strategy decision.

## Output Format
Deliver current CAC and LTV calculations segmented by channel, cohort, and customer tier, LTV:CAC ratio analysis with benchmarking, CAC reduction opportunities with estimated impact, LTV improvement strategies prioritized by feasibility and impact, payback period tracking by segment, unit economics dashboard specifications, and an optimization roadmap with quarterly milestones.

## Examples

### Example 1: SaaS Unit Economics Optimization
**Prompt:** "Our blended CAC is $450, LTV is $2,100, and payback period is 14 months. How do we improve?"
Segment analysis reveals: organic search CAC $120 / LTV $2,800 (excellent), paid search CAC $380 / LTV $1,900 (good), paid social CAC $680 / LTV $1,200 (concerning). Recommendations: shift 20% of paid social budget to content and SEO to grow the high-LTV organic channel, optimize paid social targeting to exclude segments with high churn, and implement a customer health scoring program to reduce overall churn from 5% to 4% monthly (increases LTV by approximately 20%). Target: reduce blended CAC to $380 and increase LTV to $2,500 within 6 months.

## Advanced Techniques
- **Cohort-based LTV forecasting** — Build predictive LTV models using cohort retention curves rather than simple average calculations, enabling earlier and more accurate LTV estimates for younger cohorts.
- **Channel quality scoring** — Go beyond CAC to score acquisition channels by the quality of customers they produce: retention rate, expansion revenue, support cost, and referral behavior.
- **CAC amortization modeling** — For products with long customer lifespans, model how upfront acquisition costs amortize over the customer's lifetime to determine the true payback dynamics.
- **Sensitivity analysis on key assumptions** — Model how changes in churn rate, expansion rate, and pricing affect LTV to identify which levers have the largest impact on unit economics.

## Common Mistakes
- Calculating CAC without including all sales and marketing costs, creating an artificially low number that masks unprofitable acquisition
- Comparing LTV:CAC ratios without accounting for payback period, ignoring the cash flow implications of slow payback
- Optimizing CAC so aggressively that lead quality degrades, reducing LTV and worsening the ratio despite lower acquisition costs
- Using blended averages instead of segmented data, hiding profitable and unprofitable channels behind a single acceptable ratio
- Projecting LTV based on optimistic assumptions about future retention and expansion rather than conservative historical data
` },
  { id: 'budget-allocation', name: 'Marketing Budget Allocation', category: 'marketing', description: 'Allocate marketing budgets across channels based on performance data, business stage, and growth targets.', tags: ['budget', 'allocation', 'planning', 'roi'], downloads: 3540, badge: '', date: '2026-04-08', content: `---
name: Marketing Budget Allocation
trigger: When asked to allocate marketing budget or plan marketing spend
version: 1.0.0
---

# Marketing Budget Allocation

## Purpose
Allocate marketing budget across channels and initiatives to maximize return on investment based on performance data, business stage, and strategic priorities. Budget allocation decisions determine growth trajectory because small allocation shifts can dramatically change outcomes. A data-driven budget is the difference between efficient growth and expensive stagnation.

## When to Trigger
- Planning the annual marketing budget or quarterly budget reallocation
- A new channel has proven its value and needs investment scaling
- Performance data shows diminishing returns in current primary channels
- Organizational priorities shift (e.g., from growth to profitability, or from acquisition to retention)

## Context Gathering
Before starting, check:
- What is the total marketing budget and how is it currently allocated across channels?
- What are the CAC, LTV, and ROAS metrics for each active channel?
- What are the company's primary business objectives for the next period (growth, profitability, market share)?
- Are there upcoming events, product launches, or seasonal peaks that need budgetary support?

## Core Rules

1. **Base allocation on data, not habit.** Review channel-level CAC, LTV, and ROAS before allocating. Last year's budget split is not a strategy — it is inertia. Start from current performance data every planning cycle.
2. **Apply the 70/20/10 framework.** Allocate 70% to proven channels generating reliable ROI, 20% to scaling channels showing promise, and 10% to experimental channels that could become the next growth driver.
3. **Budget by business objective.** Growth-stage companies allocate more to acquisition. Retention-stage companies invest more in customer marketing. Match budget distribution to the current strategic priority.
4. **Plan for seasonality.** Front-load spend before high-conversion periods like industry events and buying seasons. Reduce spend during known slow periods. Budget should flex with demand, not be distributed evenly across months.
5. **Reserve budget for opportunities.** Hold 5-10% of budget unallocated for unexpected opportunities such as a viral moment, a competitor's stumble, or a partnership that appears mid-quarter.
6. **Model diminishing returns per channel.** Every channel has a point where additional spend produces decreasing marginal returns. Model the efficiency curve for each channel to identify the optimal spend level before returns diminish.
7. **Balance brand and performance marketing.** Brand investment builds long-term demand and reduces future CAC. Performance marketing captures existing demand. A budget that invests only in performance marketing will eventually exhaust demand and stall growth.
8. **Align budget with the full funnel.** Allocate budget across awareness, consideration, and conversion activities. Over-indexing on bottom-funnel performance ads without top-funnel investment shrinks the addressable audience over time.
9. **Build reallocation triggers.** Define specific metrics that trigger mid-period budget shifts: if a channel's CAC rises above threshold, shift budget to higher-performing alternatives. Rigid annual budgets miss optimization opportunities.
10. **Account for hidden costs.** Include personnel time, tool subscriptions, agency fees, and content production costs in channel budgets. A "free" organic channel is not free when accounting for the team, tools, and content required to operate it.

## Output Format
Deliver an annual budget by channel with quarterly breakdown, allocation rationale grounded in performance data, scenario modeling (optimistic, base, conservative), diminishing returns analysis per channel, reallocation triggers with specific metric thresholds, brand vs. performance marketing balance, and a reserve fund plan for opportunistic spending.

## Examples

### Example 1: Series A SaaS Marketing Budget
**Prompt:** "Allocate a $600K annual marketing budget for our Series A SaaS company focused on growth."
Allocate 70% ($420K) to proven channels: content/SEO ($120K for writers and tools), Google Ads ($150K, current CAC $280 with 3.2:1 LTV:CAC), LinkedIn Ads ($100K, targeting enterprise ICP), and email marketing ($50K for platform and automation). Allocate 20% ($120K) to scaling channels: TikTok ads ($40K, testing), podcast sponsorships ($40K, 3 niche shows), and webinar program ($40K for promotion and production). Allocate 10% ($60K) to experiments: influencer partnerships ($30K), Reddit/community marketing ($15K), and reserve fund ($15K). Set quarterly check-ins with reallocation triggers: shift budget from any channel where CAC exceeds $400 for 30 consecutive days.

## Advanced Techniques
- **Marginal ROAS optimization** — Calculate the marginal (not average) return on the last dollar spent in each channel to identify where incremental budget produces the most incremental revenue.
- **Portfolio theory application** — Treat channel investments like a financial portfolio, diversifying across channels with different risk profiles and correlation patterns to reduce overall marketing risk.
- **Zero-based budgeting** — Start each planning cycle from zero rather than adjusting last year's budget, forcing every allocation to justify itself from current performance data.
- **Scenario-based budget planning** — Model three scenarios (aggressive growth, steady state, downturn) with different budget allocations for each, enabling rapid budget adjustment as business conditions change.

## Common Mistakes
- Allocating budget equally across channels regardless of performance, treating all channels as equivalent when their efficiency varies dramatically
- Spending the entire budget in Q1 without reserves for later opportunities, eliminating the ability to capitalize on emerging channels or unexpected opportunities
- Ignoring brand spending entirely in favor of performance marketing, which depletes the demand pool over time and increases performance marketing costs
- Failing to account for diminishing returns, continuing to increase spend on channels well past their optimal efficiency point
- Making budget decisions based on a single metric like CPC or CPL without considering downstream conversion quality and customer lifetime value
` },
  { id: 'market-research', name: 'Market Research', category: 'marketing', description: 'Conduct market research that reveals customer needs, competitive dynamics, and market opportunities.', tags: ['research', 'insights', 'analysis', 'strategy'], downloads: 4240, badge: '', date: '2026-04-09', content: `---
name: Market Research
trigger: When asked to conduct market research or competitive analysis
version: 1.0.0
---

# Market Research

## Purpose
Gather and analyze market data that informs strategic decisions about product development, positioning, and go-to-market approach with confidence grounded in evidence rather than assumption. Good research reduces the risk of building things nobody wants, entering markets that cannot support the business, or positioning against the wrong competitors. The investment in research before execution prevents orders-of-magnitude more expensive mistakes downstream.

## When to Trigger
- Evaluating a new market opportunity or product idea before committing resources
- Validating assumptions about customer needs, willingness to pay, or competitive dynamics
- Preparing market sizing and competitive analysis for investor presentations or strategic planning
- Repositioning an existing product and need to understand current market perceptions

## Context Gathering
Before starting, check:
- What specific decisions will this research inform (product, pricing, positioning, market entry)?
- What assumptions or hypotheses already exist that need validation or challenge?
- What budget and timeline are available for primary research (interviews, surveys)?
- What secondary data sources are accessible (analyst reports, public data, competitive intelligence)?

## Core Rules

1. **Combine qualitative and quantitative research.** Interviews reveal why customers behave as they do. Surveys reveal how many behave that way. Neither alone tells the full story, and relying on only one method produces incomplete or misleading conclusions.
2. **Talk to at least 15 customers.** Qualitative insights stabilize around 12-15 interviews. Fewer risks missing critical patterns. More produces diminishing returns unless you are segmenting by persona or use case.
3. **Ask about behavior, not intentions.** "Would you use this?" is unreliable. "Tell me about the last time you faced this problem" reveals real behavior. Past actions predict future behavior better than stated preferences because people are poor predictors of their own future behavior.
4. **Size the market with bottom-up math.** Top-down TAM figures from analyst reports are starting points. Bottom-up calculations of number of potential customers multiplied by expected revenue per customer are more actionable and credible.
5. **Analyze competitors through customer eyes.** Read customer reviews, not just competitor websites. G2, Capterra, Reddit, and Twitter reveal what customers actually think, not what competitors want you to believe.
6. **Design research to disprove, not prove.** Structure research to challenge your assumptions and hypotheses. Confirmation bias is the biggest threat to research quality because people naturally seek information that supports existing beliefs.
7. **Segment findings by buyer persona.** Different customer types have different needs, behaviors, and willingness to pay. Research insights that are blended across segments obscure the patterns that matter most for targeting decisions.
8. **Document methodology alongside findings.** Record sample sizes, selection criteria, question frameworks, and analytical methods. Transparent methodology enables stakeholders to assess confidence levels and identify potential biases.
9. **Include competitive pricing intelligence.** Understanding competitor pricing, packaging, and discounting patterns is essential for pricing strategy. Gather pricing data from public sources, customer conversations, and competitive intelligence tools.
10. **Translate findings into actionable recommendations.** Raw data is not research. The final deliverable must include clear strategic recommendations with the evidence supporting each one, enabling decision-makers to act rather than just be informed.

## Output Format
Deliver a research report with methodology documentation, key findings organized by theme, customer insights with verbatim quotes, competitive landscape analysis, bottom-up market sizing, opportunity analysis with risk assessment, and strategic recommendations with supporting evidence for each.

## Examples

### Example 1: New Market Entry Research
**Prompt:** "Research the SMB HR software market to determine if we should enter with our payroll product."
Conduct 20 interviews with HR managers at companies with 25-200 employees. Survey 200 SMB decision-makers on current HR tool usage, pain points, and willingness to pay. Analyze competitive landscape including Gusto, Rippling, and BambooHR through customer reviews and product comparisons. Size the market bottom-up: 2.1M businesses with 25-200 employees multiplied by $15K average annual spend on HR software equals $31.5B TAM. Identify the wedge: SMBs outgrowing basic payroll but intimidated by complex HR suites represent an underserved segment worth $4.2B.

## Advanced Techniques
- **Jobs-to-be-done interviews** — Use the JTBD framework to uncover the underlying jobs customers are trying to accomplish, revealing opportunities that feature-focused research misses.
- **Conjoint analysis** — Use conjoint surveys to determine the relative importance of different product features and price points, revealing willingness to pay for specific capabilities.
- **Win/loss analysis** — Interview recent won and lost prospects to understand the specific decision factors, objections, and competitive dynamics that determine deal outcomes.
- **Social listening as research** — Mine social media conversations, Reddit threads, and community forums for unsolicited customer opinions that are often more honest than direct interview responses.

## Common Mistakes
- Conducting research to confirm existing beliefs rather than discover truth, which produces expensive validation of wrong assumptions
- Relying solely on secondary research without talking to customers, missing the qualitative context that gives data meaning
- Market sizing based only on top-down analyst reports, which often overestimate addressable market and underestimate competitive intensity
- Interviewing only existing customers rather than including prospects, lost deals, and competitor customers who provide different perspectives
- Presenting data without clear recommendations, leaving decision-makers with information but no guidance on what to do with it
` },
  { id: 'nps-implementation', name: 'NPS Implementation', category: 'marketing', description: 'Implement Net Promoter Score programs that generate actionable customer insights and drive improvements.', tags: ['nps', 'customer-feedback', 'loyalty', 'measurement'], downloads: 2560, badge: '', date: '2026-04-10', content: `---
name: NPS Implementation
trigger: When asked to implement NPS or improve customer satisfaction measurement
version: 1.0.0
---

# NPS Implementation

## Purpose
Implement a Net Promoter Score program that goes beyond the number to generate actionable insights that drive measurable improvements to customer experience and retention. NPS is valuable only when it creates a systematic feedback loop between customer sentiment and organizational action. The score itself is merely the trigger — the real value lives in the follow-up question responses, the closed-loop conversations, and the improvements that result.

## When to Trigger
- Implementing a customer satisfaction measurement program for the first time
- Overhauling an NPS program that collects scores but does not drive action
- Building a customer health scoring system that incorporates satisfaction metrics
- Benchmarking customer satisfaction against industry standards or competitors

## Context Gathering
Before starting, check:
- What customer touchpoints exist where NPS surveys can be naturally integrated?
- What survey tool or customer success platform is available for NPS collection and analysis?
- What is the current customer base size and expected response rate?
- Who owns the follow-up process for detractors, passives, and promoters?

## Core Rules

1. **Ask at the right moment.** Send NPS surveys after key milestones: 30 days post-signup, after a support interaction, post-purchase, or quarterly for long-term customers. Timing affects both response rate and the quality of insights received.
2. **Always ask the follow-up question.** The score alone is not actionable. "What is the primary reason for your score?" reveals what to fix for detractors, maintain for passives, and amplify for promoters.
3. **Close the loop with respondents.** Contact detractors within 48 hours to understand and address their concerns. Thank promoters and ask for referrals or reviews. Closing the loop improves retention by 10-15% and increases future survey participation.
4. **Segment and trend the data.** Track NPS by customer segment, product tier, tenure, and support interaction history. Month-over-month trends matter more than any single snapshot because trends reveal whether changes are having impact.
5. **Connect NPS to business outcomes.** Correlate NPS scores with retention rates, expansion revenue, and referral behavior. This quantifies the business value of improving customer satisfaction and justifies investment in experience improvements.
6. **Establish a response rate target.** Aim for 20-40% response rate through clear, brief surveys and appropriate timing. Low response rates introduce bias because only extremely satisfied or dissatisfied customers respond, skewing the score.
7. **Route feedback to responsible teams.** Product feedback should reach product management. Service complaints should reach support leadership. Pricing feedback should reach revenue operations. NPS insights are wasted if they stay within the survey platform.
8. **Implement both transactional and relational NPS.** Transactional NPS (after specific interactions) measures touchpoint quality. Relational NPS (periodic surveys) measures overall satisfaction. Both are needed for a complete picture.
9. **Analyze verbatim responses systematically.** Categorize and quantify open-text responses by theme to identify the most common drivers of satisfaction and dissatisfaction. Individual comments are anecdotes; categorized themes are data.
10. **Review and act on NPS quarterly.** Establish a quarterly review process where cross-functional leaders review NPS trends, discuss root causes, and commit to specific improvements. NPS without a governance process is just measurement theater.

## Output Format
Deliver a survey design with questions and timing logic, distribution strategy by customer segment and touchpoint, follow-up workflows for detractors, passives, and promoters, reporting dashboard with segmentation and trending, verbatim analysis framework, action planning template with ownership assignments, and a quarterly review process.

## Examples

### Example 1: SaaS NPS Program Design
**Prompt:** "Implement an NPS program for our 5,000-customer B2B SaaS platform."
Send relational NPS quarterly to all active customers via in-app survey. Send transactional NPS after onboarding completion (day 30), after support ticket resolution, and after contract renewal. Follow-up workflow: detractors (0-6) trigger an automatic Slack alert to the customer success manager for personal outreach within 24 hours. Passives (7-8) receive an email asking for specific improvement suggestions with a link to a brief feedback form. Promoters (9-10) receive a thank-you email with a referral link and a G2 review request. Dashboard tracks overall NPS, trend by quarter, segment breakdown (by plan tier, tenure, industry), and correlation with churn rate.

## Advanced Techniques
- **Predictive NPS modeling** — Use machine learning to predict NPS scores for customers who have not responded based on behavioral data (product usage, support interactions, billing patterns), enabling proactive intervention.
- **NPS-driven customer health scoring** — Incorporate NPS scores and trends into customer health models that predict churn risk, expansion opportunity, and advocacy potential.
- **Competitive NPS benchmarking** — Compare your NPS against industry benchmarks and specific competitors (when available from third-party data) to contextualize your score within the market.
- **NPS root cause analysis automation** — Use NLP to automatically categorize and tag verbatim responses, surfacing the most common themes without manual review of every comment.

## Common Mistakes
- Treating NPS as a vanity metric without acting on the feedback, which signals to customers that their input does not matter and reduces future response rates
- Surveying too frequently and causing survey fatigue, which lowers response rates and introduces negative bias into scores
- Ignoring passives (score 7-8) who are at risk of becoming detractors and represent the easiest group to convert to promoters with targeted improvements
- Focusing only on the aggregate score without analyzing segment-level trends and verbatim response themes
- Using NPS as a performance metric for individual employees, which incentivizes score gaming rather than genuine experience improvement
` },
  { id: 'customer-feedback', name: 'Customer Feedback Systems', category: 'marketing', description: 'Build systematic customer feedback programs that capture, analyze, and act on voice-of-customer data.', tags: ['feedback', 'voice-of-customer', 'insights', 'improvement'], downloads: 3150, badge: '', date: '2026-04-11', content: `---
name: Customer Feedback Systems
trigger: When asked to set up customer feedback collection or voice-of-customer programs
version: 1.0.0
---

# Customer Feedback Systems

## Purpose
Design feedback systems that continuously capture customer sentiment, surface actionable insights, and feed improvements back into product and service delivery. Systematic feedback prevents flying blind by creating a structured connection between customer experience and organizational decision-making. The goal is not just to collect feedback but to build a closed-loop system where customer input visibly influences product and service improvements.

## When to Trigger
- Building a voice-of-customer program from scratch
- Consolidating scattered feedback sources into a unified system
- Improving product development prioritization with customer input
- Diagnosing customer satisfaction issues when churn is rising or NPS declining

## Context Gathering
Before starting, check:
- What feedback collection points currently exist and what tools are in use?
- How is feedback currently analyzed and who is responsible for acting on it?
- What is the customer base size and what response rates are realistic?
- What are the primary business questions feedback should answer (product direction, service quality, competitive position)?

## Core Rules

1. **Collect feedback at every major touchpoint.** Post-purchase, post-support, post-onboarding, in-app, and periodic check-ins. Different touchpoints reveal different insights about the customer experience, and gaps in collection create blind spots.
2. **Use multiple feedback channels.** Surveys, in-app feedback widgets, support ticket analysis, social media monitoring, review sites, and customer interviews. Each channel captures different customer voices and different types of insights.
3. **Categorize and quantify qualitative feedback.** Tag feedback by theme (product, support, pricing, onboarding) and sentiment (positive, negative, neutral). Transform unstructured feedback into analyzable data to identify recurring patterns.
4. **Prioritize by frequency and impact.** A complaint mentioned by 50% of customers about a core workflow is higher priority than a suggestion from 2% about a nice-to-have feature. Weight feedback by both prevalence and business impact.
5. **Close the feedback loop publicly.** When you fix something based on feedback, tell customers. "You asked, we built" communications increase satisfaction and future feedback participation by demonstrating that input matters.
6. **Build a feedback taxonomy that scales.** Create a hierarchical categorization system (category, subcategory, specific issue) that enables trend analysis across time periods and customer segments as feedback volume grows.
7. **Integrate feedback into product planning.** Establish a formal process where feedback themes are reviewed in product planning meetings and feature request frequency is visible to product managers. Feedback that never reaches decision-makers generates zero value.
8. **Distinguish between user and buyer feedback.** In B2B, the person using the product and the person paying for it may have different concerns. Capture and analyze feedback from both audiences and route it to the appropriate decision-makers.
9. **Monitor third-party review sites proactively.** G2, Capterra, Trustpilot, and industry-specific review sites contain unsolicited feedback that is often more candid than direct surveys. Set up monitoring and respond to reviews professionally.
10. **Measure feedback system effectiveness.** Track response rates, time-to-action on feedback themes, and customer satisfaction with the feedback process itself. A system that collects but does not act creates cynicism.

## Output Format
Deliver a feedback collection plan by touchpoint and lifecycle stage, channel mix with tool recommendations, categorization taxonomy, analysis framework with reporting cadence, prioritization model linking frequency and impact to business outcomes, integration process with product planning, and communication templates for closing the loop with customers.

## Examples

### Example 1: B2B SaaS Voice-of-Customer Program
**Prompt:** "Build a customer feedback system for our 2,000-customer enterprise software platform."
Deploy in-app feedback widget (always accessible, micro-surveys), post-support CSAT surveys (after ticket resolution), quarterly NPS surveys (relational), and semi-annual customer advisory board sessions (10-15 strategic accounts). Feed all feedback into a centralized platform (Productboard or similar) with automated categorization. Establish a monthly feedback review where product, CS, and support leadership review top themes and assign action items. Create a public changelog that links releases to customer feedback, and send "You asked, we built" emails quarterly highlighting the top 3 customer-requested improvements that shipped.

## Advanced Techniques
- **AI-powered feedback classification** — Use NLP models to automatically categorize, tag, and extract sentiment from open-text feedback across all channels, enabling real-time trend detection at scale.
- **Feedback-driven product roadmap scoring** — Integrate feedback frequency and customer segment weighting into product roadmap prioritization frameworks, creating a quantitative input for feature decisions.
- **Proactive feedback solicitation** — Identify customers who rarely provide feedback and proactively reach out for their input, reducing the bias toward vocal minorities in the feedback data.
- **Feedback journey mapping** — Overlay feedback sentiment data onto the customer journey map to identify the specific stages and touchpoints where experience improvements would have the greatest impact.

## Common Mistakes
- Collecting feedback without a process to analyze and act on it, creating a data graveyard that frustrates both customers and internal teams
- Only listening to the loudest customers while ignoring the silent majority, which skews priorities toward edge cases
- Treating all feedback equally without weighting by frequency and impact, leading to resource allocation based on recency or emotional intensity rather than strategic importance
- Siloing feedback within customer support without routing relevant insights to product, marketing, and leadership teams
- Asking for feedback so frequently that customers experience survey fatigue and stop responding, eliminating the very data source the program depends on
` },
  { id: 'brand-audit', name: 'Brand Audit', category: 'marketing', description: 'Conduct comprehensive brand audits that evaluate brand health, consistency, and competitive positioning.', tags: ['brand', 'audit', 'health', 'assessment'], downloads: 2780, badge: '', date: '2026-04-12', content: `---
name: Brand Audit
trigger: When asked to conduct a brand audit or assess brand health
version: 1.0.0
---

# Brand Audit

## Purpose
Evaluate the current state of a brand across all touchpoints, channels, and stakeholder perceptions to identify gaps between intended identity and actual market perception. A brand audit provides a comprehensive diagnostic that reveals where brand equity is being built and where it is being eroded. This assessment forms the evidence base for strategic decisions about brand investment, messaging refinement, and experience consistency.

## When to Trigger
- Preparing for a brand refresh or rebrand and need a baseline assessment
- Brand perception has drifted or customer feedback suggests confusion about what the brand stands for
- Post-merger or acquisition when brand assets need evaluation and consolidation
- Annual or biannual brand health review as part of strategic planning

## Context Gathering
Before starting, check:
- What is the intended brand positioning, values, and personality as defined in existing brand guidelines?
- What touchpoints and channels does the brand currently operate across?
- What customer, employee, and partner feedback about the brand already exists (surveys, reviews, NPS)?
- What budget and timeline are available for primary research (perception surveys, interviews)?

## Core Rules

1. **Audit internal and external brand expression.** Review website, social media, email, advertising, packaging, sales materials, and internal communications. Inconsistencies across touchpoints dilute brand equity and confuse the market.
2. **Survey brand perception.** Interview customers, employees, and partners about what the brand means to them. Compare their perception to the intended positioning because the gap between intent and perception is your most important finding.
3. **Benchmark against competitors.** Evaluate how competitors present themselves visually, verbally, and strategically. Identify where your brand blends in with the competitive set and where it genuinely stands out.
4. **Assess visual and verbal consistency.** Check logo usage, color consistency, typography adherence, tone of voice consistency, and messaging alignment across all materials. Document every deviation with screenshots and examples.
5. **Score brand health metrics.** Track aided and unaided awareness, brand sentiment, share of voice, brand search volume, and Net Promoter Score. Quantitative metrics make brand health tangible and trackable over time.
6. **Evaluate the customer experience against brand promise.** The brand is not just visual identity and messaging — it is the total experience. Assess whether the product, support, onboarding, and sales experience deliver on the brand's explicit and implicit promises.
7. **Analyze brand architecture clarity.** For companies with multiple products or sub-brands, assess whether the relationship between brands is clear to customers. Confused brand architecture fragments marketing effectiveness.
8. **Review SEO and digital brand presence.** Audit branded search results, Knowledge Graph accuracy, social media profile completeness, and directory listing consistency. The digital footprint is often the first impression.
9. **Assess employer brand alignment.** Review Glassdoor, LinkedIn presence, and recruitment materials to ensure the employer brand aligns with the customer-facing brand. Misalignment between internal and external brand creates credibility risks.
10. **Quantify the cost of inconsistency.** Where possible, estimate the revenue impact of brand inconsistencies: lost conversions from confusing messaging, wasted ad spend from mismatched creative, or churn from experience gaps.

## Output Format
Deliver a brand audit report with visual identity review and consistency scorecard, messaging analysis across channels, perception survey results compared to intended positioning, competitive benchmark analysis, brand health metrics dashboard, customer experience alignment assessment, prioritized recommendations with estimated impact, and an implementation roadmap.

## Examples

### Example 1: SaaS Brand Health Audit
**Prompt:** "Conduct a brand audit for our 5-year-old analytics platform that has grown through acquisition and needs brand consolidation."
Audit all customer-facing materials across the core product and two acquired products. Survey 50 customers on brand perception, including whether they perceive the products as one brand or separate offerings. Benchmark visual and verbal identity against 5 primary competitors. Identify inconsistencies: three different logo treatments in use, conflicting taglines across products, and two separate visual design systems. Score brand health: unaided awareness at 12% in target market, NPS at 42, brand search volume growing 15% YoY. Recommend a unified brand architecture with clear product naming, consolidated visual system, and a 6-month rollout plan.

## Advanced Techniques
- **Brand tracking studies** — Implement ongoing quantitative research that measures brand awareness, consideration, and preference on a quarterly basis to track brand health trends over time.
- **Social sentiment analysis** — Use NLP-powered tools to analyze thousands of social mentions for sentiment, emotion, and topic to create a quantitative picture of brand perception at scale.
- **Brand association mapping** — Use survey-based association research to understand what concepts, attributes, and emotions customers connect with the brand versus competitors.
- **Touchpoint impact scoring** — Rank each brand touchpoint by its influence on customer perception and purchase decisions, enabling prioritized investment in the touchpoints that matter most.

## Common Mistakes
- Auditing only digital presence while ignoring physical touchpoints, events, packaging, and sales interactions that shape brand perception
- Relying on internal opinions instead of external customer perception, producing an audit that reflects aspirations rather than reality
- Presenting findings without actionable recommendations, creating an impressive document that changes nothing
- Conducting the audit as a one-time project rather than establishing ongoing brand health monitoring
- Focusing exclusively on visual identity while ignoring verbal identity, customer experience, and the emotional dimensions of brand perception
` },
  { id: 'rebrand-strategy', name: 'Rebrand Strategy', category: 'marketing', description: 'Plan and execute brand refreshes or full rebrands that strengthen market position without losing existing equity.', tags: ['rebrand', 'brand-refresh', 'identity', 'transformation'], downloads: 2350, badge: 'new', date: '2026-04-02', content: `---
name: Rebrand Strategy
trigger: When asked to plan a rebrand or brand refresh
version: 1.0.0
---

# Rebrand Strategy

## Purpose
Plan rebrands that strengthen market position, reflect evolved business reality, and resonate with target audiences without destroying the brand equity already built. Rebrands are high-stakes initiatives that require careful strategy because the wrong approach can alienate existing customers while failing to attract new ones. Whether a subtle refresh or a complete transformation, every rebrand needs a clear diagnosis, stakeholder alignment, and meticulous rollout execution.

## When to Trigger
- The brand no longer reflects the company's evolved product, audience, or market position
- Post-merger or acquisition requiring brand consolidation or identity reconciliation
- Negative brand associations or reputation issues necessitate a fresh start
- The visual identity or messaging has become dated and undermines competitive positioning

## Context Gathering
Before starting, check:
- What specifically is wrong with the current brand and what evidence supports the need for change?
- What elements of the current brand carry positive equity that should be preserved?
- What are the key stakeholder groups (employees, customers, partners, investors) and what are their sensitivities?
- What is the budget and timeline for the rebrand, including all rollout costs?

## Core Rules

1. **Diagnose before redesigning.** Understand why a rebrand is needed: market evolution, audience shift, merger, negative associations, or outgrown identity. The reason shapes the approach because a refresh requires a fundamentally different strategy than a full rebrand.
2. **Preserve what works.** Audit existing brand equity to identify what customers value about the current brand. Retain elements that carry positive associations because evolution beats revolution for most established brands.
3. **Involve stakeholders early.** Employees, customers, partners, and board members all have perspectives. Early input prevents expensive surprises and builds the buy-in needed for successful adoption.
4. **Plan the rollout meticulously.** Create a phased transition plan covering digital properties, physical materials, legal changes, internal communication, and external announcement. Missed touchpoints create a fractured brand experience.
5. **Prepare a communication narrative.** Explain the why behind the change to all audiences. Customers need reassurance that what they value will not change. Employees need to understand and embody the new brand before it is visible externally.
6. **Budget for the full transition, not just creative.** Creative development is typically 20-30% of total rebrand cost. Website updates, collateral reprints, signage, legal filings, and internal training comprise the majority. Budget inadequacy forces compromises that undermine the rebrand.
7. **Launch internally before externally.** Employees are the brand's first ambassadors and most visible representatives. If they are surprised by the rebrand or do not understand it, the external launch will feel disconnected from the customer experience.
8. **Create brand guidelines from day one.** Document the new brand system comprehensively before launch: logo usage, color specifications, typography, photography style, voice and tone, and application templates. Guidelines prevent immediate inconsistency.
9. **Set a transition deadline and enforce it.** Define a hard date by which all old brand materials must be retired. Open-ended transitions allow old and new brands to coexist indefinitely, creating confusion.
10. **Measure rebrand impact.** Track brand awareness, sentiment, website traffic, conversion rates, and customer feedback before and after the rebrand. Without measurement, the impact of this significant investment cannot be evaluated.

## Output Format
Deliver a rebrand brief with diagnosis and evidence, stakeholder input summary, brand strategy covering positioning, personality, and visual direction, comprehensive rollout timeline with phased milestones, internal and external communication plans, budget estimate with line-item detail, brand guidelines outline, and measurement framework for tracking rebrand impact.

## Examples

### Example 1: SaaS Platform Rebrand After Pivot
**Prompt:** "Plan a rebrand for our data analytics tool that pivoted from SMB to enterprise 18 months ago but still has the SMB-era brand."
Diagnose: the current playful visual identity and casual messaging undermines credibility with enterprise buyers who expect sophistication and trust signals. Preserve: the brand name has recognition and positive associations with innovation. Change: visual system (from bright gradients to refined palette), tone (from casual to authoritative), messaging (from "easy analytics" to "enterprise intelligence platform"), and photography (from stock lifestyle to real product and customer imagery). Rollout: internal launch at company all-hands (month 1), website and digital properties (month 2), sales materials and decks (month 2), event materials (month 3), customer communication (month 2 with CEO letter). Measure: track enterprise pipeline conversion rate, brand sentiment in target accounts, and website engagement from enterprise traffic.

## Advanced Techniques
- **Brand equity transfer analysis** — Quantitatively assess which elements of the current brand carry the most equity and calculate the risk of changing versus preserving each element.
- **Phased brand evolution** — For brands where abrupt change carries significant risk, design a multi-year evolution plan where the brand shifts gradually through a series of planned updates.
- **Competitive white space identification** — Use the rebrand as an opportunity to claim visual and verbal territory that no competitor currently occupies, creating instant differentiation.
- **Rebrand A/B testing** — Before full commitment, test new brand elements against existing ones through paid media, landing pages, and email variants to validate that the new direction outperforms the old.

## Common Mistakes
- Rebranding to fix problems that a new logo cannot solve such as product quality issues, culture problems, or fundamental market misalignment
- Launching a rebrand without employee alignment and training, creating a disconnect between external messaging and internal reality
- Changing everything at once without preserving recognizable brand elements, causing existing customers to feel abandoned or confused
- Underbudgeting the rollout by focusing creative investment while neglecting the full transition cost across all touchpoints
- Skipping measurement of rebrand impact, making it impossible to evaluate whether this significant investment achieved its objectives
` },
  { id: 'social-listening', name: 'Social Listening', category: 'marketing', description: 'Implement social listening programs that monitor brand mentions, industry trends, and competitive activity.', tags: ['social-listening', 'monitoring', 'sentiment', 'intelligence'], downloads: 2930, badge: '', date: '2026-04-13', content: `---
name: Social Listening
trigger: When asked to set up social listening or monitor brand mentions
version: 1.0.0
---

# Social Listening

## Purpose
Monitor and analyze online conversations to understand brand perception, detect emerging trends, and respond to opportunities and threats in real time. Social listening turns public conversation into strategic intelligence that informs marketing, product, and customer experience decisions. Beyond reactive monitoring, proactive social listening reveals what your market cares about, how competitors are perceived, and where unmet needs create opportunities.

## When to Trigger
- Setting up brand monitoring infrastructure for the first time
- Conducting competitive intelligence gathering through social channels
- Managing brand reputation during a crisis or negative publicity event
- Mining customer conversations for product insights and content ideas

## Context Gathering
Before starting, check:
- What social listening tools are currently in use or available (Brandwatch, Sprout Social, Mention, Hootsuite)?
- What are the primary platforms where the target audience discusses relevant topics?
- What are the key terms to monitor (brand, products, competitors, industry keywords)?
- Who is responsible for responding to different types of mentions and what are the current response protocols?

## Core Rules

1. **Monitor beyond your brand name.** Track your brand, product names, competitors, industry keywords, key personnel, and common misspellings. Set up alerts for your brand combined with negative sentiment terms to catch issues early.
2. **Categorize mentions by intent.** Separate customer service issues (respond urgently), brand mentions (engage positively), competitive mentions (analyze for intelligence), and industry discussions (join to build authority). Different categories require different response strategies.
3. **Track sentiment trends over time.** Single mentions are noise. Sentiment trends over weeks and months reveal real shifts in perception. Correlate sentiment changes with marketing activities, product launches, or PR events to understand cause and effect.
4. **Feed insights to relevant teams.** Product feedback goes to product management. Competitive intelligence goes to strategy. Customer complaints go to support. Social listening is valuable only when insights reach the decision-makers who can act on them.
5. **Respond with protocol.** Define response guidelines covering what requires a response, who responds, what tone to use, and when to escalate. Consistency in response builds trust even on informal social platforms.
6. **Identify influential voices.** Not all mentions are equal. Track and prioritize mentions from industry influencers, journalists, analysts, and high-follower accounts that have disproportionate impact on brand perception.
7. **Monitor competitor campaigns and launches.** Track competitor brand mentions, product launches, campaign reactions, and customer complaints. Competitor social listening reveals their vulnerabilities and your opportunities.
8. **Detect emerging trends early.** Set up monitoring for industry trends, emerging technologies, and shifting customer conversations. Early trend detection enables first-mover advantage in content and positioning.
9. **Build a crisis early-warning system.** Configure escalation alerts for sudden spikes in negative mentions, viral complaints, or mentions from media accounts. Early detection of potential crises enables faster response before situations escalate.
10. **Generate monthly insight reports.** Compile social listening data into actionable monthly reports covering brand sentiment trends, competitive movements, emerging topics, customer pain points, and recommended actions.

## Output Format
Deliver a monitoring setup with keyword lists and platform coverage, categorization framework for mention types, sentiment tracking dashboard with trending capability, alert rules with escalation thresholds, response protocol by mention category, competitor monitoring specifications, and a monthly insight report template with distribution list.

## Examples

### Example 1: B2B SaaS Social Listening Program
**Prompt:** "Set up social listening for our CRM platform to monitor brand health and competitive landscape."
Monitor: brand name and common misspellings, product feature names, CEO and executive names, top 5 competitors by name, and industry keywords ("CRM software," "sales automation," "pipeline management"). Platforms: LinkedIn, Twitter/X, Reddit (r/sales, r/CRM), G2 reviews, and Hacker News. Categorize mentions into: support issues (auto-route to support Slack channel), feature requests (tag and route to product), competitive comparisons (weekly competitive intel digest), and industry discussions (flag for marketing content ideas). Set crisis alerts for 3x normal negative mention volume in any 24-hour period. Produce monthly reports for marketing, product, and executive teams.

## Advanced Techniques
- **Predictive trend analysis** — Use historical social data to identify patterns that precede viral moments, competitor announcements, or industry shifts, enabling proactive rather than reactive strategy.
- **Share of voice benchmarking** — Track your brand's share of total industry conversation compared to competitors over time, measuring the effectiveness of PR and content marketing investments.
- **Audience network mapping** — Map the social connections between your brand mentions, industry influencers, and competitor audiences to identify new partnership and outreach opportunities.
- **Sentiment-triggered automation** — Connect social listening alerts to marketing automation workflows that trigger specific campaigns, content, or outreach based on detected sentiment patterns.

## Common Mistakes
- Monitoring without defined response protocols, missing engagement opportunities or allowing negative mentions to go unaddressed
- Treating all mentions equally regardless of influence or sentiment, wasting response effort on low-impact mentions while missing high-impact ones
- Using social listening only for reactive crisis management instead of proactive trend detection, competitive intelligence, and content strategy
- Monitoring only the brand name without tracking competitors, industry keywords, and related topics that provide strategic context
- Collecting social data without distributing insights to the teams that can act on them, creating an intelligence function that informs nobody
` },
  { id: 'influencer-analytics', name: 'Influencer Analytics', category: 'marketing', description: 'Measure and analyze influencer marketing performance to optimize partnerships and prove ROI.', tags: ['influencer', 'analytics', 'roi', 'measurement'], downloads: 2410, badge: '', date: '2026-04-14', content: `---
name: Influencer Analytics
trigger: When asked to measure influencer campaign performance or analyze influencer ROI
version: 1.0.0
---

# Influencer Analytics

## Purpose
Measure the true performance and ROI of influencer partnerships beyond vanity metrics to inform data-driven decisions about which partnerships to scale, adjust, or end. Accurate influencer analytics prevent the common trap of investing in impressive reach numbers that do not translate to business results. The measurement framework must capture both direct attribution and the harder-to-measure brand and content value that influencer partnerships create.

## When to Trigger
- Evaluating the performance of active influencer partnerships for optimization
- Building a measurement framework before launching an influencer program
- Comparing influencer channel ROI against other marketing channels for budget allocation
- Auditing potential influencer partners for audience authenticity before committing budget

## Context Gathering
Before starting, check:
- What influencer partnerships are currently active and what tracking is in place?
- What are the campaign objectives (awareness, leads, sales, content creation)?
- What tools are available for audience analysis and performance tracking?
- What is the attribution window and how does it align with the product's consideration period?

## Core Rules

1. **Track engagement rate over follower count.** Engagement rate (likes plus comments divided by followers) is a better predictor of campaign performance than reach. Benchmarks: Instagram 1-5%, TikTok 3-9%, YouTube 2-5%.
2. **Implement unique tracking per influencer.** Custom UTM links, unique discount codes, and dedicated landing pages per influencer. Without unique tracking, attribution is guesswork that makes optimization impossible.
3. **Measure cost per acquisition, not cost per impression.** CPM is an awareness metric. CPA, or cost per sale or lead attributed to the influencer, is the metric that determines ROI and enables channel comparison.
4. **Analyze audience authenticity.** Use tools like HypeAuditor, Modash, or Social Blade to check for fake followers, engagement pods, and bot activity. An influencer with 50% fake followers costs real money for artificial metrics.
5. **Calculate total campaign ROI.** Include all costs: influencer fees, product gifting, shipping, agency fees, and internal management time. Compare total cost to total attributed revenue over a defined attribution window.
6. **Track content performance over time.** Influencer posts often continue generating views, clicks, and conversions for weeks or months after publication. Measure performance at 7, 30, and 90 days to capture the full value.
7. **Evaluate content quality independently.** Rate the quality and brand alignment of influencer content separately from performance metrics. High-quality content can be repurposed across owned channels, adding value beyond direct attribution.
8. **Compare performance across content formats.** Track whether video reviews, tutorials, unboxings, lifestyle integrations, or story mentions perform best for your product. Format performance data informs future creative briefs.
9. **Benchmark influencer CPA against other channels.** Compare influencer cost per acquisition to paid social, paid search, and organic channel CPAs. This cross-channel comparison determines whether influencer investment is efficient relative to alternatives.
10. **Build influencer performance tiers.** Score and rank influencers by a composite of engagement rate, CPA, content quality, and audience authenticity. Use tiers to determine which partners receive increased investment, renegotiation, or termination.

## Output Format
Deliver influencer scorecards with engagement rates, audience authenticity scores, and performance tiers. Include campaign tracking links and attribution setup, performance analysis by content type and format, CPA analysis per influencer, total campaign ROI calculation, long-tail performance tracking at 7/30/90 days, and a recommendation for each partnership (scale, maintain, optimize, or end).

## Examples

### Example 1: DTC Brand Influencer Program Analysis
**Prompt:** "Analyze the performance of our 15 influencer partnerships for our skincare brand over the past quarter."
Build scorecards for each influencer tracking: engagement rate (weighted by platform), audience authenticity score, unique discount code redemptions, UTM-attributed website sessions and purchases, CPA, and content quality rating. Analysis reveals: 3 micro-influencers with 15-30K followers are generating 60% of attributed revenue at a CPA of $18 (below paid social CPA of $24). 5 mid-tier influencers are generating awareness but minimal conversions (CPA over $80). 2 influencers have audience authenticity scores below 60% and should be dropped. Recommendation: double investment in top 3 performers, renegotiate terms with 5 mid-tier partners, and end 2 low-authenticity partnerships.

## Advanced Techniques
- **Incrementality testing for influencer impact** — Run holdout tests by suppressing influencer content in specific geographic regions to measure the true incremental lift beyond what would have happened organically.
- **Earned media value calculation** — Estimate the advertising cost equivalent of the organic reach and engagement influencer content generates, providing a more complete picture of partnership value.
- **Cross-platform attribution stitching** — Connect influencer content views across platforms (TikTok discovery leading to Instagram follow leading to website purchase) using multi-touch attribution to capture the full conversion path.
- **Predictive influencer scoring** — Build models that predict influencer campaign performance based on historical data, audience characteristics, and content patterns, enabling better partner selection before committing budget.

## Common Mistakes
- Judging influencer performance solely by likes and comments, which are vanity metrics that do not necessarily correlate with business outcomes
- Running campaigns without unique tracking per influencer, making it impossible to attribute results or optimize partner selection
- Ignoring long-tail content performance, since posts often continue driving results for months after publication and initial measurement captures only a fraction of total value
- Failing to analyze audience authenticity before partnership commitment, resulting in investment in inflated follower counts with minimal real audience
- Evaluating influencer ROI in isolation without comparing CPA to other channels, missing the context needed for smart budget allocation decisions
` },
  { id: 'marketing-reporting', name: 'Marketing Reporting', category: 'marketing', description: 'Build marketing reports that communicate results clearly and drive data-informed decisions across the organization.', tags: ['reporting', 'dashboards', 'communication', 'insights'], downloads: 3620, badge: 'official', date: '2026-01-15', content: `---
name: Marketing Reporting
trigger: When asked to create marketing reports or dashboards
version: 1.0.0
---

# Marketing Reporting

## Purpose
Create marketing reports that transform raw data into clear narratives that drive strategic decisions and demonstrate marketing's contribution to business outcomes. A great report does not just show what happened — it explains why it happened, what it means, and what to do next. Effective reporting builds credibility for the marketing function, justifies budget investment, and creates accountability for results.

## When to Trigger
- Building a recurring reporting framework for the marketing team
- Preparing board-level or executive marketing performance presentations
- Creating campaign post-mortem reports to capture learnings
- Designing dashboards for different stakeholder audiences

## Context Gathering
Before starting, check:
- Who is the primary audience for this report and what decisions will it inform?
- What data sources are available and how reliable is the data quality?
- What is the reporting cadence (weekly, monthly, quarterly) and what level of detail is appropriate?
- What were the stated goals and targets for the period being reported on?

## Core Rules

1. **Lead with insights, not data.** Start every report with 3-5 key takeaways and recommended actions. Executives want "what should we do?" before "what happened." Put the supporting data tables in the appendix.
2. **Match metrics to the audience.** C-suite: revenue attribution, pipeline, CAC, LTV. Marketing leadership: channel performance, conversion rates, campaign ROI. Specialists: tactical metrics, test results, daily trends. One report cannot serve all audiences effectively.
3. **Show trends, not snapshots.** A metric in isolation is meaningless. Show month-over-month and year-over-year trends, benchmark comparisons, and goal progress. Context makes data actionable rather than just informational.
4. **Explain anomalies proactively.** If a metric spiked or dropped, explain why before anyone asks. Anticipating questions builds credibility, shows analytical depth, and prevents misinterpretation.
5. **Include a forward-looking section.** Report on the past, but plan for the future. Include upcoming tests, campaign plans, and predicted outcomes. This positions marketing as strategic rather than just reactive.
6. **Connect marketing metrics to business outcomes.** Always bridge from marketing activities (campaigns launched, content published) through marketing metrics (leads, MQLs) to business outcomes (pipeline, revenue). This connection justifies marketing investment.
7. **Visualize data for comprehension.** Use charts, graphs, and visual elements that make trends and comparisons immediately visible. A well-designed chart communicates in seconds what a data table takes minutes to parse.
8. **Standardize report structure across periods.** Use consistent layouts, metric definitions, and sections so stakeholders know where to find information. Familiarity accelerates comprehension and enables period-over-period comparison.
9. **Acknowledge underperformance with recovery plans.** When results miss targets, explain the root cause and present a specific plan to improve. Hiding poor performance erodes trust while transparent analysis with a recovery plan builds it.
10. **Automate data collection, not interpretation.** Automate the data pulling and dashboard population to save time. Invest the saved time in analysis, interpretation, and recommendation writing which are the parts that create actual value.

## Output Format
Deliver an executive summary with key insights and recommended actions, channel performance dashboard with trend visualization, campaign results with ROI analysis, trend analysis with period-over-period comparisons, anomaly explanations for significant metric deviations, performance against targets scorecard, and a forward-looking section with next period plans and predictions.

## Examples

### Example 1: Monthly Marketing Performance Report
**Prompt:** "Create the monthly marketing report for our SaaS company's executive team."
Executive summary: "Three key findings this month: (1) Organic search pipeline grew 25% MoM after our SEO content cluster launched, suggesting continued investment will compound. (2) Paid social CPA rose 18% due to creative fatigue — 3 new ad variants are in production for next week. (3) The webinar channel generated its best-ever month with $280K in influenced pipeline from 2 events." Follow with a channel performance dashboard showing all channels with color-coded performance against targets. Include a detailed anomaly section explaining the paid social CPA increase with the planned response. Close with next month's plan: 4 planned blog posts, 1 webinar, and 3 A/B tests.

## Advanced Techniques
- **Automated anomaly detection** — Build statistical models that automatically flag significant metric deviations before manual review, ensuring no important changes go unnoticed in large datasets.
- **Interactive dashboard reporting** — Replace static slides with interactive dashboards (Looker, Tableau, Databox) that allow stakeholders to explore data at their own level of detail.
- **Attribution-weighted reporting** — Present channel performance using multi-touch attribution rather than last-click, giving a more accurate picture of each channel's true contribution.
- **Predictive performance modeling** — Include forecast models that project next period's results based on current trends and planned activities, enabling proactive strategy adjustments.

## Common Mistakes
- Reports that dump data without interpretation or recommendations, forcing executives to do the analytical work themselves
- Monthly reports that take longer to create than the insights are worth, indicating a need for better automation and template standardization
- Hiding poor performance instead of explaining it with a recovery plan, which erodes trust and prevents organizational learning
- Using inconsistent metric definitions or data sources across reports, creating confusion and undermining report credibility
- Reporting on marketing activity (campaigns launched, emails sent) without connecting to business outcomes (pipeline generated, revenue influenced), positioning marketing as a cost center rather than a growth engine
` },
];
