export const BUSINESS_SKILLS = [
  { id: 'business-plan', name: 'Business Plan', category: 'business', description: 'Write comprehensive business plans with market analysis, financial projections, and operational strategy for startups and new ventures.', tags: ['business-plan', 'startup', 'strategy', 'planning'], downloads: 7450, badge: 'popular', date: '2026-01-05', content: `---
name: Business Plan
trigger: When asked to write or review a business plan
version: 1.0.0
---

# Business Plan

## Purpose
Create business plans that clearly articulate the opportunity, strategy, and financial viability of a venture. A strong business plan is both a fundraising document and a strategic roadmap for execution. It forces founders to think rigorously about every aspect of the business and provides investors with the evidence they need to make a funding decision.

## When to Trigger
- A founder or team is preparing to raise capital and needs a comprehensive document for investors
- A new venture is being launched within an existing organization and leadership needs a formal plan
- An existing business is entering a new market or launching a new product line requiring strategic planning
- A business accelerator or competition requires a formal business plan submission

## Context Gathering
Before starting, check:
- What stage is the business (idea, pre-revenue, post-revenue, scaling)?
- Who is the primary audience (angel investors, VCs, bank lenders, internal leadership)?
- Does the team have existing traction data, customer validation, or revenue?
- What is the funding goal and intended use of proceeds?

## Core Rules

1. **Lead with the opportunity.** Open with the market problem, its size, and why now is the right time. Investors and stakeholders fund opportunities, not just ideas. A compelling "why now" section addresses timing through market shifts, regulatory changes, or technology enablers.
2. **Define the business model explicitly.** State how the company makes money: who pays, how much, how often, and what the unit economics look like at scale. This section should be crystal clear in one paragraph because confused investors do not write checks.
3. **Include a realistic competitive landscape.** Map competitors on a 2x2 matrix using the two dimensions most important to customers. Explain your sustainable competitive advantage — not just what you do differently, but why competitors cannot easily replicate it through network effects, proprietary data, or switching costs.
4. **Build financial projections bottom-up.** Project revenue from unit economics (customers x ARPU x retention) rather than top-down market share claims. Include monthly projections for Year 1 and annual for Years 2-5 so investors can see the path to profitability.
5. **Define milestones tied to funding.** Show what the business will achieve with the requested capital, including specific metrics, timelines, and the next funding milestone. This demonstrates capital efficiency and gives investors confidence in the use of proceeds.
6. **Write a compelling executive summary.** The executive summary is the most-read section and should stand alone as a complete pitch in two pages. Write it last but put it first, covering the problem, solution, market, model, traction, team, and ask.
7. **Present the team's unfair advantage.** Explain why this specific team is uniquely qualified to win this market. Highlight relevant domain expertise, prior exits, key relationships, or proprietary insights that competitors lack.
8. **Detail the go-to-market strategy.** Describe the first 12 months of customer acquisition with specific channels, costs, and conversion assumptions. Vague GTM plans signal that the founder has not thought about distribution.
9. **Address risks head-on.** Include a dedicated section on key risks and mitigation strategies. Investors respect honesty about challenges more than plans that pretend everything will go smoothly.
10. **Make the ask specific and justified.** State the exact funding amount, the equity offered, the use of proceeds broken down by category, and the milestones the capital will achieve. Vague asks signal unclear thinking.

## Output Format
Business plan document with executive summary (2 pages), problem and solution narrative, market analysis with TAM/SAM/SOM, business model and unit economics, competitive landscape with positioning map, go-to-market strategy, team bios with relevant experience, financial projections (monthly Y1, annual Y2-5), funding requirements with use of proceeds, and risk analysis. Target 15-20 pages total excluding appendices.

## Examples

### Example 1: SaaS Startup Business Plan
**Prompt:** "Write a business plan for a B2B SaaS platform that automates compliance reporting for mid-market fintech companies."
The plan would lead with the $4.2B regulatory compliance burden facing fintech companies, validate the problem through customer discovery interviews, present bottom-up revenue projections from pilot customer data, and detail a $3M seed round to reach $1M ARR within 18 months.

## Advanced Techniques
- **Scenario planning** — Build three financial scenarios (conservative, base, optimistic) and show investors you have thought through downside cases
- **Comparable analysis** — Reference similar companies' trajectories at the same stage to benchmark your projections against real-world outcomes
- **Milestone-based funding** — Structure the ask around tranches tied to specific achievements rather than a single lump sum to reduce investor risk
- **Appendix depth** — Place detailed market research, customer interview transcripts, and technical architecture in appendices to keep the main document concise while showing rigor

## Common Mistakes
- Claiming there are no competitors when there are always alternatives, including the status quo of doing nothing or using spreadsheets
- Using top-down market sizing as the primary revenue projection method, which signals lazy analysis to experienced investors
- Writing a 50-page plan when 15-20 pages would communicate more effectively, burying the key insights in unnecessary detail
- Focusing on the product features instead of the business opportunity, which makes the plan read like a product spec rather than an investment thesis
- Presenting hockey-stick projections without credible assumptions backing each inflection point in the growth curve
` },
  { id: 'lean-canvas', name: 'Lean Canvas', category: 'business', description: 'Create one-page lean canvases that capture the key hypotheses of a business model for rapid validation.', tags: ['lean-canvas', 'lean-startup', 'validation', 'hypothesis'], downloads: 5830, badge: '', date: '2026-01-12', content: `---
name: Lean Canvas
trigger: When asked to create a lean canvas or validate a business idea quickly
version: 1.0.0
---

# Lean Canvas

## Purpose
Build a lean canvas that captures the riskiest assumptions of a new business in a single page. The lean canvas is designed for speed — fill it out in 20 minutes, then spend weeks testing the hypotheses. Unlike a full business plan, the lean canvas prioritizes learning velocity over comprehensiveness, making it the ideal tool for early-stage idea validation.

## When to Trigger
- A founder has a new business idea and needs to quickly map out key assumptions before building anything
- A team is evaluating multiple business concepts and needs a lightweight framework for comparison
- A startup mentor or advisor is helping an entrepreneur structure their thinking about a venture
- An existing product team is exploring a new product line or pivot and wants to capture the hypothesis set

## Context Gathering
Before starting, check:
- Has the founder done any customer discovery interviews or is this purely conceptual?
- Is this a B2B or B2C concept, and who are the likely early adopters?
- Are there existing competitors or alternatives the target customers are using today?
- What is the founder's background and what assets or advantages do they bring?

## Core Rules

1. **Start with the Problem and Customer Segments.** List the top 3 problems and identify the specific early adopters who feel them most acutely. Be narrow — "small business owners with 5-20 employees in professional services" not "businesses." Specificity makes the canvas actionable and testable.
2. **Define the Unique Value Proposition in one sentence.** State why your solution is different and worth paying attention to. Use the format: "We help [customer] achieve [outcome] by [mechanism], unlike [alternative]." This forces clarity about what makes the offering compelling.
3. **Identify your Unfair Advantage honestly.** This is the thing that cannot be easily copied or bought: proprietary data, network effects, expert team, exclusive partnerships, or existing audience. If you do not have one yet, write "none yet" — this honesty is a feature, not a weakness.
4. **Map Revenue Streams and Cost Structure.** Be specific about pricing model, expected average revenue per user, and the top 3-5 cost categories. This early financial sketch reveals whether the business can ever be profitable and what scale is needed to break even.
5. **Rank hypotheses by risk.** After completing the canvas, rank each box by how uncertain you are and how critical it is to the model. Test the riskiest assumptions first — these are the ones that could kill the business before anything is built.
6. **Define your Channels explicitly.** Identify how you will reach your early adopters: content marketing, cold outreach, partnerships, community, or paid ads. The channel choice must match the customer segment's behavior and the business economics.
7. **List Existing Alternatives honestly.** In the Problem box, document how customers solve the problem today — even if the solution is a spreadsheet or manual process. This grounds the canvas in reality and clarifies what you are truly competing against.
8. **Design experiments for each box.** Pair each canvas section with a specific experiment: landing page tests for UVP, price sensitivity interviews for Revenue Streams, and competitor analysis for Existing Alternatives. The canvas is a hypothesis document, not a plan.
9. **Time-box the exercise.** Spend no more than 30 minutes on the first draft. The purpose is to externalize assumptions rapidly so they can be challenged, not to create a polished document.
10. **Create multiple versions.** Build 2-3 lean canvases exploring different customer segments or business models. Comparing them side-by-side reveals which version has the fewest risky assumptions and the strongest potential.

## Output Format
One-page lean canvas with all 9 boxes filled in using specific, testable language. Include a ranked list of the top 5 riskiest assumptions, each paired with a proposed experiment, success criteria, and estimated time to validate. Conclude with a recommended 2-week validation sprint plan.

## Examples

### Example 1: Lean Canvas for an EdTech Startup
**Prompt:** "Create a lean canvas for an AI tutoring platform targeting high school students preparing for standardized tests."
The canvas would identify the top problems (expensive tutoring, inconsistent quality, scheduling difficulty), define early adopters as suburban parents of 10th-11th graders, set the UVP around personalized AI tutoring at 1/10th the cost of human tutors, and flag "student engagement with AI" as the riskiest assumption requiring immediate testing.

## Advanced Techniques
- **Problem-ranking interviews** — Interview 15 potential customers and have them force-rank the 3 problems to validate which one drives purchasing behavior
- **Lean stack ranking** — Compare multiple canvas versions by scoring each on problem severity, solution feasibility, and market size to pick the strongest concept
- **Canvas evolution tracking** — Save each version of the canvas with dates to create a visible record of how your thinking evolved based on evidence
- **Pre-mortem analysis** — After completing the canvas, ask "If this business fails in 12 months, what was the most likely cause?" and verify that assumption is being tested first

## Common Mistakes
- Spending days perfecting the canvas instead of testing assumptions, which defeats the purpose of a rapid validation tool
- Filling in the Unfair Advantage with generic strengths like "great team" or "passion" that any competitor could claim
- Ignoring existing alternatives when defining the problem, which leads to overestimating the willingness to switch
- Writing the UVP as a feature list instead of a clear outcome statement that resonates with the target customer
- Treating the lean canvas as a finished plan rather than a living hypothesis document that should be updated after every customer conversation
` },
  { id: 'business-model-canvas', name: 'Business Model Canvas', category: 'business', description: 'Map complete business models using the Business Model Canvas framework to visualize value creation and capture.', tags: ['bmc', 'business-model', 'strategy', 'framework'], downloads: 6120, badge: 'popular', date: '2026-01-18', content: `---
name: Business Model Canvas
trigger: When asked to create a business model canvas or analyze a business model
version: 1.0.0
---

# Business Model Canvas

## Purpose
Use the Business Model Canvas to map how a business creates, delivers, and captures value across nine interconnected building blocks. The canvas reveals how changes in one area ripple through the entire model, making it an essential strategic thinking tool. It provides a shared visual language that enables teams, investors, and advisors to discuss business model decisions with precision.

## When to Trigger
- A team needs to map an existing business model to identify optimization opportunities
- A startup is evaluating different business model options and needs a structured comparison framework
- An organization is planning a business model transformation and needs to visualize current vs. future state
- A cross-functional team needs a shared language to discuss how the business creates and captures value

## Context Gathering
Before starting, check:
- Is this for a new venture or an existing business seeking to understand or transform its model?
- Who are the primary customer segments, and has any customer validation been done?
- What industry is this in, and are there dominant business model patterns in that space?
- Will multiple canvases be needed to compare business model alternatives?

## Core Rules

1. **Start from the right side.** Begin with Customer Segments and Value Propositions, then work left through Channels, Relationships, Revenue Streams, Key Resources, Key Activities, Key Partners, and Cost Structure. This ensures the model is customer-driven rather than capability-driven.
2. **Be specific in each block.** "Customer Segments: Everyone" is useless. Instead: "Tech-savvy marketing managers at B2B SaaS companies with 50-500 employees." Specificity enables action and makes the canvas testable rather than theoretical.
3. **Show the connections between blocks.** Draw arrows or annotations showing how blocks relate. Your Key Activities should directly enable your Value Propositions, which should address specific Customer Segments. These connections reveal the internal logic of the business model.
4. **Create multiple canvases for comparison.** When evaluating business model options, fill out separate canvases for each scenario. Side-by-side comparison reveals trade-offs clearly and helps stakeholders make informed decisions about strategic direction.
5. **Update the canvas quarterly.** The business model canvas is a living document. As you learn from customers and the market, update it to reflect the current reality, not the original hypothesis. Archive previous versions to track how the model evolved.
6. **Quantify Revenue Streams and Cost Structure.** Move beyond naming revenue types to estimating their relative contribution. If subscriptions are 70% and services are 30%, that ratio shapes every other decision on the canvas.
7. **Validate Key Assumptions per block.** For each block, explicitly write the 1-2 assumptions that must be true for that block to work. Flag unvalidated assumptions with a marker so they become the priority for testing.
8. **Map Customer Relationships to lifecycle stages.** Different relationship types (self-service, dedicated support, community, co-creation) serve different stages. Acquisition relationships differ from retention relationships, and the canvas should reflect this.
9. **Identify the cost drivers.** In the Cost Structure block, distinguish between value-driven and cost-driven elements. Highlight which Key Resources and Key Activities are the biggest cost centers, as these drive margins.
10. **Use the canvas for alignment conversations.** The greatest value of the BMC is not the document itself but the conversations it forces. Facilitate a workshop where stakeholders fill it in together, debating each block until consensus emerges.

## Output Format
Completed Business Model Canvas with all 9 blocks filled using specific, evidence-based language. Include connection annotations showing dependencies between blocks, key assumptions highlighted per block, a list of open questions requiring validation, and if applicable, a comparison of 2-3 alternative canvas versions with a recommendation on which model to pursue.

## Examples

### Example 1: SaaS Marketplace Business Model Canvas
**Prompt:** "Create a Business Model Canvas for a freelance design marketplace that connects enterprise clients with vetted designers."
The canvas would define two customer segments (enterprise marketing teams and senior freelance designers), map the two-sided value proposition, detail the platform commission revenue model, highlight the Key Resource of the vetted designer network, and identify the chicken-and-egg supply problem as the riskiest assumption.

## Advanced Techniques
- **Business Model Patterns** — Overlay known patterns (freemium, razor-and-blade, platform, subscription) onto the canvas to identify which archetype fits best and what structural elements are missing
- **Environment Map overlay** — Surround the canvas with market forces, industry forces, key trends, and macroeconomic forces to stress-test the model against external dynamics
- **Revenue model simulation** — Build a simple spreadsheet behind the Revenue Streams block to model how revenue scales with customer growth and pricing changes
- **Competitive canvas comparison** — Fill out a BMC for your top competitor using public information to reveal where your models differ and where differentiation opportunities exist

## Common Mistakes
- Treating the canvas as a one-time exercise rather than a living tool that evolves with every major learning
- Filling blocks with aspirational statements instead of current reality, which turns the canvas into fiction
- Ignoring the cost structure and assuming revenue will cover everything without modeling the actual economics
- Creating a canvas in isolation without input from multiple team members, which produces a narrow and biased view
- Confusing the Business Model Canvas with a business plan — the canvas is a snapshot for discussion, not a comprehensive document
` },
  { id: 'swot-analysis', name: 'SWOT Analysis', category: 'business', description: 'Conduct thorough SWOT analyses that identify actionable strategies from strengths, weaknesses, opportunities, and threats.', tags: ['swot', 'analysis', 'strategy', 'planning'], downloads: 5540, badge: '', date: '2026-01-25', content: `---
name: SWOT Analysis
trigger: When asked to perform a SWOT analysis
version: 1.0.0
---

# SWOT Analysis

## Purpose
Perform SWOT analyses that go beyond listing items to generate actionable strategies. A useful SWOT connects internal factors to external factors to reveal strategic imperatives. The real value is not in the four-box diagram itself but in the cross-referencing that produces specific, prioritized strategic initiatives with clear ownership.

## When to Trigger
- A company is conducting annual strategic planning and needs a structured situational assessment
- A team is evaluating whether to enter a new market, launch a product, or pursue a partnership
- Leadership wants to understand competitive positioning before making a major investment decision
- A new executive needs to quickly assess the strengths and vulnerabilities of their business unit

## Context Gathering
Before starting, check:
- What is the scope of the analysis (entire company, single product line, specific market)?
- What quantitative data is available (market share, NPS, financial metrics, customer data)?
- Who are the key stakeholders who should contribute to or validate the analysis?
- What strategic decision will this SWOT inform?

## Core Rules

1. **Ground each factor in evidence.** Every item in the SWOT should be supported by data, customer feedback, or market research. "Strong brand" is not useful; "NPS of 72, highest in segment" is. Evidence-based factors prevent the SWOT from becoming a wishful thinking exercise.
2. **Cross-reference the quadrants.** After filling the four boxes, create a TOWS matrix: SO strategies (use strengths to capture opportunities), WO strategies (address weaknesses to capture opportunities), ST strategies (use strengths to mitigate threats), WT strategies (minimize weaknesses and avoid threats). This cross-referencing is where the real strategic insight emerges.
3. **Prioritize ruthlessly.** List no more than 5 items per quadrant. Rank by impact and likelihood. The goal is focus, not comprehensiveness — a SWOT with 20 items per quadrant is just a brainstorm dump that provides no strategic clarity.
4. **Separate internal from external rigorously.** Strengths and Weaknesses are internal (you control them). Opportunities and Threats are external (you respond to them). Misclassification leads to wrong strategies — you cannot "fix" an external threat the same way you fix an internal weakness.
5. **Convert to action items.** Every SWOT should produce 3-5 strategic initiatives with timelines, owners, and success metrics. A SWOT without action items is just an academic exercise that wastes the time spent creating it.
6. **Include a time dimension.** For each factor, note whether it is strengthening or weakening over the next 12-24 months. A current strength that is eroding (e.g., patent expiring) requires different strategy than one that is growing.
7. **Validate with diverse perspectives.** Gather input from sales (customer-facing reality), engineering (capability reality), finance (resource reality), and leadership (strategic reality). Single-perspective SWOTs have dangerous blind spots.
8. **Quantify impact where possible.** Rather than just listing "high customer concentration" as a weakness, state "Top 3 customers represent 62% of revenue, creating $8M revenue risk." Numbers drive urgency and enable prioritization.
9. **Link to competitive context.** Strengths and weaknesses are relative to competitors. A capability that is average in your industry is not a strength. Compare against the best competitor in each dimension.
10. **Revisit semi-annually.** Markets shift, competitors act, and internal capabilities evolve. Schedule a formal SWOT refresh every 6 months to ensure strategies remain aligned with current reality.

## Output Format
SWOT matrix with evidenced items (max 5 per quadrant, each with supporting data), TOWS cross-reference matrix generating 8-12 strategic options, prioritized action plan with the top 5 initiatives including owners, timelines, resource requirements, and success metrics. Include a one-page executive summary highlighting the most critical finding in each quadrant.

## Examples

### Example 1: SaaS Company SWOT for Annual Planning
**Prompt:** "Conduct a SWOT analysis for our project management SaaS tool as input to our 2026 strategic plan."
The analysis would ground strengths in metrics (e.g., "93% customer retention rate, 15 points above industry average"), identify the AI-powered competitor landscape as both a threat and opportunity, cross-reference to generate strategies like "leverage high retention and customer trust (S) to introduce AI features (O) before competitors capture mindshare (T)."

## Advanced Techniques
- **Weighted SWOT scoring** — Assign numerical weights (1-10) for importance and likelihood to each factor, then multiply to create a priority score that makes ranking objective rather than subjective
- **Scenario-based SWOT** — Run the SWOT under different market scenarios (recession, competitor acquisition, regulatory change) to test which strategies are robust across conditions
- **Dynamic SWOT tracking** — Maintain a living SWOT document with a changelog that tracks when factors were added, removed, or reclassified, creating an institutional memory of strategic evolution
- **Stakeholder-specific views** — Create filtered views of the SWOT for different audiences: board (strategic level), management (operational level), and teams (execution level)

## Common Mistakes
- Listing generic factors without supporting evidence, which makes the analysis useless for decision-making
- Creating a SWOT in isolation without input from multiple stakeholders, producing a biased and incomplete view
- Treating the SWOT as complete without generating strategies from it, stopping at the diagnostic step instead of the prescriptive step
- Confusing internal weaknesses with external threats, leading to misdirected mitigation strategies
- Including too many items per quadrant (more than 7), which dilutes focus and makes prioritization impossible
` },
  { id: 'porters-five-forces', name: "Porter's Five Forces Analysis", category: 'business', description: "Analyze industry competitiveness using Porter's Five Forces to inform market entry and competitive strategy decisions.", tags: ['porter', 'competitive', 'industry-analysis', 'strategy'], downloads: 3980, badge: '', date: '2026-02-05', content: `---
name: Porter's Five Forces Analysis
trigger: When asked to analyze industry competitiveness or competitive dynamics
version: 1.0.0
---

# Porter's Five Forces Analysis

## Purpose
Evaluate the competitive intensity and attractiveness of an industry using Porter's Five Forces. This analysis reveals whether the industry structure allows for sustained profitability and where the power lies. Understanding these structural forces helps companies position themselves strategically, choose which industries to enter, and anticipate shifts in competitive dynamics before they erode margins.

## When to Trigger
- A company is considering entering a new industry or market and needs to assess structural attractiveness
- Leadership wants to understand why industry margins are compressing and what structural forces are at play
- A strategy team is preparing a market entry or expansion business case requiring competitive analysis
- An investor or board is evaluating the long-term profitability potential of an industry for portfolio decisions

## Context Gathering
Before starting, check:
- What is the precise industry definition and scope (narrow enough to be meaningful, broad enough to capture dynamics)?
- What publicly available data exists on market concentration, margins, growth rates, and competitor behavior?
- Is this analysis for current state assessment, trend projection, or both?
- What strategic decision will this analysis inform (market entry, pricing, M&A, investment)?

## Core Rules

1. **Assess each force with specific indicators.** For each of the five forces (rivalry, supplier power, buyer power, threat of substitutes, threat of new entrants), list 3-5 specific data points that indicate whether the force is high, medium, or low. Generic assessments without evidence are worthless for decision-making.
2. **Rate each force explicitly.** Assign High/Medium/Low to each force with a brief justification. A visual radar chart helps stakeholders quickly grasp the overall industry picture and compare across industries or time periods.
3. **Identify the dominant force.** One force usually matters most. In commodity industries it is buyer power; in tech it is often substitutes or new entrants. Focus strategic attention on the dominant force because it has the greatest impact on industry profitability.
4. **Analyze how forces are changing.** Look at each force dynamically — is it strengthening or weakening over the next 3-5 years? Trends matter more than the current snapshot because strategy is about positioning for the future, not the present.
5. **Derive strategic implications.** For each force rated High, recommend a specific strategic response. High supplier power might suggest vertical integration; high rivalry might suggest differentiation; high buyer power might suggest increasing switching costs.
6. **Define the industry boundaries carefully.** An analysis that is too broad (e.g., "technology industry") or too narrow (e.g., "blue widgets for left-handed users") is useless. The industry should be defined by the set of firms producing close substitutes for each other.
7. **Assess barriers to entry comprehensively.** Evaluate capital requirements, economies of scale, brand loyalty, switching costs, access to distribution, regulatory hurdles, and network effects. New entrants reshape industries faster than most incumbents expect.
8. **Evaluate substitute threats beyond direct competitors.** Substitutes are products from different industries that serve the same need. Videoconferencing substitutes for business travel. AI substitutes for junior analysts. Think broadly about functional alternatives.
9. **Consider the role of complements.** While not one of the original five forces, complementary products and services significantly affect industry dynamics. Strong complements increase demand; weak or expensive complements constrain growth.
10. **Benchmark against adjacent industries.** Compare force ratings to related industries to identify whether you are in a structurally advantaged or disadvantaged position. This context makes the ratings more meaningful for strategic decisions.

## Output Format
Five Forces analysis document with detailed assessment per force (including 3-5 evidence-based indicators each), overall industry attractiveness rating with justification, dynamic trend analysis showing how each force is shifting over 3-5 years, strategic recommendations linked to each high-rated force, and a summary radar chart visualization.

## Examples

### Example 1: Five Forces for Cloud Infrastructure Industry
**Prompt:** "Analyze the competitive structure of the cloud infrastructure (IaaS) industry using Porter's Five Forces."
The analysis would identify high barriers to entry (massive capital investment, global data center networks), high rivalry among three dominant players (AWS, Azure, GCP), moderate buyer power (high switching costs offset by large enterprise bargaining power), low supplier power (commodity hardware, proprietary chips), and moderate substitute threat (edge computing, on-premise revival). The dominant force is rivalry, suggesting differentiation through vertical industry solutions.

## Advanced Techniques
- **Force interaction mapping** — Analyze how forces interact with each other (e.g., how low barriers to entry increase rivalry, which in turn strengthens buyer power) to understand the systemic dynamics
- **Scenario-based force projection** — Model how each force changes under different scenarios (AI disruption, regulatory change, market consolidation) to stress-test strategic positioning
- **Value chain integration** — Combine Five Forces with value chain analysis to identify which activities face the most intense competitive pressure and where to focus defensive or offensive strategy
- **Quantitative force scoring** — Replace qualitative H/M/L ratings with numerical scores (1-10) based on specific indicator weights, enabling more rigorous comparison across industries and time periods

## Common Mistakes
- Confusing industry analysis with company analysis — Five Forces evaluates the industry structure, not any single company's position within it
- Rating all forces as Medium, which is analytically useless and signals insufficient research into the actual dynamics
- Performing the analysis without current industry data, relying instead on outdated reports or assumptions
- Ignoring the dynamic nature of forces by treating the analysis as a static snapshot rather than tracking trends
- Focusing only on direct competitors when assessing rivalry and missing the strategic threat from substitutes and new entrants from adjacent industries
` },
  { id: 'market-sizing', name: 'Market Sizing (TAM/SAM/SOM)', category: 'business', description: 'Calculate Total Addressable Market, Serviceable Addressable Market, and Serviceable Obtainable Market using rigorous methodologies.', tags: ['tam', 'sam', 'som', 'market-sizing'], downloads: 6470, badge: 'popular', date: '2026-01-10', content: `---
name: Market Sizing (TAM/SAM/SOM)
trigger: When asked to size a market or calculate TAM/SAM/SOM
version: 1.0.0
---

# Market Sizing (TAM/SAM/SOM)

## Purpose
Calculate credible market size estimates that investors and leadership can trust. Good market sizing uses multiple methodologies and clearly states assumptions so they can be challenged and refined. Market sizing is foundational to business planning because it determines whether the opportunity is large enough to justify the investment and shapes expectations about growth potential and competitive dynamics.

## When to Trigger
- A startup is preparing fundraising materials and needs to demonstrate market opportunity to investors
- A product team is evaluating whether a new market or segment is worth entering
- A company is building a business case for a new product line and needs to size the addressable opportunity
- An investor or analyst is assessing the potential scale of a business opportunity

## Context Gathering
Before starting, check:
- What is the product or service being offered, and what customer need does it address?
- Are there existing customers or revenue data that can anchor the bottom-up calculation?
- What industry reports, competitor filings, or government data sources are available?
- Is the market established with known players, or is it an emerging category that requires analogous market comparisons?

## Core Rules

1. **Use both top-down and bottom-up approaches.** Top-down starts from industry reports and narrows by applying relevant filters. Bottom-up starts from unit economics and scales by multiplying customers by price. The two should roughly converge; large gaps indicate flawed assumptions that must be investigated.
2. **Define TAM, SAM, and SOM precisely.** TAM = total market demand if you had 100% share globally. SAM = the segment you can actually serve with your current product and distribution capabilities. SOM = realistic share you can capture in 3-5 years based on go-to-market capacity and competitive dynamics.
3. **State every assumption explicitly.** List each assumption with its source and date. "Average deal size: $50K based on 20 beta customer contracts (Q3 2025)" is verifiable. "Average deal size: $50K" is not. Transparent assumptions invite constructive challenge and iterative refinement.
4. **Triangulate with public data.** Use competitor revenue (from SEC filings, press releases), industry reports (Gartner, IDC, Forrester), and government data (Census, BLS) to cross-check your estimates. Multiple independent sources increase credibility.
5. **Present a range, not a point estimate.** Show conservative, base, and optimistic scenarios with different assumption sets. This demonstrates intellectual honesty and helps stakeholders understand which assumptions drive the most variance.
6. **Include market growth rate.** A $5B market growing at 3% is fundamentally different from a $5B market growing at 25%. Present historical CAGR and projected growth rate with the factors driving growth (technology adoption, regulatory change, demographic shifts).
7. **Segment the market meaningfully.** Break the TAM into segments by geography, company size, industry vertical, and use case. This reveals which segments are most attractive and where to focus initial go-to-market efforts.
8. **Show the SAM-to-SOM bridge.** Explain how you will capture your projected share: how many salespeople, what marketing spend, which channels, and what conversion rates. SOM without a credible capture plan is just a number.
9. **Account for market creation.** If your product creates a new category, you cannot size the market from existing demand alone. Use analogous market comparisons and willingness-to-pay data from customer discovery to estimate the emergent market.
10. **Update annually.** Market sizes shift as industries evolve, competitors enter or exit, and technology creates new possibilities. Refresh the sizing annually with updated data sources and revised assumptions.

## Output Format
Market sizing document with TAM/SAM/SOM calculations using both top-down and bottom-up methodologies, an assumption table listing each assumption with its source and date, sensitivity analysis showing how the estimate changes with key assumption variations, a visual market funnel diagram, segment-level breakdown, growth rate analysis, and a summary of how the estimates were triangulated across multiple data sources.

## Examples

### Example 1: B2B SaaS Market Sizing
**Prompt:** "Size the market for an AI-powered accounts payable automation platform targeting mid-market companies in North America."
The sizing would define TAM as all AP processing spend in North America ($18B from industry reports), narrow SAM to mid-market companies (100-2000 employees) using software solutions ($4.2B), then calculate SOM based on realistic sales capacity of 15 reps closing 50 deals/year at $35K ACV ($26M in year 3). Bottom-up and top-down estimates would be compared and reconciled.

## Advanced Techniques
- **Value-theory sizing** — Calculate the market based on the total economic value created (time saved, errors avoided, revenue generated) rather than what customers currently spend, revealing latent market potential
- **Analog market comparison** — When sizing a new category, find analogous markets that went through similar adoption curves and use their trajectory to project your market's evolution
- **Cohort-based SOM modeling** — Build SOM from specific customer cohorts (by acquisition quarter) with observed conversion and expansion rates rather than applying a single market share percentage
- **Competitive share analysis** — Estimate competitor revenues from public filings, employee count, and pricing to build a bottom-up view of current market allocation and identify underserved segments

## Common Mistakes
- Claiming a TAM of billions without showing how you narrowed to your SAM, which signals to investors that you have not thought about your actual addressable opportunity
- Using only one methodology without triangulation, which means you have no validation that your estimates are in the right range
- Presenting market size without explaining how fast it is growing, since growth rate affects investment attractiveness as much as absolute size
- Confusing TAM with SAM by not applying realistic product and distribution constraints to the total market figure
- Using outdated industry reports (more than 2 years old) without adjusting for market changes and new entrants
` },
  { id: 'competitive-analysis', name: 'Competitive Analysis', category: 'business', description: 'Conduct systematic competitive analyses that map the landscape, identify gaps, and inform differentiation strategy.', tags: ['competitive', 'analysis', 'market', 'positioning'], downloads: 5960, badge: '', date: '2026-01-15', content: `---
name: Competitive Analysis
trigger: When asked to analyze competitors or create a competitive landscape
version: 1.0.0
---

# Competitive Analysis

## Purpose
Build competitive analyses that reveal where competitors are strong, where they are weak, and where unmet customer needs create strategic openings. The goal is to know your competitors better than they know themselves so you can anticipate their moves, exploit their weaknesses, and position your product in the white space they have not claimed. Good competitive analysis is the foundation of differentiation strategy.

## When to Trigger
- A company is entering a new market and needs to understand the existing competitive landscape before committing resources
- A product team is planning their roadmap and needs to identify feature gaps relative to competitors
- The sales team is losing deals and leadership needs to understand why and to whom
- A fundraising pitch requires a credible competitive landscape slide with positioning rationale

## Context Gathering
Before starting, check:
- Who are the known direct competitors, and are there indirect or emerging competitors to include?
- What data is available (competitor websites, G2/Capterra reviews, SEC filings, customer interviews, win/loss data)?
- What are the 2-3 dimensions that matter most to target customers when choosing a solution?
- Is there existing win/loss data from the sales team that can inform the analysis?

## Core Rules

1. **Map the full competitive landscape.** Include direct competitors (same product, same market), indirect competitors (different product, same need), and potential entrants (adjacent companies that could enter). Missing a competitor category creates dangerous blind spots.
2. **Use a consistent evaluation framework.** Score each competitor on 8-10 dimensions: product features, pricing, market share, brand strength, distribution, technology, team, and funding. Use the same dimensions for all competitors to enable fair comparison and pattern recognition.
3. **Interview customers who chose competitors.** Win/loss analysis is the most valuable competitive intelligence. Ask churned customers and lost deals why they chose the alternative. Real customer voice data is 10x more valuable than your internal assumptions.
4. **Create a positioning map.** Plot competitors on a 2x2 matrix using the two dimensions that matter most to your target customers. Identify the white space — this is where positioning opportunity exists if customer demand validates it.
5. **Update quarterly.** Competitive landscapes change. Monitor competitor pricing changes, feature launches, funding rounds, and leadership changes. Set up Google Alerts, track their changelogs, and assign someone to maintain the analysis continuously.
6. **Analyze competitor business models.** Go beyond product features to understand how competitors make money, what their cost structure looks like, and what strategic constraints their business model creates. A competitor locked into an enterprise sales model cannot easily pivot to self-serve.
7. **Study their customer reviews.** Mine G2, Capterra, Trustpilot, and app store reviews for competitor weaknesses. The 2-3 star reviews are the most informative — they reveal what customers wanted but did not get.
8. **Assess competitive moats.** For each competitor, evaluate their defensibility: network effects, switching costs, data advantages, brand loyalty, economies of scale, or regulatory capture. Moats determine whether you can realistically win share.
9. **Identify competitive triggers.** Determine what competitor actions would require an immediate strategic response: price cuts, major feature launches, acquisition of a key partner, or entry into your primary segment. Have response playbooks ready.
10. **Segment the analysis by buyer persona.** Different buyer personas weight competitive dimensions differently. A CTO evaluates competitors on technology and integration. A CFO evaluates on TCO and ROI. Create persona-specific competitive views.

## Output Format
Competitive analysis document with full landscape map (direct, indirect, potential entrants), detailed competitor profiles (3-5 key competitors), feature comparison matrix with scoring, positioning 2x2 visualization, win/loss analysis summary with customer quotes, competitive moat assessment, and strategic implications with specific recommendations for product, pricing, and messaging differentiation.

## Examples

### Example 1: Competitive Analysis for a Project Management Tool
**Prompt:** "Conduct a competitive analysis for our project management SaaS tool targeting remote-first engineering teams."
The analysis would map the landscape from Jira and Linear (direct) to Notion and GitHub Projects (indirect) to potential AI-native entrants, score each on developer experience, integration ecosystem, pricing, and scalability, identify the white space at the intersection of developer-native UX and AI-powered automation, and highlight that Jira's enterprise lock-in creates switching cost barriers while Linear's limited integrations create opportunity.

## Advanced Techniques
- **Competitive war gaming** — Simulate competitor responses to your planned moves by assigning team members to role-play as competitor strategy teams, revealing vulnerabilities in your plans
- **Patent and hiring analysis** — Track competitor patent filings and job postings to predict their strategic direction 12-18 months ahead of public announcements
- **Pricing intelligence automation** — Set up automated tracking of competitor pricing pages and packaging changes to detect shifts before they impact your pipeline
- **Customer overlap analysis** — Map which customers evaluated multiple competitors to understand your true consideration set and what triggers switching behavior

## Common Mistakes
- Underestimating competitors to feel better about your position, which leads to strategic complacency
- Analyzing competitors based on their marketing instead of actual product capability, which gives a distorted picture of their strengths
- Creating a competitive analysis and never updating it, allowing the landscape to shift while your strategy remains static
- Focusing only on feature comparison while ignoring business model, distribution, and brand advantages that are harder to replicate
- Treating competitive analysis as a one-person task instead of incorporating inputs from sales, support, engineering, and customers
` },
  { id: 'pricing-strategy', name: 'Pricing Strategy', category: 'business', description: 'Develop data-driven pricing strategies that maximize revenue while aligning with customer value perception and market positioning.', tags: ['pricing', 'revenue', 'strategy', 'monetization'], downloads: 6890, badge: 'popular', date: '2026-01-08', content: `---
name: Pricing Strategy
trigger: When asked to develop or evaluate a pricing strategy
version: 1.0.0
---

# Pricing Strategy

## Purpose
Design pricing strategies that capture the value you create for customers while maximizing revenue and supporting your market positioning. Price is the most powerful lever for profitability — a 1% price improvement typically yields 8-11% profit improvement, making pricing optimization the highest-ROI activity most companies underinvest in. Good pricing requires understanding customer value perception, competitive dynamics, and psychological decision-making.

## When to Trigger
- A new product is being launched and needs an initial pricing structure
- Revenue growth is stalling despite customer growth, suggesting pricing is leaving money on the table
- A competitor has changed their pricing and the team needs to evaluate strategic response
- The company is moving upmarket or downmarket and needs pricing that reflects new positioning

## Context Gathering
Before starting, check:
- What is the quantifiable value the product creates for customers (time saved, revenue generated, cost reduced)?
- What do competitors charge and how do they structure their pricing?
- Is there existing data on price sensitivity, win/loss analysis mentioning price, or customer willingness-to-pay research?
- What is the current cost structure, and what are the margin targets?

## Core Rules

1. **Start with value, not cost.** Understand the economic value your product creates for the customer (time saved, revenue generated, risk reduced). Price as a percentage of value delivered, not as a markup on cost. Value-based pricing captures 2-4x more revenue than cost-plus pricing.
2. **Segment your pricing.** Different customer segments have different willingness to pay. Create pricing tiers (Good/Better/Best) that let customers self-select based on their needs and budget. Each tier should be a logical step up that matches a real use case progression.
3. **Test price sensitivity with Van Westendorp.** Ask customers four questions: too expensive, expensive but reasonable, bargain, too cheap to trust quality. The intersection of these curves defines your acceptable pricing range and optimal price point.
4. **Anchor high.** Present the highest-priced option first. This sets the reference point and makes lower tiers feel like good deals. The top tier also captures the most price-insensitive customers and signals premium positioning.
5. **Review pricing annually.** Analyze price elasticity, competitive movements, cost changes, and new value delivered. Build pricing reviews into the annual planning cycle because the optimal price changes as your product and market evolve.
6. **Design for expansion revenue.** Structure pricing so that as customers get more value (more users, more usage, more data), they naturally move to higher tiers. Expansion revenue should contribute 20-40% of net new ARR in healthy SaaS businesses.
7. **Use pricing metrics that align with value.** Charge based on the dimension that correlates with value delivered: per seat for collaboration tools, per transaction for payment platforms, per GB for storage. Misaligned metrics create resentment.
8. **Model the competitive price-value map.** Plot competitors on a price vs. value delivered matrix. Identify whether you are positioned as premium (high price, high value), value (low price, adequate value), or in the danger zone (high price, low value).
9. **Test before committing.** Run pricing experiments with new customer cohorts before changing prices for the entire base. A/B test pricing pages, offer limited-time pricing to gauge conversion, and interview prospects about price perception.
10. **Document the pricing rationale.** Create a pricing decision document that explains why each element was chosen. This prevents future team members from making ad hoc changes that undermine the strategy.

## Output Format
Pricing strategy document with customer value analysis (quantified), competitive pricing comparison matrix, proposed tier structure with features and pricing for each tier, Van Westendorp or conjoint analysis results, expansion revenue model, implementation timeline with grandfathering policy for existing customers, and a pricing FAQ for the sales team.

## Examples

### Example 1: SaaS Pricing Restructure
**Prompt:** "Redesign our pricing for a developer tools platform currently charging a flat $99/month with no tiers."
The strategy would quantify that enterprise customers derive $50K+ annual value from the tool, design three tiers (Developer at $29/mo, Team at $99/mo, Enterprise at custom pricing), use seat count and API call volume as scaling metrics, anchor with the Enterprise tier displayed first, and project a 35% revenue increase within 12 months from expansion revenue and better segment capture.

## Advanced Techniques
- **Conjoint analysis** — Present customers with trade-off scenarios between features and prices to statistically determine which features drive the most willingness to pay and at what price points
- **Price elasticity modeling** — Use historical data from price changes or A/B tests to calculate the elasticity coefficient, revealing exactly how much volume changes with each 10% price change
- **Decoy pricing** — Add a strategically designed middle option that makes the premium tier look like better value, increasing premium tier adoption by 20-30%
- **Behavioral pricing psychology** — Apply charm pricing ($99 vs $100), price anchoring, and loss-framing ("save $X per year with annual billing") to optimize conversion at each tier

## Common Mistakes
- Setting prices based on competitor pricing alone without understanding the value your product uniquely delivers
- Offering discounts without a clear strategic reason, which trains customers to wait for sales and erodes perceived value
- Changing prices without communicating the value justification to existing customers, which creates churn risk
- Using a single pricing metric that penalizes small customers or fails to capture value from large ones
- Pricing too low out of fear of losing customers, which leaves significant revenue on the table and signals low confidence in the product
` },
  { id: 'freemium-model-design', name: 'Freemium Model Design', category: 'business', description: 'Design freemium models with the right free/paid split that drives conversion while delivering genuine free-tier value.', tags: ['freemium', 'conversion', 'saas', 'growth'], downloads: 4320, badge: '', date: '2026-02-15', content: `---
name: Freemium Model Design
trigger: When asked to design a freemium model or optimize free-to-paid conversion
version: 1.0.0
---

# Freemium Model Design

## Purpose
Design freemium models where the free tier attracts users and demonstrates value, while the paid tier captures willingness to pay from users who need more. The line between free and paid is the most important product decision in a freemium business because it determines acquisition volume, conversion rate, and overall revenue economics. A well-designed freemium model turns the product itself into the primary marketing channel.

## When to Trigger
- A product team is designing the initial monetization model for a new software product
- An existing paid product is considering adding a free tier to accelerate user acquisition
- Conversion rates from free to paid are underperforming and the team needs to redesign the tier boundary
- A competitor has launched a free tier and the team needs to evaluate a freemium response

## Context Gathering
Before starting, check:
- What is the core job-to-be-done that the product solves, and can a meaningful subset be delivered for free?
- What are the unit economics of serving a free user (hosting, support, infrastructure costs)?
- Is this B2B or B2C, and what conversion rates are realistic for the segment?
- What usage patterns or feature needs naturally differentiate casual from power users?

## Core Rules

1. **Free tier must deliver real value.** Users should be able to accomplish their core job-to-be-done with the free tier. If the free tier is crippled, users leave rather than upgrade. The free tier should create genuine satisfaction that makes users want more.
2. **Draw the line at natural expansion points.** Upgrade triggers should align with the user becoming more successful: more team members, more storage, more advanced features, higher volume. Success creates the need to pay, which makes the upgrade feel earned rather than forced.
3. **Measure the right conversion metrics.** Track free-to-paid conversion rate (target 2-5% for B2C, 5-15% for B2B), time-to-conversion, and activation rate. Low conversion usually means the free tier is too generous or the paid value proposition is unclear.
4. **Create clear upgrade prompts.** Show users what they would get with paid features at the moment they need them. Context-sensitive prompts at the point of friction convert 3-5x better than generic upgrade banners.
5. **Avoid free tier abuse.** Implement reasonable limits on API calls, storage, or usage that prevent the free tier from becoming unsustainable. Monitor the cost to serve free users and set a maximum acceptable cost-per-free-user budget.
6. **Segment free users by conversion potential.** Not all free users are equally valuable. Identify behavioral signals (feature usage, frequency, team size) that predict conversion and invest nurturing resources in high-potential users.
7. **Build a value ladder.** Design the progression from free to first paid tier to be a small, easy step. The first paid tier should feel like an obvious upgrade for users who have hit limits, not a massive price jump.
8. **Use the free tier as a distribution engine.** Enable viral mechanics within the free tier: sharing, collaboration invites, and public content creation. Each free user should bring in 0.5-2 additional users through product-driven growth.
9. **Set time-based value milestones.** Track what percentage of free users reach key activation milestones (day 1, day 7, day 30) and optimize the onboarding to maximize the number who experience the core value before churning.
10. **Model the full funnel economics.** Calculate the blended CAC across free and paid users, the viral coefficient, the conversion rate at each stage, and the LTV of converted users. The model should prove that free users are an investment, not just a cost.

## Output Format
Freemium model specification with free tier feature list, paid tier feature list with justification for each boundary, upgrade trigger design with UX mockups, conversion funnel metrics with targets, cost-to-serve analysis per free user, viral loop design, and financial model showing break-even conversion rate and projected revenue from the freemium funnel.

## Examples

### Example 1: Developer Tool Freemium Design
**Prompt:** "Design a freemium model for a code review automation tool targeting engineering teams."
The model would offer free unlimited personal repository analysis (the core job-to-be-done), set the upgrade trigger at team collaboration features (shared review standards, team dashboards, SSO), target 8-10% B2B conversion, design the viral loop through shared review links that expose non-users to the product, and calculate that the cost-to-serve per free user of $0.50/month is justified by a $45 CAC for converted users versus $180 CAC through paid channels.

## Advanced Techniques
- **Feature gating experiments** — Systematically test moving specific features above and below the free/paid line, measuring the impact on both conversion rate and acquisition volume to find the optimal boundary
- **Reverse trial model** — Give all new users full paid features for 14 days, then downgrade to free. This creates loss aversion and shows users exactly what they lose, increasing conversion rates by 30-50%
- **Usage-based soft limits** — Instead of hard walls, implement soft limits that allow occasional overages with gentle upgrade prompts. This reduces frustration while still driving conversion
- **Cohort-based conversion optimization** — Analyze conversion patterns by signup cohort, traffic source, and activation behavior to identify which free users are most likely to convert and tailor the experience accordingly

## Common Mistakes
- Making the free tier so limited that it feels like a trial, not a product, which kills word-of-mouth and organic growth
- Removing features from the free tier after users depend on them, which destroys trust and generates negative publicity
- Ignoring the cost of serving free users in financial projections, which can make the model unsustainable at scale
- Setting the free/paid boundary based on internal cost considerations rather than user value perception
- Failing to nurture free users toward conversion with onboarding, education, and well-timed upgrade prompts
` },
  { id: 'subscription-pricing', name: 'Subscription Pricing Models', category: 'business', description: 'Design subscription pricing with optimal tiers, billing cadences, and retention-focused packaging.', tags: ['subscription', 'recurring-revenue', 'pricing', 'retention'], downloads: 4750, badge: '', date: '2026-02-22', content: `---
name: Subscription Pricing Models
trigger: When asked to design subscription pricing or optimize recurring revenue
version: 1.0.0
---

# Subscription Pricing Models

## Purpose
Design subscription pricing that maximizes lifetime value by aligning price with ongoing value delivery. Subscription models succeed when customers consistently feel they are getting more value than they are paying. The recurring revenue model is the foundation of modern SaaS economics, and its design determines cash flow predictability, customer retention, and the efficiency of the entire go-to-market engine.

## When to Trigger
- A company is launching a new subscription product and needs to design the initial tier structure and billing model
- Existing subscription metrics (churn, expansion, NRR) are underperforming and the pricing model needs restructuring
- The company is transitioning from a one-time purchase model to subscription and needs to design the new pricing architecture
- A pricing review cycle is underway and the team needs to evaluate whether current tiers and packaging are optimal

## Context Gathering
Before starting, check:
- What is the current pricing model, and what data exists on conversion, churn, and expansion rates by tier?
- What value metric aligns best with how customers derive value (seats, usage, features, outcomes)?
- What do competitors charge, and how do they structure their tiers and billing?
- What is the target customer profile for each tier (SMB, mid-market, enterprise)?

## Core Rules

1. **Offer 3 tiers maximum.** Good/Better/Best is the optimal structure. More than 3 tiers creates decision paralysis and slows the buying process. Name tiers by persona (Starter/Team/Enterprise) not by arbitrary labels, so buyers instantly self-identify.
2. **Use annual billing as the default.** Offer monthly billing at a premium (typically 20% more). Annual billing improves cash flow, reduces churn by 15-20%, and locks in revenue. Display the annual price as monthly to lower sticker shock.
3. **Include a metric-based scaling component.** Combine a flat platform fee with a usage component (per seat, per transaction, per GB). This lets pricing grow with customer success and creates natural expansion revenue without requiring manual upselling.
4. **Design for expansion revenue.** Structure tiers so that natural growth (more users, more usage) drives upgrades. Net revenue retention above 120% indicates pricing and packaging are working — customers are spending more over time without new acquisition costs.
5. **Offer a self-serve downgrade path.** Customers who cannot easily downgrade will cancel entirely. A downgrade path retains revenue that would otherwise churn and gives you data on why customers are reducing their spend.
6. **Highlight the recommended tier.** Visually emphasize the middle tier as "Most Popular" or "Best Value." This tier should be where the majority of customers land and where you earn the best margins. Anchor it between the entry and premium tiers.
7. **Build in metered overages.** Allow customers to temporarily exceed tier limits with pay-as-you-go overage pricing rather than hard cutoffs. This captures revenue from growing customers who have not yet upgraded while avoiding the negative experience of feature lockouts.
8. **Create an enterprise tier with custom pricing.** For customers above a certain size (typically 100+ seats or $50K+ ACV), offer custom pricing with volume discounts, custom SLAs, and dedicated support. This captures maximum value from large accounts.
9. **Model revenue by tier at steady state.** Project what percentage of customers will land in each tier, what the average contract value will be, and what the expansion and churn rates will be per tier. This model validates that the overall pricing architecture achieves revenue targets.
10. **Grandfather existing customers strategically.** When raising prices, grandfather existing customers at their current rate for 12 months with advance notice. This maintains trust while eventually migrating everyone to new pricing through natural renewal cycles.

## Output Format
Pricing model document with tier definitions and naming, feature matrix showing what is included at each level, billing options (monthly/annual/multi-year), expansion triggers and overage pricing, financial model showing projected revenue by tier with assumptions, a competitive pricing comparison, and a migration plan for transitioning existing customers to new pricing.

## Examples

### Example 1: B2B SaaS Subscription Redesign
**Prompt:** "Redesign subscription pricing for our customer support platform that currently has 5 confusing tiers."
The redesign would consolidate to 3 tiers: Starter ($49/mo, 3 agents, email only), Growth ($149/mo, 10 agents, email + chat + basic automation), and Enterprise (custom, unlimited agents, full AI automation + SLA). Per-agent overage pricing of $15/mo would capture growing teams before they upgrade. The middle Growth tier would be highlighted as recommended, and annual billing would save 20%.

## Advanced Techniques
- **Willingness-to-pay segmentation** — Survey customers using Van Westendorp or Gabor-Granger methods segmented by company size and use case to discover where price sensitivity differs and set tier prices accordingly
- **Usage data analysis** — Analyze actual usage patterns to identify natural clustering that reveals where tier boundaries should be drawn based on real behavior rather than hypothetical personas
- **Retention-based pricing optimization** — Correlate pricing tiers and discount levels with 12-month retention rates to identify which price points create the best long-term customer economics
- **Annual contract incentive design** — Test different annual discount levels (10%, 15%, 20%) to find the minimum discount that meaningfully shifts customers from monthly to annual billing

## Common Mistakes
- Hiding pricing on the website, which increases sales friction and drives prospects to competitors who are transparent about costs
- Charging per seat for tools where not all users are active, which penalizes adoption and makes customers count seats rather than maximize usage
- Making annual plans difficult to cancel, which damages trust, generates negative reviews, and increases involuntary churn from dispute chargebacks
- Creating tiers that differ only in usage limits rather than in features and capabilities, which makes the value of upgrading unclear
- Failing to model the revenue impact of tier structure changes before implementing them, leading to unexpected revenue shortfalls
` },
  { id: 'value-proposition-design', name: 'Value Proposition Design', category: 'business', description: 'Craft compelling value propositions that clearly connect your offering to specific customer jobs, pains, and gains.', tags: ['value-prop', 'positioning', 'customer', 'messaging'], downloads: 5680, badge: '', date: '2026-01-22', content: `---
name: Value Proposition Design
trigger: When asked to develop or refine a value proposition
version: 1.0.0
---

# Value Proposition Design

## Purpose
Design value propositions that resonate with specific customer segments by clearly articulating how your product addresses their most important jobs, relieves their biggest pains, and creates meaningful gains. A strong value proposition is the foundation of all marketing, sales, and product messaging. It answers the customer's fundamental question: "Why should I choose you over every alternative, including doing nothing?"

## When to Trigger
- A new product is being launched and needs clear positioning before go-to-market
- An existing product has unclear messaging and the team needs to sharpen its value story
- Customer acquisition costs are high because prospects do not understand the product's differentiation
- The company is expanding to a new customer segment and needs segment-specific value messaging

## Context Gathering
Before starting, check:
- Who are the target customer segments, and has customer discovery been conducted with them?
- What are the top 3 alternatives customers use today (including doing nothing or using spreadsheets)?
- What customer quotes, NPS verbatims, or win/loss data reveal what customers value most?
- What features or capabilities are genuinely unique versus table stakes in this market?

## Core Rules

1. **Map the customer profile first.** Use the Value Proposition Canvas: list customer jobs (what they are trying to accomplish), pains (obstacles and frustrations), and gains (desired outcomes and benefits). Ground each item in real customer language from interviews, not internal assumptions.
2. **Achieve fit between product and customer.** For each customer job, pain, and gain, identify which specific product features or services address them. Highlight the strongest 3 connections — these become the core of your messaging.
3. **Write the value proposition in one sentence.** Use the format: "For [target customer] who [need], [product] is a [category] that [key benefit], unlike [alternative], because [differentiator]." This forces clarity and prevents vague messaging.
4. **Test with real customers.** Present the value proposition to 10 target customers and measure comprehension, believability, and relevance on a 1-10 scale. Iterate until all three score above 7. Testing prevents echo chamber messaging.
5. **Create segment-specific versions.** Different customer segments have different jobs, pains, and gains. Create a tailored value proposition for each major segment that speaks directly to their world and language.
6. **Quantify the value wherever possible.** "Save time" is weak. "Reduce report generation from 4 hours to 15 minutes" is compelling. Attach specific numbers, percentages, or dollar amounts to each value claim using customer data or reasonable calculations.
7. **Differentiate on what matters.** Your differentiators must be on dimensions that customers actually care about. Being the only platform written in Rust is meaningless if customers do not care about the underlying technology — they care about the speed it enables.
8. **Align the value proposition with the buying journey.** Awareness-stage messaging emphasizes the problem and outcome. Consideration-stage messaging emphasizes differentiation. Decision-stage messaging emphasizes proof points and risk reduction. Tailor the value proposition for each stage.
9. **Include proof points for each claim.** Every value statement should be backed by a customer testimonial, case study metric, or third-party validation. Unsubstantiated claims are ignored by sophisticated buyers.
10. **Refresh when the market shifts.** Value propositions become stale when competitors copy your differentiation, customer needs evolve, or your product capabilities change. Review and refresh the value proposition at least semi-annually.

## Output Format
Value Proposition Canvas with detailed customer profile (jobs, pains, gains with evidence), product capability map, fit analysis showing top connections, one-sentence value proposition per segment, a messaging hierarchy (headline, sub-headline, 3 supporting pillars), proof points for each claim, and a testing plan with target customer recruitment and scoring methodology.

## Examples

### Example 1: Value Proposition for a Data Integration Platform
**Prompt:** "Design a value proposition for our data integration platform targeting data engineering teams at mid-market companies."
The design would map the customer profile (jobs: connect data sources, ensure data quality, reduce pipeline maintenance; pains: spending 60% of time on maintenance, broken pipelines on weekends, scaling issues), create fit with platform capabilities, and craft the VP: "For data engineering teams drowning in pipeline maintenance, DataFlow is a managed integration platform that eliminates 80% of maintenance work, unlike traditional ETL tools, because our AI-powered schema detection automatically handles changes that break other platforms."

## Advanced Techniques
- **Jobs-to-be-done hierarchy** — Decompose customer jobs into functional, emotional, and social dimensions to uncover value opportunities that pure feature analysis misses
- **Competitive value gap mapping** — Create a matrix of customer needs vs. competitive offerings to visually identify the unmet needs where your value proposition can be most differentiated
- **Value proposition testing via landing pages** — Build multiple landing pages with different value propositions and drive equal traffic to each, measuring conversion rate as a proxy for message-market fit
- **Customer language mining** — Analyze support tickets, sales call transcripts, and review sites to extract the exact words and phrases customers use to describe their problems and desired outcomes

## Common Mistakes
- Writing value propositions focused on features instead of customer outcomes, which tells customers what you built but not why they should care
- Creating a single value proposition for all customer segments, which resonates deeply with none of them
- Using internal jargon that customers do not understand, creating a translation barrier between your messaging and their world
- Claiming differentiation on dimensions that competitors also claim, resulting in undifferentiated messaging that sounds like everyone else
- Failing to test the value proposition with real customers before investing in marketing materials, websites, and sales enablement built on unvalidated messaging
` },
  { id: 'customer-discovery', name: 'Customer Discovery', category: 'business', description: 'Conduct rigorous customer discovery interviews that validate or invalidate business assumptions before building.', tags: ['customer-discovery', 'interviews', 'validation', 'lean'], downloads: 5210, badge: '', date: '2026-02-01', content: `---
name: Customer Discovery
trigger: When asked to conduct customer discovery or validate a business assumption
version: 1.0.0
---

# Customer Discovery

## Purpose
Run customer discovery interviews that reveal genuine needs, behaviors, and willingness to pay before you invest in building. The goal is to find truth, not confirmation of your existing beliefs. Customer discovery is the foundation of the lean startup methodology and the single most effective way to reduce the risk of building something nobody wants. Every dollar spent on discovery saves ten dollars of wasted development.

## When to Trigger
- A founder has a business idea and wants to validate whether a real problem exists before building anything
- A product team is considering a new feature or product and needs to understand customer needs before investing engineering time
- A startup has initial traction but unclear product-market fit and needs deeper understanding of what drives customer value
- An existing product is seeing churn and the team needs to understand the underlying unmet needs driving customers away

## Context Gathering
Before starting, check:
- What hypotheses or assumptions about the customer need to be tested?
- Who are the target customer segments, and how will interviewees be recruited?
- Is there existing data (support tickets, churn reasons, sales call notes) that should inform the interview guide?
- What is the budget and timeline for the discovery process?

## Core Rules

1. **Interview about their life, not your product.** Ask about their current workflow, biggest challenges, and how they solve the problem today. Do not pitch your solution until you understand their world. The moment you start selling, you stop learning.
2. **Follow the Mom Test.** Ask questions that even your mom could not give biased answers to: "When was the last time you faced this problem? What did you do? How much did it cost?" Avoid hypotheticals like "Would you use...?" because hypothetical answers predict nothing.
3. **Target 30-50 interviews per segment.** You need enough data to identify patterns. After 15-20 interviews, you should see recurring themes. If themes are not emerging, your segment is too broad and needs to be narrowed.
4. **Record specific quotes and behaviors.** Capture exact words, not your interpretation. "I spend 3 hours every Monday on this manually" is evidence. "She seems frustrated with the process" is interpretation that you cannot act on.
5. **Track patterns in a structured way.** Use a spreadsheet with columns for each hypothesis. After each interview, mark whether the hypothesis was supported, contradicted, or neither. Look for convergence across at least 60% of interviews to declare a pattern.
6. **Ask about money and behavior, not opinions.** "What do you currently spend to solve this problem?" and "Show me how you do this today" reveal truth. "Do you think this is a big problem?" reveals politeness. Behavior and spending are the only reliable validation signals.
7. **Recruit outside your network.** Your friends and colleagues will be polite. Find strangers who match your target persona through LinkedIn outreach, community forums, Craigslist ads, or cold email. Rejection of the interview request itself is data.
8. **Keep interviews to 30 minutes.** Longer interviews fatigue both parties and reduce quality. Prepare 10-12 questions maximum, and be willing to go deep on unexpected threads that reveal genuine insight.
9. **Debrief immediately after each interview.** Within 30 minutes of the interview, write up the key findings, surprising moments, and hypothesis updates. Memory degrades quickly, and delayed notes lose the emotional context.
10. **Identify early adopters specifically.** Early adopters are the customers who feel the problem most acutely, have already tried to solve it, and have budget to spend. These are your first customers, not the general population of people who acknowledge the problem exists.

## Output Format
Customer discovery report with interview guide (10-12 questions), hypothesis tracker showing support/contradiction counts per assumption, key findings with 3-5 supporting direct quotes each, validated and invalidated assumption summary, early adopter profile with demographic and behavioral characteristics, and recommended next steps (build, pivot, or investigate further).

## Examples

### Example 1: Customer Discovery for a Scheduling Tool
**Prompt:** "Conduct customer discovery for an AI scheduling assistant targeting busy professionals who manage 20+ meetings per week."
The discovery would interview 35 professionals across sales, consulting, and executive roles, reveal that the real pain is not scheduling (solved by Calendly) but rescheduling cascading conflicts, identify that executive assistants are the actual power users, surface a willingness-to-pay range of $30-75/month, and recommend pivoting the target persona from individual professionals to executive assistants managing multiple calendars.

## Advanced Techniques
- **Day-in-the-life observation** — Shadow 3-5 target customers through their actual workflow to observe behaviors they do not think to mention in interviews, revealing unarticulated needs
- **Problem-stack ranking** — Ask interviewees to rank their top 10 problems by severity and frequency, then compare rankings across interviews to identify which problems are consistently top-3
- **Willingness-to-pay testing** — After understanding the problem, describe the solution concept and ask "If this existed today, what would you expect to pay?" followed by "Would you sign up at $X right now?"
- **Competitive usage mapping** — Ask customers to walk through every tool they currently use to address the problem, including workarounds, to map the competitive landscape from the customer's perspective

## Common Mistakes
- Asking leading questions that confirm your bias, turning discovery interviews into validation theater
- Interviewing only people you already know, who will be too polite to tell you the truth about your idea
- Treating interviews as sales conversations, which poisons the data and burns potential early adopter relationships
- Stopping interviews too early (after 10-15) before patterns have time to emerge or before contradictory evidence surfaces
- Recording interpretations instead of direct quotes, which injects your assumptions into the data and makes findings unreliable
` },
  { id: 'problem-solution-fit', name: 'Problem-Solution Fit', category: 'business', description: 'Validate problem-solution fit by matching real customer problems with proposed solutions through structured experimentation.', tags: ['problem-solution-fit', 'validation', 'experiment', 'startup'], downloads: 3870, badge: '', date: '2026-02-28', content: `---
name: Problem-Solution Fit
trigger: When asked to validate problem-solution fit or test a business idea
version: 1.0.0
---

# Problem-Solution Fit

## Purpose
Validate that a real, painful problem exists and that your proposed solution addresses it effectively enough that customers will pay. Problem-solution fit must be proven before building a full product. This is the critical gate between idea and investment — crossing it with evidence reduces the risk of building something nobody wants, which remains the number one cause of startup failure.

## When to Trigger
- A founder has completed customer discovery and wants to test whether their solution concept addresses the validated problem
- A product team has a hypothesis about a new product or major feature and needs to validate it before committing engineering resources
- A startup has been building for several months but has not yet confirmed that customers find the solution valuable enough to pay for
- A pivot is being considered and the team needs to validate the new problem-solution pairing before changing direction

## Context Gathering
Before starting, check:
- Has customer discovery already been completed, confirming that the problem is real and painful?
- What is the proposed solution concept, and how will it be delivered in an MVP form?
- What resources are available for testing (budget, time, team capacity for manual delivery)?
- What would constitute sufficient evidence to proceed to building a full product?

## Core Rules

1. **Validate the problem before the solution.** Confirm that at least 8 out of 10 target customers independently describe the same problem, call it a top-3 pain, and have tried (unsuccessfully) to solve it. Without problem validation, solution testing is premature.
2. **Test the solution with a concierge MVP.** Manually deliver the solution to 5-10 customers. Observe whether it actually solves their problem and whether they find it valuable enough to continue. Concierge delivery reveals solution gaps that hypothetical feedback never will.
3. **Measure willingness to pay, not interest.** "I would pay for this" is weak validation. "Here is my credit card" or signing a letter of intent is strong validation. Test payment early because the gap between expressed interest and actual payment is enormous.
4. **Define pass/fail criteria before the experiment.** Before running any test, write down what result would confirm the hypothesis and what would disprove it. This prevents moving goalposts after seeing disappointing results.
5. **Document the evidence.** For each assumption, record the experiment, the result, and the conclusion. This creates an evidence trail for investors, co-founders, and your own future reference when deciding whether to persist or pivot.
6. **Test one variable at a time.** If your concierge MVP tests a new problem, new solution, and new customer segment simultaneously, you cannot determine which variable caused success or failure. Isolate variables systematically.
7. **Set a time-box for validation.** Allocate 4-8 weeks for problem-solution fit testing. If you cannot find evidence within that window, either the problem is not painful enough, the solution does not address it well enough, or the segment is wrong.
8. **Seek strong signals, not lukewarm approval.** The best validation signals are customers who ask when they can have the full product, offer to pay before you ask, or refer colleagues without prompting. Polite approval is not product-market pull.
9. **Include the economics in your test.** Validate not just that customers will pay, but that they will pay enough to cover your delivery costs with margin. A solution that solves the problem but cannot be delivered profitably is not a business.
10. **Run parallel experiments when possible.** Test 2-3 solution variants with different customer groups simultaneously to compare approaches. This accelerates learning and prevents anchoring on the first approach tested.

## Output Format
Problem-solution fit validation report with problem evidence summary (from discovery), solution concept description, experiment design (methodology, sample, duration, pass/fail criteria), detailed results with customer quotes and behavioral data, unit economics assessment, and a go/no-go recommendation with confidence level and remaining risks.

## Examples

### Example 1: Validating a Compliance Automation Solution
**Prompt:** "Test problem-solution fit for an automated SOC 2 compliance tool targeting seed-stage startups."
The validation would deliver a concierge MVP to 8 startups (manually preparing their compliance documentation with AI assistance), measure willingness to pay by offering the service at $500/month after the free trial, track whether founders described the experience as "essential" or merely "nice to have," find that 6 of 8 signed paid agreements (75% conversion), and recommend proceeding to product build with the finding that the automation of evidence collection was the highest-value feature.

## Advanced Techniques
- **Wizard of Oz testing** — Build a front-end interface that appears automated but is actually powered by manual work behind the scenes, testing whether the user experience delivers value before investing in automation
- **Pre-sale validation** — Sell the product before it exists through landing pages, waitlists with deposits, or letters of intent. Measure conversion rate from marketing-qualified interest to actual commitment
- **Solution comparison testing** — Deliver two different solution approaches to similar customer groups and measure which one produces higher satisfaction, willingness to pay, and retention
- **Minimum viable commitment** — Instead of asking for payment, ask for the smallest meaningful commitment: sharing contact data, booking a follow-up call, introducing a colleague. Escalate commitment levels to gauge genuine interest

## Common Mistakes
- Building a product before validating that the problem is worth solving, investing months of engineering time on unvalidated assumptions
- Treating feature requests from one customer as market validation, when individual requests do not represent market demand
- Ignoring negative signals because they conflict with your vision, which is the most dangerous form of confirmation bias
- Skipping the concierge phase and jumping straight to building software, missing the deep learning that manual delivery provides
- Declaring problem-solution fit based on interest alone without testing actual willingness to pay or commit resources
` },
  { id: 'product-market-fit', name: 'Product-Market Fit', category: 'business', description: 'Measure and achieve product-market fit using quantitative metrics, user feedback, and systematic iteration.', tags: ['pmf', 'product-market-fit', 'growth', 'startup'], downloads: 7120, badge: 'popular', date: '2026-01-06', content: `---
name: Product-Market Fit
trigger: When asked to evaluate or achieve product-market fit
version: 1.0.0
---

# Product-Market Fit

## Purpose
Measure and systematically work toward product-market fit — the state where your product satisfies strong market demand. PMF is the most important milestone in a startup's life and the prerequisite for scaling. Before PMF, everything is an experiment; after PMF, the game shifts to execution and growth. Misidentifying PMF leads to premature scaling, which is the second-leading cause of startup failure after building something nobody wants.

## When to Trigger
- A startup has launched a product and needs to determine whether it has achieved product-market fit
- A product team is struggling to grow and suspects the issue is PMF rather than marketing or sales execution
- Leadership is debating whether to invest in scaling and needs an objective PMF assessment before committing resources
- A new product line has early traction and the team needs to evaluate whether it is ready for growth investment

## Context Gathering
Before starting, check:
- How many active users or customers does the product currently have, and how long has it been live?
- What retention data exists (daily, weekly, monthly cohort curves)?
- Has a Sean Ellis survey or similar been conducted, and what were the results?
- What percentage of growth is organic versus driven by paid acquisition?

## Core Rules

1. **Use the Sean Ellis test.** Survey users: "How would you feel if you could no longer use this product?" If 40%+ say "Very disappointed," you likely have PMF. Below 40%, focus on improving the product before investing in growth.
2. **Track retention curves.** Product-market fit shows up in retention data. If your weekly cohort retention curve flattens (rather than trending to zero), users are finding lasting value. A flattening curve is the most reliable quantitative signal of PMF.
3. **Measure organic pull.** PMF manifests as organic growth: word-of-mouth referrals, inbound inquiries, users finding workarounds when features break. If you are pushing harder than the market is pulling, you do not have PMF yet.
4. **Narrow before broadening.** Serve one specific segment extraordinarily well before expanding. PMF for "marketing managers at B2B SaaS startups with 20-50 employees" is achievable and measurable. PMF for "businesses" is not a strategy.
5. **Iterate on the value proposition.** If surveys show less than 40% "Very disappointed," ask the disappointed users what they love and build more of that. Ask the lukewarm users what is missing. The gap between disappointed and lukewarm users reveals the path forward.
6. **Segment your PMF assessment.** PMF is not uniform across all users. Calculate the Sean Ellis score for each customer segment, acquisition channel, and use case. You may have strong PMF in one segment and none in another — this tells you where to double down.
7. **Track time-to-value.** Measure how long it takes new users to reach their first moment of value (activation). Shorter time-to-value correlates with higher retention, and optimizing this path is the fastest way to improve PMF scores.
8. **Monitor the magic number threshold.** Identify the specific user actions that correlate with retention (e.g., "users who complete 3 projects in the first week retain at 80%"). This is your activation metric, and increasing the percentage of users who reach it directly improves PMF.
9. **Use NPS as a complementary signal.** While Sean Ellis is the primary PMF measure, NPS provides a broader view of customer sentiment. NPS above 50 with a growing promoter segment suggests strong PMF; declining NPS is an early warning signal.
10. **Define PMF as a spectrum, not a binary.** PMF ranges from weak (early signals, 25-35% Sean Ellis score) to strong (viral growth, 50%+ Sean Ellis score). Understand where you are on the spectrum and what it would take to move to the next level.

## Output Format
PMF assessment report with Sean Ellis survey results (overall and segmented), retention curve analysis by cohort, organic growth indicators (referral rate, inbound inquiries, word-of-mouth attribution), activation metric analysis, NPS data, segment-specific PMF scores, and an improvement roadmap with prioritized initiatives to strengthen PMF.

## Examples

### Example 1: PMF Assessment for a B2B Analytics Tool
**Prompt:** "Assess product-market fit for our business intelligence tool that launched 9 months ago with 340 active accounts."
The assessment would survey all active users with the Sean Ellis question, finding 38% "Very disappointed" overall but 52% among the data analyst segment, analyze retention curves showing week-8 flattening at 45% for data analysts but declining to 12% for marketing users, identify that users who create 5+ dashboards in their first month retain at 78%, and recommend doubling down on the data analyst segment while deprioritizing marketing users until the core experience is stronger.

## Advanced Techniques
- **PMF score tracking over time** — Run the Sean Ellis survey monthly and track the score trend line. Improving scores validate that product iterations are working; declining scores are an early warning system
- **Cohort-based PMF analysis** — Compare Sean Ellis scores and retention between early adopter cohorts and newer cohorts. If newer cohorts score lower, the product may be reaching beyond its core fit
- **Leading indicator dashboard** — Build a real-time dashboard tracking the 3-5 metrics most correlated with PMF (activation rate, organic referral rate, feature adoption depth, support ticket sentiment) to monitor PMF health continuously
- **Superhuman's PMF engine** — Ask "Very disappointed" respondents what they love most, ask "Somewhat disappointed" respondents what would make them very disappointed to lose it, then build the features that convert "somewhat" to "very" disappointed

## Common Mistakes
- Scaling marketing and sales before achieving PMF, which burns cash on acquiring customers who will not retain
- Confusing growth from paid acquisition with organic product-market fit, mistaking bought traction for genuine market pull
- Expanding to new segments before dominating the initial one, diluting focus and creating mediocre experiences for multiple segments
- Running the Sean Ellis survey with too few respondents (need 40+ for statistical significance) or surveying inactive users who cannot meaningfully answer
- Treating PMF as a one-time milestone rather than a continuous state that can strengthen or weaken as the market and product evolve
` },
  { id: 'unit-economics', name: 'Unit Economics', category: 'business', description: 'Calculate and optimize unit economics including CAC, LTV, payback period, and contribution margin for sustainable growth.', tags: ['unit-economics', 'cac', 'ltv', 'profitability'], downloads: 5380, badge: '', date: '2026-01-28', content: `---
name: Unit Economics
trigger: When asked to calculate or improve unit economics
version: 1.0.0
---

# Unit Economics

## Purpose
Calculate unit economics that prove the business model works at the individual customer level. If you lose money on each customer, you cannot make it up with volume. Healthy unit economics are the foundation of sustainable growth and the primary lens through which sophisticated investors evaluate business viability. Understanding your unit economics at a granular level enables precise resource allocation and reveals which segments, channels, and products deserve more investment.

## When to Trigger
- A startup is preparing for a fundraising round and needs to demonstrate viable unit economics to investors
- Growth spending is increasing but profitability is unclear, and leadership needs to understand whether each customer is profitable
- The company is evaluating which acquisition channels and customer segments to prioritize or cut
- A pricing change is being considered and the team needs to model the impact on LTV, CAC payback, and contribution margin

## Context Gathering
Before starting, check:
- What financial and customer data is available (revenue by customer, marketing spend by channel, churn data by cohort)?
- How long has the business been operating, and is there sufficient data for reliable LTV calculations (at least 6-12 months)?
- What is the business model (subscription, transactional, marketplace, hybrid)?
- Are there existing unit economics calculations that need validation or updating?

## Core Rules

1. **Calculate fully-loaded CAC.** Include all sales and marketing costs: salaries, tools, ad spend, events, content creation, sales commissions, and overhead allocated to acquisition. Divide by new customers acquired. Do not cherry-pick costs that make CAC look better — investors will find the omissions.
2. **Calculate LTV accurately.** LTV = ARPU x Gross Margin x (1 / Monthly Churn Rate). Use actual churn data from observed cohorts, not projections. Segment LTV by acquisition channel and customer type because aggregate LTV masks enormous variation.
3. **Target LTV:CAC ratio of 3:1 or better.** Below 3:1, growth is not efficient and the business burns more cash with scale. Above 5:1, you may be underinvesting in growth and leaving market share on the table. The ratio should improve over time as you optimize both sides.
4. **Track CAC payback period.** How many months of gross margin revenue does it take to recover the CAC? Target under 12 months for SMB and under 18 months for enterprise. Long payback periods create cash flow strain that limits growth velocity.
5. **Segment everything.** Calculate unit economics by customer segment, acquisition channel, pricing tier, and geography. Averages hide the signal. Some segments may have excellent economics while others actively destroy value — you need to know which is which.
6. **Include gross margin in LTV calculations.** LTV based on revenue alone is misleading. If ARPU is $100/month but gross margin is 60%, the true marginal value per customer is $60/month. Failing to include margin inflates LTV and creates false confidence.
7. **Track expansion revenue and net revenue retention.** Existing customer expansion (upsells, cross-sells, seat additions) is often more profitable than new customer acquisition. Net Revenue Retention above 110% means the customer base grows even without new logos.
8. **Calculate contribution margin per customer.** Beyond LTV:CAC, calculate the contribution margin (revenue minus COGS minus allocated S&M costs) per customer at 12, 24, and 36 months. This shows when each customer becomes profitable.
9. **Model the impact of improvements.** Show how a 10% improvement in churn, a 10% increase in ARPU, or a 20% reduction in CAC each impact LTV:CAC. This reveals which lever has the most impact and where to focus optimization efforts.
10. **Benchmark against industry standards.** Compare your unit economics to published benchmarks for your industry and stage. A 2:1 LTV:CAC might be concerning in SaaS but acceptable in a marketplace with high frequency transactions.

## Output Format
Unit economics dashboard with fully-loaded CAC by channel, LTV by segment with underlying assumptions, LTV:CAC ratio with trend over time, CAC payback period, gross margin and contribution margin per customer, net revenue retention, expansion revenue breakdown, sensitivity analysis showing impact of key lever improvements, and benchmarking against industry standards.

## Examples

### Example 1: SaaS Unit Economics Analysis
**Prompt:** "Calculate and analyze unit economics for our HR software platform with 1,200 customers across three tiers."
The analysis would calculate fully-loaded CAC by channel (content marketing: $1,800, paid search: $3,200, outbound sales: $8,500), compute LTV by tier (Starter: $4,200, Growth: $18,000, Enterprise: $72,000), reveal that the paid search channel has a 1.5:1 LTV:CAC ratio (unprofitable) while content marketing is at 5.2:1, and recommend reallocating 40% of the paid search budget to content marketing and SEO.

## Advanced Techniques
- **Cohort-vintage analysis** — Calculate unit economics by signup month to identify whether later cohorts have better or worse economics, revealing whether product and GTM improvements are working
- **Channel attribution modeling** — Use multi-touch attribution to more accurately assign CAC across channels, especially for B2B where the buying journey spans multiple touchpoints
- **LTV curve fitting** — Plot actual revenue and churn data by month since acquisition and fit a curve to project LTV more accurately than the simple formula, especially for young businesses with limited data
- **Marginal economics analysis** — Calculate the unit economics of the next 100 customers (marginal) versus the average, to determine whether scaling will improve or degrade economics at the margin

## Common Mistakes
- Using blended averages that mask unprofitable segments, preventing you from making targeted improvements where they matter most
- Excluding costs from CAC to make the ratio look better, which misleads investors and leads to overinvestment in unprofitable channels
- Projecting LTV based on assumptions instead of actual retention data, creating artificially attractive unit economics that do not hold up under scrutiny
- Calculating LTV on revenue instead of gross margin, which inflates the ratio and hides margin problems
- Ignoring the time dimension — unit economics should be tracked as a trend over quarters, not just as a point-in-time snapshot
` },
  { id: 'startup-financial-model', name: 'Startup Financial Model', category: 'business', description: 'Build three-statement financial models for startups with revenue projections, burn rate analysis, and runway calculations.', tags: ['financial-model', 'startup', 'projections', 'fundraising'], downloads: 4680, badge: '', date: '2026-02-08', content: `---
name: Startup Financial Model
trigger: When asked to build a startup financial model or financial projections
version: 1.0.0
---

# Startup Financial Model

## Purpose
Build financial models that help startups plan their path to profitability, determine funding needs, and communicate their financial story to investors. The model should be a decision-making tool, not just a fundraising prop. A well-built financial model is a simulation engine that lets founders test "what if" scenarios, understand their burn rate trajectory, and make data-informed decisions about hiring, pricing, and fundraising timing.

## When to Trigger
- A startup is preparing for a fundraising round and needs financial projections for the pitch deck and data room
- A founder needs to determine how much capital to raise and how long the runway will last under different scenarios
- The company is planning its annual budget and needs a model that ties together revenue, expenses, and hiring
- A board meeting requires financial forecasts with scenario analysis and sensitivity tables

## Context Gathering
Before starting, check:
- What stage is the company (pre-revenue, early revenue, scaling), and what historical data exists?
- What is the business model (SaaS subscription, marketplace, transactional, usage-based)?
- What is the current team size, burn rate, and cash position?
- Who will use this model (internal planning, investor data room, board reporting)?

## Core Rules

1. **Model revenue bottom-up.** Start from leads x conversion rate x deal size x expansion revenue. Each assumption should be individually justifiable and adjustable. Bottom-up models are credible because every number can be traced to a specific input.
2. **Build three scenarios.** Conservative (50th percentile), base (planned), and optimistic (90th percentile). The conservative scenario should still reach key milestones, and investors will focus on it. Showing three scenarios demonstrates planning maturity.
3. **Model hiring plan explicitly.** Headcount is typically 60-80% of startup costs. Model each hire by role, start date, and fully-loaded cost (salary + benefits + equity + overhead at 1.25-1.4x base). Include ramp time — new hires are typically at 25% productivity month one, 50% month two, 75% month three.
4. **Show monthly cash flow and runway.** Calculate months of runway at current and projected burn rates. Flag the month when you hit minimum viable cash (typically 3-6 months runway). This is the single most important output for early-stage companies.
5. **Include a sensitivity analysis.** Show how runway and key metrics change with plus/minus 20% variation in top assumptions (conversion rate, churn, deal size, hiring pace). This reveals which assumptions matter most and where the model is most fragile.
6. **Separate fixed and variable costs.** Clearly distinguish between costs that scale with revenue (hosting, payment processing, customer support) and those that are fixed (office, base salaries, tools). This separation is essential for understanding operating leverage.
7. **Model cohort-based revenue.** For subscription businesses, model revenue by monthly signup cohort with retention curves and expansion rates. This is more accurate than applying a single churn rate to the entire customer base.
8. **Include a sources and uses table for each round.** Show exactly where the raised capital will go: product development (40%), sales and marketing (30%), G&A (15%), buffer (15%). This gives investors confidence that the capital will be deployed strategically.
9. **Build the model for auditability.** Use named ranges, color-coded cells (blue for inputs, black for calculations), and a dedicated assumptions sheet. Someone who did not build the model should be able to follow every calculation from input to output.
10. **Project monthly for Year 1-2, quarterly for Year 3, annually for Years 4-5.** This matches the decreasing confidence in projections over time. Monthly granularity is critical for near-term cash management; annual projections for long-term vision.

## Output Format
Financial model with a dedicated assumptions sheet, revenue build-up (by channel, cohort, or product), detailed expense model with hiring plan, monthly P&L statement, cash flow statement with runway analysis, balance sheet, sensitivity tables for key variables, scenario comparison (conservative/base/optimistic), and a sources and uses summary for the fundraising round.

## Examples

### Example 1: Series A SaaS Financial Model
**Prompt:** "Build a 3-year financial model for a Series A SaaS company raising $8M with $1.2M current ARR."
The model would build revenue from current 85 customers with 3% monthly expansion, project 15 new customers/month growing to 30/month post-hire, model a sales team scaling from 3 to 12 AEs over 18 months with 3-month ramp periods, show the base case reaching $5M ARR in 18 months and $12M in 36 months, calculate 26 months of runway at planned burn, and include sensitivity analysis showing that a 20% miss on new customer acquisition extends the path to $5M ARR by 5 months.

## Advanced Techniques
- **Driver-based modeling** — Identify the 5-8 key business drivers (new logos, expansion rate, churn, AE productivity, hiring pace) and build the entire model from these drivers, making scenario planning as simple as adjusting 5 numbers
- **Monte Carlo simulation** — Assign probability distributions to key assumptions and run 1,000 simulations to generate a probability distribution of outcomes, giving investors a more honest view of the range of possibilities
- **Unit economics integration** — Link the financial model directly to unit economics (CAC, LTV, payback) so that changes in the revenue model automatically update the unit economics and vice versa
- **Fundraising timing optimization** — Model different fundraising timing scenarios (raise now at $X, wait 6 months at $Y valuation) to determine the optimal timing that minimizes dilution while maintaining adequate runway

## Common Mistakes
- Modeling revenue top-down from market share percentages, which is not credible for early-stage companies and signals lazy analysis
- Forgetting to include hiring ramp time, which overstates near-term revenue capacity and understates the time to productivity
- Building models so complex that nobody can audit the assumptions, which undermines credibility and makes the model unusable for decision-making
- Ignoring the impact of annual billing versus monthly billing on cash flow, which can create a 30-40% variance in cash position
- Assuming linear growth when most startups experience step-function growth tied to hiring, product launches, or market events
` },
  { id: 'fundraising-strategy', name: 'Fundraising Strategy', category: 'business', description: 'Develop fundraising strategies with investor targeting, materials preparation, timeline planning, and negotiation approaches.', tags: ['fundraising', 'venture-capital', 'investors', 'startup'], downloads: 4210, badge: '', date: '2026-02-18', content: `---
name: Fundraising Strategy
trigger: When asked to plan a fundraising round or develop a fundraising strategy
version: 1.0.0
---

# Fundraising Strategy

## Purpose
Plan fundraising campaigns that efficiently raise the right amount of capital from the right investors at the right time. Fundraising is a project that should be managed as rigorously as any product launch. A well-executed raise minimizes time spent away from the business, reduces unnecessary dilution, and brings strategic capital partners who add value beyond money. Poor fundraising execution burns runway, distracts leadership, and can permanently damage the company's trajectory.

## When to Trigger
- A startup has 6+ months of runway and is planning its next funding round to fuel growth
- A company has hit milestones that make it ready for the next stage of funding (seed to A, A to B)
- The business needs capital to pursue a time-sensitive market opportunity before competitors
- A founder is fundraising for the first time and needs a structured approach to the process

## Context Gathering
Before starting, check:
- What stage is the company (pre-seed, seed, Series A, B, or later)?
- What is the current runway, burn rate, and key metrics (ARR, growth rate, retention)?
- What milestones need to be achieved before the round closes and what milestones will the capital fund?
- Does the founder have existing investor relationships, or is this a cold-start fundraise?

## Core Rules

1. **Determine how much to raise.** Calculate 18-24 months of runway at projected burn rate, plus a 20% buffer for delays and misses. Raise enough to hit specific milestones that will enable the next round at a higher valuation, creating a clear value creation narrative.
2. **Build a targeted investor list.** Research 60-80 investors who invest at your stage, in your industry, at your check size. Prioritize by fit: look at their portfolio for pattern-matching companies. Warm introductions convert at 5x the rate of cold outreach.
3. **Create a fundraising timeline.** Plan 4-6 months: Month 1 (materials prep and warm-up conversations), Month 2-3 (first meetings, build interest), Month 3-4 (term sheets, due diligence), Month 4-5 (closing and wiring). Do not let fundraising drag indefinitely.
4. **Prepare all materials upfront.** Pitch deck (12-15 slides), executive summary (2 pages), financial model, data room (cap table, contracts, metrics, legal docs), and customer reference list. Incomplete materials slow the process and signal disorganization.
5. **Create urgency through parallel processes.** Meet multiple investors simultaneously. Once you have one term sheet, others will move faster. Never negotiate with only one option — optionality is your strongest negotiation lever.
6. **Warm up investors before the formal raise.** Start building relationships with target investors 3-6 months before you plan to raise. Share monthly updates, ask for advice, and demonstrate progress. Investors fund trajectories, not snapshots.
7. **Designate a fundraising lead.** One person (usually the CEO) owns the fundraising process end-to-end. They manage the pipeline, track follow-ups, and make the ask. Split ownership creates confusion and signals weak leadership.
8. **Track the funnel like a sales pipeline.** Maintain a CRM or spreadsheet tracking each investor through stages: Intro, First Meeting, Partner Meeting, Due Diligence, Term Sheet, Closed. Monitor conversion rates between stages.
9. **Prepare for due diligence proactively.** Organize your data room before the first meeting: clean financial statements, cap table, customer contracts, IP ownership documentation, and employee agreements. Slow due diligence kills deals.
10. **Know your BATNA.** Best Alternative To Negotiated Agreement. Before entering term sheet negotiations, know your alternatives: can you extend runway, do you have other term sheets, could you become profitable without funding? Stronger BATNAs produce better terms.

## Output Format
Fundraising plan with capital needs analysis and use of proceeds, targeted investor list with fit scoring, timeline with milestones, materials checklist with preparation status, meeting tracking template, due diligence data room checklist, negotiation strategy with target terms, and a contingency plan if the raise takes longer than expected.

## Examples

### Example 1: Series A Fundraising Strategy
**Prompt:** "Plan a Series A fundraise for a B2B SaaS company with $1.5M ARR growing 15% month-over-month."
The strategy would target $10M at a $40-50M pre-money valuation, identify 70 Series A investors focused on B2B SaaS with relevant portfolio companies, plan a 5-month timeline starting with materials prep and 20 warm intro requests in month 1, set the milestone targets at $5M ARR within 18 months post-raise, prepare a data room with cohort retention data and unit economics, and create urgency by scheduling 15 first meetings in the same 2-week window.

## Advanced Techniques
- **Investor pattern matching** — Analyze each target investor's last 10 investments for stage, sector, check size, and co-investor patterns to predict likelihood of interest and customize your pitch angle
- **Social proof sequencing** — Start with 3-5 investors you are least interested in to refine your pitch, then approach your top choices when your narrative is sharpest and you have early momentum
- **Term sheet comparison framework** — Create a standardized matrix to compare term sheets across valuation, liquidation preferences, board seats, protective provisions, and pro-rata rights
- **Investor update strategy** — Send monthly updates to all investors in your pipeline (even those who have not committed yet) to demonstrate consistent execution and keep yourself top of mind

## Common Mistakes
- Starting fundraising when you have less than 3 months of runway, which signals desperation and weakens negotiating position
- Raising too much (excessive dilution and inflated expectations) or too little (running out before hitting milestones)
- Spending 100% of CEO time fundraising instead of running the business, which causes the metrics to deteriorate during the raise
- Approaching investors serially instead of in parallel, which eliminates competitive dynamics and drags out the timeline
- Failing to get warm introductions and relying on cold outreach, which has a conversion rate below 2% for institutional investors
` },
  { id: 'investor-pitch-creation', name: 'Investor Pitch Creation', category: 'business', description: 'Create compelling investor pitch decks that tell a clear story about the opportunity, team, and path to returns.', tags: ['pitch-deck', 'investor', 'fundraising', 'storytelling'], downloads: 6750, badge: 'popular', date: '2026-01-03', content: `---
name: Investor Pitch Creation
trigger: When asked to create a pitch deck or investor presentation
version: 1.0.0
---

# Investor Pitch Creation

## Purpose
Build pitch decks that make investors excited about the opportunity, confident in the team, and clear on the path to returns. A great pitch deck tells a story that is both emotionally compelling and logically rigorous. The deck is not the pitch itself — it is a visual companion that amplifies the narrative, provides evidence for claims, and gives investors a document to reference when discussing your company with their partners.

## When to Trigger
- A startup is actively fundraising and needs a pitch deck for investor meetings
- A founder is preparing for a demo day, pitch competition, or accelerator application
- An existing deck is getting poor investor responses and needs to be restructured for better conversion
- A company is raising an internal round from a corporate parent and needs to present the opportunity formally

## Context Gathering
Before starting, check:
- What stage is the company, and what type of investors is the deck targeting (angels, seed VCs, Series A+ institutional)?
- What traction metrics exist (revenue, users, growth rate, retention, notable customers)?
- What is the specific ask (amount, use of proceeds, timeline to next milestone)?
- Has the founder pitched before, and what feedback or objections have come up?

## Core Rules

1. **Follow the proven 12-slide structure.** Cover slide, Problem, Solution, Market size, Business model, Traction, Team, Competition, Go-to-market, Financials, The Ask, and Vision. This structure matches how investors evaluate opportunities and makes it easy for them to find what they need.
2. **Lead with traction.** If you have meaningful traction (revenue, users, growth rate), reference it early — ideally on the Problem or Solution slide. Traction overcomes most objections and immediately establishes credibility.
3. **Show, do not tell.** Use product screenshots, demo videos, customer logos, and growth charts. Every claim should be supported by visual evidence because investors are pattern-matching across hundreds of pitches and remember visuals.
4. **Make the Ask specific.** "We are raising $5M Series A to achieve $3M ARR in 18 months, which positions us for a $20M Series B." Specificity signals planning discipline and helps investors evaluate whether the milestones are realistic for the capital requested.
5. **Practice the narrative arc.** The deck should tell a story: here is a big problem, we have a unique solution, the market is huge, we have proof it works, we have the team to win, here is what we need from you. Each slide should naturally lead to the next.
6. **One message per slide.** Each slide should communicate exactly one key idea. If you find yourself explaining multiple concepts on one slide, split it. Investors glance at slides — they should grasp the point in 3 seconds.
7. **Make the competition slide honest.** Use a 2x2 positioning map with the two axes that matter most to customers. Place competitors accurately and show the white space you occupy. Investors will know if you are misrepresenting the landscape.
8. **Include social proof.** Customer logos, testimonials, advisor names, and partner brands build credibility. If you have marquee customers or advisors, feature them prominently. Social proof reduces perceived risk.
9. **Design for both live and async viewing.** The deck needs to work when you are presenting it (minimal text, visual) and when an investor reads it alone (enough context to understand without narration). Speaker notes bridge this gap.
10. **Close with an inspiring vision.** The final slide should paint the picture of the company at scale — not just the product, but the impact on the industry, the category you will define, or the future you are building. End on aspiration.

## Output Format
Pitch deck outline with slide-by-slide content (headline, sub-points, visual guidance), key metrics to highlight on each slide, design recommendations (layout, color, font), speaker notes for each slide, anticipated investor questions per slide with prepared answers, and a list of backup slides for the appendix.

## Examples

### Example 1: Series A SaaS Pitch Deck
**Prompt:** "Create a pitch deck for a Series A raise for an AI customer support platform with $2M ARR and 3x year-over-year growth."
The deck would open with the problem (customer support teams spending 60% of time on repetitive tickets), show the AI solution with a product demo screenshot, present the $18B market opportunity, highlight traction ($2M ARR, 150 customers, 3x YoY, 130% NRR), position against Zendesk and Intercom on the competition slide, present the team with relevant ML and SaaS experience, and close with a $12M Series A ask to reach $10M ARR in 24 months.

## Advanced Techniques
- **Story-first framework** — Write the verbal pitch narrative before designing any slides, then create slides that support the story rather than the other way around
- **Investor objection pre-emption** — Identify the top 5 objections investors will have and address them proactively within the deck flow rather than waiting for Q&A
- **Metrics-forward design** — Feature the most impressive metric on the first content slide as a large bold number, immediately establishing credibility before the narrative begins
- **Deck versioning by audience** — Maintain 2-3 versions: a 10-slide version for first meetings, a 15-slide version for partner meetings, and a 25-slide data room version with appendices for due diligence

## Common Mistakes
- Putting too much text on slides, which forces investors to read instead of listen and makes the deck ineffective for both live and async use
- Making claims without supporting data, which destroys credibility with experienced investors who have seen thousands of pitches
- Using an Ask slide that does not explain how the capital will be deployed, leaving investors unable to evaluate capital efficiency
- Spending too many slides on the product and not enough on the market, business model, and team — investors fund businesses, not features
- Designing the deck for your own aesthetic preferences rather than for clarity and quick comprehension by someone seeing it for the first time
` },
  { id: 'term-sheet-analysis', name: 'Term Sheet Analysis', category: 'business', description: 'Analyze venture capital term sheets to understand economic and control terms, and negotiate founder-friendly outcomes.', tags: ['term-sheet', 'venture-capital', 'negotiation', 'legal'], downloads: 3240, badge: '', date: '2026-03-05', content: `---
name: Term Sheet Analysis
trigger: When asked to review or analyze a term sheet
version: 1.0.0
---

# Term Sheet Analysis

## Purpose
Analyze term sheets to understand the economic and control implications of each clause. Founders who understand term sheets negotiate better outcomes and avoid provisions that can harm them in future rounds. Term sheet provisions compound across rounds — an unfavorable clause accepted in a seed round can dramatically reduce founder outcomes by Series B. This skill helps founders approach negotiations as informed partners rather than passive recipients.

## When to Trigger
- A founder has received a term sheet from an investor and needs to understand the implications before responding
- Multiple term sheets have been received and the founder needs a framework for comparing them beyond headline valuation
- A startup advisor or board member is helping a founder navigate their first institutional fundraise
- A founder is about to enter term sheet negotiations and needs to prepare their priorities and walk-away terms

## Context Gathering
Before starting, check:
- What is the current cap table (founders, employees, existing investors, option pool)?
- What type of round is this (seed, Series A, B, or later), and what are the standard terms for this stage?
- Are there multiple competing term sheets, or is this the only offer?
- Does the founder have experienced legal counsel reviewing the term sheet?

## Core Rules

1. **Focus on the economics.** Analyze pre-money valuation, investment amount, option pool size, liquidation preference (1x non-participating is standard), and anti-dilution protection (broad-based weighted average is founder-friendly). These economic terms determine the actual dollar distribution at exit.
2. **Scrutinize control provisions.** Evaluate board composition, protective provisions (veto rights), drag-along rights, information rights, and founder vesting. More investor control means less founder flexibility, and these provisions persist across all future rounds.
3. **Model the cap table post-investment.** Calculate founder dilution, option pool dilution, and investor ownership percentages. Model how these change in future rounds at various valuations to understand the long-term dilution trajectory, not just the current round.
4. **Compare to market standards.** Use NVCA model term sheet terms as a benchmark. Flag any terms that are significantly more investor-friendly than market standard and prepare negotiation talking points for each departure.
5. **Evaluate the full package.** Consider the investor's brand, value-add, follow-on capacity, and board member quality alongside economic terms. A slightly worse valuation from a top-tier investor with strong portfolio support can be the better deal over a 7-10 year horizon.
6. **Model the liquidation waterfall.** Calculate what each stakeholder receives at exit values of $0, $10M, $25M, $50M, $100M, $250M, and $500M. Participating preferred and multiple liquidation preferences can dramatically reduce founder payouts at moderate exits.
7. **Understand the option pool shuffle.** If the term sheet requires a new option pool created from the pre-money, the effective valuation is lower than the headline number. Calculate the "effective pre-money" after the option pool increase.
8. **Evaluate protective provisions carefully.** List every action that requires investor consent (raising debt, selling the company, changing the charter, issuing new equity). Understand which protections are standard (preventing dilution) and which are overreaching (vetoing operational decisions).
9. **Assess pay-to-play provisions.** These require existing investors to participate in future rounds or risk losing their preferred status. Pay-to-play can protect founders by preventing investors from blocking future rounds while maintaining their preferences.
10. **Consider the downstream effects.** Every term set in this round becomes the baseline for the next round. Participating preferred in Series A will be expected in Series B. Board seats given now cannot easily be taken back. Negotiate for the long term.

## Output Format
Term sheet analysis with clause-by-clause review (economic terms and control terms separately), cap table modeling pre and post-investment, liquidation waterfall at multiple exit values, comparison to NVCA market standards, red flags with severity rating, negotiation priority list (must-have, nice-to-have, acceptable), and a summary recommendation.

## Examples

### Example 1: Series A Term Sheet Review
**Prompt:** "Analyze this Series A term sheet offering $6M at $18M pre-money with 1x participating preferred and a 20% option pool increase."
The analysis would calculate the effective pre-money at $14.4M after the option pool shuffle, model the cap table showing founders dropping from 72% to 48% ownership, run a liquidation waterfall showing that the participating preferred reduces founder proceeds by $2.8M at a $50M exit versus standard 1x non-participating, flag the participating preferred as above market standard for Series A, and recommend negotiating to 1x non-participating with a 3x participation cap as a compromise.

## Advanced Techniques
- **Multi-round modeling** — Project the cap table through Series A, B, and C at assumed valuations and round sizes to show founders their ownership trajectory and when they might lose majority control
- **Term sheet comparison matrix** — When holding multiple term sheets, create a standardized matrix scoring each on valuation, liquidation preference, board control, protective provisions, and investor value-add
- **Founder-friendly term index** — Score each provision from 1 (very investor-friendly) to 5 (very founder-friendly) against NVCA benchmarks to create an aggregate term sheet friendliness score
- **Negotiation simulation** — Role-play the negotiation with the founder, practicing responses to common investor pushback like "these are our standard terms" or "we never change our liquidation preference"

## Common Mistakes
- Optimizing solely for the highest valuation without considering other terms that can matter more at exit
- Agreeing to participating preferred or full-ratchet anti-dilution without understanding that these can reduce founder proceeds by millions at moderate exit values
- Negotiating term sheets without legal counsel experienced in venture deals, which leads to accepting non-standard provisions
- Focusing only on the current round without modeling how terms compound across future rounds and dilution events
- Accepting broad protective provisions that effectively give investors veto power over operational decisions
` },
  { id: 'cap-table-management', name: 'Cap Table Management', category: 'business', description: 'Build and maintain accurate cap tables that track equity ownership, option pools, and dilution across funding rounds.', tags: ['cap-table', 'equity', 'dilution', 'ownership'], downloads: 3580, badge: '', date: '2026-03-12', content: `---
name: Cap Table Management
trigger: When asked to create or manage a cap table
version: 1.0.0
---

# Cap Table Management

## Purpose
Maintain accurate cap tables that reflect the true equity ownership of a company at any point in time. A clean cap table is essential for fundraising, M&A, and employee equity transactions. Cap table errors discovered during due diligence can delay or kill deals, and employees making life decisions based on equity value deserve accurate information. Cap table management is a foundational governance responsibility that compounds in complexity with every transaction.

## When to Trigger
- A company is being founded and needs to set up the initial cap table with founder equity splits
- A funding round is being planned and the team needs to model dilution and post-money ownership
- Employee equity grants need to be issued and tracked with proper vesting schedules
- Due diligence for fundraising or M&A requires a clean, reconciled cap table with supporting documentation

## Context Gathering
Before starting, check:
- How many equity transactions have occurred (stock issuances, option grants, convertible instruments, secondary sales)?
- Is the current cap table maintained in a spreadsheet, dedicated software, or legal documents only?
- Are there outstanding convertible instruments (SAFEs, notes) that need conversion modeling?
- What is the next anticipated equity event (fundraise, option grants, secondary sale)?

## Core Rules

1. **Track every equity issuance.** Record all common stock, preferred stock, options, warrants, SAFEs, and convertible notes with grant dates, vesting schedules, exercise prices, and conversion terms. Missing even one instrument creates discrepancies that compound.
2. **Model dilution scenarios.** For each potential funding round, model the impact on existing shareholders. Show fully-diluted ownership including all outstanding options and convertible instruments so that every stakeholder understands their actual economic position.
3. **Maintain a clean option pool.** Track the total option pool, granted options, vested options, exercised options, cancelled options, and available pool. Monitor available pool to ensure you can make planned grants without needing board approval to expand the pool.
4. **Reconcile quarterly.** Cross-reference the cap table with legal documents (stock purchase agreements, option grant notices, board resolutions) quarterly. Discrepancies compound over time and become exponentially harder to resolve.
5. **Keep waterfall analysis current.** Model liquidation waterfalls at various exit values to show what each stakeholder receives. Liquidation preferences, participation rights, and conversion optionality can dramatically change payout distribution at different price points.
6. **Track vesting schedules precisely.** For every grant, record the vesting start date, cliff date, vesting schedule (typically 4 years with 1-year cliff), and acceleration provisions. Calculate vested vs. unvested shares monthly for each holder.
7. **Model SAFE and note conversion.** For each outstanding convertible instrument, calculate the conversion price under various round scenarios (at cap, at discount, or at MFN). Include these converted shares in the fully-diluted view.
8. **Maintain a transaction ledger.** Keep a chronological log of every equity event: founding shares, option grants, exercises, cancellations, transfers, repurchases, and conversions. This audit trail is essential for due diligence.
9. **Include 409A valuation history.** Track the fair market value of common stock over time as determined by 409A valuations. This affects option exercise prices and tax implications for employees.
10. **Prepare for fundraising at all times.** The cap table should always be ready for investor review within 24 hours. This means keeping it current, reconciled, and accompanied by supporting legal documentation.

## Output Format
Cap table document with shareholder register (names, share classes, amounts, dates), fully-diluted ownership table with percentage breakdowns, option pool summary (total, granted, vested, exercised, available), convertible instrument summary with conversion modeling, liquidation waterfall at 5+ exit values, scenario modeling for the next funding round, and a reconciliation status report.

## Examples

### Example 1: Pre-Series A Cap Table Preparation
**Prompt:** "Clean up and model our cap table before Series A conversations. We have 2 founders, 8 option holders, 3 SAFEs, and 1 convertible note."
The analysis would reconcile all equity instruments with legal documents, model SAFE conversions at various pre-money valuations ($15M, $20M, $25M), show fully-diluted ownership including option pool expansion, calculate that the convertible note's 20% discount creates significantly more dilution than the SAFEs at a $20M pre-money, and present the waterfall showing founder ownership dropping from 74% to 52% post-round with a recommended option pool reserve of 12%.

## Advanced Techniques
- **Pro-forma cap table modeling** — Maintain a live pro-forma version of the cap table that models the expected next round, showing investors and the board the anticipated post-money ownership before negotiations begin
- **Secondary sale modeling** — Model the impact of founder or employee secondary sales on the cap table, including right of first refusal obligations and any transfer restrictions
- **Tax-optimized grant timing** — Coordinate option grants with 409A valuation timing to minimize exercise price for new employees while maintaining tax compliance
- **Equity compensation benchmarking** — Build a grant schedule framework that maps equity grant sizes to role levels and seniority, ensuring consistent and defensible equity allocation

## Common Mistakes
- Using spreadsheets for complex cap tables beyond seed stage, which leads to formula errors and version control issues that are discovered during due diligence
- Forgetting to include convertible instruments in fully-diluted calculations, which gives a falsely optimistic view of existing shareholder ownership
- Issuing equity without proper board approval and legal documentation, creating legal exposure and cleanup costs
- Failing to update the cap table after every transaction, allowing discrepancies to accumulate until they become expensive to reconcile
- Not modeling the option pool shuffle when evaluating term sheets, which hides the true dilution impact of new rounds
` },
  { id: 'board-meeting-prep-biz', name: 'Board Meeting Preparation (Business)', category: 'business', description: 'Prepare and run productive board meetings with strategic agendas, pre-reads, and governance best practices.', tags: ['board', 'governance', 'strategy', 'meetings'], downloads: 3120, badge: '', date: '2026-03-18', content: `---
name: Board Meeting Preparation (Business)
trigger: When asked to prepare for a board meeting from a business strategy perspective
version: 1.0.0
---

# Board Meeting Preparation (Business)

## Purpose
Prepare board meetings that maximize strategic value by focusing directors' time on the decisions and discussions that matter most. A productive board meeting requires 80% preparation and 20% facilitation. Board time is the most expensive meeting time in any company, and every minute spent on status updates that could be in a pre-read is a minute not spent on the strategic guidance that boards are uniquely positioned to provide.

## When to Trigger
- A quarterly board meeting is approaching and the CEO needs to prepare materials and agenda
- A special board session is needed for a major decision (fundraising, acquisition, leadership change)
- A new board member is joining and the team needs to establish meeting cadence and expectations
- Board meetings have been unproductive and the format needs restructuring

## Context Gathering
Before starting, check:
- What decisions need board input or approval at this meeting?
- What has changed since the last board meeting (metrics, competitive landscape, team, strategy)?
- Are there any sensitive topics (missed targets, leadership changes, cash concerns) that require pre-meeting conversations?
- What feedback did board members give about the format and content of previous meetings?

## Core Rules

1. **Categorize agenda items by type.** Separate governance items (approvals, compliance), performance review (metrics, results), and strategic discussion (decisions, debates). Allocate 60%+ of meeting time to strategic discussion because that is where board members add the most value.
2. **Pre-read with a CEO letter.** Write a candid 2-page letter covering top wins, biggest challenges, what keeps you up at night, and specific areas where you want board input. Send the pre-read 3-5 days before the meeting so board members arrive prepared.
3. **Present strategic topics as decisions.** Frame each discussion as "We recommend X. Here is our analysis. We want your input on A, B, and C." Open-ended topics like "let's discuss strategy" waste board time because they lack structure.
4. **Prepare answers to anticipated questions.** List the 10 toughest questions a board member could ask and prepare data-backed responses. Have backup slides in the appendix. Being caught unprepared erodes board confidence.
5. **Close with clear decisions and action items.** End each meeting with a verbal summary of decisions made, action items assigned with owners and deadlines, and the date of the next meeting. Send written minutes within 48 hours.
6. **Manage the clock actively.** Assign time blocks to each agenda item and appoint a timekeeper. Board meetings that run over signal poor planning, and rushed strategic discussions at the end of long meetings produce poor decisions.
7. **Pre-wire sensitive topics.** If there is bad news or a controversial topic, call each board member individually before the meeting to brief them. No board member should be surprised in a group setting — surprises create defensiveness instead of constructive input.
8. **Include a metrics dashboard.** Provide a standardized metrics page that tracks the same 10-15 KPIs every quarter with color-coded performance against targets. Consistency in format allows board members to spot trends quickly.
9. **Create space for executive session.** Reserve 15-20 minutes at the end for a board-only session without management present. This is standard governance practice and gives board members space to discuss sensitive topics.
10. **Gather and act on feedback.** After each meeting, send a brief survey asking board members what was most valuable, what could be improved, and what topics they want to discuss next time. Implement the feedback visibly.

## Output Format
Board meeting preparation package with structured agenda (timed), CEO letter (2 pages), metrics dashboard, strategic discussion framing documents (for each topic), anticipated questions with prepared answers, backup slides in appendix, action item tracker from previous meeting, and post-meeting feedback survey template.

## Examples

### Example 1: Quarterly Board Meeting Preparation
**Prompt:** "Prepare materials for our Q2 board meeting. We missed our revenue target by 15% but have strong product-market fit signals."
The preparation would include a pre-meeting call to each board member flagging the revenue miss and framing it within the broader PMF context, a CEO letter leading with the PMF evidence (Sean Ellis score improvement from 32% to 44%) before addressing the revenue miss with root cause analysis, a strategic discussion framed as "Should we invest in PMF acceleration or sales capacity?" with data supporting both options, and a metrics dashboard showing the revenue miss alongside improving retention and NPS.

## Advanced Techniques
- **Board member expertise mapping** — Track each board member's specific domain expertise and tailor strategic discussion topics to leverage their strongest areas of knowledge
- **Rolling strategic agenda** — Maintain a year-long strategic agenda that maps key decisions to specific quarters, ensuring that major topics get adequate discussion time rather than being rushed
- **Board portal management** — Use a dedicated board portal (Carta, BoardEffect) to distribute materials, track action items, and maintain a document repository that board members can reference between meetings
- **Consent agenda optimization** — Bundle routine governance items into a consent agenda that is approved in a single vote, freeing maximum time for strategic discussion

## Common Mistakes
- Surprising board members with new or negative information in the meeting, which triggers defensive reactions instead of constructive input
- Spending the majority of time on operational updates that should be in the pre-read, leaving no time for the strategic discussions that matter
- Leaving the meeting without clarity on decisions and next steps, which means the same topics resurface in the next meeting
- Sending pre-read materials the night before the meeting, which means board members arrive unprepared and the meeting becomes a read-along
- Treating the board meeting as a one-way presentation rather than a collaborative working session that leverages the board's collective experience
` },
  { id: 'strategic-planning', name: 'Strategic Planning', category: 'business', description: 'Facilitate strategic planning processes that produce clear vision, priorities, resource allocation, and measurable outcomes.', tags: ['strategy', 'planning', 'vision', 'priorities'], downloads: 5470, badge: 'official', date: '2026-01-10', content: `---
name: Strategic Planning
trigger: When asked to facilitate strategic planning or create a strategic plan
version: 1.0.0
---

# Strategic Planning

## Purpose
Facilitate strategic planning that produces a clear set of priorities, resource allocation decisions, and measurable objectives. Good strategic planning tells the organization what to say yes to and, more importantly, what to say no to. Strategy is not about choosing what to do — it is about choosing what not to do, and the discipline of making those trade-offs explicitly is what separates companies that execute from those that drift.

## When to Trigger
- An organization is entering its annual planning cycle and needs to set direction for the coming year
- A company has experienced a significant change (new leadership, market shift, competitive threat) and needs to reset strategy
- Growth has stalled and leadership suspects the issue is strategic direction rather than execution capacity
- A new CEO or division leader needs to establish their strategic agenda within the first 90 days

## Context Gathering
Before starting, check:
- What is the current strategic plan (if any), and how well has it been executed?
- What market, competitive, and internal data is available to inform the strategic assessment?
- Who are the key stakeholders who need to be involved in or aligned on the plan?
- What is the planning timeline and when do resource allocation decisions need to be finalized?

## Core Rules

1. **Start with strategic assessment.** Before planning the future, honestly assess the current state: market position, competitive dynamics, organizational capabilities, and financial health. A plan built on a dishonest assessment will fail regardless of how well it is executed.
2. **Define a 3-year vision and annual priorities.** Set a compelling 3-year destination, then work backward to define 3-5 annual strategic priorities that build toward it. The vision provides direction; the priorities provide focus.
3. **Make resource allocation explicit.** Each priority should have a specific investment commitment: budget, headcount, and leadership attention. Priorities without resources are just wishes, and resource allocation is the truest expression of strategy.
4. **Define success metrics for each priority.** Each strategic priority needs 2-3 measurable outcomes and a quarterly review cadence. If you cannot measure it, you cannot manage it, and unmeasured priorities quietly die.
5. **Include a strategic calendar.** Map out when decisions need to be made, when reviews happen, and when plans get updated. Strategy is a continuous process, not an annual event, and the calendar creates the accountability rhythm.
6. **Force trade-off decisions.** For every priority added, explicitly state what will receive less investment or attention. A strategy that tries to do everything prioritizes nothing and guarantees mediocre execution across the board.
7. **Cascade the strategy to every team.** Each team should be able to articulate how their work connects to the company strategy. If a team cannot draw a clear line from their goals to a strategic priority, either the cascade failed or their work is misaligned.
8. **Include a "stop doing" list.** Identify 3-5 activities, products, or initiatives that will be deprioritized or discontinued to free up resources for the strategic priorities. Stopping things is harder than starting them but equally important.
9. **Stress-test with scenario planning.** Ask "What would change our strategy?" and develop 2-3 scenarios (competitive disruption, market downturn, regulatory change). Ensure the plan is robust or has contingency provisions for each scenario.
10. **Communicate relentlessly.** The strategic plan should be communicated to every employee in language they can understand and act on. If employees cannot articulate the top 3 priorities, the communication failed.

## Output Format
Strategic plan document with 3-year vision statement, strategic assessment summary (SWOT or equivalent), 3-5 annual strategic priorities with specific resource commitments (budget, headcount, leadership sponsors), success metrics with quarterly targets, strategic calendar with review cadence, "stop doing" list, scenario stress-test results, and a communication plan for rolling out the strategy organization-wide.

## Examples

### Example 1: Mid-Market SaaS Strategic Plan
**Prompt:** "Facilitate the annual strategic planning process for a 200-person SaaS company that has plateaued at $30M ARR."
The plan would start with a strategic assessment revealing that churn in the SMB segment is masking growth in mid-market, define a 3-year vision of becoming the category leader in mid-market, set 4 annual priorities (move upmarket with enterprise features, reduce SMB churn through automation, build a partner channel, and hire a VP of Sales), allocate 60% of new engineering capacity to enterprise features, stop investing in three SMB-only features, and establish monthly strategy reviews with the leadership team.

## Advanced Techniques
- **Strategy on a page** — Distill the full strategic plan into a single page that any employee can reference, containing the vision, 3-5 priorities, key metrics, and the "not doing" list
- **Red team exercise** — Assign a team to argue against the proposed strategy using competitor intelligence and market data, stress-testing the plan before it is finalized
- **Resource allocation matrix** — Create a matrix showing how each strategic priority maps to budget, headcount, and leadership time across quarters, making invisible trade-offs visible
- **Strategy execution scorecard** — Build a monthly scorecard that tracks leading and lagging indicators for each priority, creating early warning signals when execution drifts from plan

## Common Mistakes
- Setting more than 5 strategic priorities, which spreads resources too thin and guarantees mediocre execution on everything
- Creating a strategic plan that sits in a drawer until next year, because strategy without regular review and adaptation is fiction
- Planning without input from frontline teams who understand market reality, resulting in a plan that is strategically coherent but operationally unrealistic
- Confusing operational improvements with strategic priorities — "improve our NPS" is operational; "become the most trusted brand in our category" is strategic
- Skipping the assessment phase and jumping straight to goal-setting, which builds plans on assumptions rather than evidence
` },
  { id: 'quarterly-planning', name: 'Quarterly Planning', category: 'business', description: 'Run effective quarterly planning cycles that translate annual strategy into 13-week execution sprints with clear deliverables.', tags: ['quarterly', 'planning', 'okr', 'execution'], downloads: 4890, badge: '', date: '2026-02-01', content: `---
name: Quarterly Planning
trigger: When asked to plan a quarterly cycle or translate strategy into execution
version: 1.0.0
---

# Quarterly Planning

## Purpose
Translate annual strategy into concrete 13-week execution plans with specific deliverables, owners, and milestones. Quarterly planning is where strategy meets reality — it bridges the gap between aspirational annual goals and the daily work that teams actually do. Effective quarterly planning creates accountability, surfaces resource conflicts before they become crises, and establishes a regular rhythm of commitment and review.

## When to Trigger
- The quarter is ending and the team needs to plan the next 13-week cycle
- A new annual plan has been approved and needs to be broken down into the first quarterly execution plan
- Mid-quarter, when a significant change (reorg, market shift, leadership change) requires replanning
- A team is struggling with execution and needs to reset their quarterly commitments

## Context Gathering
Before starting, check:
- How did the previous quarter perform against its objectives, and what lessons emerged?
- What are the annual strategic priorities that this quarter needs to advance?
- What is the available team capacity (accounting for planned PTO, holidays, and ongoing operational work)?
- What cross-team dependencies exist that need resolution during planning?

## Core Rules

1. **Review last quarter before planning next.** Spend the first session assessing what was achieved, what was not, and why. Carry forward incomplete work only if it is still the highest priority — not out of inertia or guilt.
2. **Set 3-5 quarterly objectives per team.** Each objective should be achievable in 13 weeks, have measurable key results, and trace directly to an annual strategic priority. If an objective does not connect to the strategy, question why it is consuming resources.
3. **Identify cross-team dependencies upfront.** Map which objectives depend on other teams' work. Resolve conflicts during planning, not during execution when they become blockers that delay multiple teams simultaneously.
4. **Build in buffer.** Reserve 20% of team capacity for unplanned work, bugs, and operational needs. Plans that assume 100% utilization always fail because real work includes interrupts, context switching, and unexpected issues.
5. **Set check-in cadence.** Monthly objective reviews and weekly key result check-ins. Mid-quarter course corrections are expected and healthy — they are a sign of adaptability, not failure.
6. **Assign clear ownership.** Every objective and key result needs a single named owner, not a team or committee. Shared ownership means no ownership, and unowned objectives silently drift.
7. **Define "done" precisely.** Each key result should have an unambiguous definition of completion. "Improve onboarding" is not a key result. "Reduce time-to-first-value from 14 days to 5 days for new enterprise customers" is.
8. **Sequence work within the quarter.** Not all objectives need to start on day one. Identify which should start immediately (dependencies for others), which start mid-quarter (after prerequisites), and which are back-loaded (need early work to inform approach).
9. **Include an operational excellence objective.** At least one objective per team should focus on reducing tech debt, improving processes, or building team capabilities. All-feature quarters create future productivity debt.
10. **Publish the plan to the organization.** Every team's quarterly objectives should be visible to every other team. Transparency creates accountability and helps adjacent teams identify collaboration opportunities.

## Output Format
Quarterly plan document with last-quarter retrospective summary, objectives by team (3-5 each) with measurable key results, dependency map showing cross-team commitments, capacity allocation breakdown (planned work, buffer, operational), weekly and monthly check-in schedule, and a risk register for the highest-uncertainty objectives.

## Examples

### Example 1: Engineering Team Quarterly Plan
**Prompt:** "Plan Q3 for our engineering team of 24 engineers across 4 squads, supporting a goal to reduce churn by improving product reliability."
The plan would set 4 objectives: reduce P1 incidents from 8/month to 2/month (infrastructure squad), launch real-time sync feature completing the reliability epic (product squad A), reduce API latency p95 from 800ms to 200ms (platform squad), and migrate 60% of customers to the new architecture (product squad B). Dependencies between platform and product squads would be mapped, 20% buffer reserved for on-call and support escalations, and weekly squad standups plus monthly all-engineering reviews would be established.

## Advanced Techniques
- **Objective pre-mortems** — For each objective, ask "If we fail to hit this in 13 weeks, what was the most likely cause?" and add mitigation for the top risk to the plan
- **Velocity-based planning** — Use the team's average output from the last 3 quarters (story points, projects completed) as the capacity baseline instead of theoretical capacity
- **Rolling quarterly planning** — Maintain a two-quarter lookahead so that Q4 planning starts during Q3, reducing the end-of-quarter planning crunch
- **Progress visualization** — Create a weekly burndown or progress tracker for each key result that makes current status visible to the entire organization without requiring status meetings

## Common Mistakes
- Over-committing by planning for 100% of available capacity, which guarantees missed objectives and team burnout
- Setting objectives disconnected from the annual strategy, creating busy work that feels productive but does not advance strategic goals
- Treating quarterly planning as a one-day event instead of a week-long process that includes retrospective, capacity analysis, dependency resolution, and team alignment
- Carrying forward failed objectives without analyzing why they failed, repeating the same planning errors quarter after quarter
- Failing to build in buffer for unplanned work, which means every surprise derails planned objectives
` },
  { id: 'annual-planning', name: 'Annual Planning', category: 'business', description: 'Execute comprehensive annual planning that aligns budget, headcount, goals, and key initiatives across the organization.', tags: ['annual', 'planning', 'budget', 'organization'], downloads: 4320, badge: '', date: '2026-01-20', content: `---
name: Annual Planning
trigger: When asked to facilitate annual planning or create an annual plan
version: 1.0.0
---

# Annual Planning

## Purpose
Run annual planning processes that align the entire organization on priorities, budgets, and success metrics for the coming year. Good annual planning takes 6-8 weeks and involves every function. It is the organizational equivalent of setting the compass heading — get it right and every team rows in the same direction; get it wrong and you waste a year of effort. Annual planning integrates strategic ambition with operational reality through disciplined resource allocation.

## When to Trigger
- The fiscal year end is approaching and the organization needs to plan the next year (typically starts 8-10 weeks before year end)
- A significant strategic shift requires replanning the current year mid-cycle
- A new CEO or division leader needs to establish their first annual plan and budget
- The company is entering a new growth phase (post-PMF, post-fundraise) and needs a more structured planning process

## Context Gathering
Before starting, check:
- What is the current year's performance against plan (revenue, expenses, headcount, key initiatives)?
- What is the strategic direction from the board and leadership team?
- What is the resource envelope (expected revenue, funding, budget constraints)?
- What is the planning timeline, and who needs to be involved at each stage?

## Core Rules

1. **Start with top-down direction, finish with bottom-up plans.** Leadership sets the strategic priorities and resource envelope. Teams propose how they will deliver within those constraints. This blend ensures alignment with strategy while leveraging frontline expertise.
2. **Integrate financial and operational planning.** The annual plan should include revenue targets, expense budget by department, headcount plan, key initiatives, and OKRs — all connected so that changing one element shows the ripple effects across others.
3. **Force trade-off decisions.** Require teams to present a prioritized list of initiatives with resource requirements. When total requests exceed the budget (they always do), use a structured prioritization framework that makes trade-offs explicit and transparent.
4. **Plan for what you will stop doing.** For every new initiative added, identify what gets deprioritized or eliminated. Growing the to-do list without pruning guarantees poor execution because capacity is finite even if ambition is not.
5. **Communicate the plan broadly.** After approval, share the plan with the entire organization in an all-hands format. Every employee should understand the top 3-5 priorities and how their work connects. Repeat the communication at least quarterly.
6. **Build the headcount plan role by role.** Do not plan headcount as department-level numbers. Specify each planned hire by role, level, start month, and the initiative they support. This creates accountability and enables precise capacity planning.
7. **Include contingency scenarios.** Build the plan with base, upside, and downside revenue scenarios and define which initiatives get funded or cut under each. This prevents crisis-mode decision-making when results deviate from plan.
8. **Align incentives with the plan.** Ensure that team and individual performance goals, bonuses, and equity vesting are aligned with the annual plan priorities. Misaligned incentives guarantee that the plan will be ignored in practice.
9. **Establish a mid-year checkpoint.** Schedule a formal mid-year review where the plan is assessed against actuals and adjustments are made. Plans that are not reviewed become fiction by month six.
10. **Zero-base at least one major budget area.** Rather than incrementing every line item by a percentage, require at least one department to justify their budget from zero each year. This prevents cost creep and forces fresh thinking about resource allocation.

## Output Format
Annual plan document with strategic priorities (3-5), revenue and expense budget by department, detailed headcount plan (role by role with start months), initiative roadmap with quarterly milestones, company and team OKRs, contingency scenarios (base/upside/downside), mid-year review schedule, communication plan, and a single-page summary for all-hands presentation.

## Examples

### Example 1: Series B SaaS Annual Plan
**Prompt:** "Run the annual planning process for a 150-person Series B SaaS company targeting 2.5x revenue growth."
The plan would set 4 strategic priorities (land enterprise accounts, expand in EMEA, launch platform integrations, achieve SOC 2 compliance), build a headcount plan adding 65 people across sales (20), engineering (25), customer success (10), and G&A (10) with staggered start dates, create a $45M expense budget with $12M in variable sales costs, define contingency scenarios showing which 15 hires are deferred if revenue hits only 80% of plan, and schedule a mid-year off-site for plan reassessment.

## Advanced Techniques
- **Investment portfolio approach** — Categorize all initiatives as "core" (must-do for current business), "growth" (fund new opportunities), and "efficiency" (improve operations) and set target allocation percentages for each category
- **Bottom-up revenue build** — Construct the revenue plan from individual AE quotas, pipeline assumptions, and expansion targets by customer segment rather than top-down percentage growth
- **Capacity model integration** — Build an engineering capacity model that converts headcount and velocity into deliverable projects, creating a reality check on whether the initiative roadmap fits within engineering capacity
- **Cross-functional dependency mapping** — Before finalizing the plan, create a visual map showing which initiatives depend on which teams and identify the teams that are bottlenecks for the most critical initiatives

## Common Mistakes
- Running annual planning in a silo without cross-functional input, producing plans that are internally inconsistent
- Budgeting by incrementing last year's numbers instead of zero-basing, which embeds past inefficiencies into future spending
- Finishing the plan and never referring to it again during the year, making the 6-week planning process a complete waste
- Planning headcount without specifying roles and timing, which leads to generic hiring that does not support specific initiatives
- Setting revenue targets without building a credible bottoms-up model showing how they will be achieved through specific sales capacity, pipeline, and conversion rates
` },
  { id: 'goal-setting-okr-v2mom', name: 'Goal Setting (OKR & V2MOM)', category: 'business', description: 'Set effective organizational goals using OKR and V2MOM frameworks with proper alignment, measurement, and cadence.', tags: ['okr', 'v2mom', 'goals', 'alignment'], downloads: 5130, badge: '', date: '2026-02-10', content: `---
name: Goal Setting (OKR & V2MOM)
trigger: When asked to set organizational goals or implement OKRs or V2MOM
version: 1.0.0
---

# Goal Setting (OKR & V2MOM)

## Purpose
Implement goal-setting frameworks that create organizational alignment, enable decentralized decision-making, and measure what matters. Whether using OKRs or V2MOM, the principles of good goal setting are universal. A well-implemented goal framework transforms strategy from a document into daily behavior, ensuring that every team's work contributes to the company's most important outcomes. The framework creates a shared language for priorities and trade-offs.

## When to Trigger
- An organization is adopting OKRs or V2MOM for the first time and needs to set up the framework correctly
- A quarterly or annual planning cycle requires translating strategy into measurable goals
- The existing goal-setting process is not driving alignment or results and needs to be restructured
- A team lead needs to cascade company-level objectives into team-level goals with clear ownership

## Context Gathering
Before starting, check:
- What goal-setting frameworks (if any) has the organization used before, and what worked or did not work?
- What are the company-level strategic priorities that goals need to support?
- How large is the organization, and how many levels of goal cascade are needed?
- What tools and processes are in place for tracking and reviewing goals?

## Core Rules

1. **Limit objectives to 3-5.** For OKRs: 3-5 Objectives with 2-4 Key Results each. For V2MOM: 1 Vision, 3-5 Values, 3-5 Methods, up to 5 Obstacles, and clear Measures. Less is more for focus, and too many goals means no goals.
2. **Make key results measurable.** "Improve customer satisfaction" is an objective. "Increase NPS from 32 to 45" is a key result. Every key result must have a number, a current baseline, and a target. Without these, progress cannot be tracked or scored.
3. **Align vertically and horizontally.** Company OKRs cascade to team OKRs, and team OKRs should visibly support company OKRs. Cross-team dependencies should be explicit in the goal structure so that alignment issues surface during planning, not execution.
4. **Score and learn quarterly.** Score key results on a 0.0-1.0 scale. Average scores of 0.6-0.7 indicate healthy stretch goals. Consistently scoring 1.0 means goals are too easy; consistently scoring below 0.4 means they are unrealistic.
5. **Separate goals from performance evaluation.** OKRs should encourage ambitious goal-setting. If missing an OKR hurts someone's performance review, they will sandbag goals to protect themselves, defeating the purpose of the framework.
6. **Write objectives that inspire.** Objectives should be qualitative and motivating: "Become the most trusted platform for small business owners." Key results provide the quantitative proof. The combination of inspiration and measurement drives both ambition and accountability.
7. **Include leading indicators in key results.** Lagging indicators (revenue, NPS) take time to move. Include at least one leading indicator per objective (feature adoption, pipeline growth, activation rate) that provides early signal on whether you are on track.
8. **Conduct formal quarterly reviews.** Schedule a dedicated session (not squeezed into another meeting) to score OKRs, discuss what drove success or failure, and identify lessons for the next quarter. This review is where learning happens.
9. **Keep a public OKR registry.** Make all OKRs visible to everyone in the organization through a shared document or tool. Transparency enables self-alignment — teams can see how their work connects and identify collaboration opportunities.
10. **Iterate the framework itself.** After each quarter, retrospect on the goal-setting process: Were goals the right level of ambition? Was the scoring fair? Did the alignment cascade work? Improve the framework as you improve the goals.

## Output Format
Goal-setting guide with framework selection rationale (OKR vs. V2MOM), company-level objectives and key results template, team-level cascade template with alignment mapping, scoring methodology with calibration guidance, quarterly review process with agenda, and a tool recommendation for tracking goals.

## Examples

### Example 1: OKR Implementation for a Growth-Stage Startup
**Prompt:** "Set up OKRs for the first time for a 75-person company with 3 departments (Engineering, Sales, Customer Success)."
The implementation would set 3 company-level objectives (achieve product-market fit in enterprise segment, reach $5M ARR, build a world-class engineering culture), cascade to 3-4 objectives per department with clear links to company OKRs, design the scoring process with a quarterly review template, recommend starting with Google Sheets for simplicity, and include a training session agenda to onboard all managers on OKR best practices before the first quarter begins.

## Advanced Techniques
- **Stretch vs. committed OKRs** — Distinguish between "roofshot" OKRs (70% confidence, expected to score 0.7) and "moonshot" OKRs (30% confidence, expected to score 0.3-0.4) and set expectations accordingly
- **OKR health check** — Create a mid-quarter survey asking each team to rate their confidence in hitting each key result (red/yellow/green) to enable early intervention
- **Cross-functional OKRs** — Assign shared OKRs that require two or more teams to collaborate, with a designated lead team and contributing teams, to break down silos
- **V2MOM integration** — When using V2MOM, rank the Methods by priority so that when resources are constrained, the team knows which methods to protect and which to defer

## Common Mistakes
- Using OKRs as a task list instead of aspirational objectives, which turns the framework into a project management tool and loses its strategic value
- Setting goals that only the goal-setter can influence when the outcome requires cross-functional collaboration and shared ownership
- Changing goals mid-quarter without formal justification, which undermines accountability and teaches the organization that commitments are flexible
- Adopting OKRs without training, causing teams to write poorly formed objectives and unmeasurable key results that produce no alignment benefit
- Scoring OKRs and filing them away without conducting a meaningful retrospective that extracts lessons and improves the next cycle
` },
  { id: 'kpi-dashboard-design', name: 'KPI Dashboard Design', category: 'business', description: 'Design KPI dashboards that give leaders a real-time view of business health with the right metrics at the right level of detail.', tags: ['kpi', 'dashboard', 'metrics', 'analytics'], downloads: 4560, badge: '', date: '2026-02-25', content: `---
name: KPI Dashboard Design
trigger: When asked to design a KPI dashboard or define business metrics
version: 1.0.0
---

# KPI Dashboard Design

## Purpose
Design dashboards that give leaders an accurate, real-time view of business health and enable fast decision-making. A great dashboard answers the question "How is the business doing right now?" in under 30 seconds. Dashboards are the nervous system of a data-driven organization — they surface signals, create accountability, and focus attention on what matters. A poorly designed dashboard creates confusion; a well-designed one eliminates entire categories of status meetings.

## When to Trigger
- A leadership team needs a centralized view of business performance and is currently relying on scattered reports
- A new business unit or product launch needs metrics tracking from day one
- An existing dashboard has become cluttered and no longer drives decisions, requiring a redesign
- A board or investor requires a standardized metrics package and the team needs to formalize what they track

## Context Gathering
Before starting, check:
- Who is the primary audience for this dashboard (executives, team leads, individual contributors)?
- What decisions will this dashboard inform, and what questions does the audience need answered?
- What data sources are available, and what is the current data infrastructure (warehouse, BI tool, manual)?
- What is the desired refresh cadence (real-time, daily, weekly)?

## Core Rules

1. **Select 5-8 metrics maximum.** More metrics create noise instead of signal. Choose metrics that are actionable, attributable to a team, and leading indicators when possible. Every metric should pass the test: "If this number changed, would we do something different?"
2. **Show context for every metric.** Each number should display alongside its target, prior period, and trend direction. "Revenue: $1.2M" means nothing without "Target: $1.5M, Last Month: $1.1M, Trend: Up." Context transforms data into information.
3. **Use the right visualization.** Line charts for trends over time, bar charts for comparisons, gauges for progress toward targets, and tables for detailed breakdowns. Match the chart to the question it answers, and never use a pie chart for more than 4 categories.
4. **Design a metric hierarchy.** Top-level dashboard for executives (5 metrics), team dashboards for operators (10-15 metrics), and detailed dashboards for analysts (unlimited). Each level has its own audience, and mixing levels creates dashboards that serve nobody well.
5. **Define data freshness requirements.** Revenue might need daily updates, customer satisfaction weekly, and NPS monthly. Stale data on a dashboard is worse than no dashboard because it creates false confidence in outdated information.
6. **Use color coding sparingly and consistently.** Red for significantly below target, yellow for at risk, green for on track. Apply the same color logic across every dashboard in the organization. Color overuse or inconsistency defeats the purpose.
7. **Include drill-down capability.** Executive metrics should link to underlying team metrics, which should link to detailed data. When a leader sees revenue declining, they should be able to drill into which segment, product, or region is driving the change.
8. **Define metric ownership.** Each KPI on the dashboard should have a named owner who is accountable for its performance. Display owners on the dashboard specification so that questions about any metric can be routed immediately.
9. **Set alert thresholds.** Define automatic alerts for metrics that cross critical thresholds (e.g., churn rate exceeds 5%, pipeline drops below $2M). Proactive alerts catch problems faster than periodic dashboard reviews.
10. **Review and prune quarterly.** Every quarter, audit each metric: Is it still driving decisions? Is the target still relevant? Should it be replaced? Dashboard rot happens when metrics accumulate without curation.

## Output Format
Dashboard specification with metric definitions (name, formula, data source, owner), target-setting methodology, refresh cadences, visualization type for each metric, layout wireframe with spatial hierarchy, alert threshold configuration, drill-down structure, access permissions by role, and a quarterly review schedule for dashboard maintenance.

## Examples

### Example 1: Executive SaaS Dashboard
**Prompt:** "Design an executive dashboard for a B2B SaaS company with $8M ARR and 400 customers."
The dashboard would feature 6 top-level metrics (ARR with MoM growth, Net Revenue Retention, New Logo Count, Gross Margin, CAC Payback Period, and Cash Runway), each with targets, prior month, and trend arrows. Drill-downs would connect ARR to segment-level detail, NRR to expansion and churn components, and new logos to pipeline stages. Alert thresholds would trigger at NRR below 100%, cash runway below 9 months, and CAC payback exceeding 15 months.

## Advanced Techniques
- **Metric tree decomposition** — Build a visual tree showing how the North Star metric decomposes into component metrics (e.g., Revenue = Customers x ARPU, Customers = New + Retained - Churned) so that each team can see which leaf metric they own
- **Anomaly detection integration** — Connect the dashboard to automated anomaly detection that flags unusual metric movements beyond normal variance, catching issues that manual review would miss
- **Cohort comparison overlays** — Allow dashboard users to overlay cohort performance (this month's customers vs. 6 months ago) to spot changes in customer quality over time
- **Dashboard adoption tracking** — Track how often each dashboard is viewed and by whom. Dashboards nobody looks at should be redesigned or retired

## Common Mistakes
- Including vanity metrics that always look good but do not drive decisions, wasting dashboard real estate on feel-good numbers
- Creating dashboards that nobody checks regularly because they are hard to access, slow to load, or not connected to decision-making rhythms
- Displaying metrics without clear owners accountable for improvement, which turns the dashboard into a spectator sport
- Choosing visualization types based on aesthetics rather than clarity, making it harder rather than easier to extract the insight
- Building dashboards without understanding the audience's decision-making context, resulting in metrics that answer questions nobody is asking
` },
  { id: 'consulting-frameworks', name: 'Consulting Frameworks', category: 'business', description: 'Apply structured consulting frameworks to solve complex business problems with logical rigor and clear communication.', tags: ['consulting', 'frameworks', 'problem-solving', 'analysis'], downloads: 4780, badge: '', date: '2026-01-30', content: `---
name: Consulting Frameworks
trigger: When asked to solve a business problem using consulting frameworks
version: 1.0.0
---

# Consulting Frameworks

## Purpose
Apply consulting frameworks to decompose complex business problems into manageable components, analyze each component rigorously, and synthesize actionable recommendations. Frameworks provide structure; judgment provides insight. The value of consulting-style analysis is not the framework itself but the disciplined thinking it enforces: defining the problem precisely, breaking it into components, quantifying each component, and synthesizing findings into clear recommendations.

## When to Trigger
- A leadership team faces a complex strategic question and needs a structured approach to analysis
- A business problem is poorly defined and needs to be decomposed before solutions can be evaluated
- A presentation to the board, investors, or executive team requires rigorous analytical support
- A consultant or strategy team member is working a case and needs to apply the right analytical framework

## Context Gathering
Before starting, check:
- What is the specific business question or problem that needs to be answered?
- What data is available (financial, operational, market, competitive)?
- Who is the audience for the analysis, and what decision will it inform?
- Is there an initial hypothesis or direction that the analysis should test?

## Core Rules

1. **Start with a hypothesis.** Form an initial answer to the question based on available information. Use the framework to confirm or revise, not to explore aimlessly. Hypothesis-driven analysis is 3x more efficient than open-ended exploration.
2. **Choose the right framework.** Use profitability frameworks for margin issues, market entry for expansion, M&A for acquisition decisions, pricing for revenue optimization, and growth strategy for scaling questions. The framework should match the problem type.
3. **Apply MECE decomposition.** Break the problem into Mutually Exclusive, Collectively Exhaustive components. Revenue = Price x Volume. Costs = Fixed + Variable. Customers = New + Retained. MECE ensures nothing is double-counted or missed.
4. **Quantify everything.** Replace qualitative statements with numbers. "Costs are too high" becomes "COGS at 65% of revenue is 15 points above industry median." Numbers enable prioritization and make recommendations defensible.
5. **Synthesize into a recommendation pyramid.** Lead with the answer (recommendation), supported by 3-4 key reasons, each backed by evidence. This is the Pyramid Principle — always lead with the conclusion, not the analysis journey.
6. **Size the prize before diving in.** Before analyzing a problem in depth, estimate the potential value of solving it. If the prize is small relative to the effort, redirect resources to higher-impact problems.
7. **Identify the 80/20.** In most business problems, 80% of the impact comes from 20% of the drivers. Use Pareto analysis to find the vital few factors that deserve the deepest analysis.
8. **Test with sensitivity analysis.** After reaching a recommendation, test how the conclusion changes if key assumptions shift by 20-30%. Recommendations that are fragile under reasonable assumption changes need additional evidence or qualification.
9. **Create an implementation roadmap.** Every recommendation should include a "so what" — specific next steps with owners, timelines, and quick wins that build momentum. Analysis without action planning is intellectual exercise.
10. **Communicate findings in a storyline.** Structure the presentation as a narrative: situation, complication, question, answer. Each slide should have a clear headline that advances the story, and the full set of headlines should tell the complete narrative.

## Output Format
Analysis document with clearly defined problem statement, initial hypothesis, chosen framework with rationale, MECE decomposition tree, quantified analysis of each branch, key findings prioritized by impact, recommendation pyramid (answer, reasons, evidence), sensitivity analysis on key assumptions, and implementation roadmap with 30/60/90-day actions.

## Examples

### Example 1: Profitability Analysis for a Retail Business
**Prompt:** "Our retail chain's margins have dropped 8 points in 2 years. Use a consulting framework to diagnose the cause and recommend solutions."
The analysis would decompose profitability into Revenue (Price x Volume) and Costs (COGS + SG&A + Rent), discover that COGS increased 12% due to supply chain disruption while pricing remained flat, identify that 3 of 15 locations drive 70% of the margin decline, and recommend renegotiating supplier contracts (saving $2.1M), implementing dynamic pricing in high-demand locations (adding $800K), and closing or relocating the worst-performing store (reducing losses by $1.5M).

## Advanced Techniques
- **Issue tree construction** — Build a visual tree decomposing the problem into sub-questions, each with a hypothesis, required analysis, and data source, creating a complete analytical work plan before any analysis begins
- **So-what waterfall** — For each finding, ask "so what?" three times to drill from observation to insight to recommendation, ensuring analysis reaches actionable depth
- **Benchmark triangulation** — Validate findings by comparing against three types of benchmarks: historical performance, industry peers, and theoretical best practice
- **Day-one answer** — Draft the final recommendation on day one based on available information, then use the analysis to confirm or revise. This prevents analysis paralysis and focuses research on the highest-uncertainty questions

## Common Mistakes
- Using a framework as a crutch instead of adapting it to the specific problem, producing generic analysis that misses the unique dynamics of the situation
- Presenting analysis without a clear recommendation, leaving decision-makers to draw their own conclusions from raw findings
- Over-complicating the framework when a simpler decomposition would suffice, burying the insight under layers of unnecessary complexity
- Spending equal time on all branches of the MECE tree instead of quickly sizing each branch and focusing depth where the impact is greatest
- Confusing frameworks with answers — frameworks structure thinking, but judgment, domain expertise, and customer insight provide the actual insight
` },
  { id: 'mckinsey-7s', name: 'McKinsey 7S Analysis', category: 'business', description: 'Analyze organizational effectiveness using the McKinsey 7S Framework to identify alignment gaps across strategy, structure, and culture.', tags: ['mckinsey', '7s', 'organizational', 'alignment'], downloads: 2870, badge: '', date: '2026-03-08', content: `---
name: McKinsey 7S Analysis
trigger: When asked to assess organizational health or alignment
version: 1.0.0
---

# McKinsey 7S Analysis

## Purpose
Use the McKinsey 7S Framework to diagnose organizational effectiveness by examining the alignment between seven interdependent elements. Misalignment between any two elements creates friction that slows execution. This framework is especially powerful during organizational change because it reveals how modifying one element (such as strategy or structure) requires corresponding adjustments to all other elements to maintain effectiveness.

## When to Trigger
- An organization is undergoing a transformation (merger, restructuring, strategy shift) and needs to assess readiness
- Performance is declining despite a clear strategy, suggesting misalignment between strategy and organizational elements
- A new leader is assessing organizational health and needs a comprehensive diagnostic framework
- A post-merger integration requires understanding how two organizations differ across all dimensions

## Context Gathering
Before starting, check:
- What is the organizational scope of the analysis (entire company, division, team)?
- What change or performance issue prompted the need for this analysis?
- What sources of information are available (employee surveys, org charts, strategy documents, process documentation)?
- Who are the key stakeholders who will act on the findings?

## Core Rules

1. **Assess all seven elements.** Strategy (plan to win), Structure (org chart), Systems (processes and tools), Shared Values (culture), Style (leadership approach), Staff (people and capabilities), and Skills (competencies). No shortcuts — skipping elements produces an incomplete diagnosis.
2. **Map alignment between pairs.** Create a 7x7 matrix scoring the alignment between each pair of elements as Strong, Moderate, or Weak. The weakest alignments reveal where to focus improvement efforts and explain the root cause of performance friction.
3. **Distinguish hard and soft elements.** Strategy, Structure, and Systems are hard (easier to change). Shared Values, Style, Staff, and Skills are soft (harder but often more impactful). Both require attention, and failed changes typically fail on the soft elements.
4. **Use Shared Values as the center.** Start the analysis with Shared Values because they influence all other elements. If shared values are unclear or misaligned with the stated strategy, every other element will struggle to align.
5. **Generate action items for each gap.** For every weak alignment score, propose a specific intervention with timeline and owner. Prioritize by impact and feasibility because you cannot fix all gaps simultaneously.
6. **Gather data from multiple organizational levels.** Leadership sees strategy and structure clearly but often has blind spots about systems and skills. Frontline employees understand systems and daily reality. Include both perspectives in the assessment.
7. **Assess the current and desired state.** For each element, document where the organization is today and where it needs to be. The gap between current and desired state for each element defines the change agenda.
8. **Identify the reinforcing loops.** Some misalignments create vicious cycles (e.g., weak skills lead to poor systems adoption, which reinforces skill gaps). Identifying these loops helps prioritize interventions at the leverage point.
9. **Connect to measurable outcomes.** Link each alignment gap to a specific business impact: cycle time, error rate, employee turnover, customer satisfaction. This makes the analysis actionable and creates urgency for change.
10. **Use the framework for change planning.** After diagnosis, use the 7S model to plan the change: which elements change first, what the interdependencies are, and how to sequence the transformation to maintain stability.

## Output Format
7S analysis document with detailed assessment of each element (current and desired state), 7x7 alignment matrix with scores and justifications, gap analysis highlighting the most critical misalignments, cause-and-effect linkages between gaps and business outcomes, prioritized recommendations with implementation sequencing, and a change roadmap showing how elements will be realigned over 6-12 months.

## Examples

### Example 1: Post-Acquisition 7S Alignment
**Prompt:** "Assess organizational alignment after our SaaS company acquired a smaller competitor with a very different culture."
The analysis would assess each element across both organizations, revealing that strategy alignment is strong (both target the same market) but Shared Values are fundamentally different (acquirer is process-driven, target is entrepreneurial), Structure creates duplication, and Systems are incompatible (different tech stacks, different CRMs). The recommendation would sequence changes starting with Shared Values alignment through joint leadership workshops, followed by Structure integration, then Systems migration.

## Advanced Techniques
- **Weighted alignment scoring** — Not all element pairs matter equally. Weight alignment scores by strategic importance (Strategy-Structure alignment is typically more critical than Structure-Style) to focus attention on the highest-impact gaps
- **Heat map visualization** — Create a color-coded 7x7 heat map that makes alignment patterns visible at a glance, enabling leadership to quickly identify the critical misalignment clusters
- **Longitudinal tracking** — Conduct the 7S analysis annually and track how alignment scores change over time to measure whether organizational development efforts are working
- **Comparative 7S** — Run the analysis for your organization and a key competitor using public information to identify where your organizational design creates competitive advantage or disadvantage

## Common Mistakes
- Analyzing only the hard elements (Strategy, Structure, Systems) and ignoring culture, style, and skills, which are usually the root cause of execution failures
- Treating the analysis as a one-time snapshot instead of a change management tool that should be revisited as transformation progresses
- Making the analysis too theoretical without connecting to specific organizational issues, producing an academic report that gathers dust
- Conducting the assessment through leadership interviews alone without involving frontline employees who experience the misalignments daily
- Attempting to fix all misalignments simultaneously rather than sequencing changes to build on each other and maintain organizational stability
` },
  { id: 'bcg-growth-share-matrix', name: 'BCG Growth-Share Matrix', category: 'business', description: 'Evaluate product portfolio strategy using the BCG Matrix to allocate resources between stars, cash cows, question marks, and dogs.', tags: ['bcg', 'portfolio', 'strategy', 'growth'], downloads: 3150, badge: '', date: '2026-03-15', content: `---
name: BCG Growth-Share Matrix
trigger: When asked to evaluate a product portfolio or allocate resources across business units
version: 1.0.0
---

# BCG Growth-Share Matrix

## Purpose
Use the BCG Growth-Share Matrix to evaluate a portfolio of products or business units and make informed resource allocation decisions. The matrix forces hard conversations about where to invest, where to harvest, and what to divest. In a world of limited resources, portfolio analysis ensures that capital flows to the highest-return opportunities rather than being spread evenly across all products regardless of their growth potential and competitive position.

## When to Trigger
- A multi-product company needs to allocate R&D, marketing, or capital budget across its portfolio
- Leadership is debating which product lines to invest in, maintain, or sunset
- A private equity firm or conglomerate is evaluating the portfolio composition of an acquisition target
- Annual planning requires a structured framework for comparing business unit performance and potential

## Context Gathering
Before starting, check:
- What are the distinct products, business units, or market segments that make up the portfolio?
- What is each product's market share relative to the largest competitor, and what data sources support this?
- What is the growth rate of each market the products compete in?
- What is the revenue and profit contribution of each product to the overall portfolio?

## Core Rules

1. **Plot accurately with real data.** X-axis is relative market share (your share divided by the largest competitor's share). Y-axis is market growth rate. Use actual data from industry reports and financial statements, not estimates. Inaccurate plotting leads to wrong strategic conclusions.
2. **Classify and strategize by quadrant.** Stars (high growth, high share): invest to maintain leadership. Cash Cows (low growth, high share): harvest cash for other investments. Question Marks (high growth, low share): invest selectively or divest. Dogs (low growth, low share): divest or minimize investment.
3. **Use Cash Cows to fund Stars and Question Marks.** The portfolio should be balanced — Cash Cows generate the capital that Stars and promising Question Marks need. A portfolio of only Stars burns cash; a portfolio of only Cash Cows has no future growth.
4. **Reassess annually.** Products move between quadrants as markets mature and competitive dynamics shift. A Star today becomes a Cash Cow tomorrow as the market matures. Track quadrant migration over time to anticipate transitions.
5. **Combine with financial analysis.** The matrix is a starting point. Support quadrant strategies with detailed ROI analysis, market projections, and competitive dynamics before making resource decisions. The matrix provides the framework; financial analysis provides the precision.
6. **Size the bubbles by revenue contribution.** When plotting the matrix, use bubble size to represent each product's revenue or profit contribution. This adds a third dimension that shows the relative importance of each product to the overall portfolio.
7. **Evaluate Question Marks with rigor.** Question Marks require the hardest decisions. Invest only if you have a credible path to gaining market share (through differentiation, acquisition, or competitor weakness). Otherwise, divest early before more capital is consumed.
8. **Consider strategic interdependencies.** Some Dogs serve strategic purposes: they may be entry points to key customer relationships, provide data for better products, or serve as platforms for other offerings. Assess interdependencies before divesting.
9. **Map the portfolio trajectory.** Show where each product was 2 years ago, where it is today, and where it is projected to be in 2 years. This trajectory view reveals whether the portfolio is strengthening or weakening over time.
10. **Set clear investment thresholds.** Define specific budget allocation rules for each quadrant: Stars get priority funding, Cash Cows maintain current investment, Question Marks get gated investment with milestones, Dogs get minimal maintenance spend unless strategically critical.

## Output Format
BCG Matrix visualization with all products plotted (sized by revenue), quadrant classification with strategic rationale, recommended strategy per product with specific investment levels, portfolio balance assessment, trajectory projections (2-year forward and 2-year historical), resource reallocation plan with dollar amounts, and financial impact analysis showing the expected revenue and profit change from the proposed reallocation.

## Examples

### Example 1: Software Company Product Portfolio Analysis
**Prompt:** "Evaluate our portfolio of 6 software products to determine where to invest the $15M R&D budget next year."
The analysis would plot all 6 products with real market share and growth data, identify the core CRM product as a Cash Cow (40% share, 3% market growth, generating $8M profit), the new AI analytics tool as a Star (25% share, 45% growth, break-even), two niche products as Dogs, and a mobile platform as a Question Mark. The recommendation would allocate 50% of R&D to the AI analytics Star, 20% to the Cash Cow for maintenance, 20% to the Question Mark with a 6-month milestone gate, and sunset one Dog while maintaining the other for customer retention.

## Advanced Techniques
- **Modified BCG with profitability overlay** — Add a third dimension using color to indicate profitability (green for profitable, red for loss-making), revealing cases where market position does not translate to financial performance
- **Competitor portfolio comparison** — Plot the competitor's portfolio alongside yours to identify where they are investing and where competitive gaps create opportunity
- **Dynamic scenario modeling** — Model how the matrix changes under different market scenarios (market growth acceleration, competitor exit, technology disruption) to stress-test the allocation strategy
- **Growth-share to value migration** — Extend the analysis by mapping how each product's value proposition needs to evolve as it migrates between quadrants over its lifecycle

## Common Mistakes
- Making binary invest/divest decisions based solely on the matrix without considering financial ROI, strategic interdependencies, or customer impact
- Using the matrix for products in the same market rather than across distinct markets, which violates the framework's underlying logic
- Ignoring Dogs that serve strategic purposes like customer retention, platform access, or data generation for more profitable products
- Using estimated rather than actual market share data, which is the most common source of plotting errors and leads to incorrect strategic conclusions
- Treating the matrix as a one-time exercise rather than an annual portfolio review tool that tracks migration patterns over time
` },
  { id: 'stakeholder-analysis', name: 'Stakeholder Analysis', category: 'business', description: 'Map and manage stakeholders using power/interest grids to ensure the right engagement strategy for each group.', tags: ['stakeholders', 'analysis', 'influence', 'management'], downloads: 4350, badge: '', date: '2026-02-05', content: `---
name: Stakeholder Analysis
trigger: When asked to perform a stakeholder analysis or develop a stakeholder management plan
version: 1.0.0
---

# Stakeholder Analysis

## Purpose
Identify, analyze, and plan engagement with all stakeholders who can influence or are affected by a project or initiative. The right stakeholder strategy prevents delays, builds support, and neutralizes opposition. Projects fail more often from stakeholder mismanagement than from technical failure — understanding who cares, what they want, and how to engage them is a critical project management competency that is frequently underprioritized.

## When to Trigger
- A new strategic initiative or major project is being launched and needs stakeholder buy-in
- A change management effort requires understanding who will support, resist, or be neutral about the change
- A cross-functional project has stalled due to lack of alignment or hidden opposition
- A new leader needs to map the political landscape and build relationships strategically

## Context Gathering
Before starting, check:
- What is the initiative or project that requires stakeholder analysis?
- What is the organizational context (hierarchy, decision-making culture, political dynamics)?
- Are there known supporters or opponents, and what are their motivations?
- What is the timeline for the initiative, and when are key decision points?

## Core Rules

1. **Identify all stakeholders comprehensively.** Map sponsors, decision-makers, influencers, implementers, end users, and those indirectly affected. Cast a wide net — missing a key stakeholder is costly because unmanaged stakeholders become active opponents when they feel excluded.
2. **Plot on a Power/Interest grid.** High power/high interest: manage closely. High power/low interest: keep satisfied. Low power/high interest: keep informed. Low power/low interest: monitor. This quadrant assignment drives the engagement intensity.
3. **Assess current and desired attitudes.** For each key stakeholder, document whether they are a champion, supporter, neutral, skeptic, or opponent. Then define the target attitude needed for the initiative to succeed and the gap between current and target.
4. **Create tailored engagement plans.** Each stakeholder segment needs a different communication channel, frequency, message, and messenger. One-size-fits-all engagement fails because different stakeholders care about different things.
5. **Review and update monthly.** Stakeholder attitudes shift as the project progresses and new information emerges. Re-assess positions monthly and adjust engagement strategies accordingly.
6. **Understand each stakeholder's WIIFM.** "What's In It For Me" drives every stakeholder's behavior. Identify what each stakeholder stands to gain or lose from the initiative, and frame your engagement around their interests, not your project's needs.
7. **Identify informal influencers.** Power is not always on the org chart. Some individuals have outsized influence through expertise, relationships, or institutional knowledge. Map informal influence networks alongside formal authority.
8. **Develop specific strategies for opponents.** For each stakeholder rated as a skeptic or opponent, document their specific concerns, what evidence would address those concerns, and who is the best messenger to deliver that evidence.
9. **Build a coalition of champions.** Identify 3-5 influential stakeholders who are strong supporters and equip them with talking points, data, and success stories to advocate on your behalf. Peer advocacy is more persuasive than project-team advocacy.
10. **Track engagement history.** Maintain a log of all significant interactions with key stakeholders: what was discussed, what was agreed, and what follow-up is needed. This history prevents miscommunication and builds continuity.

## Output Format
Stakeholder register with names, roles, power/interest scores, and quadrant classification. Power/Interest grid visualization. Attitude assessment (current vs. desired) for each key stakeholder. Tailored engagement plan per stakeholder segment (channel, frequency, message, messenger). Communication calendar with key milestones. Opponent risk mitigation strategies. Champion activation plan. And engagement tracking log template.

## Examples

### Example 1: ERP System Migration Stakeholder Analysis
**Prompt:** "Conduct a stakeholder analysis for an ERP migration that will affect all departments over 18 months."
The analysis would identify 35+ stakeholders across finance (high power, high interest — manage closely), sales operations (medium power, high interest — key implementers), field sales team (low power, high interest — keep informed), IT (high power, medium interest — technical partners), and the CEO (high power, low interest — periodic updates). It would reveal that the CFO is a champion but the VP Sales is a skeptic concerned about sales disruption, and recommend pairing the CFO as messenger to the VP Sales with a detailed business case showing post-migration productivity gains.

## Advanced Techniques
- **Stakeholder network mapping** — Visualize relationships between stakeholders to identify clusters of influence and find the shortest path to reach resistant stakeholders through trusted intermediaries
- **Pre-mortem stakeholder risk** — Ask "If a stakeholder derails this project, who would it be and how?" to identify the highest-risk engagement gaps before they materialize
- **Sentiment tracking over time** — Plot each key stakeholder's attitude on a chart over time to visualize whether engagement efforts are shifting attitudes in the desired direction
- **Stakeholder persona development** — Create detailed personas for each stakeholder archetype (the Detail-Oriented Skeptic, the Busy Executive, the Enthusiastic Early Adopter) with tailored engagement playbooks for each

## Common Mistakes
- Focusing only on supportive stakeholders and ignoring opponents, who have the power to block or slow the initiative
- Using the same communication approach for all stakeholders, which overwhelms some and under-serves others
- Creating the analysis once and never updating it, allowing the stakeholder map to become stale as the project evolves
- Conflating formal authority with actual influence, missing the informal power brokers who shape opinions behind the scenes
- Treating stakeholder management as a communications exercise when it is actually a relationship-building and negotiation discipline
` },
  { id: 'partnership-strategy', name: 'Partnership Strategy', category: 'business', description: 'Develop strategic partnership frameworks that identify, evaluate, structure, and manage high-value business partnerships.', tags: ['partnerships', 'alliances', 'strategy', 'business-dev'], downloads: 3470, badge: '', date: '2026-03-01', content: `---
name: Partnership Strategy
trigger: When asked to develop a partnership strategy or evaluate a potential partnership
version: 1.0.0
---

# Partnership Strategy

## Purpose
Build a partnership strategy that identifies the right partners, structures mutually beneficial agreements, and manages partnerships for long-term value creation. Great partnerships create outcomes neither party could achieve alone — access to new markets, technology capabilities, distribution channels, or credibility that would take years to build independently. However, partnerships also carry significant management overhead, so each one must justify its cost through measurable strategic value.

## When to Trigger
- A company has identified strategic gaps that cannot be filled through hiring or building alone
- A go-to-market strategy depends on channel partners, technology integrations, or co-selling relationships
- An enterprise sales strategy requires ecosystem partnerships to access new customer segments
- A specific partnership opportunity has emerged and needs structured evaluation before commitment

## Context Gathering
Before starting, check:
- What specific strategic gaps does the company need partners to fill (distribution, technology, market access, credibility)?
- What existing partnerships are in place, and how are they performing?
- What resources can be dedicated to partnership management (headcount, budget, executive time)?
- What is the competitive landscape of potential partners, and are any partnering with competitors?

## Core Rules

1. **Define what you need from partners.** Start with your strategic gaps: distribution you lack, technology you cannot build, market access you do not have, or credibility you need. Each gap maps to a partner type, and this clarity prevents unfocused partnership activity.
2. **Evaluate partners on 5 dimensions.** Strategic fit (aligned goals), capability fit (complementary strengths), cultural fit (compatible working styles), financial fit (sustainable economics), and commitment fit (equal investment). A partnership that scores below 3/5 on any dimension is risky.
3. **Structure with clear value exchange.** Define what each partner gives and gets. The exchange should be balanced and measurable. One-sided partnerships fail within 18 months because the underserved party loses motivation.
4. **Set milestones and governance.** Define 90-day, 6-month, and 12-month milestones. Establish a joint steering committee that meets monthly. Include an exit clause if milestones are missed for two consecutive periods.
5. **Assign a dedicated partnership manager.** Partnerships without a named owner on each side drift. The partnership manager tracks commitments, resolves issues, and reports on joint metrics. Under-resourcing partnership management is the most common failure mode.
6. **Start with a pilot.** Before committing to a multi-year partnership, run a 90-day pilot with limited scope and clear success criteria. Pilots reveal compatibility issues that due diligence cannot.
7. **Protect intellectual property explicitly.** Define IP ownership, data sharing boundaries, non-compete scope, and audit rights in the agreement. Ambiguous IP provisions create expensive disputes when the partnership succeeds or ends.
8. **Align on joint go-to-market.** For commercial partnerships, create a specific joint GTM plan: target accounts, sales plays, marketing activities, and lead sharing protocols. Partnerships without GTM plans produce zero pipeline.
9. **Measure partnership ROI quarterly.** Track partner-sourced revenue, partner-influenced deals, co-marketing results, and integration adoption. Partnerships that do not produce measurable value within 6 months should be restructured or terminated.
10. **Plan the exit from day one.** Include partnership termination provisions, data portability, customer transition plans, and non-solicitation terms in the initial agreement. Clean exits preserve relationships for potential future collaboration.

## Output Format
Partnership strategy document with strategic needs assessment, partner evaluation scorecard, tiered partner program design (if applicable), deal structure framework with value exchange mapping, governance model with meeting cadence and escalation paths, joint GTM plan template, partnership metrics dashboard, and lifecycle management process from pilot through scaling or exit.

## Examples

### Example 1: Technology Partnership Strategy for a Fintech
**Prompt:** "Develop a partnership strategy for our payment processing platform that needs banking and ERP integrations to serve enterprise customers."
The strategy would identify two partnership categories (banking partners for compliance and settlement, ERP partners for data integration), evaluate 8 potential partners on the 5-dimension scorecard, recommend piloting with one banking partner and one ERP partner simultaneously, structure the banking partnership as a revenue share (15 basis points per transaction) and the ERP partnership as a technology integration with co-marketing, set 90-day milestones of 5 joint customers each, and assign a full-time partnership manager.

## Advanced Techniques
- **Partner ecosystem mapping** — Visualize the full ecosystem of potential partners by type (technology, channel, strategic) and assess which partnerships create compound value when combined
- **Partnership maturity model** — Define stages (exploratory, pilot, scaling, strategic) with specific criteria for advancing to the next stage and governance requirements at each level
- **Joint value creation workshops** — Facilitate quarterly workshops with partner teams to identify new opportunities, resolve friction points, and strengthen the relationship beyond transactional metrics
- **Partner portal and enablement** — Build a scalable partner enablement program with training materials, co-branded assets, and a partner portal that reduces the per-partner management overhead

## Common Mistakes
- Entering partnerships without clearly defined success metrics, making it impossible to evaluate whether the partnership is working
- Assuming partnerships will manage themselves once signed, when they actually require more management attention than internal initiatives
- Partnering with competitors without clear boundaries and protections, creating IP leakage and competitive intelligence risks
- Pursuing too many partnerships simultaneously, diluting management attention and failing to achieve depth with any single partner
- Evaluating partnerships only on strategic fit while ignoring cultural compatibility, which is the leading cause of partnership friction
` },
  { id: 'ma-due-diligence', name: 'M&A Due Diligence', category: 'business', description: 'Conduct systematic M&A due diligence covering financial, legal, technical, and cultural evaluation of acquisition targets.', tags: ['m&a', 'due-diligence', 'acquisition', 'evaluation'], downloads: 2680, badge: '', date: '2026-03-20', content: `---
name: M&A Due Diligence
trigger: When asked to evaluate an acquisition target or create a due diligence plan
version: 1.0.0
---

# M&A Due Diligence

## Purpose
Conduct thorough due diligence that reveals the true value, risks, and integration challenges of an acquisition target. Due diligence protects the acquirer from overpaying and surfaces deal-breakers before closing. The due diligence process is the last objective evaluation before a major capital commitment, and shortcuts taken here create problems that persist for years. Comprehensive diligence across all workstreams transforms risk from unknown to quantified and manageable.

## When to Trigger
- A company has identified an acquisition target and needs to evaluate it before making a formal offer
- A letter of intent has been signed and formal due diligence is beginning with a defined timeline
- An acquirer needs to validate the assumptions underlying their valuation model before finalizing the price
- A board or investment committee needs a comprehensive risk assessment before approving a transaction

## Context Gathering
Before starting, check:
- What is the strategic rationale for the acquisition (market expansion, technology, talent, revenue)?
- What is the target's size, revenue, headcount, and business model?
- What is the timeline for due diligence (typically 30-90 days)?
- What internal and external resources are available for the diligence process (legal, financial, technical advisors)?

## Core Rules

1. **Cover all diligence workstreams.** Financial (3 years of statements, revenue quality, customer concentration), Legal (contracts, IP, litigation), Technology (code quality, tech debt, scalability), People (key person risk, culture), and Commercial (market position, customer health). Skipping any workstream creates blind spots.
2. **Validate revenue quality.** Analyze revenue by customer, contract length, renewal rates, and expansion. Recurring revenue is worth more than one-time revenue. Concentrated revenue (top customer >20%) is a risk that should be reflected in valuation or structure.
3. **Assess integration complexity.** Estimate the cost and timeline for technology integration, organizational restructuring, brand consolidation, and customer migration. Integration costs are frequently underestimated by 2-3x and should be included in the total deal cost.
4. **Interview key personnel.** Meet with the target's leadership, top engineers, and key salespeople. Assess retention risk and cultural compatibility. People are often the most valuable and fragile asset in an acquisition.
5. **Build a risk register.** Catalog every risk found during diligence with severity, likelihood, mitigation strategy, and impact on valuation. Use the risk register to negotiate price adjustments, escrow provisions, or indemnification clauses.
6. **Verify customer health independently.** Do not rely solely on management presentations. Review actual NPS data, support ticket trends, churn by cohort, and speak directly with 5-10 key customers (with appropriate confidentiality protocols).
7. **Audit the technology stack.** Review architecture documentation, run code quality scans, assess technical debt severity, evaluate security practices, and determine the effort required to integrate or migrate technology. Undisclosed tech debt can cost millions post-close.
8. **Analyze retention risk for key employees.** Identify the 10-20 people whose departure would significantly damage the business. Assess their motivation, compensation expectations, and cultural alignment. Design retention packages before closing.
9. **Model the integration budget.** Create a detailed integration budget covering technology migration, rebranding, system consolidation, severance, retention bonuses, and productivity loss during transition. Add this to the acquisition price for the true total cost.
10. **Conduct cultural diligence.** Assess decision-making styles, work pace, communication norms, and values through interviews and observation. Cultural misalignment is the leading cause of failed integrations and cannot be solved with money alone.

## Output Format
Due diligence report organized by workstream (financial, legal, technology, people, commercial) with findings, evidence, and risk ratings. Include a consolidated risk register with severity/likelihood/mitigation for each finding, valuation impact analysis showing how findings affect the price, integration plan outline with cost and timeline estimates, key person retention strategy, and a clear go/no-go recommendation with supporting rationale and conditions.

## Examples

### Example 1: SaaS Acquisition Due Diligence
**Prompt:** "Conduct due diligence on a $25M ARR SaaS company we are considering acquiring for $200M."
The diligence would cover financial analysis (discovering that 35% of ARR comes from 3 customers with expiring contracts), technology assessment (identifying $3M in tech debt requiring immediate remediation), legal review (finding an unresolved IP dispute with a former employee), people analysis (determining that the CTO and 2 key architects are flight risks), and commercial review (confirming strong NPS of 62 but declining in the enterprise segment). The risk register would flag customer concentration and the IP dispute as deal-critical, recommend a $15M price reduction or escrow, and condition the deal on CTO retention.

## Advanced Techniques
- **Quality of earnings analysis** — Engage a financial advisory firm to validate EBITDA adjustments, working capital norms, and revenue recognition practices, ensuring the financial picture is as clean as management claims
- **Synthetic integration planning** — Before closing, build a detailed 100-day integration plan and stress-test it with both teams. Discovering integration conflicts during diligence is far cheaper than discovering them post-close
- **Reverse due diligence** — Allow the target to evaluate the acquirer, which builds trust, surfaces integration concerns from their perspective, and increases the likelihood of smooth post-close collaboration
- **Shadow customer experience** — Use the target's product as a real customer would for 2-4 weeks during diligence to experience product quality, support responsiveness, and onboarding friction firsthand

## Common Mistakes
- Rushing due diligence under pressure from deal timelines or competition, leading to missed risks that surface post-close
- Ignoring cultural due diligence, which is the number one cause of failed integrations and employee attrition post-acquisition
- Falling in love with the deal and interpreting findings too optimistically, a cognitive bias called "deal heat" that overrides objective analysis
- Underestimating integration costs by focusing only on the purchase price without modeling the full cost of technology migration, restructuring, and transition
- Conducting diligence as a checklist exercise rather than a hypothesis-driven investigation that actively seeks disconfirming evidence
` },
  { id: 'market-entry-strategy', name: 'Market Entry Strategy', category: 'business', description: 'Plan market entry strategies for new geographies or segments with go-to-market playbooks and risk mitigation.', tags: ['market-entry', 'expansion', 'go-to-market', 'strategy'], downloads: 3890, badge: '', date: '2026-02-15', content: `---
name: Market Entry Strategy
trigger: When asked to plan entry into a new market or geography
version: 1.0.0
---

# Market Entry Strategy

## Purpose
Plan market entry strategies that maximize the probability of success while managing downside risk. Entering a new market is one of the highest-stakes decisions a company makes because it commits significant capital, management attention, and organizational capacity for 2-3 years before the investment can be properly evaluated. A disciplined market entry process prevents the common trap of overcommitting to an unvalidated opportunity while ensuring that genuinely attractive markets receive adequate investment.

## When to Trigger
- A company has saturated its current market and needs new growth vectors
- Customer demand or competitive pressure is pulling the company into an adjacent market or geography
- A strategic planning exercise has identified a new market as a priority and the team needs an entry plan
- A board or investor is requesting a market expansion strategy with clear milestones and economics

## Context Gathering
Before starting, check:
- What is the target market or geography, and why is it being considered?
- What existing capabilities (product, distribution, brand, relationships) can be leveraged in the new market?
- What is the budget and timeline for market entry, and what level of risk is acceptable?
- Are there existing customers, partners, or data in the target market that provide a starting point?

## Core Rules

1. **Validate market attractiveness first.** Size the market (TAM/SAM/SOM), assess growth rate, evaluate competitive intensity, understand regulatory requirements, and confirm customer willingness to pay. Market entry without validated attractiveness is speculation, not strategy.
2. **Choose the right entry mode.** Options include organic growth, partnerships, joint ventures, licensing, acquisition, and franchise. Each has different risk, cost, speed, and control profiles. Match the mode to your resources, risk tolerance, and time horizon.
3. **Adapt the product and go-to-market.** Rarely does a product transplant perfectly to a new market. Identify necessary product adaptations, pricing changes, distribution channel modifications, and messaging adjustments before launch.
4. **Set clear kill criteria.** Before entering, define what metrics at 6 and 12 months would cause you to exit or pivot. Without kill criteria, failing markets drain resources indefinitely while the team clings to hope instead of evidence.
5. **Sequence the entry.** Start with one beachhead city or segment. Prove the model works there before expanding. Geographic or segment expansion should be earned through validated economics, not assumed.
6. **Identify the beachhead segment.** Within the new market, find the narrowest segment where you have the strongest advantage: existing customer references, unique product fit, or competitive weakness. Win the beachhead decisively before expanding.
7. **Build local knowledge.** Hire at least one person with deep experience in the target market who can navigate cultural norms, regulatory requirements, and competitive dynamics that outsiders cannot see.
8. **Plan the first 100 days in detail.** Create a week-by-week plan for the first 100 days covering team hiring, product launch, first customers, marketing activities, and key milestones. Detail decreases risk during the most fragile phase.
9. **Model the investment to break-even.** Calculate the total investment required to reach profitability in the new market, including launch costs, operating losses during the ramp period, and the expected timeline. Ensure the company can sustain this investment alongside its core business.
10. **Learn from market entry failures.** Study why companies have failed entering this market before. Common reasons include: insufficient localization, underestimation of incumbent advantages, cultural misalignment, and overreliance on home-market assumptions.

## Output Format
Market entry plan with attractiveness assessment (market size, growth, competition, regulation), entry mode selection with rationale, beachhead segment definition, go-to-market playbook for the first 12 months, 100-day launch plan, financial projections with investment-to-breakeven model, risk register with mitigation strategies, kill criteria at 6 and 12 months, and lessons from prior market entry attempts by others.

## Examples

### Example 1: SaaS Expansion into Healthcare Vertical
**Prompt:** "Plan market entry for our data analytics platform into the healthcare vertical, which requires HIPAA compliance."
The plan would assess the $12B healthcare analytics market growing at 22% CAGR, choose organic entry with a compliance-first approach (no acquisitions due to capital constraints), identify the beachhead as mid-size hospital systems (200-500 beds) with existing data warehouse investments, plan 6 months of HIPAA compliance development before market launch, hire a healthcare industry VP within 60 days, set kill criteria of 5 pilot customers in 12 months and $500K ARR in 18 months, and model $2.5M total investment to break-even.

## Advanced Techniques
- **Analog market analysis** — Study companies that successfully entered the target market and reverse-engineer their playbook to identify patterns and avoid known pitfalls
- **Lighthouse customer strategy** — Identify 3-5 high-profile potential customers in the new market whose adoption would create credibility and recruit them as design partners before full launch
- **Competitive response modeling** — Simulate how incumbents will respond to your entry (price cuts, feature bundling, FUD campaigns) and prepare counter-strategies for each response
- **Staged investment gates** — Structure the market entry as a series of investment gates where continued funding depends on hitting specific metrics at each stage, limiting downside exposure

## Common Mistakes
- Entering a market because competitors are there, which is not a strategy but a reaction that ignores whether the market is attractive for your specific capabilities
- Underestimating the cost and time of localization, which includes product adaptation, regulatory compliance, hiring, and brand building
- Entering multiple new markets simultaneously, which splits focus and resources so thinly that none of the entries achieve critical mass
- Applying home-market go-to-market assumptions without testing them in the new market context
- Failing to set kill criteria, which turns a disciplined market entry into an open-ended resource drain with no accountability for results
` },
  { id: 'international-expansion', name: 'International Expansion', category: 'business', description: 'Plan international expansion with localization strategy, regulatory compliance, hiring plans, and cross-border operational frameworks.', tags: ['international', 'expansion', 'global', 'localization'], downloads: 2940, badge: '', date: '2026-03-25', content: `---
name: International Expansion
trigger: When asked to plan international expansion or entering a new country
version: 1.0.0
---

# International Expansion

## Purpose
Plan international expansion that accounts for legal, cultural, operational, and financial complexities. Going international multiplies both opportunity and complexity — thorough planning prevents costly missteps. International expansion is fundamentally different from domestic market entry because it introduces regulatory, currency, cultural, and time zone variables that interact in ways that are difficult to predict without local expertise.

## When to Trigger
- A company has strong domestic product-market fit and is ready to serve international demand
- International customers are already using the product and the company wants to formalize the market presence
- The domestic market is approaching saturation and international markets offer the next growth vector
- A strategic partner or key customer requires international capabilities to maintain the relationship

## Context Gathering
Before starting, check:
- Which international markets have the strongest existing demand signals (inbound interest, organic traffic, existing customers)?
- What is the product's readiness for internationalization (multi-language support, multi-currency, data residency)?
- What is the budget and timeline for international expansion, and what level of commitment (lightweight vs. full subsidiary)?
- Does the company have any existing international presence, employees, or partnerships?

## Core Rules

1. **Assess regulatory requirements early.** Research data privacy laws (GDPR, LGPD, PIPL), employment law, tax obligations, entity structure requirements, and industry-specific regulations before committing to a market. Regulatory surprises post-launch are expensive and can halt operations.
2. **Localize beyond translation.** Adapt the product for local language, currency, payment methods, date/number formats, and cultural expectations. Localization includes customer support in local time zones and languages. Surface-level translation without deeper adaptation fails.
3. **Choose the right entity structure.** Options include branch office, subsidiary, employer of record (EOR), or local partner. EOR is fastest for hiring; subsidiary provides most control. Match to your stage and commitment level, and plan to evolve the structure as the market matures.
4. **Build local leadership early.** Hire a country manager or regional lead who understands the local market, culture, and business practices. Remote management from headquarters alone does not work long-term because it misses local nuances.
5. **Plan the financial model separately.** Create a standalone P&L for the international operation. Include setup costs, ongoing operational overhead, FX risk, transfer pricing, and realistic revenue ramp timelines that are typically 50% longer than domestic.
6. **Prioritize markets with data.** Rank potential markets by existing customer demand, regulatory complexity, market size, competitive landscape, and cultural distance from your home market. Enter the highest-score, lowest-complexity market first.
7. **Plan for tax complexity.** International operations create transfer pricing obligations, permanent establishment risks, VAT/GST compliance, and withholding tax considerations. Engage an international tax advisor before the first transaction.
8. **Build a localization roadmap.** Not everything needs to be localized at launch. Prioritize what matters most (pricing, payment methods, core UI) and plan a phased localization roadmap based on customer feedback and market uptake.
9. **Establish cross-border operational processes.** Define how international support tickets are routed, how billing works across currencies, how contracts are governed, and how product feedback flows from international teams to headquarters.
10. **Set a 2-year evaluation horizon.** International markets take longer to develop than domestic expansion. Set expectations for 24-month evaluation with 6-month interim checkpoints rather than expecting domestic-speed results.

## Output Format
International expansion plan with market ranking and prioritization, regulatory compliance checklist by market, localization requirements and phased roadmap, entity structure recommendation with legal and tax analysis, hiring plan (roles, locations, timing), standalone financial model with FX and setup costs, cross-border operational process design, and 2-year milestone timeline with interim checkpoints.

## Examples

### Example 1: European Expansion for a US SaaS Company
**Prompt:** "Plan expansion into the European market for our US-based HR tech platform with $10M ARR."
The plan would rank European markets (UK first due to language alignment and existing customer demand, followed by Germany and France), detail GDPR compliance requirements including data residency in EU data centers, recommend starting with an EOR for the first 3 UK hires (country manager, solutions engineer, customer success) before establishing a subsidiary at 10 employees, create a localization roadmap starting with GBP/EUR pricing and UK payroll compliance, model a standalone P&L showing $1.2M setup investment and 18-month path to contribution margin positive, and set 6-month milestone of 15 UK customers.

## Advanced Techniques
- **Hub-and-spoke model** — Establish a regional hub (e.g., London for EMEA, Singapore for APAC) with full support capabilities and use it to serve adjacent markets with lighter presence before justifying in-country operations
- **International customer advisory board** — Recruit 5-10 international customers to advise on localization priorities, cultural nuances, and market-specific requirements before committing resources
- **Multi-country regulatory tracker** — Build a living document that tracks regulatory requirements, compliance status, and upcoming changes for every market you are in or evaluating
- **International talent brand building** — Invest in employer brand in target markets 6 months before hiring through local events, content, and job board presence to build a pipeline of candidates

## Common Mistakes
- Assuming what works in the home market will work abroad without adaptation, which ignores cultural, regulatory, and competitive differences
- Underestimating regulatory compliance costs and timelines, which can delay market entry by 6-12 months and cost hundreds of thousands in legal and technical fees
- Expanding internationally before achieving product-market fit domestically, which exports a broken model to a harder environment
- Trying to manage international operations entirely from headquarters without local leadership, which creates slow decision-making and cultural blind spots
- Launching in too many countries simultaneously, which spreads resources thin and prevents any single market from reaching critical mass
` },
  { id: 'pivot-strategy', name: 'Pivot Strategy', category: 'business', description: 'Evaluate when and how to pivot a business with structured analysis of signals, options, and execution planning.', tags: ['pivot', 'startup', 'strategy', 'adaptation'], downloads: 3230, badge: 'new', date: '2026-04-02', content: `---
name: Pivot Strategy
trigger: When asked to evaluate whether to pivot or plan a business pivot
version: 1.0.0
---

# Pivot Strategy

## Purpose
Evaluate whether a pivot is necessary and plan the execution systematically. A well-executed pivot preserves the insight learned while changing the approach. Most successful startups pivoted at least once — Slack, Instagram, Twitter, and YouTube all emerged from pivots. The key is distinguishing between temporary setbacks that require persistence and fundamental flaws that require a change in direction. This skill provides the framework for making that distinction objectively and executing the pivot efficiently.

## When to Trigger
- Key metrics have been declining for 3+ months despite significant effort and multiple iteration cycles
- The team has spent 12+ months attempting to achieve product-market fit without reaching the 40% Sean Ellis threshold
- A new market opportunity has emerged that is clearly more attractive and leverages existing assets
- A fundamental market shift (regulation, technology, competitive entry) has invalidated the core business model

## Context Gathering
Before starting, check:
- What specific evidence suggests the current strategy is not working (metrics, customer feedback, market data)?
- How long has the current strategy been pursued, and what experiments have been tried?
- What assets does the company have that could be redeployed (technology, team, customer relationships, market knowledge)?
- What is the current financial runway, and how does it constrain pivot options?

## Core Rules

1. **Identify pivot signals objectively.** Declining metrics for 3+ months, inability to achieve product-market fit after significant effort, a better adjacent opportunity validated by data, or fundamental market shifts that invalidate the current model. Use data, not emotions, to diagnose the need.
2. **Catalog what to keep.** Before pivoting away from anything, identify the assets worth preserving: customer relationships, technology, team expertise, market knowledge, and brand trust. The best pivots leverage 60%+ of existing assets.
3. **Evaluate pivot types.** Customer segment pivot (same product, different market), problem pivot (same customer, different problem), solution pivot (same problem, different solution), channel pivot, revenue model pivot, or technology pivot. Name the type clearly because it determines what changes and what stays.
4. **Set a 90-day validation plan.** Treat the pivot like a new startup. Define the top 3 assumptions, design experiments to test them, and set pass/fail criteria within 90 days. A pivot without a validation plan is just guessing in a new direction.
5. **Communicate the pivot honestly.** Tell your team, investors, and customers what changed and why. Frame it positively: "We learned X and are applying that learning to a bigger opportunity." Transparency maintains trust and prevents rumor.
6. **Assess runway implications.** Calculate how the pivot affects burn rate and runway. Some pivots are capital-light (customer segment pivot) while others require significant reinvestment (technology pivot). Ensure you have enough runway to validate the new direction.
7. **Get investor alignment before executing.** If the company has external investors, present the pivot rationale and plan before execution. Investors who are surprised by pivots lose trust; investors who are consulted become allies.
8. **Plan the team transition.** Some pivots require different skills than the current team possesses. Honestly assess which team members are critical for the new direction, which can be retrained, and whether new hires are needed.
9. **Define the minimum viable pivot.** What is the smallest version of the pivot you can test? A customer segment pivot might require only changing the marketing focus. A technology pivot might require 3 months of rebuilding. Find the least-cost way to validate.
10. **Set a commitment timeline.** After pivoting, commit to the new direction for at least 6 months before evaluating another pivot. Serial pivoting signals that the problem is decision-making quality, not strategy selection.

## Output Format
Pivot analysis document with evidence-based signal assessment, current asset inventory (technology, team, customers, knowledge), pivot type recommendation with rationale, 90-day validation plan (assumptions, experiments, pass/fail criteria), communication strategy (team, investors, customers), financial impact assessment including runway implications, team transition plan, and commitment timeline with interim checkpoints.

## Examples

### Example 1: Customer Segment Pivot for a Fintech Startup
**Prompt:** "Our personal finance app has struggled to gain traction with consumers after 18 months. Should we pivot to serving small businesses?"
The analysis would evaluate pivot signals (2% month-over-month growth, 15% Sean Ellis score, high CAC), inventory existing assets (strong financial data engine, regulatory licenses, 8-person engineering team with fintech expertise), classify this as a customer segment pivot, propose a 90-day plan to validate with 20 small business customer interviews and a concierge MVP serving 5 businesses, assess that the pivot extends runway by reducing B2C marketing spend, and recommend communicating to investors within 2 weeks with the evidence and plan.

## Advanced Techniques
- **Pivot thesis documentation** — Write a one-page "pivot thesis" that states what you believed before, what evidence changed your mind, and what you now believe. This creates institutional learning and prevents circular pivots
- **Customer bridge strategy** — Identify existing customers whose needs align with the new direction and convert them into design partners for the pivoted product, preserving relationships and revenue
- **Parallel validation** — If runway permits, run small experiments validating the pivot direction while maintaining the core business, reducing the risk of an all-or-nothing switch
- **Pivot pattern analysis** — Study companies in your industry that pivoted successfully and identify common patterns (what they kept, what they changed, how long validation took) to benchmark your plan

## Common Mistakes
- Pivoting based on one piece of anecdotal feedback instead of a pattern across multiple data points, which leads to whiplash changes
- Pivoting so frequently that no strategy gets a fair chance to work, signaling indecisiveness rather than adaptability
- Failing to communicate the pivot to all stakeholders, which creates confusion, erodes trust, and generates resistance
- Throwing away all existing assets and starting completely from scratch, which wastes the most valuable learning and capabilities
- Confusing a pivot (fundamental change in strategy) with an iteration (improvement to the existing approach), which leads to premature abandonment of viable strategies
` },
  { id: 'exit-strategy', name: 'Exit Strategy', category: 'business', description: 'Plan and evaluate exit strategies including acquisition, IPO, and secondary sale with timeline and valuation considerations.', tags: ['exit', 'acquisition', 'ipo', 'liquidity'], downloads: 2560, badge: '', date: '2026-04-08', content: `---
name: Exit Strategy
trigger: When asked to plan an exit strategy or evaluate exit options
version: 1.0.0
---

# Exit Strategy

## Purpose
Evaluate exit options and plan the most advantageous path to liquidity for founders, investors, and employees. Exit planning should start years before the actual event to maximize value. The exit is not just a financial transaction — it determines the legacy of the company, the outcome for the team, and the return for investors. Companies that plan their exit strategically achieve 2-3x higher valuations than those that exit reactively.

## When to Trigger
- Founders or investors are beginning to think about liquidity timelines (typically 2-3 years out)
- An unsolicited acquisition inquiry has been received and the team needs a framework for evaluating it
- The company is approaching a scale where IPO becomes viable and needs to assess readiness
- A founder wants to partially exit through a secondary sale and needs to understand the implications

## Context Gathering
Before starting, check:
- What is the company's current stage, revenue, growth rate, and profitability?
- What does the cap table look like, including liquidation preferences that affect waterfall payouts?
- Who are the most likely acquirers or strategic buyers, and what relationships exist?
- What are the investor expectations for return multiples and timeline?

## Core Rules

1. **Evaluate all exit types.** Strategic acquisition (sold to a larger company), financial acquisition (sold to PE), IPO (public offering), merger, management buyout, and secondary sale. Each has different valuation implications, timelines, and post-exit obligations.
2. **Start preparation 2-3 years early.** Clean up financials, resolve legal issues, document intellectual property, reduce customer concentration, and build a management team that can operate without founders. Exit readiness is not a 6-month project.
3. **Build relationships with potential acquirers.** Strategic acquirers buy companies they know. Pursue partnerships, integrations, and co-marketing with potential acquirers 2+ years before a desired exit. The best acquisitions are relationships, not transactions.
4. **Optimize for the right metric.** Acquirers value different things: revenue multiple for SaaS, user metrics for consumer, IP for deep tech, and talent for acqui-hires. Know what your likely buyers will optimize for and build accordingly.
5. **Model the waterfall.** Use the cap table to model what each stakeholder receives at various exit prices. Liquidation preferences can dramatically change outcomes at different price points. Ensure founders understand their personal economic outcome.
6. **Create competitive dynamics.** Never negotiate with a single buyer. Even if you have a preferred acquirer, engage 2-3 others simultaneously to create urgency, improve terms, and provide a BATNA if the preferred deal falls through.
7. **Understand post-exit obligations.** Most exits include earnouts, non-competes, transition periods, and lock-up requirements. Model the full 2-3 year post-exit impact, not just the headline price.
8. **Consider partial liquidity options.** Secondary sales, structured dividends, and recap financing can provide partial liquidity without requiring a full exit. This relieves pressure on founders while preserving optionality.
9. **Prepare the management team.** Buyers pay premiums for companies with strong management teams that do not depend on founders. Invest in developing a leadership bench 2+ years before exit.
10. **Engage experienced advisors early.** Hire an investment banker or M&A advisor for transactions above $20M. Their fee (typically 1-3%) is recovered many times over through better deal structure, higher valuation, and competitive process management.

## Output Format
Exit strategy analysis with option comparison matrix (acquisition vs. IPO vs. PE vs. secondary), preparation checklist with 2-year timeline, acquirer target list with relationship status and strategic rationale, valuation model using appropriate methodology (revenue multiples, DCF, comparable transactions), waterfall analysis at 5+ exit prices showing payouts to each stakeholder class, post-exit obligation summary, and next steps with immediate action items.

## Examples

### Example 1: SaaS Company Exit Planning
**Prompt:** "Develop an exit strategy for a $15M ARR SaaS company growing 60% YoY with 3 years of venture funding."
The analysis would compare strategic acquisition ($150-200M based on 10-13x ARR multiple), PE recapitalization ($120-150M with founder rollover), and IPO readiness (2-3 years away based on $50M ARR threshold). It would identify 8 potential strategic acquirers in the marketing technology space, model the waterfall showing that at $175M the founders receive $52M after liquidation preferences, recommend building relationships with the top 4 acquirers through integration partnerships over the next 18 months, and suggest a secondary sale of 15% of founder shares to reduce pressure for an immediate exit.

## Advanced Techniques
- **Reverse merger targeting** — Study recent acquisitions in your space to identify what buyers paid and why, then reverse-engineer what your company needs to look like to achieve similar multiples
- **IPO readiness audit** — Engage a Big 4 firm to conduct an IPO readiness assessment covering financial reporting, internal controls, board composition, and management depth
- **Dual-track process** — Simultaneously prepare for both an IPO and a private sale, using one process as leverage for the other and preserving the option to choose the better outcome
- **Employee outcome planning** — Model what equity payouts look like for each employee tier at various exit prices and use this to design retention packages that keep key employees through the exit process

## Common Mistakes
- Waiting until you need to exit due to runway pressure, which signals desperation and dramatically reduces leverage and valuation
- Ignoring secondary sale options that could provide partial liquidity earlier, reducing personal financial stress without forcing a premature full exit
- Letting one potential acquirer monopolize the process without alternatives, eliminating competitive tension that drives higher valuations
- Focusing on the headline price without modeling the after-tax, after-preference, after-earnout proceeds that each stakeholder actually receives
- Underestimating the emotional and operational impact of exit processes on the founding team and company performance during the transaction
` },
  { id: 'corporate-innovation', name: 'Corporate Innovation', category: 'business', description: 'Design corporate innovation programs that balance exploration with exploitation and bring startup speed inside large organizations.', tags: ['innovation', 'corporate', 'intrapreneurship', 'transformation'], downloads: 3140, badge: '', date: '2026-03-10', content: `---
name: Corporate Innovation
trigger: When asked to design an innovation program or foster innovation in a large organization
version: 1.0.0
---

# Corporate Innovation

## Purpose
Design innovation programs that enable large organizations to explore new opportunities without disrupting the core business. The challenge is creating startup-like speed within corporate constraints while leveraging the assets (distribution, brand, capital, data) that startups lack. Corporate innovation bridges the gap between the company's current business model and the future threats and opportunities that will define the next decade.

## When to Trigger
- An established company faces disruption from startups or technology shifts and needs an organized innovation response
- Leadership wants to create new growth vectors beyond the core business and needs a structured approach
- An existing innovation lab is underperforming and needs to be restructured for better results
- A corporate strategy review has identified emerging opportunities that cannot be pursued through the existing business units

## Context Gathering
Before starting, check:
- What is the company's current innovation maturity (ad hoc experiments, formal program, or nothing)?
- What budget and executive sponsorship are available for innovation?
- What are the biggest competitive threats or market shifts that innovation should address?
- What previous innovation efforts have been attempted, and why did they succeed or fail?

## Core Rules

1. **Separate the innovation unit.** Give innovation teams their own budget, metrics, and decision-making authority. Requiring innovation projects to follow the same approval process as the core business kills them through delays that are measured in quarters when startups move in days.
2. **Use the Three Horizons model.** Horizon 1 (core business optimization, 70% of resources), Horizon 2 (adjacent opportunities, 20%), Horizon 3 (breakthrough innovation, 10%). Fund all three explicitly because without a formal allocation, Horizon 1 always consumes everything.
3. **Adopt lean startup methods.** Run innovation projects as experiments with hypotheses, MVPs, and pivot-or-persevere decisions at defined gates. Kill projects that fail validation quickly and without stigma — fast failure is a feature, not a bug.
4. **Measure differently.** Innovation metrics are not the same as core business metrics. Track experiments run, hypotheses validated, speed to learning, and pipeline of validated opportunities. Revenue is the wrong metric for early-stage innovation.
5. **Create a pathway to scale.** Define how successful innovations transition from the innovation unit to the core business. This handoff is where most corporate innovation fails because the receiving business unit treats the innovation as a foreign object.
6. **Secure executive sponsorship at the C-suite level.** Innovation without executive air cover will be defunded at the first quarterly budget review. The sponsor must be willing to protect the innovation budget through at least 3 cycles of uncertain returns.
7. **Recruit entrepreneurial talent.** Corporate innovation requires people who are comfortable with ambiguity, rapid iteration, and failure. They are different from the operational excellence talent that runs the core business, and recruiting them requires different processes.
8. **Create a stage-gate process.** Define clear gates between Explore (validate problem), Validate (test solution), and Scale (build the business). Each gate has specific evidence requirements and investment levels, creating discipline without bureaucracy.
9. **Leverage corporate assets as unfair advantages.** The most successful corporate innovations use assets that startups cannot access: existing customer relationships, distribution channels, data, brand credibility, and regulatory expertise. Design each project to exploit at least one corporate asset.
10. **Build an innovation portfolio.** Manage innovation projects as a portfolio with diversified risk: some near-term bets (18 months to revenue), some medium-term (2-3 years), and some exploratory (5+ years). Portfolio diversification prevents dependence on any single bet.

## Output Format
Innovation program design with executive sponsorship structure, governance model, funding mechanism and Three Horizons allocation, stage-gate process with evidence requirements per gate, innovation metrics framework (distinct from core business KPIs), team structure and recruitment profile, portfolio management approach, core-business integration pathway, and success criteria for the program itself at 12 and 24 months.

## Examples

### Example 1: Corporate Innovation Lab for a Financial Services Firm
**Prompt:** "Design an innovation program for a traditional bank that needs to respond to fintech disruption."
The program would establish a dedicated innovation lab of 12 people reporting to the Chief Strategy Officer, allocate $5M annual budget across Horizon 2 (embedded banking APIs for partner distribution) and Horizon 3 (DeFi and digital asset custody), adopt a 4-stage gate process (Discover, Validate, Build, Scale) with bi-monthly portfolio reviews, leverage the bank's regulatory licenses and customer base as unfair advantages, measure by hypotheses validated per quarter and customer validation scores rather than revenue, and define the handoff process to the retail or commercial banking divisions when an innovation reaches $1M revenue.

## Advanced Techniques
- **Innovation accounting** — Implement a dedicated accounting framework for innovation that tracks investment per experiment, cost per validated learning, and portfolio return over time, providing financial rigor without applying core business ROI expectations
- **Corporate venturing complement** — Combine internal innovation with a corporate venture capital arm that invests in relevant startups, providing early visibility into disruptive trends and potential acquisition or partnership opportunities
- **Reverse innovation challenges** — Invite employees from across the organization to submit innovation proposals through a structured challenge process, tapping the distributed innovation potential of the entire workforce
- **Innovation sabbatical program** — Allow high-performing employees to spend 3-6 months on innovation projects, creating a talent pipeline for the innovation unit while building innovation culture in the core business

## Common Mistakes
- Applying core business ROI expectations to early-stage innovation, which kills projects before they have time to validate their potential
- Requiring innovation teams to use existing corporate technology stacks, which slows development and constrains what can be built
- Celebrating launches instead of validated learning, which incentivizes shipping products rather than finding product-market fit
- Underfunding the innovation program so that it can never achieve meaningful results, creating an "innovation theater" that wastes resources while providing no strategic value
- Failing to define how innovations transition to the core business, causing successful innovations to die in the gap between the lab and the business unit
` },
  { id: 'vendor-evaluation', name: 'Vendor Evaluation', category: 'business', description: 'Evaluate and select vendors using structured scorecards that assess capability, reliability, cost, and strategic fit.', tags: ['vendor', 'evaluation', 'procurement', 'selection'], downloads: 3760, badge: '', date: '2026-02-20', content: `---
name: Vendor Evaluation
trigger: When asked to evaluate vendors or select a technology or service provider
version: 1.0.0
---

# Vendor Evaluation

## Purpose
Evaluate vendors systematically to select the partner that best meets current and future needs. A structured evaluation prevents costly vendor switches and ensures alignment on requirements. Vendor selection decisions typically have 3-5 year financial implications and operational dependencies that affect every team, making the upfront evaluation investment small compared to the cost of a wrong decision.

## When to Trigger
- A team is selecting a new software platform, service provider, or technology vendor
- An existing vendor contract is up for renewal and the team wants to evaluate alternatives before recommitting
- A new business requirement has emerged that the current vendor stack cannot support
- A procurement process requires a formal vendor evaluation to meet compliance or governance standards

## Context Gathering
Before starting, check:
- What specific business need or problem is the vendor expected to solve?
- What is the budget range, contract length, and procurement timeline?
- What integration requirements exist with current systems?
- Are there internal stakeholders with strong preferences or existing vendor relationships?

## Core Rules

1. **Define evaluation criteria before evaluating.** Create a weighted scorecard with 8-12 criteria: functionality, reliability, security, scalability, support quality, pricing, integration ease, vendor stability, and cultural fit. Setting criteria first prevents the demo that impressed you most from biasing the decision.
2. **Require live demonstrations.** Do not evaluate based on marketing materials alone. Provide each vendor with the same evaluation scenario and score their demo against your criteria. Standardized scenarios enable fair comparison.
3. **Check references rigorously.** Talk to 3-5 existing customers of similar size and use case. Ask specifically about implementation challenges, support responsiveness, and hidden costs. References reveal what marketing cannot.
4. **Calculate total cost of ownership.** Include licensing, implementation, training, ongoing maintenance, internal team time, migration costs, and potential switching costs. The cheapest option on paper is rarely the cheapest over 3 years when all costs are included.
5. **Include a pilot or proof of concept.** Before committing long-term, run a 30-60 day pilot with defined success criteria. This reveals issues that demos cannot — integration complexity, actual performance, and day-to-day usability.
6. **Evaluate the vendor's roadmap.** Assess whether the vendor's product direction aligns with your future needs. A vendor that is strong today but moving in a different direction creates a mismatch that grows over time.
7. **Assess the vendor's financial health.** Review available financial data (funding rounds, revenue growth, profitability) to assess the risk of the vendor being acquired, pivoting, or shutting down during your contract term.
8. **Include IT security and compliance review.** Evaluate the vendor's security practices, certifications (SOC 2, ISO 27001), data handling policies, and compliance with your industry's regulatory requirements.
9. **Score with a cross-functional team.** Include representatives from IT, security, end users, and finance in the evaluation. Single-perspective evaluations miss requirements that surface only after the contract is signed.
10. **Negotiate based on competitive insights.** Use the evaluation process to understand each vendor's strengths and weaknesses, then negotiate contracts informed by what you learned about alternatives.

## Output Format
Vendor evaluation document with weighted scorecard (criteria, weights, scores per vendor), demo notes and comparison, reference check summary, TCO comparison over 3 years, security and compliance assessment, pilot results and findings, vendor financial health assessment, and final recommendation with rationale and risk summary.

## Examples

### Example 1: CRM Platform Evaluation
**Prompt:** "Evaluate CRM platforms for our 80-person sales team currently using spreadsheets."
The evaluation would define 10 weighted criteria (lead management 15%, reporting 15%, integration with email 12%, mobile app 10%, pricing 10%, implementation time 10%, support quality 8%, customization 8%, security 7%, vendor stability 5%), shortlist 4 vendors, conduct standardized demos with a scenario of 500 leads through a 4-stage pipeline, check 3 references per vendor, calculate 3-year TCO including implementation and training, run 30-day pilots with the top 2 candidates using 10 sales reps each, and deliver a recommendation with a clear scoring justification.

## Advanced Techniques
- **Blind evaluation rounds** — Have end users evaluate vendors without knowing which vendor they are testing to eliminate brand bias and focus on actual usability
- **Implementation risk scoring** — Create a separate scorecard for implementation risk covering data migration complexity, training requirements, business disruption, and rollback plan feasibility
- **Vendor ecosystem assessment** — Evaluate not just the vendor but their partner ecosystem: implementation partners, training providers, and community resources that affect long-term success
- **Contract negotiation playbook** — Based on evaluation findings, prepare a negotiation strategy that leverages competitive alternatives, long-term commitment, and reference participation for better pricing and terms

## Common Mistakes
- Selecting vendors based primarily on price without considering total cost of ownership, which ignores implementation, training, and ongoing management costs
- Evaluating only the incumbent's competitors instead of the full market, which limits options and weakens negotiating position
- Skipping reference checks because you are impressed by the demo, which is designed to showcase the product's best features while hiding weaknesses
- Letting a single stakeholder's preference override the structured evaluation, producing a decision that satisfies one person but fails the broader team
- Failing to negotiate contract terms before signing, accepting the vendor's standard agreement without adjustments for SLAs, termination rights, or price caps
` },
  { id: 'rfp-creation', name: 'RFP Creation', category: 'business', description: 'Write professional RFPs that clearly communicate requirements and enable fair, comparable vendor proposals.', tags: ['rfp', 'procurement', 'requirements', 'vendor'], downloads: 3080, badge: '', date: '2026-03-05', content: `---
name: RFP Creation
trigger: When asked to write a Request for Proposal
version: 1.0.0
---

# RFP Creation

## Purpose
Write RFPs that attract quality responses from the right vendors by clearly communicating requirements, evaluation criteria, and process. A well-written RFP saves time for both the buyer and the vendors by ensuring that proposals are comparable, requirements are understood, and the selection process is transparent. The RFP is also a signaling document — its quality tells vendors whether you are a serious buyer worth investing time in.

## When to Trigger
- A significant procurement decision (typically $50K+) requires a formal vendor selection process
- Multiple vendors need to be compared on a consistent set of requirements and evaluation criteria
- Organizational policy or compliance requirements mandate a formal RFP process for purchases above a threshold
- A complex project requires detailed vendor proposals that go beyond standard product demos or sales conversations

## Context Gathering
Before starting, check:
- What is the project or need the RFP addresses, and has the scope been clearly defined internally?
- What budget range has been approved, and is it realistic for the market?
- Who are the stakeholders who need to contribute requirements and evaluate proposals?
- What is the desired timeline from RFP issuance to vendor selection?

## Core Rules

1. **Include all essential sections.** Organization overview, project background, scope of work, requirements (functional and non-functional), evaluation criteria with weights, timeline, budget range, and submission instructions. Missing sections generate vendor questions that delay the process.
2. **Be specific about requirements.** Separate must-have requirements from nice-to-have. Use testable language: "System must process 1,000 transactions per second" not "System must be fast." Vague requirements produce vague proposals that are impossible to compare.
3. **Share the evaluation criteria.** Tell vendors how you will score their proposals and what matters most. This helps them focus their responses on what you care about and produces higher-quality proposals that are easier to evaluate.
4. **Set a realistic timeline.** Give vendors 3-4 weeks to respond for complex RFPs. Include dates for questions, answers, submission, evaluation, shortlist notification, and final decision. Rushed timelines produce poor proposals and exclude good vendors.
5. **Provide a Q&A process.** Allow vendors to submit questions by a deadline. Compile all questions and answers and share with all vendors simultaneously to maintain fairness and ensure everyone has the same information.
6. **Include a response template.** Provide a structured format for vendor responses that maps to your evaluation criteria. This ensures consistency across proposals and makes scoring faster and more accurate.
7. **State the contract terms upfront.** Include your standard contract terms, payment schedule, and any non-negotiable requirements (insurance, compliance, data handling). This prevents surprises during negotiation after a vendor is selected.
8. **Limit the scope to what matters.** A 100-page RFP signals an organization that is bureaucratic and difficult to work with. Focus on the 20-30 most important requirements and save the detailed specification for the shortlisted vendor stage.
9. **Include real-world scenarios.** Beyond listing requirements, include 2-3 use case scenarios that vendors must address in their proposals. Scenarios reveal whether the vendor understands your actual needs versus just checking feature boxes.
10. **Plan the post-RFP process.** Define what happens after proposals are received: shortlist criteria, demo scheduling, reference checks, pilot plans, and contract negotiation. A well-planned post-RFP process prevents months of drift after proposals arrive.

## Output Format
RFP document with organization overview, project background, scope of work, functional and non-functional requirements matrix (must-have vs. nice-to-have), evaluation criteria with weights, vendor response template, timeline with all key dates, budget range, Q&A process, standard contract terms, use case scenarios, submission instructions, and post-RFP process overview.

## Examples

### Example 1: RFP for Enterprise Data Platform
**Prompt:** "Write an RFP for a cloud data platform to replace our on-premise data warehouse."
The RFP would include organization context (500-person manufacturing company, 2TB daily data volume, 50 analyst users), 25 key requirements organized by data ingestion, transformation, storage, query performance, and security, weighted evaluation criteria (performance 25%, security 20%, ease of migration 20%, total cost 15%, support 10%, vendor stability 10%), 3 use case scenarios (real-time production monitoring, monthly financial close, ad-hoc executive analytics), a 4-week response timeline, and a post-RFP process leading to 2-vendor pilot with decision in 90 days.

## Advanced Techniques
- **Pre-RFP market scan** — Before writing the RFP, conduct a lightweight market scan to understand what is available and at what price points, ensuring requirements are achievable and the budget is realistic
- **Tiered response format** — Structure the RFP response in tiers: executive summary (1 page), solution overview (5 pages), detailed requirements responses (full), and pricing. This lets different evaluators read at their depth
- **Vendor briefing session** — Hold an optional briefing session for all interested vendors to present the project context and answer questions live, improving proposal quality while maintaining fairness
- **Evaluation panel calibration** — Before scoring begins, have the evaluation panel score a sample response together to calibrate scoring standards and definitions, ensuring consistency across evaluators

## Common Mistakes
- Writing requirements so narrowly that only one vendor can satisfy them, which defeats the purpose of a competitive process
- Issuing the RFP without a clear budget range, which wastes time for both buyers and vendors who may be priced entirely outside range
- Evaluating proposals without the pre-defined scorecard, allowing subjective preferences to override the structured criteria
- Making the RFP so long and complex that good vendors decline to participate due to the response burden
- Failing to communicate with vendors during the evaluation process, leaving them uncertain about timelines and next steps
` },
  { id: 'sla-negotiation', name: 'SLA Negotiation', category: 'business', description: 'Negotiate Service Level Agreements that protect your interests with clear metrics, penalties, and escalation procedures.', tags: ['sla', 'negotiation', 'vendor', 'service-level'], downloads: 2740, badge: '', date: '2026-03-22', content: `---
name: SLA Negotiation
trigger: When asked to negotiate or review a service level agreement
version: 1.0.0
---

# SLA Negotiation

## Purpose
Negotiate SLAs that clearly define expected service levels, measurement methods, consequences for breaches, and processes for resolution. A good SLA protects both parties by setting transparent expectations. SLAs are the teeth behind vendor commitments — without well-defined service levels and meaningful remedies, vendor promises are just marketing language. The negotiation process itself surfaces the real capabilities and limitations of a vendor.

## When to Trigger
- A new vendor contract is being negotiated and service level commitments need to be defined
- An existing vendor SLA is up for renewal and needs to be updated based on actual performance
- Service quality from a vendor is declining and the team needs to strengthen SLA protections
- A critical business system is being outsourced and downtime or performance degradation would have significant business impact

## Context Gathering
Before starting, check:
- What services does the vendor provide, and which are most critical to business operations?
- What is the business impact of service degradation or outage (revenue loss per hour, customer impact, operational disruption)?
- What are industry-standard SLA targets for this type of service?
- What is the current vendor's track record on service quality, and are there historical incidents to reference?

## Core Rules

1. **Define metrics precisely.** Each SLA metric should specify what is measured, how it is measured, the measurement period, and the target. "99.9% uptime" must define what counts as downtime and the measurement window because ambiguous definitions always favor the vendor.
2. **Include meaningful remedies.** SLA breaches should trigger service credits, extended contract terms, or escalation rights. Remedies without financial teeth provide no accountability. Service credits should be automatic, not requiring the customer to file a claim.
3. **Separate SLAs by service component.** Availability SLA, performance SLA (response time), support SLA (response and resolution time), and data SLA (backup and recovery). Each may have different targets because the business impact of each component varies.
4. **Include exclusions transparently.** Define what does not count against the SLA: scheduled maintenance windows, force majeure, customer-caused issues. Exclusions should be fair, limited, and clearly defined to prevent abuse.
5. **Build in review and adjustment.** Include a clause for annual SLA review based on actual performance data. SLA targets should increase over time as the vendor matures and as your dependency on the service grows.
6. **Tie SLA severity to business impact.** Define severity levels (P1: full outage, P2: major degradation, P3: minor issue, P4: cosmetic) based on business impact, not technical classification. P1 should have aggressive response and resolution targets.
7. **Include reporting requirements.** Require the vendor to provide monthly SLA performance reports with incident details. Self-reported metrics keep the vendor accountable and provide data for annual reviews.
8. **Negotiate escalation paths.** Define who is contacted at each escalation level and after how many hours. Include the vendor's executive escalation (VP or C-level) for prolonged outages that exceed resolution targets.
9. **Address chronic breach provisions.** Beyond individual incident remedies, include provisions for chronic underperformance: if SLA is missed in 3 of any 6 months, the customer has the right to terminate without penalty or trigger a service improvement plan.
10. **Benchmark against market standards.** Use publicly available SLAs from major vendors (AWS, Azure, Salesforce) as benchmarks. If a vendor offers significantly weaker terms than market standard, push back or reconsider the vendor.

## Output Format
SLA template with metric definitions for each service component, target levels by severity, measurement methodology and reporting requirements, remedies table (credits, escalation, termination rights), exclusions list, escalation matrix with contact levels and timeframes, chronic breach provisions, annual review procedure, and a comparison to market standard benchmarks.

## Examples

### Example 1: Cloud Platform SLA Negotiation
**Prompt:** "Negotiate SLA terms for our critical cloud hosting provider that powers our customer-facing application."
The negotiation would define 4 SLA components (availability target 99.95% monthly, API response time P95 under 200ms, support response P1 within 15 minutes, data backup RPO of 1 hour), set service credits at 10% of monthly fee per 0.1% below availability target (capped at 30%), require 24/7 NOC monitoring with named escalation contacts at VP level for P1 incidents exceeding 2 hours, include a chronic breach clause allowing termination after 3 misses in 6 months, and require monthly performance reports with incident post-mortems for all P1/P2 events.

## Advanced Techniques
- **Business impact quantification** — Calculate the dollar-per-minute cost of outages for each service component and use this to justify the service credit levels you are requesting
- **SLA monitoring independence** — Implement your own monitoring of SLA metrics independent of the vendor's reporting to create an objective record that supports breach claims
- **Composite SLA calculation** — When depending on multiple vendor services that chain together, calculate the composite availability (multiply individual availability percentages) to understand the true end-to-end SLA
- **SLA negotiation escalation** — If the vendor's standard SLA is inadequate, escalate to their enterprise or strategic account team who often have authority to offer custom SLA terms for larger contracts

## Common Mistakes
- Accepting SLAs without understanding how metrics are measured, which allows vendors to define measurement in ways that minimize reported breaches
- Negotiating only uptime when performance and support matter equally to end-user experience
- Setting SLA targets so low that they provide no meaningful protection and are never breached even when service quality is poor
- Failing to include automatic service credits, instead requiring the customer to file claims which most organizations forget or lack resources to do
- Not including termination rights for chronic SLA failures, trapping the customer in a contract with an underperforming vendor
` },
  { id: 'outsourcing-strategy', name: 'Outsourcing Strategy', category: 'business', description: 'Develop outsourcing strategies that reduce costs while maintaining quality through proper vendor selection and governance.', tags: ['outsourcing', 'offshoring', 'vendor', 'operations'], downloads: 2460, badge: '', date: '2026-04-01', content: `---
name: Outsourcing Strategy
trigger: When asked to develop an outsourcing strategy or evaluate outsourcing options
version: 1.0.0
---

# Outsourcing Strategy

## Purpose
Design outsourcing strategies that capture cost advantages while managing quality, security, and knowledge risks. Successful outsourcing requires more management, not less — plan the governance model before signing contracts. The decision to outsource is fundamentally a make-vs-buy decision that affects organizational capabilities, cost structure, and flexibility for years. When done well, outsourcing frees the organization to focus on differentiating activities; when done poorly, it creates quality problems, security risks, and hidden costs that exceed the original savings.

## When to Trigger
- A company is scaling rapidly and needs to augment capacity faster than internal hiring allows
- Leadership is evaluating cost reduction strategies and outsourcing is being considered for non-core functions
- A specific function (IT support, payroll, QA testing, customer service) has been identified as an outsourcing candidate
- An existing outsourcing arrangement is underperforming and needs to be restructured or replaced

## Context Gathering
Before starting, check:
- What functions or processes are being considered for outsourcing, and are they well-documented?
- What is the current cost of performing these functions internally (fully loaded with overhead)?
- What are the quality, security, and compliance requirements for the functions being considered?
- What is the company's previous experience with outsourcing, and what lessons were learned?

## Core Rules

1. **Outsource the right functions.** Outsource commoditized, well-defined, non-core activities. Keep strategic, proprietary, and customer-facing functions in-house. Use a core/context framework to classify every function before making the decision.
2. **Define the operating model.** Choose between staff augmentation (you manage), managed services (vendor manages), and outcome-based (vendor delivers results). Each requires different governance overhead and produces different risk profiles.
3. **Build knowledge transfer plans.** Document processes, create runbooks, and plan a structured knowledge transfer period of 4-12 weeks depending on complexity. Poor KT is the leading cause of outsourcing failure and the most common source of post-transition quality problems.
4. **Establish governance from day one.** Define reporting cadence, quality metrics, escalation paths, and regular business reviews. Assign a dedicated relationship manager on both sides who is empowered to make decisions.
5. **Protect intellectual property.** Include IP ownership clauses, non-compete provisions, data handling agreements, and audit rights in the contract. Review security practices annually because risks evolve.
6. **Calculate the true cost comparison.** Compare fully-loaded internal costs (salary, benefits, management time, tools, office space) against outsourcing costs (vendor fees, transition costs, governance overhead, quality rework). Include hidden costs on both sides.
7. **Plan the transition in phases.** Start with a pilot of 1-2 processes before outsourcing the full scope. Use the pilot to test the vendor relationship, KT process, and governance model before scaling.
8. **Maintain internal expertise.** Keep at least one internal expert per outsourced function who can evaluate vendor quality, manage the relationship, and provide continuity if the vendor relationship ends. Complete dependency on the vendor is a strategic risk.
9. **Include exit provisions.** Define data return, knowledge transfer back, transition assistance, and timeline for the vendor to support migration to a new provider or back in-house. Without exit provisions, you are locked in.
10. **Review and optimize annually.** Conduct an annual review of each outsourcing relationship measuring cost savings achieved, quality metrics, innovation contribution, and relationship health. Restructure or re-insource functions that underperform.

## Output Format
Outsourcing strategy document with function classification (core vs. context), candidate function assessment, vendor selection criteria and shortlist, operating model recommendation, detailed knowledge transfer plan, governance framework with metrics and escalation, IP and security protection requirements, transition plan with pilot phase, cost comparison (internal vs. outsourced), exit provisions, and annual review process.

## Examples

### Example 1: Customer Support Outsourcing Strategy
**Prompt:** "Develop an outsourcing strategy for our Tier 1 customer support, currently handled by 15 internal agents at $1.2M annually."
The strategy would classify Tier 1 (password resets, billing inquiries, FAQ responses) as context (outsource candidate) while keeping Tier 2/3 (technical troubleshooting, escalations) as core (in-house), evaluate 3 BPO vendors on quality scores, language capability, technology platform, and cultural fit, propose a managed services model with outcome-based SLAs (90% CSAT, 80% first-contact resolution), plan an 8-week KT period with 3 internal agents staying on as quality monitors, project $400K annual savings after governance costs, and include a 90-day termination clause with 30-day KT-back period.

## Advanced Techniques
- **Dual-vendor strategy** — Split outsourced work between two vendors to create competitive tension, reduce dependency risk, and benchmark performance against each other
- **Outcome-based pricing** — Structure contracts around measurable outcomes (tickets resolved, processes completed, SLAs met) rather than hourly rates, aligning vendor incentives with your goals
- **Automation-first assessment** — Before outsourcing, evaluate whether the function can be automated instead. Automation may provide better cost savings without the management overhead of outsourcing
- **Cultural alignment workshops** — Conduct joint workshops between internal teams and the outsource partner to build relationships, align on values, and create a shared understanding of quality expectations

## Common Mistakes
- Outsourcing core competencies that differentiate the business, which transfers strategic capability to an external party
- Choosing vendors solely based on lowest hourly rate, which typically produces the lowest quality and highest management overhead
- Assuming outsourcing eliminates the need for internal management, when it actually requires dedicated relationship management and quality oversight
- Failing to document processes before outsourcing, which transfers tribal knowledge to the vendor and creates dependency
- Underestimating transition costs and the productivity dip during knowledge transfer, which can take 3-6 months to fully resolve
` },
  { id: 'supply-chain-management', name: 'Supply Chain Strategy', category: 'business', description: 'Design supply chain strategies that balance cost, speed, reliability, and resilience for physical and digital products.', tags: ['supply-chain', 'logistics', 'operations', 'resilience'], downloads: 2890, badge: '', date: '2026-03-15', content: `---
name: Supply Chain Strategy
trigger: When asked to design or improve a supply chain strategy
version: 1.0.0
---

# Supply Chain Strategy

## Purpose
Build supply chain strategies that deliver products to customers at the right cost, speed, and quality while being resilient to disruptions. Supply chain design is a competitive advantage, not just an operational concern. Companies like Amazon, Zara, and Toyota built market dominance through supply chain innovation. A well-designed supply chain balances the competing demands of cost efficiency, delivery speed, product quality, and resilience to disruption.

## When to Trigger
- A company is designing its supply chain for a new product or entering a new market
- Supply chain costs are too high, delivery times are too slow, or quality problems are damaging customer satisfaction
- A disruption (pandemic, supplier failure, geopolitical event) has exposed supply chain vulnerabilities that need to be addressed
- The business is scaling rapidly and the current supply chain cannot handle the increased volume

## Context Gathering
Before starting, check:
- What products or services does the supply chain support, and what are the key cost, speed, and quality requirements?
- Who are the current suppliers, and what is the degree of supplier concentration risk?
- What is the demand pattern (steady, seasonal, highly variable) and forecasting accuracy?
- What disruptions have occurred in the past, and how were they handled?

## Core Rules

1. **Map the end-to-end chain.** Visualize every step from raw material to customer delivery, including suppliers, manufacturing, warehousing, distribution, and last-mile delivery. Identify bottlenecks and single points of failure because you cannot optimize what you have not mapped.
2. **Diversify critical suppliers.** For any component or service where a single supplier failure would halt operations, qualify at least two alternatives. Geographic diversity protects against regional disruptions including weather, politics, and infrastructure failures.
3. **Balance inventory strategy.** Use ABC analysis to classify inventory. A-items (high value, critical): tight control with safety stock. B-items (moderate): periodic review. C-items (low value): minimal oversight. Match inventory levels to demand variability and lead times.
4. **Build demand forecasting capability.** Combine historical data, market signals, and machine learning to forecast demand. Share forecasts with suppliers to reduce the bullwhip effect where small demand changes amplify into large supply swings.
5. **Plan for disruption.** Maintain safety stock for critical items, develop alternative shipping routes, and create a supply chain crisis playbook. The supply chain that bends but does not break wins in the long run.
6. **Optimize for total landed cost.** Evaluate costs across the entire chain: procurement, manufacturing, logistics, warehousing, duties, and returns. Optimizing one link can increase costs in another — only total landed cost reveals the true economics.
7. **Design for visibility.** Implement tracking and monitoring at every stage of the supply chain so that problems are detected in hours, not weeks. Real-time visibility enables proactive management rather than reactive firefighting.
8. **Align supply chain strategy with business strategy.** Cost-leadership businesses need lean, efficient supply chains. Differentiation businesses need responsive, flexible supply chains. The supply chain design must match the competitive strategy.
9. **Build supplier relationships strategically.** Treat tier-1 suppliers as strategic partners with shared goals, regular business reviews, and joint improvement initiatives. Transactional relationships produce transactional behavior during crises.
10. **Measure and improve continuously.** Track supply chain KPIs (on-time delivery, fill rate, inventory turns, total landed cost, supplier lead times) monthly and set improvement targets. Supply chain excellence is a continuous journey.

## Output Format
Supply chain strategy document with end-to-end chain map, supplier risk assessment with diversification plan, ABC inventory classification and policy, demand forecasting approach and accuracy targets, resilience plan with disruption scenarios, total landed cost analysis, visibility and tracking requirements, KPI dashboard definition, and continuous improvement roadmap.

## Examples

### Example 1: DTC E-Commerce Supply Chain Design
**Prompt:** "Design the supply chain for a direct-to-consumer home goods brand launching with 50 SKUs and expected volume of 5,000 orders per month."
The strategy would map the chain from contract manufacturers in Vietnam through ocean freight to a US 3PL warehouse to last-mile carriers, diversify manufacturing across 2 factories in different regions, implement ABC classification (10 hero products as A-items with 8-week safety stock), establish weekly demand forecasting using sales velocity and marketing calendar, select a 3PL with bi-coastal warehouses to reduce shipping time and cost, and plan for disruption with air freight backup for A-items and a secondary 3PL on standby.

## Advanced Techniques
- **Digital twin modeling** — Build a digital simulation of the supply chain to test scenarios (demand spikes, supplier failures, route closures) before they happen and optimize inventory and logistics decisions
- **Vendor-managed inventory (VMI)** — For stable, high-volume components, shift inventory management to the supplier who maintains stock levels based on shared demand data, reducing your carrying costs and stockout risk
- **Near-shoring evaluation** — Assess whether moving production closer to the customer (Mexico instead of China for US market) reduces total landed cost and lead time while improving supply chain resilience
- **Circular supply chain design** — Incorporate reverse logistics for returns, refurbishment, and recycling to reduce waste, recover value, and meet growing sustainability requirements

## Common Mistakes
- Optimizing solely for cost at the expense of resilience, which creates a supply chain that breaks under stress
- Relying on single suppliers for critical components, creating catastrophic risk from a single point of failure
- Ignoring demand variability when setting inventory levels, leading to either stockouts (lost sales) or overstock (tied-up capital)
- Treating the supply chain as an operations problem rather than a strategic asset that directly affects customer experience and competitive positioning
- Failing to invest in visibility and monitoring, which means problems are discovered when customers complain rather than when they can still be prevented
` },
  { id: 'process-improvement', name: 'Process Improvement', category: 'business', description: 'Identify and eliminate process inefficiencies using lean, Six Sigma, and continuous improvement methodologies.', tags: ['process', 'lean', 'six-sigma', 'efficiency'], downloads: 4120, badge: '', date: '2026-02-12', content: `---
name: Process Improvement
trigger: When asked to improve a business process or reduce inefficiency
version: 1.0.0
---

# Process Improvement

## Purpose
Systematically identify and eliminate process waste to improve speed, quality, and cost. Process improvement should be data-driven, customer-focused, and never-ending. In most organizations, 40-60% of process time is waste — waiting, rework, unnecessary approvals, and manual work that could be automated. Identifying and eliminating this waste directly improves customer experience, employee satisfaction, and profitability.

## When to Trigger
- A process is consistently failing to meet quality, speed, or cost targets and needs systematic optimization
- Customer complaints or employee frustration point to a specific process as a pain point
- A team is scaling and their manual processes are breaking under increased volume
- A lean or Six Sigma initiative is being launched and specific processes have been identified for improvement

## Context Gathering
Before starting, check:
- What is the specific process to be improved, and what are its boundaries (start and end points)?
- What data exists on current performance (cycle time, error rate, throughput, customer satisfaction)?
- Who are the key stakeholders and process participants who should be involved?
- What improvement efforts have been tried before, and what were the results?

## Core Rules

1. **Map the current state first.** Document the existing process step-by-step with timing, handoffs, decision points, and pain points. You cannot improve what you have not measured. Use swimlane diagrams to show which role performs each step.
2. **Identify the 8 wastes.** Look for: Defects, Overproduction, Waiting, Non-utilized talent, Transportation, Inventory, Motion, and Extra-processing (DOWNTIME mnemonic). Every process has at least 3 wastes once you learn to see them.
3. **Measure cycle time and lead time.** Cycle time (time spent actively working) vs lead time (total time including waiting). The gap between them is pure waste and usually the biggest improvement opportunity in any process.
4. **Design the future state with the team.** The people who do the work know it best. Facilitate a session where the process team designs the improved state. This builds ownership and ensures the new process works in practice, not just on paper.
5. **Implement in small iterations.** Do not redesign the entire process at once. Change one step, measure the impact, and iterate. Use PDCA (Plan-Do-Check-Act) cycles to create a rhythm of continuous improvement.
6. **Focus on the constraint.** Identify the bottleneck — the step that limits the entire process throughput. Improving any step that is not the bottleneck will not improve overall performance. Apply the Theory of Constraints.
7. **Automate after simplifying.** First eliminate unnecessary steps, then simplify remaining steps, then automate what remains. Automating a bad process just produces bad results faster.
8. **Establish process metrics and dashboards.** Define 3-5 KPIs for the improved process (cycle time, error rate, throughput, customer satisfaction) and create a visible dashboard. What gets measured gets managed.
9. **Document the standard process.** Create clear, visual standard operating procedures for the improved process. SOPs prevent process drift and enable consistent training of new team members.
10. **Build a continuous improvement culture.** Establish regular process review sessions (monthly or quarterly) where the team identifies new improvement opportunities. Process improvement is not a project — it is a permanent organizational capability.

## Output Format
Process improvement report with current state process map (swimlane diagram with timing), waste analysis identifying specific wastes at each step, bottleneck identification, future state process design with estimated improvements, implementation plan with phased rollout, metrics dashboard (before/after with targets), standard operating procedure for the new process, and continuous improvement schedule.

## Examples

### Example 1: Customer Onboarding Process Improvement
**Prompt:** "Improve our customer onboarding process that currently takes 45 days and has a 30% drop-off rate."
The improvement would map the current 22-step onboarding process revealing 14 days of waiting (contract review, IT provisioning, training scheduling), identify that contract review is the bottleneck (8 days average, done by a single legal reviewer), eliminate 5 unnecessary data collection steps, automate provisioning and training scheduling, add a parallel review track for standard contracts, and project reducing the process to 12 days with a target drop-off rate of 10%. Implementation would be phased: Week 1-2 eliminate unnecessary steps, Week 3-4 automate provisioning, Week 5-6 add parallel legal review.

## Advanced Techniques
- **Value stream mapping** — Extend process mapping to include information flow, material flow, and timeline to create a comprehensive view of value delivery from end to end
- **Statistical process control** — Apply control charts to process metrics to distinguish between common cause variation (systemic) and special cause variation (one-off), targeting the right type of improvement
- **Process mining** — Use process mining software to automatically reconstruct actual process flows from system logs, revealing how work actually flows versus how it is supposed to flow
- **Kaizen events** — Organize intensive 3-5 day improvement workshops that bring together process participants, leadership, and improvement specialists to achieve rapid breakthrough improvements

## Common Mistakes
- Improving a process that should be eliminated entirely, investing effort in optimization when the process adds no value
- Implementing improvements without measuring the baseline first, which makes it impossible to quantify the impact
- Designing the future state without input from the people who execute the process, producing theoretically optimal but practically unworkable designs
- Automating before simplifying, which locks in complexity and waste at machine speed
- Treating process improvement as a one-time project rather than an ongoing organizational discipline
` },
  { id: 'change-management', name: 'Change Management', category: 'business', description: 'Lead organizational change initiatives using structured frameworks that manage resistance and drive adoption.', tags: ['change-management', 'transformation', 'adoption', 'leadership'], downloads: 4650, badge: '', date: '2026-01-18', content: `---
name: Change Management
trigger: When asked to manage organizational change or lead a transformation initiative
version: 1.0.0
---

# Change Management

## Purpose
Lead organizational changes that actually stick by managing the human side of transformation as rigorously as the technical side. Most change initiatives fail not because the solution is wrong, but because adoption was not managed. Research consistently shows that 70% of change initiatives fail to achieve their objectives, and the root cause is almost always inadequate attention to the human factors: resistance, fear, habits, and lack of understanding. This skill provides the framework for managing those factors systematically.

## When to Trigger
- A major organizational change is being planned (new systems, restructuring, process overhaul, cultural transformation)
- A previous change initiative failed or underperformed and the team needs to understand why and retry
- A merger or acquisition requires integrating two organizations with different cultures and processes
- Leadership recognizes that adoption of a recently deployed system or process is far below expectations

## Context Gathering
Before starting, check:
- What is the change being implemented, and what is the expected impact on people's daily work?
- How many people are affected, and across how many departments, locations, or roles?
- What is the organization's history with change (successful transformations build change muscle; failures create cynicism)?
- Who is the executive sponsor, and are they willing to visibly champion the change?

## Core Rules

1. **Build a compelling case for change.** Answer three questions for every stakeholder: Why must we change? Why now? What happens if we do not? Use data and stories together to build urgency because data convinces the mind and stories move the heart.
2. **Follow Kotter's 8-Step model.** Create urgency, build a guiding coalition, form a vision, communicate the vision, empower action, generate short-term wins, consolidate gains, and anchor in culture. Skip no steps — each builds on the previous one.
3. **Identify and activate change champions.** Find 10-15% of the organization who are enthusiastic early adopters. Equip them to influence their peers. Peer influence is 4x more effective than top-down mandates because people trust colleagues more than executives.
4. **Plan for the implementation dip.** Performance typically decreases before it improves as people learn new ways of working. Communicate this expectation upfront and provide extra support during the dip to prevent premature abandonment.
5. **Measure adoption, not just deployment.** Track utilization rates, behavior changes, and business outcome improvements. A system that is deployed but not used has not changed anything — deployment is the beginning of change, not the end.
6. **Over-communicate by 5-10x.** People need to hear a message 7 times before it registers. Use multiple channels (town halls, emails, team meetings, one-on-ones, Slack, posters) and multiple messengers (executives, managers, champions) to ensure saturation.
7. **Address resistance directly.** Identify the specific concerns behind resistance (fear of job loss, comfort with current processes, skepticism about leadership commitment) and address each one with evidence and empathy. Unaddressed resistance goes underground.
8. **Equip managers as change leaders.** Front-line managers have the most influence on employee adoption. Train them on the "why" before the "what," give them talking points, and provide them with answers to the questions their teams will ask.
9. **Celebrate early wins visibly.** Within the first 30-60 days, identify and publicize concrete examples of the change producing positive results. Early wins build momentum and convert skeptics.
10. **Anchor changes in culture.** Changes that are not embedded in processes, policies, incentives, and cultural norms will revert within 6-12 months. Update job descriptions, performance criteria, and standard operating procedures to reflect the new way of working.

## Output Format
Change management plan with compelling case for change document, stakeholder analysis with power/interest grid, communication plan (channels, messages, timing, messengers), training plan by role, champion network with recruitment and enablement approach, manager enablement toolkit, resistance mitigation strategies for each identified concern, adoption metrics dashboard, early win identification plan, and cultural anchoring checklist.

## Examples

### Example 1: CRM System Migration Change Management
**Prompt:** "Lead change management for migrating 200 sales reps from our legacy CRM to Salesforce."
The plan would build urgency using data showing 3 hours/week lost to manual workarounds in the current system, recruit 20 sales reps as champions (10% of the team) through early access and input on configuration, create a 6-week communication cadence starting with executive town hall, train managers first with scenario-based workshops, provide role-specific training (AEs get pipeline management, SDRs get lead routing, managers get reporting), plan for the adoption dip by maintaining parallel system access for 30 days, measure adoption through login rates, pipeline update frequency, and data quality scores, and celebrate the first rep to close a deal entirely in the new system within the first week.

## Advanced Techniques
- **ADKAR model integration** — Use the ADKAR framework (Awareness, Desire, Knowledge, Ability, Reinforcement) to diagnose where each stakeholder group is stuck and target interventions precisely
- **Change impact assessment** — Create a matrix mapping each role to each change element (process, technology, reporting, org structure) rated by degree of impact, revealing which roles need the most support
- **Resistance profiling** — Categorize resistors as rational (have valid concerns that need addressing), emotional (fear-based, need empathy and support), or political (lose power, need negotiation) and design different approaches for each
- **Change readiness pulse surveys** — Deploy bi-weekly 3-question surveys during the change to track readiness, sentiment, and adoption in real-time, enabling rapid course correction

## Common Mistakes
- Treating change as a one-time event instead of a process that unfolds over months with distinct phases requiring different management approaches
- Communicating the change once and expecting it to stick, when repetition across multiple channels and messengers is required for message absorption
- Focusing only on the technical implementation and ignoring the people side, which is the equivalent of building a highway and forgetting to teach people to drive
- Underestimating the timeline for behavior change, which typically takes 3-6 months for full adoption even after system deployment
- Declaring victory too early and withdrawing support, allowing old habits to reassert before new ones are anchored
` },
  { id: 'organizational-design', name: 'Organizational Design', category: 'business', description: 'Design organizational structures that align with strategy, enable decision-making, and scale effectively.', tags: ['org-design', 'structure', 'scaling', 'management'], downloads: 3560, badge: '', date: '2026-03-01', content: `---
name: Organizational Design
trigger: When asked to design or restructure an organization
version: 1.0.0
---

# Organizational Design

## Purpose
Design organizational structures that enable the strategy, optimize decision-making speed, and scale with growth. Organization design is not about drawing boxes on a chart — it is about optimizing how work flows and decisions get made. The right structure amplifies the organization's capabilities; the wrong structure creates friction, politics, and slow execution regardless of how talented the people are.

## When to Trigger
- The company has outgrown its current structure and decision-making is slowing down as scale increases
- A new strategy requires different organizational capabilities or a different grouping of teams
- A merger or acquisition requires integrating two organizational structures
- Employee surveys or exit interviews reveal structural issues (unclear roles, too many layers, cross-team friction)

## Context Gathering
Before starting, check:
- What is the strategic direction, and what organizational capabilities does it require?
- What is the current structure, and what specific problems is it causing (slow decisions, unclear ownership, duplication)?
- How large is the organization, and how fast is it growing?
- What is the organization's appetite for change, and what is the history of previous restructurings?

## Core Rules

1. **Start from strategy, not from people.** Define the key capabilities the organization needs to execute its strategy, then design the structure to build and deploy those capabilities. Fit people to roles, not roles to people, because designing around individuals creates structures that break when people leave.
2. **Optimize for decision speed.** For each major decision type, trace how many handoffs and approvals it requires. Redesign to minimize layers. Push decisions to the people closest to the information because they have the best context.
3. **Choose the right archetype.** Functional (grouped by expertise), divisional (grouped by product/market), matrix (dual reporting), or network (team-of-teams). Each has trade-offs. Match to your strategy's primary dimension of competition.
4. **Define spans of control.** Managers of individual contributors: 6-10 direct reports. Managers of managers: 4-6. Adjust based on task complexity, geographic distribution, and experience levels. Too narrow spans create bureaucracy; too wide spans prevent effective management.
5. **Plan the transition carefully.** Moving from one structure to another disrupts everything. Create a 90-day transition plan with clear communication, role definitions, and decision rights during the interim period.
6. **Define decision rights explicitly.** For each major decision type, specify who decides (D), who is accountable (A), who is consulted (C), and who is informed (I) using a DACI or RACI framework. Unclear decision rights are the primary cause of organizational friction.
7. **Design for communication flow.** The org structure determines which teams naturally communicate and which require intentional cross-functional processes. Identify the most critical cross-team workflows and ensure the structure facilitates them rather than obstructs them.
8. **Build in feedback loops.** Include mechanisms for teams to surface structural problems: skip-level meetings, organizational health surveys, and regular retrospectives. Structure problems are best detected by the people who work within them.
9. **Plan for the next stage of growth.** Design the org structure for the organization you will be in 18-24 months, not the one you are today. Restructuring is expensive and disruptive, so building in growth capacity reduces the frequency of reorganizations.
10. **Address the human impact.** Every restructuring changes someone's role, manager, or career path. Communicate changes with empathy, provide clear transition support, and give people time to adjust. The emotional cost of poor communication exceeds the structural benefit of the reorganization.

## Output Format
Org design proposal with strategic rationale linking structure to strategy, proposed structure chart with reporting lines, decision rights framework (DACI/RACI for key decisions), span of control analysis, communication flow design for critical cross-team workflows, 90-day transition plan with milestones, change management approach for affected employees, risk mitigation strategies, and success metrics to evaluate the new structure.

## Examples

### Example 1: Scaling from Functional to Divisional Structure
**Prompt:** "Redesign our organization from a functional structure (engineering, sales, marketing, support) to a product-based structure as we grow from 1 to 3 product lines."
The proposal would recommend transitioning to a divisional structure with 3 product-line general managers each owning engineering, product, and design resources, while maintaining centralized functions for sales, marketing, finance, and HR to preserve economies of scale. Decision rights would place product roadmap and feature prioritization with product GMs while pricing and brand decisions remain with centralized functions. The transition plan would phase over 90 days: Week 1-2 announce and explain, Week 3-4 assign leadership, Week 5-8 transfer teams, Week 9-12 stabilize with daily cross-functional syncs.

## Advanced Techniques
- **Organizational network analysis** — Map actual communication patterns (email, Slack, meeting data) to visualize how information really flows, revealing whether the formal structure matches the informal network
- **Job architecture design** — Create a comprehensive job level framework (IC1-IC6, M1-M4) with clear criteria for each level, enabling consistent hiring, promotion, and compensation decisions across the organization
- **Team topology mapping** — Apply the Team Topologies framework (stream-aligned, platform, enabling, complicated subsystem) to design teams that optimize for flow of change and reduce cognitive load
- **Scenario-based org modeling** — Model the proposed structure under stress scenarios (key person departure, rapid growth, budget cuts) to test resilience before implementation

## Common Mistakes
- Reorganizing to solve a problem that is actually about people rather than structure, displacing the issue instead of addressing it
- Creating matrix structures without clear decision rights that prevent deadlock, producing an organization where everyone is responsible and no one is accountable
- Changing the org structure more than once per year, which creates change fatigue and prevents any structure from being given time to work
- Designing around current individuals rather than the capabilities needed, creating structures that are fragile and break when people change roles
- Underestimating the productivity cost of reorganization, which typically reduces team output by 20-30% for 2-3 months during the transition
` },
  { id: 'succession-planning', name: 'Succession Planning', category: 'business', description: 'Build succession plans that ensure leadership continuity by identifying, developing, and preparing next-generation leaders.', tags: ['succession', 'leadership', 'talent', 'continuity'], downloads: 2670, badge: '', date: '2026-04-05', content: `---
name: Succession Planning
trigger: When asked to create a succession plan or develop leadership pipeline
version: 1.0.0
---

# Succession Planning

## Purpose
Create succession plans that ensure the organization has ready-now and developing leaders for every critical role. Succession planning is risk management for the most important asset: leadership talent. Without succession planning, every senior departure becomes a crisis that disrupts operations, demoralizes teams, and forces hasty external hiring. With it, leadership transitions become smooth, planned events that strengthen the organization.

## When to Trigger
- An organization is growing and recognizes that key-person dependency creates business risk
- A senior leader is approaching retirement or has indicated plans to transition out of their role
- The board has requested a succession plan for the CEO and executive team as part of governance best practices
- A strategic review has identified leadership bench depth as a critical gap

## Context Gathering
Before starting, check:
- What roles are considered critical to business continuity and strategy execution?
- What is the current leadership bench strength (are there known high-potential employees)?
- What is the organization's track record with internal promotions versus external hires?
- Is there existing performance and potential assessment data (9-box grids, talent reviews)?

## Core Rules

1. **Identify critical roles.** Focus on roles where a vacancy would significantly disrupt operations, revenue, customer relationships, or strategy execution. Typically 15-20% of leadership roles are critical, and these are the ones that warrant formal succession planning.
2. **Assess candidates on two dimensions.** Performance (current contribution) and potential (ability to take on larger roles). Use a 9-box grid to visualize and calibrate across the organization because single-dimension assessments miss future leaders who are in the wrong role today.
3. **Develop Ready Now and Ready In 2 Years candidates.** Each critical role should have at least one Ready Now successor and two developing candidates. If no internal candidates exist, develop an external hiring strategy and accelerate internal development.
4. **Create individual development plans.** For each successor candidate, define the 2-3 experiences, skills, or relationships they need to develop. Assign stretch assignments, mentors, and formal training that specifically close readiness gaps.
5. **Review annually with the board or CEO.** Succession planning should be a board-level agenda item at least once per year. Include emergency succession for the CEO and direct reports because crises do not wait for planned transitions.
6. **Include emergency succession protocols.** For each critical role, define who would assume responsibilities on an interim basis in case of sudden departure, and what support they would need to be effective within 48 hours.
7. **Assess succession readiness honestly.** Use objective criteria to evaluate readiness rather than tenure or loyalty. A candidate who has led P&L responsibility, managed through a crisis, and built a high-performing team is more ready than one who has served longest.
8. **Create cross-functional exposure.** The best successor candidates need experience beyond their current function. Design rotational assignments, cross-functional project leadership, and board presentation opportunities that broaden their perspective.
9. **Align succession with diversity goals.** Review the succession pipeline for representation and proactively develop diverse candidates for critical roles. Succession planning is one of the most powerful levers for improving leadership diversity.
10. **Communicate development intentions transparently.** Candidates in the succession pipeline should know they are being developed for larger roles and what is expected of them. Secrecy around succession prevents candidates from actively pursuing their development.

## Output Format
Succession plan document with critical role register (role, current incumbent, business impact of vacancy), 9-box talent assessment grid, readiness summary by role (Ready Now, Ready in 1-2 Years, external hire needed), individual development plans for each successor candidate (experiences, skills, relationships to develop), emergency succession protocol for immediate transitions, diversity assessment of the pipeline, and annual review calendar.

## Examples

### Example 1: Startup Leadership Succession Plan
**Prompt:** "Build a succession plan for a 100-person startup where the CEO, CTO, and VP Sales are all single points of failure."
The plan would classify all three roles as critical (each would cause 3+ months of disruption if vacant), assess internal candidates using a simplified 9-box revealing the Director of Engineering as Ready-In-12-Months for CTO and the Senior AE as a high-potential future VP Sales candidate, create development plans (Director of Engineering: lead a cross-functional initiative, present at 2 board meetings; Senior AE: manage a small team, own a revenue target), define emergency succession (COO assumes CEO duties, Director of Engineering assumes CTO duties), and flag that there is no internal CEO successor, recommending board-level discussion on external pipeline building.

## Advanced Techniques
- **Succession simulation** — Run tabletop exercises where a critical leader "departs" and the successor assumes the role for a day, revealing readiness gaps in real-time rather than on paper
- **External pipeline building** — For roles where internal successors are 2+ years away, maintain relationships with 3-5 external candidates through advisory roles, speaking engagements, or industry events
- **Development acceleration programs** — Create structured 12-month programs for high-potential successors combining executive coaching, board exposure, P&L ownership, and external education
- **Succession analytics** — Track metrics like internal promotion rate, time-to-fill for critical roles, successor readiness improvement over time, and diversity of the pipeline to measure program effectiveness

## Common Mistakes
- Treating succession planning as an HR exercise instead of a business strategy that directly affects organizational resilience and investor confidence
- Identifying successors without investing in their development, which creates a plan on paper that has no practical readiness behind it
- Making succession plans and never communicating development expectations to candidates, preventing them from actively growing into the role
- Confusing high performance with high potential — the best individual contributor is not necessarily the best future leader
- Creating succession plans that are reviewed once and filed away, never updated as the organization and candidates evolve
` },
  { id: 'risk-management', name: 'Risk Management', category: 'business', description: 'Identify, assess, and mitigate business risks using structured frameworks with probability, impact, and response strategies.', tags: ['risk', 'management', 'mitigation', 'assessment'], downloads: 4890, badge: '', date: '2026-01-15', content: `---
name: Risk Management
trigger: When asked to identify, assess, or manage business risks
version: 1.0.0
---

# Risk Management

## Purpose
Build risk management practices that identify threats before they materialize and prepare response plans that minimize impact. Good risk management turns potential disasters into manageable events. Risk management is not about eliminating all risk — that is impossible and undesirable in any growing business. It is about understanding which risks are worth taking, which must be mitigated, and ensuring the organization is never surprised by a threat it could have anticipated.

## When to Trigger
- A new strategic initiative, product launch, or market entry is being planned and needs risk assessment
- The organization is conducting its annual or quarterly risk review cycle
- An incident or near-miss has occurred and the team needs to update the risk landscape
- A board, investor, or regulatory body requires a formal risk management framework

## Context Gathering
Before starting, check:
- What is the scope of the risk assessment (entire company, specific project, business unit)?
- What existing risk documentation, incident reports, or audits are available?
- Who are the stakeholders who need to participate in risk identification and who will own mitigations?
- What is the organization's risk tolerance (conservative, moderate, aggressive)?

## Core Rules

1. **Categorize risks systematically.** Use categories: Strategic (market, competitive), Operational (process, technology), Financial (liquidity, credit), Compliance (regulatory, legal), and Reputational (brand, trust). Categorization ensures comprehensive coverage and prevents blind spots.
2. **Assess probability and impact.** Score each risk on a 1-5 scale for likelihood and impact. Plot on a risk heat map. Focus attention on the upper-right quadrant (high probability, high impact) because these represent the most urgent threats.
3. **Define response strategies.** For each significant risk, choose: Avoid (eliminate the risk), Mitigate (reduce probability or impact), Transfer (insurance, outsourcing), or Accept (knowingly retain with monitoring). Every risk should have an explicit strategy.
4. **Assign risk owners.** Every risk needs a named person responsible for monitoring triggers and executing the response plan. Unowned risks are unmanaged risks that grow until they become crises.
5. **Review the risk register quarterly.** Add new risks, update assessments based on new information, close resolved risks, and track the status of mitigation actions. The risk landscape shifts constantly and the register must keep pace.
6. **Identify risk triggers and early warning indicators.** For each significant risk, define the observable signals that indicate the risk is materializing. Triggers enable proactive response before full impact, turning surprises into anticipated events.
7. **Quantify risks financially where possible.** Express risk impact in dollar terms: "Customer data breach — estimated $2.5M in remediation, legal costs, and revenue loss." Financial quantification enables comparison across risk categories and justifies mitigation investment.
8. **Consider risk interdependencies.** Some risks amplify others: a market downturn (strategic) plus high debt (financial) plus key person departure (operational) creates a compound crisis worse than any individual risk. Map these cascading relationships.
9. **Include upside risks (opportunities).** Risk management is not only defensive. Identify positive uncertainties — market shifts that could accelerate growth, competitor failures that could create opportunity. Prepare to exploit upside risks when they materialize.
10. **Embed risk awareness in decision-making.** Risk management should not be a separate process but integrated into every major decision. Before approving any initiative, ask: "What are the top 3 risks, and how will we manage them?"

## Output Format
Risk register with categorized risks (strategic, operational, financial, compliance, reputational), probability/impact scores and heat map visualization, response strategy for each risk (avoid, mitigate, transfer, accept), trigger indicators and early warning signs, risk owners with accountability assignments, financial impact quantification for top risks, risk interdependency map, upside risk inventory, quarterly review schedule, and executive summary highlighting the top 5 risks requiring leadership attention.

## Examples

### Example 1: Enterprise Risk Assessment for a SaaS Company
**Prompt:** "Conduct a risk assessment for our 200-person B2B SaaS company preparing for Series C fundraising."
The assessment would identify 25 risks across all categories, with the top 5 being: customer concentration (top 3 customers = 40% of revenue, P4 I5), key-person dependency on the CTO (P3 I5), regulatory risk from pending EU AI Act (P3 I4), competitive threat from well-funded new entrant (P3 I4), and extended sales cycles causing cash flow strain (P4 I3). Each would have response strategies, risk owners, and trigger indicators. The executive summary would highlight customer concentration as the highest priority with a mitigation plan to reduce the top-3 concentration to 25% within 12 months.

## Advanced Techniques
- **Monte Carlo risk simulation** — Assign probability distributions to the top 10 risks and run simulations to estimate the likely aggregate risk exposure, providing a more realistic view than point estimates
- **Risk appetite framework** — Define the organization's risk tolerance thresholds for each category (we accept operational risks up to $500K but avoid any compliance risk above $100K), creating consistent decision-making criteria
- **Bow-tie analysis** — For critical risks, map the causal chain from root causes through the risk event to consequences, with prevention controls on the left and mitigation controls on the right
- **Risk culture assessment** — Survey the organization on risk awareness, reporting comfort, and escalation behavior to identify cultural barriers to effective risk management

## Common Mistakes
- Listing risks without assigning mitigation strategies, which creates a catalog of fears rather than a management tool
- Focusing only on downside risks and ignoring upside opportunities, which makes risk management feel purely defensive and discourages appropriate risk-taking
- Creating a risk register that is never reviewed or updated, allowing it to become a stale document that provides no protection
- Confusing risk identification with risk management — identifying a risk is step one; managing it requires triggers, owners, mitigations, and regular review
- Underestimating the probability of compound events where multiple risks materialize simultaneously, which is when organizations face true existential threats
` },
  { id: 'product-roadmap-strategy', name: 'Product Roadmap Strategy', category: 'business', description: 'Build outcome-driven product roadmaps that align development priorities with business objectives and customer needs.', tags: ['roadmap', 'product', 'strategy', 'prioritization'], downloads: 5740, badge: 'popular', date: '2026-01-08', content: `---
name: Product Roadmap Strategy
trigger: When asked to create or improve a product roadmap
version: 1.0.0
---

# Product Roadmap Strategy

## Purpose
Create product roadmaps that communicate strategic direction, align teams on priorities, and balance customer needs with business objectives. A roadmap is a strategic communication tool, not a project plan. The best roadmaps tell the story of where the product is going and why, creating shared understanding across engineering, design, sales, marketing, and leadership without over-committing to specific timelines or solutions.

## When to Trigger
- A product team is planning the next quarter or year and needs to prioritize a backlog of opportunities
- Stakeholders (sales, executives, board) are requesting visibility into the product direction
- The product has accumulated competing priorities from customers, internal teams, and the competitive landscape
- A new product leader needs to establish their strategic vision and communicate it across the organization

## Context Gathering
Before starting, check:
- What are the company's strategic priorities, and how does product contribute to each?
- What customer feedback, support ticket trends, and usage data should inform prioritization?
- What is the engineering team's capacity, and what ongoing commitments (tech debt, maintenance) consume bandwidth?
- Who are the key stakeholders for the roadmap, and what level of detail do they need?

## Core Rules

1. **Organize by outcomes, not features.** Roadmap themes should be "Reduce onboarding time by 50%" not "Build new onboarding wizard." Outcome-based roadmaps allow flexibility in solution approach and keep the team focused on customer value rather than output.
2. **Use a Now/Next/Later framework.** Now (committed, this quarter), Next (planned, next quarter), Later (exploring, future). Avoid specific dates for items beyond the current quarter because predictions beyond 90 days are unreliable and create false expectations.
3. **Prioritize with a scoring framework.** Use RICE (Reach x Impact x Confidence / Effort) or ICE (Impact x Confidence x Ease) to score initiatives. Make the scoring visible so stakeholders understand trade-offs and prioritization feels fair.
4. **Balance four investment areas.** Allocate across: New features (40%), improvements to existing features (30%), tech debt and infrastructure (20%), and experiments (10%). Adjust ratios based on company stage — early-stage companies weight new features higher; mature products weight improvements and debt higher.
5. **Review and communicate monthly.** Update the roadmap monthly with progress, additions, and reprioritizations. Communicate changes with rationale to stakeholders before they notice because surprises erode trust.
6. **Link every roadmap item to a strategic priority.** Each item on the roadmap should trace directly to a company or product strategy goal. Items that cannot be linked should be questioned — they may be reactive requests rather than strategic investments.
7. **Include customer evidence for each theme.** Attach customer quotes, usage data, churn reasons, or win/loss data to each roadmap theme. Evidence-based prioritization is defensible; opinion-based prioritization is political.
8. **Create audience-specific views.** The engineering team needs technical detail and dependency information. Sales needs customer-facing messaging and timelines. Executives need strategic themes and investment allocation. One roadmap document cannot serve all audiences equally.
9. **Maintain a "not doing" list.** Explicitly document what you have chosen not to build and why. This prevents relitigating deprioritized items every planning cycle and helps stakeholders understand that saying no is a deliberate strategic choice.
10. **Time-bound the Later column.** Items that stay in "Later" for more than 2 quarters should either be promoted or removed. A perpetually growing Later column creates false hope and obscures the actual strategic direction.

## Output Format
Product roadmap with outcome-based themes organized in Now/Next/Later format, prioritization scores with methodology, investment allocation percentages across the four areas, customer evidence for each theme, audience-specific views (executive, engineering, go-to-market), "not doing" list with rationale, monthly communication template, and review cadence schedule.

## Examples

### Example 1: B2B SaaS Product Roadmap
**Prompt:** "Create a product roadmap for our analytics platform that balances enterprise customer demands with product-led growth goals."
The roadmap would organize around 4 outcome themes: Now — "Enable self-serve enterprise onboarding (reduce onboarding from 6 weeks to 1 week)" and "Achieve SOC 2 Type II compliance (unblock 12 enterprise deals in pipeline)"; Next — "Reduce time-to-insight for new users to under 5 minutes (increase activation rate from 25% to 50%)"; Later — "Enable embedded analytics for partner distribution channel." Investment allocation: 35% new capabilities, 30% enterprise improvements, 25% infrastructure and compliance, 10% growth experiments. Each theme would include customer evidence and RICE scores.

## Advanced Techniques
- **Opportunity solution trees** — Map the roadmap hierarchy from strategic outcomes to opportunities to solution candidates, showing stakeholders the thinking behind why specific solutions were chosen
- **Customer-weighted prioritization** — Weight feature requests by the revenue or strategic value of the requesting customers, ensuring that high-value customer needs are reflected in prioritization
- **Dual-track agile integration** — Run discovery work (research and prototyping) in parallel with delivery work, ensuring that the Next column is validated before items move to Now
- **Roadmap health metrics** — Track the percentage of roadmap items delivered on time, the accuracy of effort estimates, and stakeholder satisfaction with roadmap communication to continuously improve the process

## Common Mistakes
- Committing to specific delivery dates more than one quarter out, which creates expectations that the team cannot reliably meet and damages credibility
- Building a roadmap without customer input, which produces a feature list driven by internal assumptions rather than validated customer needs
- Treating the roadmap as immutable instead of a living strategy document, which prevents adapting to new information, competitor moves, and market changes
- Letting sales requests dominate the roadmap without filtering through strategic priorities, which turns the product team into a custom development shop
- Confusing the roadmap with a release plan — the roadmap communicates strategy and direction; the release plan communicates technical delivery details
` },
  { id: 'product-requirements-doc', name: 'Product Requirements Document (PRD)', category: 'business', description: 'Write clear PRDs that align engineering, design, and business on what to build, why, and how to measure success.', tags: ['prd', 'requirements', 'product', 'specification'], downloads: 6380, badge: 'popular', date: '2026-01-03', content: `---
name: Product Requirements Document (PRD)
trigger: When asked to write a PRD or product spec
version: 1.0.0
---

# Product Requirements Document (PRD)

## Purpose
Write PRDs that give engineering and design teams everything they need to build the right thing. A great PRD answers why we are building it, what it does, and how we will know it worked — without prescribing how to build it. The PRD is the bridge between product strategy and engineering execution, and its quality directly determines how well the team understands the goal, how few misunderstandings occur during development, and how aligned the entire team is on what success looks like.

## When to Trigger
- A new feature or product has been prioritized on the roadmap and needs to be specified for engineering and design
- A complex project requires explicit documentation to align multiple teams and stakeholders
- A product initiative has unclear requirements and the team needs a structured document to drive alignment
- A feature is being handed off from discovery to delivery and needs formal specification

## Context Gathering
Before starting, check:
- What customer research, data analysis, or competitive intelligence supports the need for this feature?
- Who are the target users, and what are their specific workflows and pain points?
- What are the technical constraints or dependencies that engineering needs to be aware of?
- What is the expected timeline, and are there external deadlines (customer commitments, partner launches)?

## Core Rules

1. **Lead with the problem and user context.** Describe the user's current pain in vivid detail. Include user quotes, support ticket data, or usage analytics. The team should feel the problem before reading the solution because empathy for the user drives better design decisions.
2. **Define success metrics before features.** State the 2-3 metrics that will prove the feature succeeded. "Increase activation rate from 35% to 50% within 30 days of launch." This aligns the team on the goal, not just the output, and enables objective evaluation post-launch.
3. **Specify requirements at the right level.** Include user stories, acceptance criteria, and edge cases. Do not include implementation details (database schema, API design) — let engineering decide how to build it. Over-specification constrains creativity; under-specification creates ambiguity.
4. **Include wireframes or mockups.** Even rough sketches dramatically reduce ambiguity. Annotate them with explanations of interaction behavior and states (loading, error, empty, full). A picture truly is worth a thousand words of specification text.
5. **Document scope explicitly.** Include a "Not in scope" section that is as detailed as the "In scope" section. This prevents scope creep and sets expectations with stakeholders who may assume more than is being built.
6. **Identify edge cases and error states.** What happens when the user has no data? When the network fails? When they enter invalid input? When they have 10,000 items instead of 10? Documenting edge cases prevents rework when they are discovered during development or QA.
7. **List dependencies and risks.** Identify what the feature depends on (other team's work, API availability, design assets) and what risks could delay or compromise it. Early visibility into dependencies prevents blocked teams.
8. **Include a phased rollout plan.** Define how the feature will be released: internal testing, beta group, percentage rollout, full release. Include rollback criteria — what metrics or feedback would trigger pulling the feature back.
9. **Write for the reader.** Use clear, concise language. Front-load the most important information. Use bullet points and tables for scannability. The PRD is a working document that will be referenced dozens of times during development.
10. **Maintain and update the PRD.** As decisions are made during development, update the PRD to reflect reality. A PRD that diverges from what was built is worse than no PRD because it misleads future teams.

## Output Format
PRD document with problem statement (with customer evidence), target user personas, success metrics with baseline and target values, user stories with acceptance criteria in Given/When/Then format, wireframes or mockups with annotations, scope (in scope and explicitly not in scope), edge cases and error states, dependencies and risks, phased rollout plan with rollback criteria, and timeline with milestones. Target 3-5 pages for standard features, 5-8 pages for complex features.

## Examples

### Example 1: PRD for a Notification System Redesign
**Prompt:** "Write a PRD for redesigning our notification system to reduce notification fatigue and improve engagement."
The PRD would lead with the problem (users receive 47 notifications per day on average, 73% are dismissed without action, and NPS comments cite "notification overload" in 22% of responses), define success metrics (reduce daily notifications to under 15, increase notification action rate from 27% to 50%, improve NPS by 5 points), specify requirements for notification grouping, priority tiers, and user preference controls with acceptance criteria, include wireframes for the notification center redesign, scope out push notification changes for a future phase, and plan a phased rollout starting with 10% of users.

## Advanced Techniques
- **Jobs-to-be-done integration** — Frame the PRD around the specific job the user is trying to accomplish and how the feature enables that job, ensuring the team builds for outcomes rather than features
- **Pre-mortem section** — Include a section asking "If this feature fails, what was the most likely cause?" and address the top 3 risks directly in the specification
- **Design spike recommendations** — For complex features, recommend design spikes (2-3 day prototyping exercises) to reduce uncertainty before committing to full development
- **Analytics instrumentation spec** — Include a specific section defining what events to track, what properties to capture, and what dashboards to build so that success metrics can actually be measured post-launch

## Common Mistakes
- Writing PRDs so long that nobody reads them, burying critical information in pages of unnecessary context (aim for 3-5 pages)
- Specifying the solution without explaining the problem, which robs the engineering team of context they need to make good implementation decisions
- Skipping the success metrics section, making it impossible to evaluate whether the feature achieved its goal after launch
- Including implementation details that should be engineering decisions, constraining the team's ability to find the best technical approach
- Writing the PRD and never updating it during development, creating a document that no longer reflects reality by the time the feature ships
` },
  { id: 'user-story-writing', name: 'User Story Writing', category: 'business', description: 'Write effective user stories with clear acceptance criteria that bridge the gap between business needs and technical implementation.', tags: ['user-stories', 'agile', 'requirements', 'acceptance-criteria'], downloads: 5090, badge: '', date: '2026-02-08', content: `---
name: User Story Writing
trigger: When asked to write user stories or acceptance criteria
version: 1.0.0
---

# User Story Writing

## Purpose
Write user stories that clearly communicate who needs what and why, with acceptance criteria specific enough for engineers to implement and testers to verify. User stories are conversations, not contracts — they capture the intent of a requirement while leaving room for collaborative design of the solution. Well-written user stories reduce misunderstandings, prevent rework, and ensure that every piece of work delivers identifiable value to a real user.

## When to Trigger
- A product team is breaking down a PRD or epic into implementable pieces for sprint planning
- An engineer or designer needs clarity on what a feature should do and for whom
- A backlog grooming session requires stories to be written or refined to meet the team's definition of ready
- A new feature request has been received and needs to be captured in the team's standard format

## Context Gathering
Before starting, check:
- What PRD, epic, or strategic initiative does this story support?
- Who is the target user persona, and what is their workflow and context?
- Are there design mockups, wireframes, or prototypes that inform the story?
- What technical constraints or dependencies should the story account for?

## Core Rules

1. **Follow the standard format.** "As a [user type], I want to [action] so that [benefit]." Every part matters: who (defines the persona), want (defines the action), so that (defines the value). Stories missing the "so that" clause lack purpose and are harder to prioritize.
2. **Apply the INVEST criteria.** Stories should be Independent (not dependent on other stories), Negotiable (details can be discussed), Valuable (delivers user value), Estimable (can be sized), Small (completable in one sprint), and Testable (verifiable). Stories that fail INVEST should be rewritten.
3. **Write specific acceptance criteria.** Use Given/When/Then format: "Given I am a logged-in user, When I click export, Then I receive a CSV file within 10 seconds." Each story needs 3-7 acceptance criteria that define the boundaries of done.
4. **Include edge cases and error states.** What happens when the input is invalid? When the user has no data? When the network fails? Explicitly documenting these prevents rework because edge cases discovered during development are expensive to add.
5. **Attach context, not just requirements.** Link to the PRD, design mockups, analytics data, and customer quotes. Context helps engineers make good judgment calls on implementation details that the story does not explicitly cover.
6. **Size stories for one sprint.** If a story cannot be completed by one engineer in one sprint, split it. Large stories create risk, reduce predictability, and delay feedback. Splitting is a skill that improves with practice.
7. **Write from the user's perspective, not the system's.** "As a system, I want to validate the email format" is wrong. "As a new user, I want to receive an error message if my email format is invalid so that I can correct it immediately" is right. User perspective ensures value orientation.
8. **Define the "happy path" and alternatives.** Clearly describe the primary use case first, then document alternative flows. "What if the user cancels halfway?" "What if they have multiple accounts?" Alternative paths are where most bugs hide.
9. **Include non-functional requirements when relevant.** If the story has performance expectations (response time under 200ms), accessibility requirements (screen reader compatible), or security constraints (data encrypted at rest), state them in the acceptance criteria.
10. **Review stories with engineers before sprint planning.** Stories reviewed by the implementation team before planning get better estimates, surface missing requirements, and prevent sprint-day surprises. Build story review into the grooming cadence.

## Output Format
User story in standard format (As a / I want / So that), with 3-7 acceptance criteria in Given/When/Then format, edge cases and error states documented, non-functional requirements (if applicable), links to supporting context (PRD, designs, data), story size estimate, and any dependencies or blockers noted.

## Examples

### Example 1: User Story for Dashboard Filtering
**Prompt:** "Write a user story for adding date range filtering to our analytics dashboard."
The story would be: "As a marketing manager, I want to filter dashboard metrics by custom date ranges so that I can analyze campaign performance for specific time periods." Acceptance criteria would include: "Given I am on the dashboard, When I select a start date of Jan 1 and end date of Jan 31, Then all metrics update to show only data from that range within 3 seconds." Edge cases would cover: date range exceeding available data, end date before start date, single-day range, and the dashboard state when no data exists for the selected range.

## Advanced Techniques
- **Story mapping** — Arrange stories on a two-dimensional map (user journey horizontal, priority vertical) to visualize the complete user experience and identify gaps in coverage
- **Acceptance test-driven development** — Write acceptance criteria before implementation and use them as automated tests, creating a living specification that validates the story is complete
- **Spike stories** — For stories with high technical uncertainty, write a time-boxed spike story (1-2 days) to research the approach before committing to the full implementation story
- **Story splitting patterns** — Master common splitting patterns: by workflow step, by data variation, by operation (CRUD), by interface, and by performance constraint to consistently produce right-sized stories

## Common Mistakes
- Writing stories from the system's perspective instead of the user's, which loses the connection to user value and makes prioritization subjective
- Combining multiple features into a single story, which creates stories too large to estimate, implement, or test in a single sprint
- Writing acceptance criteria that are too vague to test, such as "the page should load quickly" instead of "the page should load in under 2 seconds on a 3G connection"
- Skipping the "so that" clause, which removes the value justification and makes it impossible to evaluate whether the story is worth building
- Not reviewing stories with the engineering team before sprint planning, which leads to discovery of missing requirements and dependencies after work has begun
` },
  { id: 'sprint-planning-product', name: 'Sprint Planning (Product)', category: 'business', description: 'Run effective sprint planning sessions that set realistic commitments and align the team on priorities and capacity.', tags: ['sprint', 'planning', 'agile', 'scrum'], downloads: 4470, badge: '', date: '2026-02-18', content: `---
name: Sprint Planning (Product)
trigger: When asked to plan a sprint or improve sprint planning
version: 1.0.0
---

# Sprint Planning (Product)

## Purpose
Plan sprints that set the team up for success by matching ambition with capacity and ensuring every team member understands the goals, priorities, and their role. Good sprint planning takes 1-2 hours and prevents a week of confusion. The sprint plan is a contract between the team and the product owner about what will be delivered, and its quality determines whether the sprint runs smoothly or devolves into daily reprioritization.

## When to Trigger
- The start of each sprint cycle (typically every 1-2 weeks) when the team needs to plan their next iteration
- A sprint needs to be replanned due to a significant scope change, team change, or priority shift
- A team is new to agile and needs to establish an effective sprint planning process
- Sprint execution has been inconsistent and the team needs to improve their planning discipline

## Context Gathering
Before starting, check:
- Is the backlog groomed, with stories estimated and ordered by priority?
- What is the team's average velocity over the last 3 sprints?
- What is the actual capacity this sprint (accounting for PTO, holidays, on-call, meetings)?
- Are there any unresolved dependencies or blockers that would prevent story completion?

## Core Rules

1. **Start with the sprint goal.** Define a clear, one-sentence sprint goal that describes what the team will achieve. "Complete the payment integration and ship to beta users" gives the team a shared purpose and a way to say no to distractions that do not serve the goal.
2. **Measure capacity realistically.** Account for holidays, PTO, meetings, on-call duties, and support rotations. Use historical velocity as the baseline, not the team's theoretical maximum output. Teams that plan for 100% capacity deliver on 60% of commitments.
3. **Prioritize stories from the top of the backlog.** The product owner should have the backlog groomed and ordered before sprint planning. The team selects stories from the top based on priority, not preference, because priority reflects business value.
4. **Break stories into tasks during planning.** For each story pulled into the sprint, have the team identify implementation tasks. This surfaces complexity, missing information, and dependencies early when they can still be addressed without disrupting the sprint.
5. **Confirm no unresolved dependencies.** Before closing planning, verify that every story's dependencies (on other teams, external services, design assets) are resolved or have a confirmed timeline within the sprint window.
6. **Include a buffer for unplanned work.** Reserve 10-20% of sprint capacity for bug fixes, production incidents, and support requests. Sprints without buffer create a false sense of capacity that guarantees missed commitments.
7. **Verify the definition of done.** For each story, confirm that the team agrees on what "done" means: code complete, tested, reviewed, deployed, documented. Misaligned definitions of done create sprint-end disputes.
8. **Identify sprint risks explicitly.** At the end of planning, ask: "What could prevent us from achieving the sprint goal?" Document the top 3 risks and assign someone to monitor each one. Early awareness prevents late-sprint surprises.
9. **Ensure every team member has work.** Walk through the sprint plan and confirm that every team member knows which stories they will work on and in what order. Nobody should leave planning wondering what to do first.
10. **Time-box the planning session.** Sprint planning should take 1 hour per week of sprint (2-hour sprint planning for a 2-week sprint). If planning consistently runs over, the issue is likely insufficient backlog grooming.

## Output Format
Sprint plan with sprint goal (one sentence), committed stories with point totals and task breakdowns, capacity calculation showing available versus committed points, dependency checklist with status, risk identification (top 3 risks with monitors), team member assignments, and definition of done confirmation for complex stories.

## Examples

### Example 1: Two-Week Sprint Planning for a Product Team
**Prompt:** "Plan a 2-week sprint for our 6-person engineering team working on a checkout flow redesign."
The sprint plan would set the goal as "Ship the new multi-step checkout to 10% of users and collect conversion data," commit to 34 story points (against a 38-point average velocity, with 4 points reserved for bug buffer), pull 5 stories from the groomed backlog (new address form, payment method selector, order summary, A/B test framework integration, and analytics instrumentation), break each into 3-5 tasks, confirm that the design system components are available (dependency resolved), identify the risk that the payment gateway sandbox may be unstable, and assign stories to pairs based on expertise.

## Advanced Techniques
- **Sprint planning poker variations** — Use planning poker for estimation but add a "confidence vote" where team members rate 1-5 how confident they are in the estimate, surfacing high-uncertainty stories that may need spikes
- **Yesterday's weather** — Use the exact velocity from the last sprint as the capacity for this sprint, rather than an average, to account for recent team changes or environmental factors
- **Stretch goal identification** — After committing to the core sprint, identify 1-2 lower-priority stories as stretch goals that the team will pull if they finish early, preventing both over-commitment and idle time
- **Sprint theme alignment** — Group related stories into a coherent theme that tells a complete user story, enabling the team to deliver a meaningful user experience improvement each sprint rather than a collection of disconnected changes

## Common Mistakes
- Committing to more points than the team's average velocity, which guarantees missed commitments and erodes trust with stakeholders
- Pulling stories into the sprint that are not fully groomed, causing mid-sprint discovery of missing requirements and scope expansion
- Planning without the full team present, which means some team members do not understand the plan and cannot raise concerns about feasibility
- Skipping the task breakdown, which hides complexity that surfaces as surprise effort during the sprint
- Not establishing a clear sprint goal, which leaves the team without a unifying purpose and unable to make trade-off decisions when unexpected work arises
` },
  { id: 'product-metrics', name: 'Product Metrics & Analytics', category: 'business', description: 'Define and track the right product metrics using frameworks like AARRR, HEART, and North Star to drive data-informed decisions.', tags: ['metrics', 'analytics', 'product', 'data-driven'], downloads: 5280, badge: '', date: '2026-01-25', content: `---
name: Product Metrics & Analytics
trigger: When asked to define product metrics or create an analytics strategy
version: 1.0.0
---

# Product Metrics & Analytics

## Purpose
Define the right product metrics that measure what matters, create a shared language for success, and enable data-informed decisions. The metrics you track shape the product you build — teams optimize for what they measure, so choosing the wrong metrics leads to building the wrong product. A well-designed metrics framework aligns every team member around shared goals, provides early warning signals when things go wrong, and creates the evidence base for strategic product decisions.

## When to Trigger
- A new product is being launched and needs its metrics framework defined before writing any code
- An existing product has unclear or conflicting metrics and the team needs to establish a single source of truth
- A product team is transitioning from intuition-based to data-informed decision-making
- Leadership wants to understand product health and needs a metrics dashboard that tells the story clearly

## Context Gathering
Before starting, check:
- What is the product's core value proposition, and what user behavior indicates that value is being delivered?
- What analytics infrastructure exists (event tracking, data warehouse, BI tools)?
- What metrics (if any) are currently being tracked, and are they driving decisions?
- What are the business objectives (growth, retention, monetization, engagement) that metrics need to support?

## Core Rules

1. **Choose a North Star Metric.** Select one metric that best captures the value you deliver to customers and correlates with long-term business success. For Airbnb it is "Nights Booked." For Slack it is "Messages Sent." The North Star aligns every team around a single measure of success.
2. **Use the AARRR funnel.** Track metrics across Acquisition (how users find you), Activation (first value moment), Retention (do they come back), Revenue (do they pay), and Referral (do they tell others). This reveals where the funnel leaks and where to focus improvement efforts.
3. **Distinguish leading from lagging indicators.** Revenue is lagging (tells you what happened). Feature adoption is leading (predicts what will happen). Invest in tracking leading indicators for earlier course correction because by the time lagging indicators move, the window for intervention has passed.
4. **Define metrics operationally.** For each metric, specify: exact definition, data source, calculation method, segments, update frequency, and owner. Ambiguous definitions lead to conflicting dashboards where different teams report different numbers for the "same" metric.
5. **Avoid vanity metrics.** Vanity metrics (total signups, page views) feel good but do not drive decisions. Focus on actionable metrics (weekly active users, activation rate, net revenue retention) that change based on product decisions and indicate genuine health.
6. **Decompose the North Star into input metrics.** The North Star metric is typically a lagging indicator that is moved by 3-5 input metrics. For "Nights Booked," inputs include new host signups, listing quality, search relevance, and booking conversion rate. These inputs are what teams directly influence.
7. **Segment every metric.** Averages hide the truth. Segment metrics by customer type (new vs. returning), acquisition channel, plan tier, geography, and device. Segmented data reveals which cohorts are driving or dragging the aggregate number.
8. **Establish a metrics review cadence.** Weekly for operational metrics (activation, conversion), monthly for strategic metrics (retention, NRR), and quarterly for long-term metrics (NPS, market share). Build the review into the team's calendar as a non-negotiable meeting.
9. **Instrument before launching.** Define the events, properties, and dashboards needed to measure a feature's success before writing the feature code. Retrofitting analytics is harder, less reliable, and delays the learning cycle.
10. **Connect metrics to experiments.** Every metric improvement should be tied to a specific experiment or initiative. If a metric improves and you do not know why, you cannot replicate the improvement. If it declines and you do not know why, you cannot stop the decline.

## Output Format
Product metrics framework with North Star metric (definition, current value, target), input metric tree decomposing the North Star into 3-5 directly influenceable metrics, AARRR funnel metrics with current values and targets, metric definition sheet (name, definition, data source, calculation, segments, frequency, owner), dashboard specification with visualization types and layout, review cadence schedule, and instrumentation requirements for the analytics engineering team.

## Examples

### Example 1: Metrics Framework for a B2B SaaS Product
**Prompt:** "Define the product metrics framework for our project management tool targeting mid-market engineering teams."
The framework would select "Weekly Active Projects" as the North Star (captures value delivery — teams actively managing work in the tool), decompose into input metrics (new team activation rate, project creation rate, feature adoption breadth, weekly returning user rate), define the AARRR funnel (Acquisition: demo requests, Activation: first project created with 3+ tasks within 7 days, Retention: weekly team login rate, Revenue: trial-to-paid conversion and expansion rate, Referral: team invite rate), create operational definitions for each metric, design an executive dashboard with 6 top-level metrics, and establish weekly product review meetings using the metrics.

## Advanced Techniques
- **Metric trees and driver analysis** — Build a mathematical model connecting the North Star to input metrics so that you can simulate the impact of improving any input metric on the overall outcome
- **Guardrail metrics** — For every metric you optimize, define guardrail metrics that must not degrade. Optimizing activation rate should not decrease 30-day retention. Guardrails prevent harmful optimization
- **HEART framework** — Use Google's HEART framework (Happiness, Engagement, Adoption, Retention, Task Success) alongside AARRR for a more complete view of product health
- **Metric deprecation process** — Establish a formal process for retiring metrics that are no longer relevant, preventing dashboard clutter and ensuring that tracked metrics remain actionable

## Common Mistakes
- Tracking too many metrics without a clear hierarchy, which disperses focus and makes it impossible to identify what truly matters
- Defining metrics differently across teams, which creates conflicting dashboards and erodes trust in data
- Celebrating metrics that improve without understanding why, which prevents replicating success and masks underlying issues
- Choosing a North Star metric that the product team cannot directly influence, which makes the metric frustrating rather than motivating
- Failing to instrument new features before launch, which delays learning by weeks or months and means the first version ships without measurement
` },
];
