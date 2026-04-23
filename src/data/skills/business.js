export const BUSINESS_SKILLS = [
  { id: 'business-plan', name: 'Business Plan', category: 'business', description: 'Write comprehensive business plans with market analysis, financial projections, and operational strategy for startups and new ventures.', tags: ['business-plan', 'startup', 'strategy', 'planning'], downloads: 7450, badge: 'popular', date: '2026-01-05', content: `---
name: Business Plan
trigger: When asked to write or review a business plan
version: 1.0.0
---

# Business Plan

## Purpose
Create business plans that clearly articulate the opportunity, strategy, and financial viability of a venture. A strong business plan is both a fundraising document and a strategic roadmap for execution.

## Core Rules

1. **Lead with the opportunity.** Open with the market problem, its size, and why now is the right time. Investors and stakeholders fund opportunities, not just ideas.
2. **Define the business model explicitly.** State how the company makes money: who pays, how much, how often, and what the unit economics look like at scale.
3. **Include a realistic competitive landscape.** Map competitors on a 2x2 matrix. Explain your sustainable competitive advantage — not just what you do differently, but why competitors cannot easily replicate it.
4. **Build financial projections bottom-up.** Project revenue from unit economics (customers x ARPU x retention) rather than top-down market share claims. Include monthly projections for Year 1 and annual for Years 2-5.
5. **Define milestones tied to funding.** Show what the business will achieve with the requested capital, including specific metrics, timelines, and the next funding milestone.

## Output Format
Business plan document with executive summary, problem/solution, market analysis, business model, competitive landscape, go-to-market strategy, team, financial projections, and funding requirements.

## Things to Avoid
- Claiming there are no competitors (there are always alternatives)
- Using top-down market sizing as the primary revenue projection method
- Writing a 50-page plan when 15-20 pages would communicate more effectively
` },
  { id: 'lean-canvas', name: 'Lean Canvas', category: 'business', description: 'Create one-page lean canvases that capture the key hypotheses of a business model for rapid validation.', tags: ['lean-canvas', 'lean-startup', 'validation', 'hypothesis'], downloads: 5830, badge: '', date: '2026-01-12', content: `---
name: Lean Canvas
trigger: When asked to create a lean canvas or validate a business idea quickly
version: 1.0.0
---

# Lean Canvas

## Purpose
Build a lean canvas that captures the riskiest assumptions of a new business in a single page. The lean canvas is designed for speed — fill it out in 20 minutes, then spend weeks testing the hypotheses.

## Core Rules

1. **Start with the Problem and Customer Segments.** List the top 3 problems and identify the specific early adopters who feel them most acutely. Be narrow — "small business owners with 5-20 employees" not "businesses."
2. **Define the Unique Value Proposition in one sentence.** State why your solution is different and worth paying attention to. Use the format: "We help [customer] achieve [outcome] by [mechanism], unlike [alternative]."
3. **Identify your Unfair Advantage honestly.** This is the thing that cannot be easily copied or bought: proprietary data, network effects, expert team, exclusive partnerships. If you do not have one yet, write "none yet."
4. **Map Revenue Streams and Cost Structure.** Be specific about pricing model, expected average revenue per user, and the top 3-5 cost categories. This reveals whether the business can ever be profitable.
5. **Rank hypotheses by risk.** After completing the canvas, rank each box by how uncertain you are. Test the riskiest assumptions first — these are the ones that could kill the business.

## Output Format
One-page lean canvas with all 9 boxes filled in, plus a ranked list of assumptions to test with proposed experiments for the top 3.

## Things to Avoid
- Spending days perfecting the canvas instead of testing assumptions
- Filling in the Unfair Advantage with generic strengths like "great team"
- Ignoring existing alternatives when defining the problem
` },
  { id: 'business-model-canvas', name: 'Business Model Canvas', category: 'business', description: 'Map complete business models using the Business Model Canvas framework to visualize value creation and capture.', tags: ['bmc', 'business-model', 'strategy', 'framework'], downloads: 6120, badge: 'popular', date: '2026-01-18', content: `---
name: Business Model Canvas
trigger: When asked to create a business model canvas or analyze a business model
version: 1.0.0
---

# Business Model Canvas

## Purpose
Use the Business Model Canvas to map how a business creates, delivers, and captures value across nine interconnected building blocks. The canvas reveals how changes in one area ripple through the entire model.

## Core Rules

1. **Start from the right side.** Begin with Customer Segments and Value Propositions, then work left through Channels, Relationships, Revenue Streams, Key Resources, Key Activities, Key Partners, and Cost Structure.
2. **Be specific in each block.** "Customer Segments: Everyone" is useless. Instead: "Tech-savvy marketing managers at B2B SaaS companies with 50-500 employees." Specificity enables action.
3. **Show the connections between blocks.** Draw arrows or annotations showing how blocks relate. Your Key Activities should directly enable your Value Propositions, which should address specific Customer Segments.
4. **Create multiple canvases for comparison.** When evaluating business model options, fill out separate canvases for each scenario. Side-by-side comparison reveals trade-offs clearly.
5. **Update the canvas quarterly.** The business model canvas is a living document. As you learn from customers and the market, update it to reflect the current reality, not the original hypothesis.

## Output Format
Completed Business Model Canvas with all 9 blocks, connection annotations, key assumptions highlighted, and a list of open questions for each block.

## Things to Avoid
- Treating the canvas as a one-time exercise rather than a living tool
- Filling blocks with aspirational statements instead of current reality
- Ignoring the cost structure and assuming revenue will cover everything
` },
  { id: 'swot-analysis', name: 'SWOT Analysis', category: 'business', description: 'Conduct thorough SWOT analyses that identify actionable strategies from strengths, weaknesses, opportunities, and threats.', tags: ['swot', 'analysis', 'strategy', 'planning'], downloads: 5540, badge: '', date: '2026-01-25', content: `---
name: SWOT Analysis
trigger: When asked to perform a SWOT analysis
version: 1.0.0
---

# SWOT Analysis

## Purpose
Perform SWOT analyses that go beyond listing items to generate actionable strategies. A useful SWOT connects internal factors to external factors to reveal strategic imperatives.

## Core Rules

1. **Ground each factor in evidence.** Every item in the SWOT should be supported by data, customer feedback, or market research. "Strong brand" is not useful; "NPS of 72, highest in segment" is.
2. **Cross-reference the quadrants.** After filling the four boxes, create a TOWS matrix: SO strategies (use strengths to capture opportunities), WO strategies (address weaknesses to capture opportunities), ST strategies (use strengths to mitigate threats), WT strategies (minimize weaknesses and avoid threats).
3. **Prioritize ruthlessly.** List no more than 5 items per quadrant. Rank by impact and likelihood. The goal is focus, not comprehensiveness.
4. **Separate internal from external rigorously.** Strengths and Weaknesses are internal (you control them). Opportunities and Threats are external (you respond to them). Misclassification leads to wrong strategies.
5. **Convert to action items.** Every SWOT should produce 3-5 strategic initiatives with timelines, owners, and success metrics. A SWOT without action items is just an academic exercise.

## Output Format
SWOT matrix with evidenced items (max 5 per quadrant), TOWS cross-reference strategies, and prioritized action plan with owners and timelines.

## Things to Avoid
- Listing generic factors without supporting evidence
- Creating a SWOT in isolation without input from multiple stakeholders
- Treating the SWOT as complete without generating strategies from it
` },
  { id: 'porters-five-forces', name: "Porter's Five Forces Analysis", category: 'business', description: "Analyze industry competitiveness using Porter's Five Forces to inform market entry and competitive strategy decisions.", tags: ['porter', 'competitive', 'industry-analysis', 'strategy'], downloads: 3980, badge: '', date: '2026-02-05', content: `---
name: Porter's Five Forces Analysis
trigger: When asked to analyze industry competitiveness or competitive dynamics
version: 1.0.0
---

# Porter's Five Forces Analysis

## Purpose
Evaluate the competitive intensity and attractiveness of an industry using Porter's Five Forces. This analysis reveals whether the industry structure allows for sustained profitability and where the power lies.

## Core Rules

1. **Assess each force with specific indicators.** For each of the five forces (rivalry, supplier power, buyer power, threat of substitutes, threat of new entrants), list 3-5 specific data points that indicate whether the force is high, medium, or low.
2. **Rate each force explicitly.** Assign High/Medium/Low to each force with a brief justification. A visual radar chart helps stakeholders quickly grasp the overall industry picture.
3. **Identify the dominant force.** One force usually matters most. In commodity industries it is buyer power; in tech it is often substitutes or new entrants. Focus strategic attention on the dominant force.
4. **Analyze how forces are changing.** Look at each force dynamically — is it strengthening or weakening over the next 3-5 years? Trends matter more than the current snapshot.
5. **Derive strategic implications.** For each force rated High, recommend a specific strategic response. High supplier power might suggest vertical integration; high rivalry might suggest differentiation.

## Output Format
Five Forces analysis with detailed assessment per force, overall industry attractiveness rating, trend analysis, and strategic recommendations.

## Things to Avoid
- Confusing industry analysis with company analysis
- Rating all forces as Medium, which is analytically useless
- Performing the analysis without current industry data
` },
  { id: 'market-sizing', name: 'Market Sizing (TAM/SAM/SOM)', category: 'business', description: 'Calculate Total Addressable Market, Serviceable Addressable Market, and Serviceable Obtainable Market using rigorous methodologies.', tags: ['tam', 'sam', 'som', 'market-sizing'], downloads: 6470, badge: 'popular', date: '2026-01-10', content: `---
name: Market Sizing (TAM/SAM/SOM)
trigger: When asked to size a market or calculate TAM/SAM/SOM
version: 1.0.0
---

# Market Sizing (TAM/SAM/SOM)

## Purpose
Calculate credible market size estimates that investors and leadership can trust. Good market sizing uses multiple methodologies and clearly states assumptions so they can be challenged and refined.

## Core Rules

1. **Use both top-down and bottom-up approaches.** Top-down starts from industry reports and narrows. Bottom-up starts from unit economics and scales. The two should roughly converge; large gaps indicate flawed assumptions.
2. **Define TAM, SAM, and SOM precisely.** TAM = total market demand if you had 100% share. SAM = the segment you can actually serve with your product and distribution. SOM = realistic share you can capture in 3-5 years.
3. **State every assumption explicitly.** List each assumption with its source. "Average deal size: $50K based on 20 beta customer contracts" is verifiable. "Average deal size: $50K" is not.
4. **Triangulate with public data.** Use competitor revenue (from SEC filings, press releases), industry reports (Gartner, IDC), and government data to cross-check your estimates.
5. **Present a range, not a point estimate.** Show conservative, base, and optimistic scenarios. This demonstrates intellectual honesty and helps stakeholders understand the sensitivity.

## Output Format
Market sizing document with TAM/SAM/SOM calculations, methodology description, assumption table with sources, sensitivity analysis, and visual market funnel diagram.

## Things to Avoid
- Claiming a TAM of billions without showing how you narrowed to your SAM
- Using only one methodology without triangulation
- Presenting market size without explaining how fast it is growing
` },
  { id: 'competitive-analysis', name: 'Competitive Analysis', category: 'business', description: 'Conduct systematic competitive analyses that map the landscape, identify gaps, and inform differentiation strategy.', tags: ['competitive', 'analysis', 'market', 'positioning'], downloads: 5960, badge: '', date: '2026-01-15', content: `---
name: Competitive Analysis
trigger: When asked to analyze competitors or create a competitive landscape
version: 1.0.0
---

# Competitive Analysis

## Purpose
Build competitive analyses that reveal where competitors are strong, where they are weak, and where unmet customer needs create strategic openings. Know your competitors better than they know themselves.

## Core Rules

1. **Map the full competitive landscape.** Include direct competitors (same product, same market), indirect competitors (different product, same need), and potential entrants (adjacent companies that could enter).
2. **Use a consistent evaluation framework.** Score each competitor on 8-10 dimensions: product features, pricing, market share, brand strength, distribution, technology, team, and funding. Use the same dimensions for all competitors.
3. **Interview customers who chose competitors.** Win/loss analysis is the most valuable competitive intelligence. Ask churned customers and lost deals why they chose the alternative.
4. **Create a positioning map.** Plot competitors on a 2x2 matrix using the two dimensions that matter most to your target customers. Identify the white space.
5. **Update quarterly.** Competitive landscapes change. Monitor competitor pricing changes, feature launches, funding rounds, and leadership changes. Set up alerts and assign someone to maintain the analysis.

## Output Format
Competitive analysis document with landscape map, competitor profiles, feature comparison matrix, positioning 2x2, win/loss insights, and strategic implications.

## Things to Avoid
- Underestimating competitors to feel better about your position
- Analyzing competitors based on their marketing instead of actual product capability
- Creating a competitive analysis and never updating it
` },
  { id: 'pricing-strategy', name: 'Pricing Strategy', category: 'business', description: 'Develop data-driven pricing strategies that maximize revenue while aligning with customer value perception and market positioning.', tags: ['pricing', 'revenue', 'strategy', 'monetization'], downloads: 6890, badge: 'popular', date: '2026-01-08', content: `---
name: Pricing Strategy
trigger: When asked to develop or evaluate a pricing strategy
version: 1.0.0
---

# Pricing Strategy

## Purpose
Design pricing strategies that capture the value you create for customers. Price is the most powerful lever for profitability — a 1% price improvement typically yields 8-11% profit improvement.

## Core Rules

1. **Start with value, not cost.** Understand the economic value your product creates for the customer (time saved, revenue generated, risk reduced). Price as a percentage of value delivered, not as a markup on cost.
2. **Segment your pricing.** Different customer segments have different willingness to pay. Create pricing tiers (Good/Better/Best) that let customers self-select based on their needs and budget.
3. **Test price sensitivity with Van Westendorp.** Ask customers four questions: too expensive, expensive but reasonable, bargain, too cheap to trust quality. The intersection defines your pricing range.
4. **Anchor high.** Present the highest-priced option first. This sets the reference point and makes lower tiers feel like good deals. The top tier also captures the most price-insensitive customers.
5. **Review pricing annually.** Analyze price elasticity, competitive movements, cost changes, and new value delivered. Build pricing reviews into the annual planning cycle.

## Output Format
Pricing strategy document with value analysis, competitive pricing comparison, proposed tier structure with features, price sensitivity analysis, and implementation timeline.

## Things to Avoid
- Setting prices based on competitor pricing alone without value analysis
- Offering discounts without a clear strategic reason
- Changing prices without communicating value to existing customers
` },
  { id: 'freemium-model-design', name: 'Freemium Model Design', category: 'business', description: 'Design freemium models with the right free/paid split that drives conversion while delivering genuine free-tier value.', tags: ['freemium', 'conversion', 'saas', 'growth'], downloads: 4320, badge: '', date: '2026-02-15', content: `---
name: Freemium Model Design
trigger: When asked to design a freemium model or optimize free-to-paid conversion
version: 1.0.0
---

# Freemium Model Design

## Purpose
Design freemium models where the free tier attracts users and demonstrates value, while the paid tier captures willingness to pay from users who need more. The line between free and paid is the most important product decision.

## Core Rules

1. **Free tier must deliver real value.** Users should be able to accomplish their core job-to-be-done with the free tier. If the free tier is crippled, users leave rather than upgrade.
2. **Draw the line at natural expansion points.** Upgrade triggers should align with the user becoming more successful: more team members, more storage, more advanced features, higher volume. Success creates the need to pay.
3. **Measure the right conversion metrics.** Track free-to-paid conversion rate (target 2-5% for B2C, 5-15% for B2B), time-to-conversion, and activation rate. Low conversion usually means the free tier is too generous or the paid value is unclear.
4. **Create clear upgrade prompts.** Show users what they would get with paid features at the moment they need them. "You've hit your limit — upgrade to continue" with a preview of the next tier.
5. **Avoid free tier abuse.** Implement reasonable limits on API calls, storage, or usage that prevent the free tier from becoming unsustainable. Monitor the cost to serve free users.

## Output Format
Freemium model specification with free tier features, paid tier features, upgrade triggers, conversion funnel metrics, and cost-to-serve analysis.

## Things to Avoid
- Making the free tier so limited that it feels like a trial, not a product
- Removing features from the free tier after users depend on them
- Ignoring the cost of serving free users in financial projections
` },
  { id: 'subscription-pricing', name: 'Subscription Pricing Models', category: 'business', description: 'Design subscription pricing with optimal tiers, billing cadences, and retention-focused packaging.', tags: ['subscription', 'recurring-revenue', 'pricing', 'retention'], downloads: 4750, badge: '', date: '2026-02-22', content: `---
name: Subscription Pricing Models
trigger: When asked to design subscription pricing or optimize recurring revenue
version: 1.0.0
---

# Subscription Pricing Models

## Purpose
Design subscription pricing that maximizes lifetime value by aligning price with ongoing value delivery. Subscription models succeed when customers consistently feel they are getting more value than they are paying.

## Core Rules

1. **Offer 3 tiers maximum.** Good/Better/Best is the optimal structure. More than 3 tiers creates decision paralysis. Name tiers by persona (Starter/Team/Enterprise) not by arbitrary labels.
2. **Use annual billing as the default.** Offer monthly billing at a premium (typically 20% more). Annual billing improves cash flow and reduces churn. Display the annual price as monthly to lower sticker shock.
3. **Include a metric-based scaling component.** Combine a flat platform fee with a usage component (per seat, per transaction, per GB). This lets pricing grow with customer success.
4. **Design for expansion revenue.** Structure tiers so that natural growth (more users, more usage) drives upgrades. Net revenue retention above 120% indicates pricing and packaging are working.
5. **Offer a self-serve downgrade path.** Customers who cannot easily downgrade will cancel entirely. A downgrade path retains revenue that would otherwise churn.

## Output Format
Pricing model with tier definitions, feature matrix, billing options, expansion triggers, and financial model showing projected revenue by tier.

## Things to Avoid
- Hiding pricing on the website, which increases sales friction
- Charging per seat for tools where not all users are active
- Making annual plans difficult to cancel, which damages trust
` },
  { id: 'value-proposition-design', name: 'Value Proposition Design', category: 'business', description: 'Craft compelling value propositions that clearly connect your offering to specific customer jobs, pains, and gains.', tags: ['value-prop', 'positioning', 'customer', 'messaging'], downloads: 5680, badge: '', date: '2026-01-22', content: `---
name: Value Proposition Design
trigger: When asked to develop or refine a value proposition
version: 1.0.0
---

# Value Proposition Design

## Purpose
Design value propositions that resonate with specific customer segments by clearly articulating how your product addresses their most important jobs, relieves their biggest pains, and creates meaningful gains.

## Core Rules

1. **Map the customer profile first.** Use the Value Proposition Canvas: list customer jobs (what they are trying to accomplish), pains (obstacles and frustrations), and gains (desired outcomes and benefits).
2. **Achieve fit between product and customer.** For each customer job, pain, and gain, identify which specific product features or services address them. Highlight the strongest 3 connections.
3. **Write the value proposition in one sentence.** Use the format: "For [target customer] who [need], [product] is a [category] that [key benefit], unlike [alternative], because [differentiator]."
4. **Test with real customers.** Present the value proposition to 10 target customers and measure comprehension, believability, and relevance on a 1-10 scale. Iterate until all three score above 7.
5. **Create segment-specific versions.** Different customer segments have different jobs, pains, and gains. Create a tailored value proposition for each major segment.

## Output Format
Value Proposition Canvas with customer profile, product map, fit analysis, one-sentence value proposition per segment, and testing plan.

## Things to Avoid
- Writing value propositions focused on features instead of customer outcomes
- Creating a single value proposition for all customer segments
- Using internal jargon that customers do not understand
` },
  { id: 'customer-discovery', name: 'Customer Discovery', category: 'business', description: 'Conduct rigorous customer discovery interviews that validate or invalidate business assumptions before building.', tags: ['customer-discovery', 'interviews', 'validation', 'lean'], downloads: 5210, badge: '', date: '2026-02-01', content: `---
name: Customer Discovery
trigger: When asked to conduct customer discovery or validate a business assumption
version: 1.0.0
---

# Customer Discovery

## Purpose
Run customer discovery interviews that reveal genuine needs, behaviors, and willingness to pay before you invest in building. The goal is to find truth, not confirmation of your existing beliefs.

## Core Rules

1. **Interview about their life, not your product.** Ask about their current workflow, biggest challenges, and how they solve the problem today. Do not pitch your solution until you understand their world.
2. **Follow the Mom Test.** Ask questions that even your mom could not give biased answers to: "When was the last time you faced this problem? What did you do? How much did it cost?" Avoid hypotheticals like "Would you use...?"
3. **Target 30-50 interviews per segment.** You need enough data to identify patterns. After 15-20 interviews, you should see recurring themes. If themes are not emerging, your segment is too broad.
4. **Record specific quotes and behaviors.** Capture exact words, not your interpretation. "I spend 3 hours every Monday on this manually" is evidence. "She seems frustrated with the process" is interpretation.
5. **Track patterns in a structured way.** Use a spreadsheet with columns for each hypothesis. After each interview, mark whether the hypothesis was supported, contradicted, or neither. Look for convergence.

## Output Format
Customer discovery report with interview guide, hypothesis tracker, key findings with supporting quotes, validated/invalidated assumptions, and recommended next steps.

## Things to Avoid
- Asking leading questions that confirm your bias
- Interviewing only people you already know
- Treating interviews as sales conversations
` },
  { id: 'problem-solution-fit', name: 'Problem-Solution Fit', category: 'business', description: 'Validate problem-solution fit by matching real customer problems with proposed solutions through structured experimentation.', tags: ['problem-solution-fit', 'validation', 'experiment', 'startup'], downloads: 3870, badge: '', date: '2026-02-28', content: `---
name: Problem-Solution Fit
trigger: When asked to validate problem-solution fit or test a business idea
version: 1.0.0
---

# Problem-Solution Fit

## Purpose
Validate that a real, painful problem exists and that your proposed solution addresses it effectively enough that customers will pay. Problem-solution fit must be proven before building a full product.

## Core Rules

1. **Validate the problem before the solution.** Confirm that at least 8 out of 10 target customers independently describe the same problem, call it a top-3 pain, and have tried (unsuccessfully) to solve it.
2. **Test the solution with a concierge MVP.** Manually deliver the solution to 5-10 customers. Observe whether it actually solves their problem and whether they find it valuable enough to continue.
3. **Measure willingness to pay, not interest.** "I would pay for this" is weak validation. "Here is my credit card" or signing a letter of intent is strong validation. Test payment early.
4. **Define pass/fail criteria before the experiment.** Before running any test, write down what result would confirm the hypothesis and what would disprove it. This prevents moving goalposts.
5. **Document the evidence.** For each assumption, record the experiment, the result, and the conclusion. This creates an evidence trail for investors and your own future reference.

## Output Format
Problem-solution fit validation report with problem evidence, solution concept, experiment design, results, and go/no-go recommendation.

## Things to Avoid
- Building a product before validating that the problem is worth solving
- Treating feature requests from one customer as market validation
- Ignoring negative signals because they conflict with your vision
` },
  { id: 'product-market-fit', name: 'Product-Market Fit', category: 'business', description: 'Measure and achieve product-market fit using quantitative metrics, user feedback, and systematic iteration.', tags: ['pmf', 'product-market-fit', 'growth', 'startup'], downloads: 7120, badge: 'popular', date: '2026-01-06', content: `---
name: Product-Market Fit
trigger: When asked to evaluate or achieve product-market fit
version: 1.0.0
---

# Product-Market Fit

## Purpose
Measure and systematically work toward product-market fit — the state where your product satisfies strong market demand. PMF is the most important milestone in a startup's life and the prerequisite for scaling.

## Core Rules

1. **Use the Sean Ellis test.** Survey users: "How would you feel if you could no longer use this product?" If 40%+ say "Very disappointed," you likely have PMF. Below 40%, focus on improving before growing.
2. **Track retention curves.** Product-market fit shows up in retention data. If your weekly cohort retention curve flattens (rather than trending to zero), users are finding lasting value.
3. **Measure organic pull.** PMF manifests as organic growth: word-of-mouth referrals, inbound inquiries, users finding workarounds when features break. If you are pushing harder than the market is pulling, you do not have PMF yet.
4. **Narrow before broadening.** Serve one specific segment extraordinarily well before expanding. PMF for "marketing managers at B2B SaaS startups" is achievable. PMF for "businesses" is not a strategy.
5. **Iterate on the value proposition.** If surveys show less than 40% "Very disappointed," ask the disappointed users what they love and build more of that. Ask the lukewarm users what is missing.

## Output Format
PMF assessment with Sean Ellis survey results, retention analysis, organic growth indicators, segment-specific scores, and improvement roadmap.

## Things to Avoid
- Scaling marketing and sales before achieving PMF
- Confusing growth from paid acquisition with organic product-market fit
- Expanding to new segments before dominating the initial one
` },
  { id: 'unit-economics', name: 'Unit Economics', category: 'business', description: 'Calculate and optimize unit economics including CAC, LTV, payback period, and contribution margin for sustainable growth.', tags: ['unit-economics', 'cac', 'ltv', 'profitability'], downloads: 5380, badge: '', date: '2026-01-28', content: `---
name: Unit Economics
trigger: When asked to calculate or improve unit economics
version: 1.0.0
---

# Unit Economics

## Purpose
Calculate unit economics that prove the business model works at the individual customer level. If you lose money on each customer, you cannot make it up with volume. Healthy unit economics are the foundation of sustainable growth.

## Core Rules

1. **Calculate fully-loaded CAC.** Include all sales and marketing costs: salaries, tools, ad spend, events, content creation, divided by new customers acquired. Do not cherry-pick costs that make CAC look better.
2. **Calculate LTV accurately.** LTV = ARPU x Gross Margin x (1 / Monthly Churn Rate). Use actual churn data, not projections. Segment LTV by acquisition channel and customer type.
3. **Target LTV:CAC ratio of 3:1 or better.** Below 3:1, growth is not efficient. Above 5:1, you may be underinvesting in growth. The ratio should improve over time as you optimize both sides.
4. **Track CAC payback period.** How many months of gross margin revenue does it take to recover the CAC? Target under 12 months for SMB and under 18 months for enterprise.
5. **Segment everything.** Calculate unit economics by customer segment, acquisition channel, pricing tier, and geography. Averages hide the signal. Some segments may have excellent economics while others destroy value.

## Output Format
Unit economics dashboard with CAC, LTV, LTV:CAC ratio, payback period, contribution margin, all segmented by cohort, channel, and customer type.

## Things to Avoid
- Using blended averages that mask unprofitable segments
- Excluding costs from CAC to make the ratio look better
- Projecting LTV based on assumptions instead of actual retention data
` },
  { id: 'startup-financial-model', name: 'Startup Financial Model', category: 'business', description: 'Build three-statement financial models for startups with revenue projections, burn rate analysis, and runway calculations.', tags: ['financial-model', 'startup', 'projections', 'fundraising'], downloads: 4680, badge: '', date: '2026-02-08', content: `---
name: Startup Financial Model
trigger: When asked to build a startup financial model or financial projections
version: 1.0.0
---

# Startup Financial Model

## Purpose
Build financial models that help startups plan their path to profitability, determine funding needs, and communicate their financial story to investors. The model should be a decision-making tool, not just a fundraising prop.

## Core Rules

1. **Model revenue bottom-up.** Start from leads x conversion rate x deal size x expansion revenue. Each assumption should be individually justifiable and adjustable.
2. **Build three scenarios.** Conservative (50th percentile), base (planned), and optimistic (90th percentile). The conservative scenario should still reach key milestones. Investors will focus on the conservative case.
3. **Model hiring plan explicitly.** Headcount is typically 60-80% of startup costs. Model each hire by role, start date, and fully-loaded cost (salary + benefits + equity + overhead at 1.25-1.4x base).
4. **Show monthly cash flow and runway.** Calculate months of runway at current and projected burn rates. Flag the month when you hit minimum viable cash (typically 3-6 months runway).
5. **Include a sensitivity analysis.** Show how runway and key metrics change with ±20% variation in top assumptions (conversion rate, churn, deal size, hiring pace).

## Output Format
Financial model spreadsheet structure with revenue build, expense detail, P&L, cash flow, balance sheet, runway analysis, and sensitivity tables.

## Things to Avoid
- Modeling revenue top-down from market share percentages
- Forgetting to include hiring ramp time (new hires are not productive on day one)
- Building models so complex that nobody can audit the assumptions
` },
  { id: 'fundraising-strategy', name: 'Fundraising Strategy', category: 'business', description: 'Develop fundraising strategies with investor targeting, materials preparation, timeline planning, and negotiation approaches.', tags: ['fundraising', 'venture-capital', 'investors', 'startup'], downloads: 4210, badge: '', date: '2026-02-18', content: `---
name: Fundraising Strategy
trigger: When asked to plan a fundraising round or develop a fundraising strategy
version: 1.0.0
---

# Fundraising Strategy

## Purpose
Plan fundraising campaigns that efficiently raise the right amount of capital from the right investors at the right time. Fundraising is a project that should be managed as rigorously as any product launch.

## Core Rules

1. **Determine how much to raise.** Calculate 18-24 months of runway at projected burn rate, plus a buffer. Raise enough to hit specific milestones that will enable the next round at a higher valuation.
2. **Build a targeted investor list.** Research 60-80 investors who invest at your stage, in your industry, at your check size. Prioritize by fit: look at their portfolio for pattern-matching companies.
3. **Create a fundraising timeline.** Plan 4-6 months: Month 1 (materials prep), Month 2-3 (first meetings, build interest), Month 3-4 (term sheets, due diligence), Month 4-5 (closing). Do not let fundraising drag indefinitely.
4. **Prepare all materials upfront.** Pitch deck (12-15 slides), executive summary (2 pages), financial model, data room (cap table, contracts, metrics), and customer reference list. Incomplete materials slow the process.
5. **Create urgency through parallel processes.** Meet multiple investors simultaneously. Once you have one term sheet, others will move faster. Never negotiate with only one option.

## Output Format
Fundraising plan with capital needs analysis, investor target list, timeline, materials checklist, meeting tracking template, and negotiation strategy.

## Things to Avoid
- Starting fundraising when you have less than 3 months of runway
- Raising too much (dilution) or too little (running out before milestones)
- Spending 100% of CEO time fundraising instead of running the business
` },
  { id: 'investor-pitch-creation', name: 'Investor Pitch Creation', category: 'business', description: 'Create compelling investor pitch decks that tell a clear story about the opportunity, team, and path to returns.', tags: ['pitch-deck', 'investor', 'fundraising', 'storytelling'], downloads: 6750, badge: 'popular', date: '2026-01-03', content: `---
name: Investor Pitch Creation
trigger: When asked to create a pitch deck or investor presentation
version: 1.0.0
---

# Investor Pitch Creation

## Purpose
Build pitch decks that make investors excited about the opportunity, confident in the team, and clear on the path to returns. A great pitch deck tells a story that is both emotionally compelling and logically rigorous.

## Core Rules

1. **Follow the proven 12-slide structure.** Cover slide, Problem, Solution, Market size, Business model, Traction, Team, Competition, Go-to-market, Financials, The Ask, and Vision.
2. **Lead with traction.** If you have meaningful traction (revenue, users, growth rate), reference it early — ideally on the Problem or Solution slide. Traction overcomes most objections.
3. **Show, do not tell.** Use product screenshots, demo videos, customer logos, and growth charts. Every claim should be supported by visual evidence.
4. **Make the Ask specific.** "We are raising $5M Series A to achieve $3M ARR in 18 months, which positions us for a $20M Series B." Specificity signals planning discipline.
5. **Practice the narrative arc.** The deck should tell a story: here is a big problem, we have a unique solution, the market is huge, we have proof it works, we have the team to win, here is what we need from you.

## Output Format
Pitch deck outline with slide-by-slide content, key metrics to highlight, design guidance, and speaker notes for each slide.

## Things to Avoid
- Putting too much text on slides (the deck supports the pitch, not replaces it)
- Making claims without supporting data
- Using an Ask slide that does not explain how the capital will be deployed
` },
  { id: 'term-sheet-analysis', name: 'Term Sheet Analysis', category: 'business', description: 'Analyze venture capital term sheets to understand economic and control terms, and negotiate founder-friendly outcomes.', tags: ['term-sheet', 'venture-capital', 'negotiation', 'legal'], downloads: 3240, badge: '', date: '2026-03-05', content: `---
name: Term Sheet Analysis
trigger: When asked to review or analyze a term sheet
version: 1.0.0
---

# Term Sheet Analysis

## Purpose
Analyze term sheets to understand the economic and control implications of each clause. Founders who understand term sheets negotiate better outcomes and avoid provisions that can harm them in future rounds.

## Core Rules

1. **Focus on the economics.** Analyze pre-money valuation, investment amount, option pool size, liquidation preference (1x non-participating is standard), and anti-dilution protection (broad-based weighted average is founder-friendly).
2. **Scrutinize control provisions.** Evaluate board composition, protective provisions (veto rights), drag-along rights, information rights, and founder vesting. More investor control means less founder flexibility.
3. **Model the cap table post-investment.** Calculate founder dilution, option pool dilution, and investor ownership percentages. Model how these change in future rounds at various valuations.
4. **Compare to market standards.** Use NVCA model term sheet terms as a benchmark. Flag any terms that are significantly more investor-friendly than market standard.
5. **Evaluate the full package.** Consider the investor's brand, value-add, follow-on capacity, and board member quality alongside economic terms. A slightly worse valuation from a top-tier investor can be the better deal.

## Output Format
Term sheet analysis with clause-by-clause review, economic impact modeling, cap table projections, market comparison, red flags, and negotiation recommendations.

## Things to Avoid
- Optimizing solely for the highest valuation without considering other terms
- Agreeing to participating preferred or full-ratchet anti-dilution without understanding the downside
- Negotiating term sheets without legal counsel experienced in venture deals
` },
  { id: 'cap-table-management', name: 'Cap Table Management', category: 'business', description: 'Build and maintain accurate cap tables that track equity ownership, option pools, and dilution across funding rounds.', tags: ['cap-table', 'equity', 'dilution', 'ownership'], downloads: 3580, badge: '', date: '2026-03-12', content: `---
name: Cap Table Management
trigger: When asked to create or manage a cap table
version: 1.0.0
---

# Cap Table Management

## Purpose
Maintain accurate cap tables that reflect the true equity ownership of a company at any point in time. A clean cap table is essential for fundraising, M&A, and employee equity transactions.

## Core Rules

1. **Track every equity issuance.** Record all common stock, preferred stock, options, warrants, SAFEs, and convertible notes with grant dates, vesting schedules, exercise prices, and conversion terms.
2. **Model dilution scenarios.** For each potential funding round, model the impact on existing shareholders. Show fully-diluted ownership including all outstanding options and convertible instruments.
3. **Maintain a clean option pool.** Track the total option pool, granted options, vested options, exercised options, and available pool. Monitor available pool to ensure you can make planned grants.
4. **Reconcile quarterly.** Cross-reference the cap table with legal documents (stock purchase agreements, option grant notices, board resolutions) quarterly. Discrepancies compound over time.
5. **Keep waterfall analysis current.** Model liquidation waterfalls at various exit values to show what each stakeholder receives. Liquidation preferences can dramatically change payout distribution.

## Output Format
Cap table with shareholder register, fully-diluted ownership table, dilution waterfall, option pool summary, and scenario modeling for next round.

## Things to Avoid
- Using spreadsheets for complex cap tables (use dedicated software beyond seed stage)
- Forgetting to include convertible instruments in fully-diluted calculations
- Issuing equity without proper board approval and legal documentation
` },
  { id: 'board-meeting-prep-biz', name: 'Board Meeting Preparation (Business)', category: 'business', description: 'Prepare and run productive board meetings with strategic agendas, pre-reads, and governance best practices.', tags: ['board', 'governance', 'strategy', 'meetings'], downloads: 3120, badge: '', date: '2026-03-18', content: `---
name: Board Meeting Preparation (Business)
trigger: When asked to prepare for a board meeting from a business strategy perspective
version: 1.0.0
---

# Board Meeting Preparation (Business)

## Purpose
Prepare board meetings that maximize strategic value by focusing directors' time on the decisions and discussions that matter most. A productive board meeting requires 80% preparation and 20% facilitation.

## Core Rules

1. **Categorize agenda items by type.** Separate governance items (approvals, compliance), performance review (metrics, results), and strategic discussion (decisions, debates). Allocate 60%+ to strategic discussion.
2. **Pre-read with a CEO letter.** Write a candid 2-page letter covering top wins, biggest challenges, what keeps you up at night, and specific areas where you want board input.
3. **Present strategic topics as decisions.** Frame each discussion as "We recommend X. Here is our analysis. We want your input on A, B, and C." Open-ended topics waste board time.
4. **Prepare answers to anticipated questions.** List the 10 toughest questions a board member could ask and prepare data-backed responses. Have backup slides in the appendix.
5. **Close with clear decisions and action items.** End each meeting with a verbal summary of decisions made, action items assigned, and the date of the next meeting.

## Output Format
Board meeting preparation checklist with agenda, CEO letter template, presentation materials guide, anticipated questions with answers, and action item tracker.

## Things to Avoid
- Surprising board members with new or negative information in the meeting
- Spending the majority of time on operational updates
- Leaving the meeting without clarity on decisions and next steps
` },
  { id: 'strategic-planning', name: 'Strategic Planning', category: 'business', description: 'Facilitate strategic planning processes that produce clear vision, priorities, resource allocation, and measurable outcomes.', tags: ['strategy', 'planning', 'vision', 'priorities'], downloads: 5470, badge: 'official', date: '2026-01-10', content: `---
name: Strategic Planning
trigger: When asked to facilitate strategic planning or create a strategic plan
version: 1.0.0
---

# Strategic Planning

## Purpose
Facilitate strategic planning that produces a clear set of priorities, resource allocation decisions, and measurable objectives. Good strategic planning tells the organization what to say yes to and, more importantly, what to say no to.

## Core Rules

1. **Start with strategic assessment.** Before planning the future, honestly assess the current state: market position, competitive dynamics, organizational capabilities, and financial health.
2. **Define a 3-year vision and annual priorities.** Set a compelling 3-year destination, then work backward to define 3-5 annual strategic priorities that build toward it.
3. **Make resource allocation explicit.** Each priority should have a specific investment commitment: budget, headcount, and leadership attention. Priorities without resources are just wishes.
4. **Define success metrics for each priority.** Each strategic priority needs 2-3 measurable outcomes and a quarterly review cadence. If you cannot measure it, you cannot manage it.
5. **Include a strategic calendar.** Map out when decisions need to be made, when reviews happen, and when plans get updated. Strategy is a continuous process, not an annual event.

## Output Format
Strategic plan with vision statement, strategic assessment summary, annual priorities with resource commitments, success metrics, strategic calendar, and governance model.

## Things to Avoid
- Setting more than 5 strategic priorities (focus requires saying no)
- Creating a strategic plan that sits in a drawer until next year
- Planning without input from frontline teams who understand market reality
` },
  { id: 'quarterly-planning', name: 'Quarterly Planning', category: 'business', description: 'Run effective quarterly planning cycles that translate annual strategy into 13-week execution sprints with clear deliverables.', tags: ['quarterly', 'planning', 'okr', 'execution'], downloads: 4890, badge: '', date: '2026-02-01', content: `---
name: Quarterly Planning
trigger: When asked to plan a quarterly cycle or translate strategy into execution
version: 1.0.0
---

# Quarterly Planning

## Purpose
Translate annual strategy into concrete 13-week execution plans with specific deliverables, owners, and milestones. Quarterly planning is where strategy meets reality.

## Core Rules

1. **Review last quarter before planning next.** Spend the first session assessing what was achieved, what was not, and why. Carry forward incomplete work only if it is still the highest priority.
2. **Set 3-5 quarterly objectives per team.** Each objective should be achievable in 13 weeks, have measurable key results, and trace directly to an annual strategic priority.
3. **Identify cross-team dependencies upfront.** Map which objectives depend on other teams' work. Resolve conflicts during planning, not during execution when they become blockers.
4. **Build in buffer.** Reserve 20% of team capacity for unplanned work, bugs, and operational needs. Plans that assume 100% utilization always fail.
5. **Set check-in cadence.** Monthly objective reviews and weekly key result check-ins. Mid-quarter course corrections are expected and healthy.

## Output Format
Quarterly plan with objectives by team, key results with milestones, dependency map, capacity allocation, and review schedule.

## Things to Avoid
- Over-committing by planning for 100% of available capacity
- Setting objectives disconnected from the annual strategy
- Treating quarterly planning as a one-day event instead of a week-long process
` },
  { id: 'annual-planning', name: 'Annual Planning', category: 'business', description: 'Execute comprehensive annual planning that aligns budget, headcount, goals, and key initiatives across the organization.', tags: ['annual', 'planning', 'budget', 'organization'], downloads: 4320, badge: '', date: '2026-01-20', content: `---
name: Annual Planning
trigger: When asked to facilitate annual planning or create an annual plan
version: 1.0.0
---

# Annual Planning

## Purpose
Run annual planning processes that align the entire organization on priorities, budgets, and success metrics for the coming year. Good annual planning takes 6-8 weeks and involves every function.

## Core Rules

1. **Start with top-down direction, finish with bottom-up plans.** Leadership sets the strategic priorities and resource envelope. Teams propose how they will deliver within those constraints.
2. **Integrate financial and operational planning.** The annual plan should include revenue targets, expense budget by department, headcount plan, key initiatives, and OKRs — all connected.
3. **Force trade-off decisions.** Require teams to present a prioritized list of initiatives with resource requirements. When total requests exceed the budget (they always do), use a structured prioritization framework.
4. **Plan for what you will stop doing.** For every new initiative added, identify what gets deprioritized or eliminated. Growing the to-do list without pruning guarantees poor execution.
5. **Communicate the plan broadly.** After approval, share the plan with the entire organization in an all-hands format. Every employee should understand the top 3-5 priorities and how their work connects.

## Output Format
Annual plan with strategic priorities, budget by department, headcount plan, initiative roadmap, OKRs, and communication plan.

## Things to Avoid
- Running annual planning in a silo without cross-functional input
- Budgeting by incrementing last year's numbers instead of zero-basing
- Finishing the plan and never referring to it again during the year
` },
  { id: 'goal-setting-okr-v2mom', name: 'Goal Setting (OKR & V2MOM)', category: 'business', description: 'Set effective organizational goals using OKR and V2MOM frameworks with proper alignment, measurement, and cadence.', tags: ['okr', 'v2mom', 'goals', 'alignment'], downloads: 5130, badge: '', date: '2026-02-10', content: `---
name: Goal Setting (OKR & V2MOM)
trigger: When asked to set organizational goals or implement OKRs or V2MOM
version: 1.0.0
---

# Goal Setting (OKR & V2MOM)

## Purpose
Implement goal-setting frameworks that create organizational alignment, enable decentralized decision-making, and measure what matters. Whether using OKRs or V2MOM, the principles of good goal setting are universal.

## Core Rules

1. **Limit objectives to 3-5.** For OKRs: 3-5 Objectives with 2-4 Key Results each. For V2MOM: 1 Vision, 3-5 Values, 3-5 Methods, up to 5 Obstacles, and clear Measures. Less is more for focus.
2. **Make key results measurable.** "Improve customer satisfaction" is an objective. "Increase NPS from 32 to 45" is a key result. Every key result must have a number and a current baseline.
3. **Align vertically and horizontally.** Company OKRs cascade to team OKRs. Team OKRs should visibly support company OKRs. Cross-team dependencies should be explicit in the goal structure.
4. **Score and learn quarterly.** Score key results on a 0.0-1.0 scale. Average scores of 0.6-0.7 indicate healthy stretch goals. Consistently scoring 1.0 means goals are too easy.
5. **Separate goals from performance evaluation.** OKRs should encourage ambitious goal-setting. If missing an OKR hurts someone's performance review, they will sandbagg goals.

## Output Format
Goal-setting guide with framework selection criteria, template for chosen framework, alignment verification checklist, scoring methodology, and quarterly review process.

## Things to Avoid
- Using OKRs as a task list instead of aspirational objectives
- Setting goals that only the goal-setter can influence (shared goals need shared ownership)
- Changing goals mid-quarter without formal justification
` },
  { id: 'kpi-dashboard-design', name: 'KPI Dashboard Design', category: 'business', description: 'Design KPI dashboards that give leaders a real-time view of business health with the right metrics at the right level of detail.', tags: ['kpi', 'dashboard', 'metrics', 'analytics'], downloads: 4560, badge: '', date: '2026-02-25', content: `---
name: KPI Dashboard Design
trigger: When asked to design a KPI dashboard or define business metrics
version: 1.0.0
---

# KPI Dashboard Design

## Purpose
Design dashboards that give leaders an accurate, real-time view of business health and enable fast decision-making. A great dashboard answers the question "How is the business doing right now?" in under 30 seconds.

## Core Rules

1. **Select 5-8 metrics maximum.** More metrics create noise. Choose metrics that are actionable, attributable to a team, and leading indicators when possible.
2. **Show context for every metric.** Each number should display alongside its target, prior period, and trend direction. "Revenue: $1.2M" means nothing without "Target: $1.5M, Last Month: $1.1M, Trend: Up."
3. **Use the right visualization.** Line charts for trends over time, bar charts for comparisons, gauges for progress toward targets, and tables for detailed breakdowns. Match the chart to the question it answers.
4. **Design a metric hierarchy.** Top-level dashboard for executives (5 metrics), team dashboards for operators (10-15 metrics), and detailed dashboards for analysts (unlimited). Each level has its own audience.
5. **Define data freshness requirements.** Revenue might need daily updates, customer satisfaction weekly, and NPS monthly. Stale data on a dashboard is worse than no dashboard.

## Output Format
Dashboard specification with metric definitions, data sources, refresh cadences, visualization types, layout wireframe, and access permissions by role.

## Things to Avoid
- Including vanity metrics that always look good but do not drive decisions
- Creating dashboards that nobody checks regularly
- Displaying metrics without clear owners accountable for improvement
` },
  { id: 'consulting-frameworks', name: 'Consulting Frameworks', category: 'business', description: 'Apply structured consulting frameworks to solve complex business problems with logical rigor and clear communication.', tags: ['consulting', 'frameworks', 'problem-solving', 'analysis'], downloads: 4780, badge: '', date: '2026-01-30', content: `---
name: Consulting Frameworks
trigger: When asked to solve a business problem using consulting frameworks
version: 1.0.0
---

# Consulting Frameworks

## Purpose
Apply consulting frameworks to decompose complex business problems into manageable components, analyze each component rigorously, and synthesize actionable recommendations. Frameworks provide structure; judgment provides insight.

## Core Rules

1. **Start with a hypothesis.** Form an initial answer to the question based on available information. Use the framework to confirm or revise, not to explore aimlessly.
2. **Choose the right framework.** Use profitability frameworks for margin issues, market entry for expansion, M&A for acquisition decisions, pricing for revenue optimization, and growth strategy for scaling questions.
3. **Apply MECE decomposition.** Break the problem into Mutually Exclusive, Collectively Exhaustive components. Revenue = Price x Volume. Costs = Fixed + Variable. Customers = New + Retained.
4. **Quantify everything.** Replace qualitative statements with numbers. "Costs are too high" becomes "COGS at 65% of revenue is 15 points above industry median." Numbers enable prioritization.
5. **Synthesize into a recommendation pyramid.** Lead with the answer (recommendation), supported by 3-4 key reasons, each backed by evidence. This is the Pyramid Principle — always lead with the conclusion.

## Output Format
Analysis document with problem statement, hypothesis, framework application, data analysis, findings, and recommendation pyramid with supporting evidence.

## Things to Avoid
- Using a framework as a crutch instead of adapting to the specific problem
- Presenting analysis without a clear recommendation
- Over-complicating the framework when a simpler decomposition would suffice
` },
  { id: 'mckinsey-7s', name: 'McKinsey 7S Analysis', category: 'business', description: 'Analyze organizational effectiveness using the McKinsey 7S Framework to identify alignment gaps across strategy, structure, and culture.', tags: ['mckinsey', '7s', 'organizational', 'alignment'], downloads: 2870, badge: '', date: '2026-03-08', content: `---
name: McKinsey 7S Analysis
trigger: When asked to assess organizational health or alignment
version: 1.0.0
---

# McKinsey 7S Analysis

## Purpose
Use the McKinsey 7S Framework to diagnose organizational effectiveness by examining the alignment between seven interdependent elements. Misalignment between any two elements creates friction that slows execution.

## Core Rules

1. **Assess all seven elements.** Strategy (plan to win), Structure (org chart), Systems (processes and tools), Shared Values (culture), Style (leadership approach), Staff (people and capabilities), and Skills (competencies). No shortcuts.
2. **Map alignment between pairs.** Create a 7x7 matrix scoring the alignment between each pair of elements as Strong, Moderate, or Weak. The weakest alignments reveal where to focus improvement efforts.
3. **Distinguish hard and soft elements.** Strategy, Structure, and Systems are hard (easier to change). Shared Values, Style, Staff, and Skills are soft (harder but often more impactful). Both require attention.
4. **Use Shared Values as the center.** Start the analysis with Shared Values because they influence all other elements. If shared values are unclear, every other element will struggle to align.
5. **Generate action items for each gap.** For every weak alignment score, propose a specific intervention with timeline and owner. Prioritize by impact and feasibility.

## Output Format
7S analysis with element assessments, alignment matrix, gap identification, prioritized recommendations, and implementation roadmap.

## Things to Avoid
- Analyzing only the hard elements (Strategy, Structure, Systems) and ignoring culture
- Treating the analysis as a one-time snapshot instead of a change management tool
- Making the analysis too theoretical without connecting to specific organizational issues
` },
  { id: 'bcg-growth-share-matrix', name: 'BCG Growth-Share Matrix', category: 'business', description: 'Evaluate product portfolio strategy using the BCG Matrix to allocate resources between stars, cash cows, question marks, and dogs.', tags: ['bcg', 'portfolio', 'strategy', 'growth'], downloads: 3150, badge: '', date: '2026-03-15', content: `---
name: BCG Growth-Share Matrix
trigger: When asked to evaluate a product portfolio or allocate resources across business units
version: 1.0.0
---

# BCG Growth-Share Matrix

## Purpose
Use the BCG Growth-Share Matrix to evaluate a portfolio of products or business units and make informed resource allocation decisions. The matrix forces hard conversations about where to invest, where to harvest, and what to divest.

## Core Rules

1. **Plot accurately with real data.** X-axis is relative market share (your share divided by the largest competitor's share). Y-axis is market growth rate. Use actual data, not estimates.
2. **Classify and strategize by quadrant.** Stars (high growth, high share): invest to maintain leadership. Cash Cows (low growth, high share): harvest cash. Question Marks (high growth, low share): invest selectively or divest. Dogs (low growth, low share): divest or minimize investment.
3. **Use Cash Cows to fund Stars and Question Marks.** The portfolio should be balanced — Cash Cows generate the capital that Stars and promising Question Marks need.
4. **Reassess annually.** Products move between quadrants as markets mature and competitive dynamics shift. A Star today can become a Cash Cow tomorrow.
5. **Combine with financial analysis.** The matrix is a starting point. Support quadrant strategies with detailed ROI analysis, market projections, and competitive dynamics before making resource decisions.

## Output Format
BCG Matrix visualization with all products plotted, quadrant classification, recommended strategy per product, resource allocation plan, and financial impact analysis.

## Things to Avoid
- Making binary invest/divest decisions based solely on the matrix
- Using the matrix for products in the same market (it compares across markets)
- Ignoring Dogs that serve strategic purposes like platform access or customer retention
` },
  { id: 'stakeholder-analysis', name: 'Stakeholder Analysis', category: 'business', description: 'Map and manage stakeholders using power/interest grids to ensure the right engagement strategy for each group.', tags: ['stakeholders', 'analysis', 'influence', 'management'], downloads: 4350, badge: '', date: '2026-02-05', content: `---
name: Stakeholder Analysis
trigger: When asked to perform a stakeholder analysis or develop a stakeholder management plan
version: 1.0.0
---

# Stakeholder Analysis

## Purpose
Identify, analyze, and plan engagement with all stakeholders who can influence or are affected by a project or initiative. The right stakeholder strategy prevents delays, builds support, and neutralizes opposition.

## Core Rules

1. **Identify all stakeholders comprehensively.** Map sponsors, decision-makers, influencers, implementers, end users, and those indirectly affected. Cast a wide net — missing a key stakeholder is costly.
2. **Plot on a Power/Interest grid.** High power/high interest: manage closely. High power/low interest: keep satisfied. Low power/high interest: keep informed. Low power/low interest: monitor.
3. **Assess current and desired attitudes.** For each key stakeholder, document whether they are a champion, supporter, neutral, skeptic, or opponent. Then define the target attitude needed for success.
4. **Create tailored engagement plans.** Each stakeholder segment needs a different communication channel, frequency, message, and messenger. One-size-fits-all engagement fails.
5. **Review and update monthly.** Stakeholder attitudes shift as the project progresses. Re-assess positions monthly and adjust engagement strategies accordingly.

## Output Format
Stakeholder register with power/interest grid, attitude assessment, engagement plan by stakeholder, communication calendar, and risk mitigation for key opponents.

## Things to Avoid
- Focusing only on supportive stakeholders and ignoring opponents
- Using the same communication approach for all stakeholders
- Creating the analysis once and never updating it
` },
  { id: 'partnership-strategy', name: 'Partnership Strategy', category: 'business', description: 'Develop strategic partnership frameworks that identify, evaluate, structure, and manage high-value business partnerships.', tags: ['partnerships', 'alliances', 'strategy', 'business-dev'], downloads: 3470, badge: '', date: '2026-03-01', content: `---
name: Partnership Strategy
trigger: When asked to develop a partnership strategy or evaluate a potential partnership
version: 1.0.0
---

# Partnership Strategy

## Purpose
Build a partnership strategy that identifies the right partners, structures mutually beneficial agreements, and manages partnerships for long-term value creation. Great partnerships create outcomes neither party could achieve alone.

## Core Rules

1. **Define what you need from partners.** Start with your strategic gaps: distribution you lack, technology you cannot build, market access you do not have, or credibility you need. Each gap maps to a partner type.
2. **Evaluate partners on 5 dimensions.** Strategic fit (aligned goals), capability fit (complementary strengths), cultural fit (compatible working styles), financial fit (sustainable economics), and commitment fit (equal investment).
3. **Structure with clear value exchange.** Define what each partner gives and gets. The exchange should be balanced and measurable. One-sided partnerships fail within 18 months.
4. **Set milestones and governance.** Define 90-day, 6-month, and 12-month milestones. Establish a joint steering committee that meets monthly. Include an exit clause if milestones are missed.
5. **Assign a dedicated partnership manager.** Partnerships without a named owner on each side drift. The partnership manager tracks commitments, resolves issues, and reports on joint metrics.

## Output Format
Partnership strategy document with needs assessment, partner evaluation scorecard, deal structure framework, governance model, and partnership lifecycle management process.

## Things to Avoid
- Entering partnerships without clearly defined success metrics
- Assuming partnerships will manage themselves once signed
- Partnering with competitors without clear boundaries and protections
` },
  { id: 'ma-due-diligence', name: 'M&A Due Diligence', category: 'business', description: 'Conduct systematic M&A due diligence covering financial, legal, technical, and cultural evaluation of acquisition targets.', tags: ['m&a', 'due-diligence', 'acquisition', 'evaluation'], downloads: 2680, badge: '', date: '2026-03-20', content: `---
name: M&A Due Diligence
trigger: When asked to evaluate an acquisition target or create a due diligence plan
version: 1.0.0
---

# M&A Due Diligence

## Purpose
Conduct thorough due diligence that reveals the true value, risks, and integration challenges of an acquisition target. Due diligence protects the acquirer from overpaying and surfaces deal-breakers before closing.

## Core Rules

1. **Cover all diligence workstreams.** Financial (3 years of statements, revenue quality, customer concentration), Legal (contracts, IP, litigation), Technology (code quality, tech debt, scalability), People (key person risk, culture), and Commercial (market position, customer health).
2. **Validate revenue quality.** Analyze revenue by customer, contract length, renewal rates, and expansion. Recurring revenue is worth more than one-time revenue. Concentrated revenue (top customer >20%) is a risk.
3. **Assess integration complexity.** Estimate the cost and timeline for technology integration, organizational restructuring, brand consolidation, and customer migration. Integration costs are frequently underestimated.
4. **Interview key personnel.** Meet with the target's leadership, top engineers, and key salespeople. Assess retention risk and cultural compatibility. People are often the most valuable and fragile asset.
5. **Build a risk register.** Catalog every risk found during diligence with severity, likelihood, mitigation strategy, and impact on valuation. Use the risk register to negotiate price adjustments or protections.

## Output Format
Due diligence report with workstream findings, risk register, valuation implications, integration plan outline, and go/no-go recommendation.

## Things to Avoid
- Rushing due diligence under pressure from deal timelines
- Ignoring cultural due diligence, which is the number one cause of failed integrations
- Falling in love with the deal and interpreting findings too optimistically
` },
  { id: 'market-entry-strategy', name: 'Market Entry Strategy', category: 'business', description: 'Plan market entry strategies for new geographies or segments with go-to-market playbooks and risk mitigation.', tags: ['market-entry', 'expansion', 'go-to-market', 'strategy'], downloads: 3890, badge: '', date: '2026-02-15', content: `---
name: Market Entry Strategy
trigger: When asked to plan entry into a new market or geography
version: 1.0.0
---

# Market Entry Strategy

## Purpose
Plan market entry strategies that maximize the probability of success while managing downside risk. Entering a new market is one of the highest-stakes decisions a company makes.

## Core Rules

1. **Validate market attractiveness first.** Size the market (TAM/SAM/SOM), assess growth rate, evaluate competitive intensity, understand regulatory requirements, and confirm customer willingness to pay.
2. **Choose the right entry mode.** Options include organic growth, partnerships, joint ventures, licensing, acquisition, and franchise. Each has different risk, cost, speed, and control profiles. Match to your resources and risk tolerance.
3. **Adapt the product and go-to-market.** Rarely does a product transplant perfectly to a new market. Identify necessary product adaptations, pricing changes, distribution channel modifications, and messaging adjustments.
4. **Set clear kill criteria.** Before entering, define what metrics at 6 and 12 months would cause you to exit or pivot. Without kill criteria, failing markets drain resources indefinitely.
5. **Sequence the entry.** Start with one beachhead city or segment. Prove the model works there before expanding. Geographic or segment expansion should be earned, not assumed.

## Output Format
Market entry plan with attractiveness assessment, entry mode selection rationale, go-to-market playbook, financial projections, risk register, and kill criteria.

## Things to Avoid
- Entering a market because competitors are there (that is not strategy)
- Underestimating the cost and time of localization
- Entering multiple new markets simultaneously, which splits focus
` },
  { id: 'international-expansion', name: 'International Expansion', category: 'business', description: 'Plan international expansion with localization strategy, regulatory compliance, hiring plans, and cross-border operational frameworks.', tags: ['international', 'expansion', 'global', 'localization'], downloads: 2940, badge: '', date: '2026-03-25', content: `---
name: International Expansion
trigger: When asked to plan international expansion or entering a new country
version: 1.0.0
---

# International Expansion

## Purpose
Plan international expansion that accounts for legal, cultural, operational, and financial complexities. Going international multiplies both opportunity and complexity — thorough planning prevents costly missteps.

## Core Rules

1. **Assess regulatory requirements early.** Research data privacy laws (GDPR, LGPD, PIPL), employment law, tax obligations, entity structure requirements, and industry-specific regulations before committing to a market.
2. **Localize beyond translation.** Adapt the product for local language, currency, payment methods, date/number formats, and cultural expectations. Localization includes customer support in local time zones and languages.
3. **Choose the right entity structure.** Options include branch office, subsidiary, employer of record (EOR), or local partner. EOR is fastest for hiring; subsidiary provides most control. Match to your stage and commitment level.
4. **Build local leadership early.** Hire a country manager or regional lead who understands the local market, culture, and business practices. Remote management from headquarters alone does not work long-term.
5. **Plan the financial model separately.** Create a standalone P&L for the international operation. Include setup costs, ongoing operational overhead, FX risk, transfer pricing, and realistic revenue ramp timelines.

## Output Format
International expansion plan with market assessment, regulatory checklist, localization requirements, entity structure recommendation, hiring plan, and standalone financial model.

## Things to Avoid
- Assuming what works in the home market will work abroad without adaptation
- Underestimating regulatory compliance costs and timelines
- Expanding internationally before achieving product-market fit domestically
` },
  { id: 'pivot-strategy', name: 'Pivot Strategy', category: 'business', description: 'Evaluate when and how to pivot a business with structured analysis of signals, options, and execution planning.', tags: ['pivot', 'startup', 'strategy', 'adaptation'], downloads: 3230, badge: 'new', date: '2026-04-02', content: `---
name: Pivot Strategy
trigger: When asked to evaluate whether to pivot or plan a business pivot
version: 1.0.0
---

# Pivot Strategy

## Purpose
Evaluate whether a pivot is necessary and plan the execution systematically. A well-executed pivot preserves the insight learned while changing the approach. Most successful startups pivoted at least once.

## Core Rules

1. **Identify pivot signals objectively.** Declining metrics for 3+ months, inability to achieve product-market fit after significant effort, a better adjacent opportunity validated by data, or fundamental market shifts that invalidate the current model.
2. **Catalog what to keep.** Before pivoting away from anything, identify the assets worth preserving: customer relationships, technology, team expertise, market knowledge, and brand trust.
3. **Evaluate pivot types.** Customer segment pivot (same product, different market), problem pivot (same customer, different problem), solution pivot (same problem, different solution), channel pivot, revenue model pivot, or technology pivot. Name the type clearly.
4. **Set a 90-day validation plan.** Treat the pivot like a new startup. Define the top 3 assumptions, design experiments to test them, and set pass/fail criteria within 90 days.
5. **Communicate the pivot honestly.** Tell your team, investors, and customers what changed and why. Frame it positively: "We learned X and are applying that learning to a bigger opportunity." Transparency maintains trust.

## Output Format
Pivot analysis with signal assessment, asset inventory, pivot type recommendation, 90-day validation plan, communication strategy, and financial impact assessment.

## Things to Avoid
- Pivoting based on one piece of anecdotal feedback instead of patterns
- Pivoting so frequently that no strategy gets a fair chance
- Failing to communicate the pivot to all stakeholders
` },
  { id: 'exit-strategy', name: 'Exit Strategy', category: 'business', description: 'Plan and evaluate exit strategies including acquisition, IPO, and secondary sale with timeline and valuation considerations.', tags: ['exit', 'acquisition', 'ipo', 'liquidity'], downloads: 2560, badge: '', date: '2026-04-08', content: `---
name: Exit Strategy
trigger: When asked to plan an exit strategy or evaluate exit options
version: 1.0.0
---

# Exit Strategy

## Purpose
Evaluate exit options and plan the most advantageous path to liquidity for founders, investors, and employees. Exit planning should start years before the actual event to maximize value.

## Core Rules

1. **Evaluate all exit types.** Strategic acquisition (sold to a larger company), financial acquisition (sold to PE), IPO (public offering), merger, management buyout, and secondary sale. Each has different valuation implications and timelines.
2. **Start preparation 2-3 years early.** Clean up financials, resolve legal issues, document intellectual property, reduce customer concentration, and build a management team that can operate without founders.
3. **Build relationships with potential acquirers.** Strategic acquirers buy companies they know. Pursue partnerships, integrations, and co-marketing with potential acquirers 2+ years before a desired exit.
4. **Optimize for the right metric.** Acquirers value different things: revenue multiple for SaaS, user metrics for consumer, IP for deep tech, and talent for acqui-hires. Know what your likely buyers will optimize for and build accordingly.
5. **Model the waterfall.** Use the cap table to model what each stakeholder receives at various exit prices. Liquidation preferences can dramatically change outcomes. Ensure founders understand their economic outcome.

## Output Format
Exit strategy analysis with option comparison, preparation checklist, timeline, acquirer target list, valuation model, and waterfall analysis at multiple price points.

## Things to Avoid
- Waiting until you need to exit (desperation reduces leverage)
- Ignoring secondary sale options that could provide partial liquidity earlier
- Letting one potential acquirer monopolize the process without alternatives
` },
  { id: 'corporate-innovation', name: 'Corporate Innovation', category: 'business', description: 'Design corporate innovation programs that balance exploration with exploitation and bring startup speed inside large organizations.', tags: ['innovation', 'corporate', 'intrapreneurship', 'transformation'], downloads: 3140, badge: '', date: '2026-03-10', content: `---
name: Corporate Innovation
trigger: When asked to design an innovation program or foster innovation in a large organization
version: 1.0.0
---

# Corporate Innovation

## Purpose
Design innovation programs that enable large organizations to explore new opportunities without disrupting the core business. The challenge is creating startup-like speed within corporate constraints.

## Core Rules

1. **Separate the innovation unit.** Give innovation teams their own budget, metrics, and decision-making authority. Requiring innovation projects to follow the same approval process as the core business kills them.
2. **Use the Three Horizons model.** Horizon 1 (core business optimization, 70% of resources), Horizon 2 (adjacent opportunities, 20%), Horizon 3 (breakthrough innovation, 10%). Fund all three explicitly.
3. **Adopt lean startup methods.** Run innovation projects as experiments with hypotheses, MVPs, and pivot-or-persevere decisions at defined gates. Kill projects that fail validation quickly and without stigma.
4. **Measure differently.** Innovation metrics are not the same as core business metrics. Track experiments run, hypotheses validated, speed to learning, and pipeline of validated opportunities — not just revenue.
5. **Create a pathway to scale.** Define how successful innovations transition from the innovation unit to the core business. This handoff is where most corporate innovation fails — plan it explicitly.

## Output Format
Innovation program design with governance structure, funding model, Three Horizons allocation, stage-gate process, metrics framework, and core-business integration pathway.

## Things to Avoid
- Applying core business ROI expectations to early-stage innovation
- Requiring innovation teams to use existing corporate technology stacks
- Celebrating launches instead of validated learning
` },
  { id: 'vendor-evaluation', name: 'Vendor Evaluation', category: 'business', description: 'Evaluate and select vendors using structured scorecards that assess capability, reliability, cost, and strategic fit.', tags: ['vendor', 'evaluation', 'procurement', 'selection'], downloads: 3760, badge: '', date: '2026-02-20', content: `---
name: Vendor Evaluation
trigger: When asked to evaluate vendors or select a technology or service provider
version: 1.0.0
---

# Vendor Evaluation

## Purpose
Evaluate vendors systematically to select the partner that best meets current and future needs. A structured evaluation prevents costly vendor switches and ensures alignment on requirements.

## Core Rules

1. **Define evaluation criteria before evaluating.** Create a weighted scorecard with 8-12 criteria: functionality, reliability, security, scalability, support quality, pricing, integration ease, vendor stability, and cultural fit.
2. **Require live demonstrations.** Do not evaluate based on marketing materials alone. Provide each vendor with the same evaluation scenario and score their demo against your criteria.
3. **Check references rigorously.** Talk to 3-5 existing customers of similar size and use case. Ask specifically about implementation challenges, support responsiveness, and hidden costs.
4. **Calculate total cost of ownership.** Include licensing, implementation, training, ongoing maintenance, internal team time, migration costs, and potential switching costs. The cheapest option is rarely the cheapest over 3 years.
5. **Include a pilot or proof of concept.** Before committing long-term, run a 30-60 day pilot with a defined success criteria. This reveals issues that demos cannot.

## Output Format
Vendor evaluation with weighted scorecard, demo notes, reference check summary, TCO comparison, pilot results, and recommendation with rationale.

## Things to Avoid
- Selecting vendors based primarily on price without considering TCO
- Evaluating only the incumbent's competitors instead of the full market
- Skipping reference checks because you are impressed by the demo
` },
  { id: 'rfp-creation', name: 'RFP Creation', category: 'business', description: 'Write professional RFPs that clearly communicate requirements and enable fair, comparable vendor proposals.', tags: ['rfp', 'procurement', 'requirements', 'vendor'], downloads: 3080, badge: '', date: '2026-03-05', content: `---
name: RFP Creation
trigger: When asked to write a Request for Proposal
version: 1.0.0
---

# RFP Creation

## Purpose
Write RFPs that attract quality responses from the right vendors by clearly communicating requirements, evaluation criteria, and process. A well-written RFP saves time for both the buyer and the vendors.

## Core Rules

1. **Include all essential sections.** Organization overview, project background, scope of work, requirements (functional and non-functional), evaluation criteria with weights, timeline, budget range, and submission instructions.
2. **Be specific about requirements.** Separate must-have requirements from nice-to-have. Use testable language: "System must process 1,000 transactions per second" not "System must be fast."
3. **Share the evaluation criteria.** Tell vendors how you will score their proposals and what matters most. This helps them focus their responses on what you care about.
4. **Set a realistic timeline.** Give vendors 3-4 weeks to respond for complex RFPs. Include dates for questions, answers, submission, evaluation, shortlist notification, and final decision.
5. **Provide a Q&A process.** Allow vendors to submit questions by a deadline. Compile all questions and answers and share with all vendors simultaneously to maintain fairness.

## Output Format
RFP document with all standard sections, requirements matrix, evaluation scorecard template, timeline, and Q&A process guidelines.

## Things to Avoid
- Writing requirements so narrowly that only one vendor can satisfy them
- Issuing the RFP without a clear budget range, which wastes everyone's time
- Evaluating proposals without the pre-defined scorecard
` },
  { id: 'sla-negotiation', name: 'SLA Negotiation', category: 'business', description: 'Negotiate Service Level Agreements that protect your interests with clear metrics, penalties, and escalation procedures.', tags: ['sla', 'negotiation', 'vendor', 'service-level'], downloads: 2740, badge: '', date: '2026-03-22', content: `---
name: SLA Negotiation
trigger: When asked to negotiate or review a service level agreement
version: 1.0.0
---

# SLA Negotiation

## Purpose
Negotiate SLAs that clearly define expected service levels, measurement methods, consequences for breaches, and processes for resolution. A good SLA protects both parties by setting transparent expectations.

## Core Rules

1. **Define metrics precisely.** Each SLA metric should specify what is measured, how it is measured, the measurement period, and the target. "99.9% uptime" must define what counts as downtime and the measurement window.
2. **Include meaningful remedies.** SLA breaches should trigger service credits, extended contract terms, or escalation rights. Remedies without financial teeth provide no accountability.
3. **Separate SLAs by service component.** Availability SLA, performance SLA (response time), support SLA (response and resolution time), and data SLA (backup and recovery). Each may have different targets.
4. **Include exclusions transparently.** Define what does not count against the SLA: scheduled maintenance windows, force majeure, customer-caused issues. Exclusions should be fair and limited.
5. **Build in review and adjustment.** Include a clause for annual SLA review based on actual performance data. SLA targets should increase over time as the vendor matures.

## Output Format
SLA template with metric definitions, targets, measurement methodology, remedies table, exclusions list, escalation process, and annual review procedure.

## Things to Avoid
- Accepting SLAs without understanding how metrics are measured
- Negotiating only uptime when performance and support matter equally
- Setting SLA targets so low that they provide no protection
` },
  { id: 'outsourcing-strategy', name: 'Outsourcing Strategy', category: 'business', description: 'Develop outsourcing strategies that reduce costs while maintaining quality through proper vendor selection and governance.', tags: ['outsourcing', 'offshoring', 'vendor', 'operations'], downloads: 2460, badge: '', date: '2026-04-01', content: `---
name: Outsourcing Strategy
trigger: When asked to develop an outsourcing strategy or evaluate outsourcing options
version: 1.0.0
---

# Outsourcing Strategy

## Purpose
Design outsourcing strategies that capture cost advantages while managing quality, security, and knowledge risks. Successful outsourcing requires more management, not less — plan the governance model before signing contracts.

## Core Rules

1. **Outsource the right functions.** Outsource commoditized, well-defined, non-core activities. Keep strategic, proprietary, and customer-facing functions in-house. Use a core/context framework to classify.
2. **Define the operating model.** Choose between staff augmentation (you manage), managed services (vendor manages), and outcome-based (vendor delivers results). Each requires different governance.
3. **Build knowledge transfer plans.** Document processes, create runbooks, and plan a structured knowledge transfer period of 4-12 weeks depending on complexity. Poor KT is the leading cause of outsourcing failure.
4. **Establish governance from day one.** Define reporting cadence, quality metrics, escalation paths, and regular business reviews. Assign a dedicated relationship manager on both sides.
5. **Protect intellectual property.** Include IP ownership clauses, non-compete provisions, data handling agreements, and audit rights in the contract. Review security practices annually.

## Output Format
Outsourcing strategy with function assessment, vendor selection criteria, operating model design, KT plan, governance framework, and risk mitigation plan.

## Things to Avoid
- Outsourcing core competencies that differentiate the business
- Choosing vendors solely based on lowest hourly rate
- Assuming outsourcing eliminates the need for internal management
` },
  { id: 'supply-chain-management', name: 'Supply Chain Strategy', category: 'business', description: 'Design supply chain strategies that balance cost, speed, reliability, and resilience for physical and digital products.', tags: ['supply-chain', 'logistics', 'operations', 'resilience'], downloads: 2890, badge: '', date: '2026-03-15', content: `---
name: Supply Chain Strategy
trigger: When asked to design or improve a supply chain strategy
version: 1.0.0
---

# Supply Chain Strategy

## Purpose
Build supply chain strategies that deliver products to customers at the right cost, speed, and quality while being resilient to disruptions. Supply chain design is a competitive advantage, not just an operational concern.

## Core Rules

1. **Map the end-to-end chain.** Visualize every step from raw material to customer delivery, including suppliers, manufacturing, warehousing, distribution, and last-mile delivery. Identify bottlenecks and single points of failure.
2. **Diversify critical suppliers.** For any component or service where a single supplier failure would halt operations, qualify at least two alternatives. Geographic diversity protects against regional disruptions.
3. **Balance inventory strategy.** Use ABC analysis to classify inventory. A-items (high value, critical): tight control. B-items (moderate): periodic review. C-items (low value): minimal oversight. Match inventory levels to demand variability.
4. **Build demand forecasting capability.** Combine historical data, market signals, and machine learning to forecast demand. Share forecasts with suppliers to reduce the bullwhip effect.
5. **Plan for disruption.** Maintain safety stock for critical items, develop alternative shipping routes, and create a supply chain crisis playbook. The supply chain that bends but does not break wins.

## Output Format
Supply chain strategy with end-to-end map, supplier risk assessment, inventory policy, demand forecasting approach, resilience plan, and cost optimization targets.

## Things to Avoid
- Optimizing solely for cost at the expense of resilience
- Relying on single suppliers for critical components
- Ignoring demand variability when setting inventory levels
` },
  { id: 'process-improvement', name: 'Process Improvement', category: 'business', description: 'Identify and eliminate process inefficiencies using lean, Six Sigma, and continuous improvement methodologies.', tags: ['process', 'lean', 'six-sigma', 'efficiency'], downloads: 4120, badge: '', date: '2026-02-12', content: `---
name: Process Improvement
trigger: When asked to improve a business process or reduce inefficiency
version: 1.0.0
---

# Process Improvement

## Purpose
Systematically identify and eliminate process waste to improve speed, quality, and cost. Process improvement should be data-driven, customer-focused, and never-ending.

## Core Rules

1. **Map the current state first.** Document the existing process step-by-step with timing, handoffs, decision points, and pain points. You cannot improve what you have not measured.
2. **Identify the 8 wastes.** Look for: Defects, Overproduction, Waiting, Non-utilized talent, Transportation, Inventory, Motion, and Extra-processing (DOWNTIME mnemonic). Every process has at least 3.
3. **Measure cycle time and lead time.** Cycle time (time spent working) vs lead time (total time including waiting). The gap between them is pure waste and usually the biggest opportunity.
4. **Design the future state with the team.** The people who do the work know it best. Facilitate a session where the process team designs the improved state. This builds ownership and adoption.
5. **Implement in small iterations.** Do not redesign the entire process at once. Change one step, measure the impact, and iterate. Use PDCA (Plan-Do-Check-Act) cycles.

## Output Format
Process improvement report with current state map, waste analysis, future state design, implementation plan, metrics before/after, and continuous improvement cadence.

## Things to Avoid
- Improving a process that should be eliminated entirely
- Implementing improvements without measuring the baseline first
- Designing the future state without input from the people who execute the process
` },
  { id: 'change-management', name: 'Change Management', category: 'business', description: 'Lead organizational change initiatives using structured frameworks that manage resistance and drive adoption.', tags: ['change-management', 'transformation', 'adoption', 'leadership'], downloads: 4650, badge: '', date: '2026-01-18', content: `---
name: Change Management
trigger: When asked to manage organizational change or lead a transformation initiative
version: 1.0.0
---

# Change Management

## Purpose
Lead organizational changes that actually stick by managing the human side of transformation as rigorously as the technical side. Most change initiatives fail not because the solution is wrong, but because adoption was not managed.

## Core Rules

1. **Build a compelling case for change.** Answer three questions for every stakeholder: Why must we change? Why now? What happens if we do not? Use data and stories together to build urgency.
2. **Follow Kotter's 8-Step model.** Create urgency, build a guiding coalition, form a vision, communicate the vision, empower action, generate short-term wins, consolidate gains, and anchor in culture. Skip no steps.
3. **Identify and activate change champions.** Find 10-15% of the organization who are enthusiastic early adopters. Equip them to influence their peers. Peer influence is 4x more effective than top-down mandates.
4. **Plan for the implementation dip.** Performance typically decreases before it improves as people learn new ways of working. Communicate this expectation upfront and provide extra support during the dip.
5. **Measure adoption, not just deployment.** Track utilization rates, behavior changes, and business outcome improvements. A system that is deployed but not used has not changed anything.

## Output Format
Change management plan with case for change, stakeholder analysis, communication plan, training plan, champion network, metrics dashboard, and resistance mitigation strategies.

## Things to Avoid
- Treating change as a one-time event instead of a process
- Communicating the change once and expecting it to stick
- Focusing only on the technical implementation and ignoring the people side
` },
  { id: 'organizational-design', name: 'Organizational Design', category: 'business', description: 'Design organizational structures that align with strategy, enable decision-making, and scale effectively.', tags: ['org-design', 'structure', 'scaling', 'management'], downloads: 3560, badge: '', date: '2026-03-01', content: `---
name: Organizational Design
trigger: When asked to design or restructure an organization
version: 1.0.0
---

# Organizational Design

## Purpose
Design organizational structures that enable the strategy, optimize decision-making speed, and scale with growth. Organization design is not about drawing boxes on a chart — it is about optimizing how work flows and decisions get made.

## Core Rules

1. **Start from strategy, not from people.** Define the key capabilities the organization needs to execute its strategy, then design the structure to build and deploy those capabilities. Fit people to roles, not roles to people.
2. **Optimize for decision speed.** For each major decision type, trace how many handoffs and approvals it requires. Redesign to minimize layers. Push decisions to the people closest to the information.
3. **Choose the right archetype.** Functional (grouped by expertise), divisional (grouped by product/market), matrix (dual reporting), or network (team-of-teams). Each has trade-offs. Match to your strategy's primary dimension of competition.
4. **Define spans of control.** Managers of individual contributors: 6-10 direct reports. Managers of managers: 4-6. Adjust based on task complexity, geographic distribution, and experience levels.
5. **Plan the transition carefully.** Moving from one structure to another disrupts everything. Create a 90-day transition plan with clear communication, role definitions, and decision rights during the interim.

## Output Format
Org design proposal with strategic rationale, proposed structure chart, decision rights framework, span of control analysis, transition plan, and risk mitigation strategies.

## Things to Avoid
- Reorganizing to solve a problem that is actually about people, not structure
- Creating matrix structures without clear decision-rights that prevent deadlock
- Changing the org structure more than once per year
` },
  { id: 'succession-planning', name: 'Succession Planning', category: 'business', description: 'Build succession plans that ensure leadership continuity by identifying, developing, and preparing next-generation leaders.', tags: ['succession', 'leadership', 'talent', 'continuity'], downloads: 2670, badge: '', date: '2026-04-05', content: `---
name: Succession Planning
trigger: When asked to create a succession plan or develop leadership pipeline
version: 1.0.0
---

# Succession Planning

## Purpose
Create succession plans that ensure the organization has ready-now and developing leaders for every critical role. Succession planning is risk management for the most important asset: leadership talent.

## Core Rules

1. **Identify critical roles.** Focus on roles where a vacancy would significantly disrupt operations, revenue, customer relationships, or strategy execution. Typically 15-20% of leadership roles are critical.
2. **Assess candidates on two dimensions.** Performance (current contribution) and potential (ability to take on larger roles). Use a 9-box grid to visualize and calibrate across the organization.
3. **Develop Ready Now and Ready In 2 Years candidates.** Each critical role should have at least one Ready Now successor and two developing candidates. If no internal candidates exist, develop an external hiring strategy.
4. **Create individual development plans.** For each successor candidate, define the 2-3 experiences, skills, or relationships they need to develop. Assign stretch assignments, mentors, and training.
5. **Review annually with the board or CEO.** Succession planning should be a board-level agenda item at least once per year. Include emergency succession for the CEO and direct reports.

## Output Format
Succession plan with critical role register, candidate assessment (9-box), readiness summary by role, individual development plans, and emergency succession protocol.

## Things to Avoid
- Treating succession planning as an HR exercise instead of a business strategy
- Identifying successors without investing in their development
- Making succession plans and never communicating development expectations to candidates
` },
  { id: 'risk-management', name: 'Risk Management', category: 'business', description: 'Identify, assess, and mitigate business risks using structured frameworks with probability, impact, and response strategies.', tags: ['risk', 'management', 'mitigation', 'assessment'], downloads: 4890, badge: '', date: '2026-01-15', content: `---
name: Risk Management
trigger: When asked to identify, assess, or manage business risks
version: 1.0.0
---

# Risk Management

## Purpose
Build risk management practices that identify threats before they materialize and prepare response plans that minimize impact. Good risk management turns potential disasters into manageable events.

## Core Rules

1. **Categorize risks systematically.** Use categories: Strategic (market, competitive), Operational (process, technology), Financial (liquidity, credit), Compliance (regulatory, legal), and Reputational (brand, trust).
2. **Assess probability and impact.** Score each risk on a 1-5 scale for likelihood and impact. Plot on a risk heat map. Focus attention on the upper-right quadrant (high probability, high impact).
3. **Define response strategies.** For each significant risk, choose: Avoid (eliminate the risk), Mitigate (reduce probability or impact), Transfer (insurance, outsourcing), or Accept (knowingly retain with monitoring).
4. **Assign risk owners.** Every risk needs a named person responsible for monitoring triggers and executing the response plan. Unowned risks are unmanaged risks.
5. **Review the risk register quarterly.** Add new risks, update assessments based on new information, close resolved risks, and track the status of mitigation actions.

## Output Format
Risk register with categorized risks, probability/impact scores, heat map visualization, response strategies, risk owners, and review schedule.

## Things to Avoid
- Listing risks without assigning mitigation strategies
- Focusing only on downside risks and ignoring upside opportunities
- Creating a risk register that is never reviewed or updated
` },
  { id: 'product-roadmap-strategy', name: 'Product Roadmap Strategy', category: 'business', description: 'Build outcome-driven product roadmaps that align development priorities with business objectives and customer needs.', tags: ['roadmap', 'product', 'strategy', 'prioritization'], downloads: 5740, badge: 'popular', date: '2026-01-08', content: `---
name: Product Roadmap Strategy
trigger: When asked to create or improve a product roadmap
version: 1.0.0
---

# Product Roadmap Strategy

## Purpose
Create product roadmaps that communicate strategic direction, align teams on priorities, and balance customer needs with business objectives. A roadmap is a strategic communication tool, not a project plan.

## Core Rules

1. **Organize by outcomes, not features.** Roadmap themes should be "Reduce onboarding time by 50%" not "Build new onboarding wizard." Outcome-based roadmaps allow flexibility in solution approach.
2. **Use a Now/Next/Later framework.** Now (committed, this quarter), Next (planned, next quarter), Later (exploring, future). Avoid specific dates for items beyond the current quarter.
3. **Prioritize with a scoring framework.** Use RICE (Reach x Impact x Confidence / Effort) or ICE (Impact x Confidence x Ease) to score initiatives. Make the scoring visible so stakeholders understand trade-offs.
4. **Balance four investment areas.** Allocate across: New features (40%), improvements to existing features (30%), tech debt and infrastructure (20%), and experiments (10%). Adjust ratios based on company stage.
5. **Review and communicate monthly.** Update the roadmap monthly with progress, additions, and reprioritizations. Communicate changes with rationale to stakeholders before they notice.

## Output Format
Product roadmap with outcome-based themes, Now/Next/Later timeline, prioritization scores, investment allocation, and monthly communication template.

## Things to Avoid
- Committing to specific delivery dates more than one quarter out
- Building a roadmap without customer input
- Treating the roadmap as immutable instead of a living strategy document
` },
  { id: 'product-requirements-doc', name: 'Product Requirements Document (PRD)', category: 'business', description: 'Write clear PRDs that align engineering, design, and business on what to build, why, and how to measure success.', tags: ['prd', 'requirements', 'product', 'specification'], downloads: 6380, badge: 'popular', date: '2026-01-03', content: `---
name: Product Requirements Document (PRD)
trigger: When asked to write a PRD or product spec
version: 1.0.0
---

# Product Requirements Document (PRD)

## Purpose
Write PRDs that give engineering and design teams everything they need to build the right thing. A great PRD answers why we are building it, what it does, and how we will know it worked — without prescribing how to build it.

## Core Rules

1. **Lead with the problem and user context.** Describe the user's current pain in vivid detail. Include user quotes, support ticket data, or usage analytics. The team should feel the problem before reading the solution.
2. **Define success metrics before features.** State the 2-3 metrics that will prove the feature succeeded. "Increase activation rate from 35% to 50% within 30 days of launch." This aligns the team on the goal, not just the output.
3. **Specify requirements at the right level.** Include user stories, acceptance criteria, and edge cases. Do not include implementation details (database schema, API design) — let engineering decide how to build it.
4. **Include wireframes or mockups.** Even rough sketches dramatically reduce ambiguity. Annotate them with explanations of interaction behavior and states (loading, error, empty, full).
5. **Document scope explicitly.** Include a "Not in scope" section that is as detailed as the "In scope" section. This prevents scope creep and sets expectations with stakeholders.

## Output Format
PRD with problem statement, user personas, success metrics, user stories with acceptance criteria, wireframes, scope (in/out), dependencies, timeline, and launch plan.

## Things to Avoid
- Writing PRDs so long that nobody reads them (aim for 3-5 pages)
- Specifying the solution without explaining the problem
- Skipping the success metrics section
` },
  { id: 'user-story-writing', name: 'User Story Writing', category: 'business', description: 'Write effective user stories with clear acceptance criteria that bridge the gap between business needs and technical implementation.', tags: ['user-stories', 'agile', 'requirements', 'acceptance-criteria'], downloads: 5090, badge: '', date: '2026-02-08', content: `---
name: User Story Writing
trigger: When asked to write user stories or acceptance criteria
version: 1.0.0
---

# User Story Writing

## Purpose
Write user stories that clearly communicate who needs what and why, with acceptance criteria specific enough for engineers to implement and testers to verify. User stories are conversations, not contracts.

## Core Rules

1. **Follow the standard format.** "As a [user type], I want to [action] so that [benefit]." Every part matters: who (defines the persona), want (defines the action), so that (defines the value).
2. **Apply the INVEST criteria.** Stories should be Independent (not dependent on other stories), Negotiable (details can be discussed), Valuable (delivers user value), Estimable (can be sized), Small (completable in one sprint), and Testable (verifiable).
3. **Write specific acceptance criteria.** Use Given/When/Then format: "Given I am a logged-in user, When I click export, Then I receive a CSV file within 10 seconds." Each story needs 3-7 acceptance criteria.
4. **Include edge cases and error states.** What happens when the input is invalid? When the user has no data? When the network fails? Explicitly documenting these prevents rework.
5. **Attach context, not just requirements.** Link to the PRD, design mockups, analytics data, and customer quotes. Context helps engineers make good judgment calls on implementation details.

## Output Format
User story with standard format, acceptance criteria in Given/When/Then, edge cases, error states, and linked context.

## Things to Avoid
- Writing stories from the system's perspective instead of the user's
- Combining multiple features into a single story (split them)
- Writing acceptance criteria that are too vague to test
` },
  { id: 'sprint-planning-product', name: 'Sprint Planning (Product)', category: 'business', description: 'Run effective sprint planning sessions that set realistic commitments and align the team on priorities and capacity.', tags: ['sprint', 'planning', 'agile', 'scrum'], downloads: 4470, badge: '', date: '2026-02-18', content: `---
name: Sprint Planning (Product)
trigger: When asked to plan a sprint or improve sprint planning
version: 1.0.0
---

# Sprint Planning (Product)

## Purpose
Plan sprints that set the team up for success by matching ambition with capacity and ensuring every team member understands the goals, priorities, and their role. Good sprint planning takes 1-2 hours and prevents a week of confusion.

## Core Rules

1. **Start with the sprint goal.** Define a clear, one-sentence sprint goal that describes what the team will achieve. "Complete the payment integration and ship to beta users" gives the team a shared purpose and a way to say no to distractions.
2. **Measure capacity realistically.** Account for holidays, PTO, meetings, on-call duties, and support rotations. Use historical velocity as the baseline, not the team's theoretical maximum output.
3. **Prioritize stories from the top of the backlog.** The product owner should have the backlog groomed and ordered before sprint planning. The team selects stories from the top based on priority, not preference.
4. **Break stories into tasks during planning.** For each story pulled into the sprint, have the team identify implementation tasks. This surfaces complexity, missing information, and dependencies early.
5. **Confirm no unresolved dependencies.** Before closing planning, verify that every story's dependencies (on other teams, external services, design assets) are resolved or have a confirmed timeline.

## Output Format
Sprint plan with sprint goal, committed stories with point totals, capacity calculation, dependency check, and team member assignments.

## Things to Avoid
- Committing to more points than the team's average velocity
- Pulling stories into the sprint that are not fully groomed
- Planning without the full team present
` },
  { id: 'product-metrics', name: 'Product Metrics & Analytics', category: 'business', description: 'Define and track the right product metrics using frameworks like AARRR, HEART, and North Star to drive data-informed decisions.', tags: ['metrics', 'analytics', 'product', 'data-driven'], downloads: 5280, badge: '', date: '2026-01-25', content: `---
name: Product Metrics & Analytics
trigger: When asked to define product metrics or create an analytics strategy
version: 1.0.0
---

# Product Metrics & Analytics

## Purpose
Define the right product metrics that measure what matters, create a shared language for success, and enable data-informed decisions. The metrics you track shape the product you build.

## Core Rules

1. **Choose a North Star Metric.** Select one metric that best captures the value you deliver to customers and correlates with long-term business success. For Airbnb it is "Nights Booked." For Slack it is "Messages Sent."
2. **Use the AARRR funnel.** Track metrics across Acquisition (how users find you), Activation (first value moment), Retention (do they come back), Revenue (do they pay), and Referral (do they tell others). This reveals where the funnel leaks.
3. **Distinguish leading from lagging indicators.** Revenue is lagging (tells you what happened). Feature adoption is leading (predicts what will happen). Invest in tracking leading indicators for earlier course correction.
4. **Define metrics operationally.** For each metric, specify: exact definition, data source, calculation method, segments, update frequency, and owner. Ambiguous definitions lead to conflicting dashboards.
5. **Avoid vanity metrics.** Vanity metrics (total signups, page views) feel good but do not drive decisions. Focus on actionable metrics (weekly active users, activation rate, net revenue retention).

## Output Format
Product metrics framework with North Star metric, AARRR funnel metrics, metric definitions sheet, dashboard specification, and metrics review cadence.

## Things to Avoid
- Tracking too many metrics without a clear hierarchy
- Defining metrics differently across teams
- Celebrating metrics that improve without understanding why
` },
];
