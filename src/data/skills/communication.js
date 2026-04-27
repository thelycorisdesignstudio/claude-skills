export const COMMUNICATION_SKILLS = [
  { id: 'presentation-creation', name: 'Presentation Creation', category: 'communication', description: 'Build compelling presentations with clear narrative arcs, persuasive visuals, and audience-appropriate messaging.', tags: ['presentations', 'storytelling', 'visuals', 'persuasion'], downloads: 7230, badge: 'popular', date: '2026-01-08', content: `---
name: Presentation Creation
trigger: When asked to create, structure, or improve a presentation
version: 1.0.0
---

# Presentation Creation

## Purpose
Craft presentations that inform, persuade, and inspire action by combining a strong narrative arc with clear visuals. Every slide should earn its place by advancing the core argument. The difference between a forgettable presentation and a memorable one lies in disciplined structure, audience awareness, and relentless focus on a single core message.

## When to Trigger
- When asked to create, structure, or improve a presentation or pitch deck
- When preparing slide content for a conference talk, keynote, or webinar
- When someone needs help turning raw information into a compelling narrative arc
- When converting a document, report, or brief into presentation format

## Context Gathering
Before starting, check:
- Who is the audience and what is their existing knowledge level on this topic?
- What is the single action or belief shift the presenter wants from the audience?
- How long is the presentation slot and what format is expected (live, recorded, hybrid)?
- Are there brand guidelines, templates, or visual standards that must be followed?

## Core Rules

1. **Start with one core message.** Distill the entire presentation into a single sentence before building any slides. Every slide must trace back to this thesis because a presentation without a unifying message becomes a disconnected collection of facts.
2. **Follow the Situation-Complication-Resolution arc.** Open with the current state, introduce the tension or problem, then present your solution with evidence. This narrative structure mirrors how the human brain processes and retains information.
3. **One idea per slide.** Each slide should have a single takeaway stated in the title. If you need a second idea, create a second slide, because cognitive overload causes audiences to disengage.
4. **Use the 10-20-30 guideline.** Aim for no more than 10 key slides, 20 minutes of talk time, and 30-point minimum font size for readability. This constraint forces ruthless prioritization of content.
5. **End with a clear call to action.** The final slide should tell the audience exactly what you want them to do next, with a timeline if applicable. Presentations without calls to action waste the momentum they build.
6. **Open with a hook, not an agenda.** The first 30 seconds determine whether the audience pays attention. Use a surprising statistic, a relatable story, or a provocative question to earn their engagement immediately.
7. **Design for the back row.** Assume someone is viewing from a distance or on a small screen. Use high-contrast colors, large fonts, and simple visuals that communicate instantly without requiring close inspection.
8. **Include transition slides between sections.** Brief section dividers help the audience track where they are in the narrative and mentally reset before absorbing new information.
9. **Write speaker notes for every slide.** The slides are for the audience; the notes are for the presenter. Detailed notes ensure consistent delivery even when a different person presents the deck.
10. **Rehearse with a timer.** Map each slide to a target duration and practice against the clock. Presentations that run over time lose audience trust and cut into Q&A, which is often the most valuable segment.

## Output Format
Slide-by-slide outline with title, key message, speaker notes, suggested visual or data visualization, and estimated duration per slide. Include an appendix section for backup slides that address anticipated questions.

## Examples

### Example 1: Product Launch Presentation
**Prompt:** "Create a presentation to announce our new analytics dashboard to customers at our annual conference."
The skill would structure the deck around the customer problem (manual reporting is slow and error-prone), introduce the dashboard as the resolution, and build each slide around a single capability mapped to a specific customer pain point. The call to action would direct attendees to a hands-on demo station.

## Advanced Techniques
- **Progressive disclosure** — Reveal information step by step using builds or sequential slides rather than showing everything at once, which maintains suspense and guides attention.
- **Data storytelling** — Frame every chart with a headline that states the insight, not the chart type. "Revenue grew 40% in Q3" is a headline; "Q3 Revenue Chart" is a label.
- **Audience callback** — Reference something the audience experienced earlier in the event or in their daily work to create a personal connection to abstract concepts.
- **Negative space as emphasis** — Use deliberately empty slides with a single word or image to create dramatic pauses that highlight critical moments in the narrative.

## Common Mistakes
- Walls of text on slides that force the audience to read instead of listen, splitting their attention and reducing retention
- Decorative graphics that do not reinforce the message, which add visual noise and distract from the core argument
- Starting with an agenda slide instead of a hook, which signals a predictable, low-energy presentation before it begins
- Cramming backup content into the main deck instead of placing it in an appendix, which bloats the narrative and obscures the core message
- Failing to adapt the presentation to the specific audience, resulting in content that is too basic, too advanced, or irrelevant to their concerns
` },
  { id: 'slide-deck-design', name: 'Slide Deck Design', category: 'communication', description: 'Design visually clean and professional slide decks with consistent layouts, typography, and data visualization.', tags: ['slides', 'design', 'layout', 'data-viz'], downloads: 5120, badge: '', date: '2026-01-12', content: `---
name: Slide Deck Design
trigger: When asked to design or improve the visual layout of slides
version: 1.0.0
---

# Slide Deck Design

## Purpose
Create visually cohesive slide decks that amplify the message through layout, typography, and color. Good design reduces cognitive load and keeps the audience focused on what matters. A professionally designed deck signals credibility and competence before a single word is spoken, making visual consistency a strategic communication advantage.

## When to Trigger
- When asked to design or improve the visual layout of slides
- When creating a brand-consistent template for recurring presentations
- When converting text-heavy slides into visually compelling formats
- When advising on data visualization choices for slide content

## Context Gathering
Before starting, check:
- Is there an existing brand style guide with approved colors, fonts, and logo usage rules?
- What is the presentation medium: projected on stage, viewed on laptop screens, or shared as a PDF?
- What types of data or content will appear most frequently (charts, photos, text, diagrams)?
- Will the deck be presented live with a speaker or consumed as a standalone read-through?

## Core Rules

1. **Establish a visual grid.** Use consistent margins, alignment, and spacing across all slides by anchoring content to a 12-column grid. Professional alignment creates a subconscious sense of order that makes content feel trustworthy.
2. **Limit your palette.** Choose one primary color, one accent color, and neutral grays. Apply accent color only to the elements you want the audience to notice first, because too many colors compete for attention and create visual chaos.
3. **Use typography hierarchy.** Slide titles in 28-36pt bold, body text in 18-24pt regular, annotations in 14-16pt light. Never use more than two font families, as inconsistent typography makes slides look amateurish.
4. **Visualize data appropriately.** Bar charts for comparisons, line charts for trends, pie charts only for 2-3 segment breakdowns. Label directly on the chart rather than in a separate legend so the audience never has to look away to interpret the data.
5. **Create visual breathing room.** White space is a design element, not wasted space. At least 30% of each slide should be empty to prevent the cluttered look that overwhelms audiences and dilutes your message.
6. **Maintain consistent slide layouts.** Define 4-6 master slide types (title, content, comparison, data, quote, section divider) and reuse them throughout. Consistency lets the audience focus on content rather than adapting to new layouts.
7. **Use high-quality imagery.** Every photo or illustration should be high resolution, properly licensed, and directly relevant to the content. A single powerful image communicates more than multiple generic stock photos.
8. **Align text and objects to the pixel.** Misaligned elements are the most common sign of an amateur deck. Use snap-to-grid, alignment guides, and distribution tools to ensure every element sits precisely where it should.
9. **Design for accessibility.** Ensure sufficient color contrast ratios (4.5:1 minimum for text), avoid conveying information through color alone, and use alt text for embedded images so the deck is usable by everyone.
10. **Keep animations purposeful.** Use simple entrance animations only when they serve the narrative (such as revealing data points sequentially). Gratuitous transitions and effects distract from the message and date the presentation.

## Output Format
Design specifications per slide including layout type, hex color codes, font families and sizes, image placement coordinates, data visualization recommendations, and notes on animation or build sequences. Include a master slide template reference sheet.

## Examples

### Example 1: Quarterly Results Deck Redesign
**Prompt:** "Redesign our quarterly results deck to look more professional and on-brand."
The skill would audit the existing deck for visual inconsistencies, establish a master grid and color palette aligned to brand guidelines, standardize chart styles across all data slides, and produce a reusable template with defined slide types for future quarters.

## Advanced Techniques
- **Visual hierarchy through size contrast** — Make the most important element on each slide at least 2x larger than supporting elements to create an instant focal point without needing color or animation.
- **Consistent iconography** — Use a single icon family (line, filled, or outlined) throughout the deck to maintain visual cohesion and avoid the jarring effect of mixed icon styles.
- **Dark mode design** — For stage presentations in dimly lit venues, use dark backgrounds with light text to reduce eye strain and create a cinematic, professional feel.
- **Slide-level storytelling with layout shifts** — Alternate between full-bleed image slides and structured content slides to create visual rhythm that prevents monotony.

## Common Mistakes
- Using clip art or low-resolution stock photos that undermine the credibility of the content and the presenter
- Packing more than six bullet points per slide, which turns slides into documents and forces the audience to read instead of listen
- Inconsistent slide transitions or animations that distract from the narrative and make the presentation feel disjointed
- Ignoring brand guidelines and using off-palette colors or unauthorized fonts, which erodes brand consistency across the organization
- Centering all text on every slide instead of using left-alignment, which is easier to read for most audiences and creates cleaner visual lines
` },
  { id: 'executive-summary', name: 'Executive Summary', category: 'communication', description: 'Write concise executive summaries that give leaders the context, key findings, and recommended actions in under two pages.', tags: ['executive', 'summary', 'leadership', 'decision-making'], downloads: 8140, badge: 'popular', date: '2026-01-05', content: `---
name: Executive Summary
trigger: When asked to write an executive summary or brief for leadership
version: 1.0.0
---

# Executive Summary

## Purpose
Produce executive summaries that enable fast, informed decision-making by distilling complex topics into their essential components. Leaders should be able to act on the summary without reading the full document. The executive summary is often the only page a senior leader reads, so it must carry the full weight of the recommendation with supporting evidence in a compressed format.

## When to Trigger
- When asked to write an executive summary or brief for leadership
- When condensing a lengthy report, analysis, or proposal into a decision-ready format
- When preparing a one-pager for a steering committee or executive review meeting
- When a complex project needs a concise summary for stakeholders outside the core team

## Context Gathering
Before starting, check:
- Who is the primary decision-maker and what do they already know about this topic?
- What decision or action is this summary meant to enable?
- What is the time sensitivity, and are there competing priorities that affect framing?
- What level of financial or quantitative detail does this audience expect?

## Core Rules

1. **Lead with the recommendation.** State your bottom-line recommendation in the first paragraph. Executives read top-down and may stop after paragraph one, so the most important content must come first.
2. **Provide context in two sentences.** Briefly state the situation and why it matters now, without repeating background the reader already knows. Excessive context signals that the author does not understand the audience.
3. **Structure findings as numbered insights.** Present 3-5 key findings, each with a bolded headline sentence followed by one supporting detail. This structure lets readers scan headlines and dive deeper only where needed.
4. **Quantify impact.** Every recommendation should include a projected outcome with numbers such as revenue impact, time saved, or risk reduced. Executives make decisions based on magnitude, and unquantified recommendations feel like opinions.
5. **Close with next steps and owners.** List 2-3 concrete actions, who is responsible, and the deadline for each. A summary without next steps is an observation, not a call to action.
6. **Use the pyramid principle.** Present the conclusion first, then the supporting arguments, then the details. This inverted structure respects the reader's time and mirrors how executives process information.
7. **Define technical terms inline.** If a term might be unfamiliar to a non-specialist reader, provide a brief parenthetical definition on first use. Never assume the executive shares your domain vocabulary.
8. **Include a risk statement.** Briefly acknowledge the top 1-2 risks of the recommended course of action and the mitigation plan for each. Executives trust summaries that show awareness of downside scenarios.
9. **Keep it to one page whenever possible.** A one-page executive summary forces disciplined thinking. If you cannot fit it on one page, you have not distilled the message enough or are covering too many topics.
10. **Tailor the framing to organizational priorities.** Connect your recommendation to the company's current strategic priorities or OKRs. Executives approve initiatives that clearly advance stated goals.

## Output Format
One to two page document with recommendation paragraph, two-sentence context, numbered findings with bolded headlines, quantified impact analysis, risk summary, and next steps table with owners and deadlines. Include a header with document title, date, and author.

## Examples

### Example 1: Technology Migration Recommendation
**Prompt:** "Write an executive summary recommending we migrate from on-premise infrastructure to cloud."
The skill would open with a clear recommendation to migrate, state the projected cost savings and timeline, present 3-4 findings about current infrastructure limitations with supporting data, quantify the financial and operational impact, and close with phased next steps assigned to specific leaders.

## Advanced Techniques
- **The so-what test** — After writing each finding, ask "so what?" If you cannot articulate why this finding matters for the decision, remove it or reframe it around business impact.
- **Scenario framing** — Present the recommendation alongside a "do nothing" scenario to make the cost of inaction concrete and create urgency.
- **Executive-friendly data visualization** — Replace tables of numbers with a single chart or sparkline that communicates the trend at a glance, reserving detailed data for an appendix.
- **Pre-circulation for alignment** — Share the draft summary with key stakeholders before the decision meeting so executives arrive having already processed the core argument.

## Common Mistakes
- Burying the recommendation at the end of the document, forcing busy executives to read through context before reaching the point
- Including technical jargon without brief definitions, which alienates non-specialist readers and slows comprehension
- Presenting findings without clear so-what implications, leaving the reader to guess why a finding matters
- Writing three or more pages when one page would suffice, which signals poor synthesis skills and discourages reading
- Omitting risk considerations, which makes the recommendation appear naive and undermines executive confidence in the analysis
` },
  { id: 'board-meeting-prep', name: 'Board Meeting Prep', category: 'communication', description: 'Prepare comprehensive board meeting materials including agendas, pre-reads, financial summaries, and discussion guides.', tags: ['board', 'governance', 'meetings', 'leadership'], downloads: 3890, badge: '', date: '2026-02-10', content: `---
name: Board Meeting Prep
trigger: When asked to prepare materials for a board meeting
version: 1.0.0
---

# Board Meeting Prep

## Purpose
Prepare thorough board meeting packages that respect directors' time and enable strategic governance. Well-prepared materials build board confidence and lead to productive discussions. The quality of board preparation directly determines whether meetings produce real strategic guidance or devolve into information-seeking sessions that waste everyone's time.

## When to Trigger
- When asked to prepare materials for a board meeting or board committee session
- When organizing a pre-read package for board directors
- When drafting strategic discussion guides or financial summaries for governance review
- When structuring the agenda for an upcoming board or advisory board meeting

## Context Gathering
Before starting, check:
- What decisions does the board need to make at this meeting?
- Are there any sensitive topics (fundraising, leadership changes, pivots) that require special handling?
- What feedback or open items carried over from the last board meeting?
- Who are the board members, and what are their areas of expertise and typical concerns?

## Core Rules

1. **Send the pre-read package 5-7 days early.** Include the agenda, financial summary, CEO update, and any decision-requiring documents so board members arrive prepared. Late materials lead to surface-level discussions because directors have not had time to form thoughtful perspectives.
2. **Structure the agenda by decision type.** Group items into consent items (approve quickly), discussion items (debate needed), and information items (FYI). Assign time blocks to each segment so the meeting stays on track.
3. **Prepare a financial dashboard.** Include revenue vs plan, cash runway, burn rate, key metrics vs prior quarter, and a one-paragraph CFO narrative explaining variances. Board members expect financial fluency, and unclear financials erode confidence.
4. **Draft discussion guides for strategic topics.** Frame each topic with context, options with pros/cons, management recommendation, and specific questions for the board. This structure channels board expertise toward the decisions that matter most.
5. **Include a consent agenda package.** Bundle routine approvals (minutes, committee reports) into a single motion to maximize time for strategic discussion. Without a consent agenda, mundane items consume disproportionate meeting time.
6. **Prepare a CEO letter.** Write a 1-2 page narrative from the CEO summarizing the quarter's highlights, challenges, and strategic outlook. This letter sets the tone and gives board members a human perspective beyond the data.
7. **Anticipate board questions.** For each discussion topic, prepare a FAQ document with data-backed answers to likely questions. Nothing undermines management credibility faster than being caught unprepared by a predictable question.
8. **Include a closed session agenda.** Reserve 15-30 minutes for executive session without management present. Provide any materials the board needs for this session (such as CEO performance data) in a separate confidential packet.
9. **Track action items from previous meetings.** Open the agenda with a review of commitments made at the last board meeting and their current status. This creates accountability and shows the board that their input drives action.
10. **Distribute a post-meeting summary within 48 hours.** After the meeting, send formal minutes with decisions made, action items assigned, and any follow-up materials requested. Prompt follow-up reinforces governance discipline.

## Output Format
Board package with timed agenda, financial dashboard with CFO narrative, CEO letter, strategic discussion guides with framing questions, consent agenda bundle, prior action item tracker, and post-meeting summary template.

## Examples

### Example 1: Series B Startup Board Meeting
**Prompt:** "Prepare materials for our Q2 board meeting with three VCs and two independent directors."
The skill would structure a pre-read package with a CEO narrative on product-market fit progress, a financial dashboard emphasizing burn rate and runway, a strategic discussion on geographic expansion with three options and a management recommendation, and a consent agenda bundling routine approvals. Each VC's known concerns would inform the FAQ preparation.

## Advanced Techniques
- **Board member pre-briefing** — For contentious topics, schedule 15-minute individual calls with key board members before the meeting to preview the issue and gather early input, reducing surprise reactions.
- **Decision pre-wire** — When you need board approval on a critical decision, socialize the recommendation informally before the meeting so the formal discussion is confirmation rather than discovery.
- **Visual executive summary slide** — Create a single-slide visual summary of company health using a dashboard format that board members can absorb in under 60 seconds at the start of the meeting.
- **Scenario planning appendix** — For strategic discussions, include a scenario analysis showing best-case, expected, and worst-case outcomes to give the board a framework for evaluating risk.

## Common Mistakes
- Surprising board members with new information during the meeting, which causes reactive rather than strategic discussions
- Overly detailed operational updates that belong in committee meetings, consuming time that should be reserved for governance and strategy
- Agendas without clear time allocations, allowing certain topics to expand unchecked and crowding out critical discussions
- Failing to follow up on action items from previous meetings, which signals that board input is not valued
- Presenting only positive metrics while burying challenges, which erodes trust when board members discover the full picture independently
` },
  { id: 'all-hands-agenda', name: 'All-Hands Meeting Agenda', category: 'communication', description: 'Design engaging all-hands meeting agendas that inform, align, and energize the entire organization.', tags: ['all-hands', 'company-meeting', 'alignment', 'culture'], downloads: 4670, badge: '', date: '2026-01-18', content: `---
name: All-Hands Meeting Agenda
trigger: When asked to plan or structure an all-hands or company-wide meeting
version: 1.0.0
---

# All-Hands Meeting Agenda

## Purpose
Plan all-hands meetings that keep the whole company informed, aligned on goals, and motivated. A great all-hands balances transparency with inspiration and leaves time for genuine employee interaction. When done well, all-hands meetings are the single most powerful tool for creating shared context across an entire organization.

## When to Trigger
- When asked to plan or structure an all-hands or company-wide meeting
- When designing a recurring all-hands format for a growing organization
- When preparing content and speakers for a quarterly or monthly company meeting
- When improving engagement and participation in existing all-hands meetings

## Context Gathering
Before starting, check:
- How large is the company, and are employees co-located, hybrid, or fully remote?
- What is the current company mood, and are there sensitive topics to address?
- How frequently are all-hands held, and what is the typical attendance and engagement level?
- What feedback has been received about past all-hands meetings?

## Core Rules

1. **Open with wins and recognition.** Start with 3-5 minutes celebrating recent achievements and shout-outs. This sets a positive, energizing tone and signals that the company notices and values individual and team contributions.
2. **Deliver the strategic update in under 10 minutes.** Cover company metrics, progress against OKRs, and 1-2 strategic priorities using dashboards rather than paragraphs. Brevity signals respect for the audience's time and keeps energy high.
3. **Feature a team spotlight.** Rotate one team per meeting to present their work for 5-7 minutes. This builds cross-functional awareness and recognition while giving teams a platform to showcase work that often goes unseen.
4. **Reserve 15-20 minutes for live Q&A.** Collect questions anonymously beforehand and take live questions during the session. Leaders should answer candidly, even if the answer is uncertain, because authenticity builds more trust than polished non-answers.
5. **Close with a forward-looking message.** End with what is ahead in the next quarter and a specific call to action or rallying theme. The closing message is what employees carry back to their desks, so it should be memorable and motivating.
6. **Address the elephant in the room.** If there is a topic that employees are discussing in hallways or Slack channels, address it directly. Silence from leadership is always interpreted as either ignorance or avoidance.
7. **Keep total duration under 60 minutes.** All-hands meetings that run long lose engagement rapidly. Strict time management shows organizational discipline and respects everyone's schedule.
8. **Include a remote-friendly design.** Ensure remote attendees can participate equally by using chat for Q&A, enabling live captioning, and recording the session for those in different time zones.
9. **Rotate speakers beyond the executive team.** Feature individual contributors, new hires, or customer-facing team members to diversify perspectives and make the all-hands feel like a company event rather than an executive broadcast.
10. **Collect post-meeting feedback.** Send a 3-question survey immediately after each all-hands to track satisfaction, gather topic suggestions, and identify what to improve for next time.

## Output Format
Timed agenda with segments, speaker assignments, talking points for each section, Q&A facilitation plan, remote participation instructions, and post-meeting feedback survey template.

## Examples

### Example 1: Quarterly All-Hands for a 300-Person Company
**Prompt:** "Design the agenda for our Q3 all-hands. We just missed our revenue target but launched two major product features."
The skill would structure the meeting to open with recognition of the product launches, deliver a transparent strategic update acknowledging the revenue miss with a clear recovery plan, spotlight the engineering team that shipped the features, reserve ample Q&A time for tough questions about the miss, and close with a forward-looking message about Q4 priorities.

## Advanced Techniques
- **Live polling for engagement** — Use real-time polls on 2-3 questions throughout the meeting to keep the audience actively participating and give leadership instant sentiment data.
- **Pre-recorded video segments** — For distributed teams, pre-record team spotlights as short videos so remote employees are represented as vividly as in-person presenters.
- **Themed all-hands** — Periodically organize the all-hands around a theme (customer stories, innovation showcase, culture deep-dive) to break the routine and create anticipation.
- **Anonymous question queue** — Use a tool that lets employees submit and upvote questions anonymously before and during the meeting, ensuring the most pressing concerns surface first.

## Common Mistakes
- Running over the scheduled time, which trains employees to disengage early because they expect the meeting to overrun
- Making it a one-way broadcast with no interaction, which misses the primary value of having the entire company in one room
- Avoiding difficult topics that employees are already discussing, which creates a credibility gap between leadership messaging and employee reality
- Using the all-hands purely for metrics review without any human stories or recognition, making the meeting feel transactional rather than connecting
- Failing to follow up on questions that were not answered during the session, which teaches employees that asking questions is pointless
` },
  { id: 'one-on-one-templates', name: 'One-on-One Meeting Templates', category: 'communication', description: 'Structure productive one-on-one meetings with templates for career growth, performance check-ins, and skip-levels.', tags: ['1-on-1', 'management', 'coaching', 'career'], downloads: 6510, badge: 'popular', date: '2026-01-22', content: `---
name: One-on-One Meeting Templates
trigger: When asked to create or improve one-on-one meeting structures
version: 1.0.0
---

# One-on-One Meeting Templates

## Purpose
Provide structured templates for one-on-one meetings that drive career development, build trust, and surface issues early. Consistent one-on-ones are the most impactful management practice available. When done right, they create a reliable space where employees feel heard and managers stay connected to the real pulse of their team.

## When to Trigger
- When asked to create or improve one-on-one meeting structures
- When a new manager needs guidance on how to run effective one-on-ones
- When one-on-one meetings have become stale or feel unproductive
- When establishing meeting norms for a newly formed team or manager-report relationship

## Context Gathering
Before starting, check:
- What is the manager's experience level with one-on-one meetings?
- How large is the team, and how frequently can one-on-ones realistically occur?
- Are there existing templates or tools in use, and what is not working about them?
- Is the team co-located or remote, which affects format and frequency considerations?

## Core Rules

1. **Let the report set the agenda.** Share a shared doc where the direct report adds topics first and the manager adds topics second. This signals that the meeting exists for the report's benefit and encourages ownership of their own development.
2. **Rotate between four meeting types.** Weekly tactical (blockers and priorities), monthly growth (career and skills), quarterly review (performance trends), and ad-hoc (urgent issues). This rotation ensures that tactical urgency does not permanently crowd out long-term development conversations.
3. **Ask open-ended questions.** Use prompts like "What is the biggest obstacle you are facing?" and "What would you do differently if you were in my role?" to surface real issues that closed-ended questions miss.
4. **Document action items with owners.** End every one-on-one with 1-3 action items, each assigned to a person with a due date. Review them at the start of the next meeting to create a rhythm of accountability.
5. **Track themes over time.** After each meeting, note recurring topics. Patterns across months reveal systemic issues worth addressing at a team or org level, transforming individual conversations into organizational intelligence.
6. **Never cancel, only reschedule.** Canceling one-on-ones signals that the report's time and concerns are low priority. If a conflict arises, reschedule within the same week rather than skipping entirely.
7. **Start with a human check-in.** Open with 2-3 minutes of genuine connection: "How are you doing?" without rushing to the agenda. This builds rapport and sometimes surfaces issues the report had not planned to share.
8. **Use coaching over directing.** Ask "What do you think the right approach is?" before offering your own opinion. Developing the report's judgment is more valuable than solving their problems for them.
9. **Keep a running career development document.** Maintain a separate, persistent document that tracks the report's career goals, skills they want to develop, and progress over time. Reference it in monthly growth meetings.
10. **Adapt the format to the individual.** Some reports prefer structured agendas while others prefer free-form conversation. Introverts may prefer to share a written pre-read before the meeting. Tailor the format to each person.

## Output Format
Template document with sections for agenda items, discussion notes, action items with owners and due dates, a quarterly career development section, and a question bank organized by meeting type (tactical, growth, review).

## Examples

### Example 1: New Manager One-on-One Kit
**Prompt:** "I just became a manager of five engineers. Help me set up effective one-on-ones."
The skill would produce a shared document template, a rotation schedule across meeting types, a curated question bank for each meeting type, guidelines for tracking action items, and a career development framework. It would also include tips for the first one-on-one with each report to establish expectations.

## Advanced Techniques
- **Skip-level one-on-ones** — Schedule quarterly one-on-ones with reports who are two levels below you to get unfiltered perspective on team health and identify issues that may not surface through the chain of command.
- **Feedback-forward questions** — Instead of only asking about problems, ask "What is one thing I should start doing as your manager?" to invite constructive upward feedback in a safe way.
- **Energy mapping** — Periodically ask reports to rate their energy level and the tasks that energize or drain them, using this data to shape role adjustments and project assignments.
- **Meeting retrospective** — Every quarter, ask the report: "Are our one-on-ones working for you? What should we change?" to continuously improve the format.

## Common Mistakes
- Using one-on-ones purely for status updates, which duplicates standup meetings and misses the opportunity for coaching and development
- Canceling one-on-ones frequently, which signals that the report's concerns are lower priority than whatever replaced the meeting
- Dominating the conversation as the manager, turning the one-on-one into a directive session rather than a listening session
- Failing to follow through on action items, which erodes trust and teaches reports that commitments made in one-on-ones are not real
- Applying the same rigid format to every report regardless of their personality, communication style, or experience level
` },
  { id: 'standup-facilitation', name: 'Standup Facilitation', category: 'communication', description: 'Run efficient daily standups that surface blockers quickly without becoming status report meetings.', tags: ['standup', 'agile', 'daily-sync', 'facilitation'], downloads: 4230, badge: '', date: '2026-02-05', content: `---
name: Standup Facilitation
trigger: When asked to improve or structure daily standup meetings
version: 1.0.0
---

# Standup Facilitation

## Purpose
Facilitate standups that are brief, blocker-focused, and genuinely useful for coordination. A good standup takes 10-15 minutes and leaves the team more aligned than before. The standup is not a reporting ceremony but a synchronization tool that helps the team self-organize around the most important work and obstacles.

## When to Trigger
- When asked to improve or structure daily standup meetings
- When standups have become long, unfocused, or feel like status reports
- When setting up standup practices for a new team or project
- When transitioning a co-located standup to an async or hybrid format

## Context Gathering
Before starting, check:
- How large is the team, and are they co-located or distributed across time zones?
- What tool does the team use for work tracking (Jira, Linear, Trello, etc.)?
- What is the current standup format, and what specific complaints have been raised?
- Is the team following an agile methodology (Scrum, Kanban) or a custom workflow?

## Core Rules

1. **Walk the board, not the people.** Instead of going person-by-person, walk through the work items on the board from right to left (closest to done first) to focus on flow. This approach naturally highlights aging items and bottlenecks that person-by-person updates obscure.
2. **Timebox to 15 minutes maximum.** If a topic needs more than 30 seconds of discussion, park it in an after-standup breakout with only the relevant people. Strict timeboxing respects everyone's schedule and prevents standup from becoming a design meeting.
3. **Focus on blockers and handoffs.** The most valuable output of standup is identifying what is stuck and who needs to coordinate. Celebrate completions briefly, then move to blockers because unresolved blockers compound daily.
4. **Rotate the facilitator.** Change who runs standup weekly so everyone practices facilitation and no single person becomes a bottleneck. Rotation also distributes the cognitive load and keeps the format fresh.
5. **Use async standups for distributed teams.** If the team spans more than 4 time zones, switch to an async format posted by 10am local time with a sync meeting twice weekly. Forcing synchronous standups across extreme time zones creates resentment and fatigue.
6. **Stand up, literally.** If meeting in person, have participants stand to create natural pressure toward brevity. If remote, keep cameras on and maintain the same urgency by starting a visible timer.
7. **Maintain a parking lot.** Keep a visible list of topics that need deeper discussion and schedule those conversations immediately after standup with only the people involved. The parking lot prevents scope creep in standup.
8. **Track standup health metrics.** Periodically measure average standup duration, number of blockers surfaced and resolved, and team satisfaction with the format. Data reveals whether the standup is actually useful or just a ritual.
9. **Update the board before standup, not during.** Ask team members to move their cards and update statuses before the meeting starts. This frees standup time for discussion rather than board maintenance.
10. **Connect standup to the sprint goal.** Briefly reference the sprint goal at the start and ask whether anything discussed threatens it. This keeps the team focused on the collective commitment rather than individual task lists.

## Output Format
Standup format guide with board-walk structure, parking lot template, async standup message template, facilitator rotation schedule, and a health metrics checklist for monthly review.

## Examples

### Example 1: Fixing a Bloated Standup
**Prompt:** "Our daily standup takes 35 minutes with 8 engineers. Help us fix it."
The skill would diagnose common causes (solution discussions during standup, person-by-person reporting, unclear facilitation), recommend switching to a board-walk format, introduce a parking lot for deep topics, establish a rotating facilitator, and set a visible 15-minute timer with an explicit norm that discussions beyond 30 seconds move to breakouts.

## Advanced Techniques
- **Exception-based standup** — Instead of everyone reporting, only speak if you have a blocker, a handoff, or a completion. If everything is on track, say nothing. This cuts standup time dramatically for mature teams.
- **Walking the board in reverse** — Start with items closest to "Done" and work backward. This prioritizes finishing work in progress over starting new work and reinforces a flow-oriented mindset.
- **Async-first with sync escalation** — Post written updates daily but hold a synchronous standup only when someone flags a blocker or handoff need. This preserves deep work time on smooth days.
- **Standup retrospective** — Every two weeks, spend 5 minutes at the end of standup asking: "Is this meeting helping us? What should we change?" to continuously improve the format.

## Common Mistakes
- Letting standup become a status report to the manager, which turns a team synchronization tool into a surveillance mechanism and kills engagement
- Going over 15 minutes regularly, which signals a lack of facilitation discipline and teaches the team that timeboxes are suggestions
- Discussing solutions during standup instead of after, which wastes the time of team members who are not involved in the specific problem
- Allowing one or two people to dominate the conversation while others mentally check out and wait for their turn
- Treating standup as mandatory even when the team has no blockers, handoffs, or coordination needs, turning it into an empty ritual
` },
  { id: 'retrospective-facilitation', name: 'Retrospective Facilitation', category: 'communication', description: 'Facilitate team retrospectives that generate honest feedback and concrete improvement actions.', tags: ['retrospective', 'agile', 'continuous-improvement', 'facilitation'], downloads: 5340, badge: '', date: '2026-01-28', content: `---
name: Retrospective Facilitation
trigger: When asked to plan or facilitate a sprint retrospective
version: 1.0.0
---

# Retrospective Facilitation

## Purpose
Run retrospectives that surface honest feedback and produce actionable improvements. The retro is the team's primary mechanism for continuous improvement and must feel psychologically safe. Without effective retrospectives, teams repeat the same mistakes cycle after cycle, and frustrations that could be resolved collaboratively instead fester into disengagement.

## When to Trigger
- When asked to plan or facilitate a sprint retrospective or team reflection
- When a team has completed a major milestone or project phase and needs to capture learnings
- When team morale is low and a structured space for honest feedback is needed
- When establishing a continuous improvement cadence for a new or restructured team

## Context Gathering
Before starting, check:
- How psychologically safe does the team feel, and are there power dynamics that might suppress honest feedback?
- How many retrospectives has this team done before, and is there retro fatigue?
- Were action items from the last retrospective completed, and if not, why?
- What is the team size, and will the session be in-person, remote, or hybrid?

## Core Rules

1. **Vary the format.** Rotate between Start/Stop/Continue, 4Ls (Liked/Learned/Lacked/Longed for), Sailboat (wind/anchors), and timeline exercises to prevent retro fatigue. Using the same format every sprint causes participants to disengage and produce shallow insights.
2. **Use silent brainstorming first.** Give everyone 5 minutes to write individually before any discussion. This prevents anchoring bias and ensures introverted voices are heard equally alongside extroverts.
3. **Dot-vote to prioritize.** After grouping similar items, give each person 3 votes. Discuss only the top 2-3 themes to keep the meeting focused on high-impact improvements rather than spreading attention thin.
4. **Produce exactly 1-3 action items.** Each action must have a single owner and a specific deadline. More than 3 actions means none will get done because the team cannot absorb unlimited change simultaneously.
5. **Review last retro's actions first.** Start every retrospective by checking whether previous improvement actions were completed. This builds accountability and demonstrates that the retro process produces real change.
6. **Set explicit ground rules.** At the start, state the Prime Directive: "We believe that everyone did the best job they could, given what they knew at the time." This frames the retro as a learning exercise rather than a blame session.
7. **Separate observation from solution.** First identify and agree on the problems, then brainstorm solutions. Jumping to solutions prematurely often addresses symptoms rather than root causes.
8. **Facilitate, do not participate.** The facilitator should guide the process without contributing their own opinions during discussion. If the manager is present, they should speak last to avoid anchoring.
9. **Timebox each phase.** Allocate specific minutes to brainstorming, grouping, voting, discussion, and action planning. A 60-minute retro should feel tight and purposeful, not open-ended.
10. **Celebrate what went well.** Dedicate at least 15% of the retro to acknowledging successes and positive behaviors. Teams that only focus on problems develop a negative association with the retro process.

## Output Format
Retro plan with format description, materials needed, timed facilitation guide (minute-by-minute), ground rules, voting mechanism, action item template with owner and deadline fields, and a follow-up communication template.

## Examples

### Example 1: Post-Incident Retrospective
**Prompt:** "Facilitate a retro after our 4-hour production outage that affected 50,000 users."
The skill would recommend a timeline-based format where the team reconstructs events chronologically, uses silent brainstorming to identify contributing factors without blame, groups findings into process/tooling/communication categories, dot-votes on the top systemic issues, and produces 2-3 concrete action items focused on prevention with clear owners and deadlines.

## Advanced Techniques
- **Safety check opening** — Start with an anonymous 1-5 safety rating poll. If the average is below 3, acknowledge it and consider adjusting the format to smaller breakout groups or written-only feedback.
- **Appreciation round** — End the retro with a round where each person names one teammate and something they appreciated about their work this sprint. This closes on a positive note and strengthens team bonds.
- **Theme tracking across retros** — Maintain a spreadsheet tracking themes from each retro. After 3-4 retros, patterns emerge that reveal systemic issues worth escalating to leadership.
- **External facilitator rotation** — Periodically invite someone from outside the team to facilitate. An outsider asks naive questions that surface assumptions the team has stopped noticing.

## Common Mistakes
- Allowing blame or personal attacks during discussion, which destroys psychological safety and guarantees that future retros produce only surface-level feedback
- Generating action items with no owner, which means no one is accountable and the improvement never happens
- Skipping the retro because the team is busy, which communicates that improvement is optional and only happens when convenient
- Letting the manager dominate the conversation, which suppresses honest feedback from the team and turns the retro into a performance discussion
- Failing to vary the format, causing retro fatigue where participants stop taking the exercise seriously and phone in their contributions
` },
  { id: 'workshop-design', name: 'Workshop Design', category: 'communication', description: 'Design interactive workshops with clear learning objectives, engaging activities, and structured facilitation guides.', tags: ['workshop', 'facilitation', 'training', 'interactive'], downloads: 3980, badge: '', date: '2026-02-14', content: `---
name: Workshop Design
trigger: When asked to design or plan a workshop
version: 1.0.0
---

# Workshop Design

## Purpose
Design workshops that produce tangible outcomes through structured collaboration. A well-designed workshop replaces weeks of meetings by getting the right people in a room with the right process. The investment of focused time in a workshop yields results that serial meetings cannot achieve because workshops create the sustained attention needed for complex problem-solving.

## When to Trigger
- When asked to design or plan a workshop, design sprint, or collaborative working session
- When a team needs to make a complex decision that requires diverse input and structured deliberation
- When kicking off a major initiative and needing to align a cross-functional group on approach
- When brainstorming, prioritization, or strategic planning requires more depth than a standard meeting allows

## Context Gathering
Before starting, check:
- What is the specific tangible output the workshop must produce by the end?
- Who are the participants, and what is the maximum group size for effective collaboration?
- How much time is available, and is it in-person, remote, or hybrid?
- What pre-existing knowledge or preparation do participants need to be effective?

## Core Rules

1. **Define the artifact.** Start with what the group will produce by the end, whether a prioritized list, a prototype, a decision, or a plan. Work backward from that output to design activities, because a workshop without a clear deliverable becomes an extended discussion.
2. **Alternate between divergent and convergent phases.** Brainstorm broadly (diverge), then synthesize and decide (converge). Each 90-minute block should include at least one cycle to maintain creative momentum while ensuring ideas are captured and refined.
3. **Design for energy management.** Place creative activities in the morning, decision-making after lunch, and reflection at the end. Include a 10-minute break every 75 minutes because cognitive fatigue degrades both creativity and decision quality.
4. **Prepare a detailed facilitation guide.** Write minute-by-minute instructions so any skilled facilitator can run the workshop. Include setup instructions, materials list, and contingency plans for common scenarios like running behind schedule.
5. **Include pre-work and follow-up.** Send participants reading or reflection questions 3 days before the session. Send a summary with photos of outputs and action items within 24 hours after, because value is lost when workshop outputs are not captured promptly.
6. **Limit group size or use breakouts.** Workshops with more than 8 people should use breakout groups of 3-5 for activities, then reconvene for synthesis. Large-group discussions produce shallow contributions because most participants never speak.
7. **Designate roles explicitly.** Assign a facilitator (guides process), a timekeeper (enforces schedule), a note-taker (captures outputs), and a decision-maker (breaks ties). Clear roles prevent confusion and keep the session productive.
8. **Use physical or visual materials.** Sticky notes, whiteboards, printed templates, or digital equivalents like Miro boards make ideas tangible and movable. Abstract discussions become concrete when people can see, group, and rearrange ideas.
9. **Build in a reflection moment.** Before closing, give participants 5 minutes to silently write their key takeaway and one concern. This captures insights that might be lost and surfaces reservations people did not voice publicly.
10. **Plan for the "day after."** Design the follow-up process during workshop planning, not after. Assign someone to synthesize outputs, distribute action items, and schedule the first follow-up meeting before the workshop ends.

## Output Format
Workshop plan document with objectives, participant list and roles, timed activity guide (minute-by-minute), materials checklist, pre-work instructions, breakout group assignments, facilitation notes for each activity, contingency plans, and follow-up template with action item tracker.

## Examples

### Example 1: Product Strategy Workshop
**Prompt:** "Design a half-day workshop to decide our product roadmap priorities for the next quarter."
The skill would structure a 4-hour session opening with customer data review (pre-work), followed by divergent brainstorming of roadmap candidates in small groups, convergent dot-voting to narrow to the top 10, an impact-effort matrix exercise to prioritize, and a closing commitment session where the product lead finalizes the top 5 priorities with the group's input.

## Advanced Techniques
- **Silent critique rounds** — After presenting ideas, have participants write feedback silently on sticky notes before any verbal discussion. This prevents groupthink and captures honest reactions.
- **Liberating Structures** — Use facilitation formats like 1-2-4-All (individual reflection, then pairs, then quads, then full group) to ensure every voice contributes before the group converges.
- **Prototype testing within the workshop** — If the workshop produces a concept or plan, build a quick paper prototype and test it with someone outside the group before the session ends.
- **Energy check thermometer** — Post a visible 1-5 energy scale on the wall and have participants mark their energy level after each break, adjusting the schedule if energy drops below 3.

## Common Mistakes
- Scheduling workshops longer than 4 hours without substantial breaks, which causes cognitive exhaustion and sharply declining output quality in the final sessions
- Mixing too many objectives into one workshop, which prevents the group from going deep enough on any single topic to produce meaningful results
- Failing to send pre-work, leaving participants unprepared and forcing the workshop to spend its opening hour on context that should have been absorbed beforehand
- Not having a clear decision-maker in the room, which means the workshop generates options but no commitments
- Designing for in-person when participants are remote, resulting in a frustrating experience for virtual attendees who cannot see whiteboards or participate in physical activities
` },
  { id: 'brainstorming-facilitation', name: 'Brainstorming Facilitation', category: 'communication', description: 'Facilitate brainstorming sessions that generate diverse, creative ideas using proven ideation frameworks.', tags: ['brainstorming', 'ideation', 'creativity', 'facilitation'], downloads: 4450, badge: '', date: '2026-02-18', content: `---
name: Brainstorming Facilitation
trigger: When asked to lead or structure a brainstorming session
version: 1.0.0
---

# Brainstorming Facilitation

## Purpose
Facilitate brainstorming sessions that produce a high volume of diverse ideas by creating psychological safety and using structured ideation techniques. Quantity leads to quality because the most innovative ideas typically emerge after the obvious ones have been exhausted. A well-facilitated brainstorm democratizes creativity and ensures that the best ideas win regardless of who proposed them.

## When to Trigger
- When asked to lead or structure a brainstorming session for new ideas or solutions
- When a team is stuck on a problem and needs creative approaches to break through
- When launching a new product, feature, or initiative that requires exploratory ideation
- When generating options for a strategic decision before committing to an approach

## Context Gathering
Before starting, check:
- What specific problem or opportunity is the brainstorm trying to address?
- Who should participate, and what diverse perspectives are needed in the room?
- How much time is available, and what will happen with the output after the session?
- Are there constraints (budget, technology, timeline) that should be shared upfront or withheld to encourage unconstrained thinking?

## Core Rules

1. **Separate ideation from evaluation.** Strictly enforce a no-judgment phase during brainstorming. Evaluation happens only after all ideas are captured, because premature criticism kills creative risk-taking and causes participants to self-censor.
2. **Use structured techniques.** Apply SCAMPER (Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Reverse), Worst Possible Idea, or Brainwriting 6-3-5 to push beyond obvious solutions. Structure paradoxically produces more creative output than unstructured discussion.
3. **Set a quantity target.** Aim for 50-100 raw ideas in a 30-minute session. High quantity creates permission to be wild and often yields the most innovative ideas in the final stretch when obvious answers are exhausted.
4. **Build on others' ideas.** Encourage "Yes, and..." responses and use round-robin or brainwriting so every participant contributes equally. Building creates combinatorial innovation that no individual would reach alone.
5. **Cluster and prioritize to close.** Group related ideas into themes, then use impact-effort matrix scoring to identify the top 5 ideas worth exploring further. Without prioritization, brainstorms generate excitement but no direction.
6. **Start with a warm-up exercise.** Spend 5 minutes on a fun, low-stakes creative exercise (alternative uses for a paperclip, worst product ideas) to activate creative thinking and lower social inhibitions.
7. **Use visual capture.** Write every idea on a sticky note or digital card that can be seen, moved, and grouped. Visible ideas trigger new connections and prevent the same idea from being repeated.
8. **Enforce equal participation.** Use techniques like round-robin, silent writing, or anonymous submission to prevent dominant personalities from controlling the session. The quietest person in the room often has the best idea.
9. **Introduce constraints as creative catalysts.** After an open brainstorm round, add a constraint ("What if we had zero budget?" or "What if it had to work in 24 hours?") to force the group into unexplored territory.
10. **Assign clear next steps for top ideas.** Before ending, identify 3-5 top ideas and assign an owner to develop each into a one-page concept brief within one week. Ideas without owners die on the whiteboard.

## Output Format
Session plan with warm-up activity, problem statement framing, ideation technique instructions with timing, clustering method, prioritization framework, and a post-session action plan with concept brief template.

## Examples

### Example 1: Feature Brainstorm for Mobile App
**Prompt:** "Facilitate a brainstorm to generate new feature ideas for our fitness app's next major release."
The skill would structure a 90-minute session starting with a warm-up, framing the problem around user pain points, running two rounds of SCAMPER-based ideation with a quantity target of 80 ideas, clustering ideas into themes (engagement, personalization, social, health tracking), dot-voting to identify the top 8, and closing with owner assignments for concept briefs.

## Advanced Techniques
- **Worst Possible Idea inversion** — Ask the group to brainstorm the worst solutions first, then systematically invert each one. This lowers the bar for participation and often reveals creative approaches through negation.
- **Brainwriting 6-3-5** — Six participants each write 3 ideas in 5 minutes, then pass their sheet to the next person who builds on those ideas. This produces 108 idea variations in 30 minutes with zero groupthink.
- **Assumption storming** — List all assumptions about the problem, then systematically challenge each one. "What if customers do not want lower prices, they want faster delivery?" opens new solution spaces.
- **Cross-industry inspiration** — Ask "How would Amazon solve this? How would a hospital solve this? How would a video game designer solve this?" to import creative patterns from unrelated domains.

## Common Mistakes
- Letting the highest-paid person dominate the session, which collapses the group's creative output to a single perspective and silences junior contributors
- Critiquing ideas during the divergent phase, which immediately shuts down creative risk-taking and causes everyone to propose only safe, conventional ideas
- Ending without clear next steps for top ideas, which means the energy and creativity invested produce no tangible outcome
- Brainstorming without a clearly framed problem statement, which produces scattered ideas that do not converge toward any useful direction
- Inviting too many participants without breakout structures, which dilutes participation and turns the brainstorm into a passive audience experience
` },
  { id: 'stakeholder-updates', name: 'Stakeholder Updates', category: 'communication', description: 'Write clear stakeholder updates that communicate project status, risks, and decisions needed across organizational levels.', tags: ['stakeholders', 'status', 'communication', 'project-mgmt'], downloads: 5870, badge: 'popular', date: '2026-01-10', content: `---
name: Stakeholder Updates
trigger: When asked to write a stakeholder update or status communication
version: 1.0.0
---

# Stakeholder Updates

## Purpose
Write stakeholder updates that keep everyone informed at the right level of detail and proactively surface risks and decisions. Good stakeholder communication prevents surprises and builds trust. The stakeholder update is your primary tool for managing expectations, securing resources, and maintaining the political capital needed to keep projects on track.

## When to Trigger
- When asked to write a stakeholder update or status communication
- When communicating project progress to sponsors, executives, or cross-functional partners
- When a project's status changes significantly and stakeholders need to be informed
- When establishing a regular reporting cadence for a new project or initiative

## Context Gathering
Before starting, check:
- Who are the stakeholders, and what level of detail does each group need?
- What is the project's current health, and are there any issues that require escalation?
- What decisions need stakeholder input, and what are the deadlines for those decisions?
- What was communicated in the last update, and has anything changed since then?

## Core Rules

1. **Tailor depth to the audience.** Executives get a 3-line summary with RAG status. Working teams get detailed progress. Adjust technical depth and length accordingly because the wrong level of detail either wastes executive time or leaves working teams without actionable information.
2. **Use the RAG framework.** Green (on track), Amber (at risk with mitigation plan), Red (off track, needs help). Lead with the RAG status so readers know the situation instantly before reading any details.
3. **Highlight decisions needed.** If you need a stakeholder to decide something, put it at the top in bold with a deadline. Do not bury asks in a wall of text, because decision requests that are easy to miss become bottlenecks that delay the project.
4. **Report risks with mitigations.** Never report a risk without a mitigation plan. Format as: Risk description, likelihood (H/M/L), impact (H/M/L), mitigation action, owner. Naked risks alarm stakeholders; risks with plans reassure them.
5. **Include metrics and milestones.** Show progress with numbers such as percent complete, velocity, burndown chart link, or milestone dates compared to plan. Quantitative progress is harder to misinterpret than qualitative descriptions.
6. **Maintain a consistent format.** Use the same template every time so stakeholders can scan for what changed since the last update. Consistency enables trend analysis and reduces the cognitive effort required to process each update.
7. **Distinguish between blockers and risks.** Blockers are stopping work now and require immediate action. Risks might stop work later and require monitoring. Conflating the two causes either overreaction or complacency.
8. **Include a forward-looking section.** State what is planned for the next period and any upcoming milestones or dependencies. Stakeholders need to know not just where you are but where you are headed.
9. **Acknowledge team contributions.** Briefly name individuals or teams who drove key accomplishments. Public recognition in stakeholder updates motivates the team and gives stakeholders confidence in the people doing the work.
10. **Send on a predictable schedule.** Deliver updates on the same day and time each cycle (weekly, biweekly, or monthly). Predictability builds trust and prevents stakeholders from requesting ad-hoc check-ins.

## Output Format
Structured update with RAG summary header, decisions needed section with deadlines, key metrics dashboard, accomplishments list, risks and blockers table, forward-looking plan for next period, and team recognition callouts.

## Examples

### Example 1: Weekly Project Update for Multiple Stakeholder Tiers
**Prompt:** "Write a stakeholder update for our platform migration project. We are on track overall but have a staffing risk."
The skill would produce a Green-status update leading with the overall health, an executive summary of 3 lines, a detailed section for the working team covering milestone progress, a risk table highlighting the staffing risk with likelihood/impact scores and a mitigation plan (accelerating a hire, borrowing from another team), and a forward-looking section on next week's planned work.

## Advanced Techniques
- **Stoplight dashboard** — Create a visual one-page dashboard with RAG indicators for each workstream so stakeholders can assess overall program health at a glance before reading details.
- **Trend arrows** — Add directional indicators (improving, stable, declining) next to each metric to show trajectory, not just current state. Stakeholders care as much about direction as position.
- **Exception-based reporting** — For mature projects, report only what changed since the last update. If a workstream is stable, say "No changes" rather than repeating the same information.
- **Stakeholder response tracking** — Note which stakeholders read the update and which decisions are pending. Follow up individually with stakeholders who have outstanding action items.

## Common Mistakes
- Sending updates with only good news and hiding problems, which destroys credibility when issues eventually surface and makes stakeholders question all future positive updates
- Writing updates so long that nobody reads them, defeating the purpose of communication and burying important information in a wall of text
- Using different formats each time, making it impossible for stakeholders to quickly find what changed and compare progress across periods
- Failing to explicitly call out decisions needed, which delays the project while the team waits for input that stakeholders did not realize was required
- Reporting risks without mitigation plans, which creates anxiety without providing a path forward and positions the project team as problem-reporters rather than problem-solvers
` },
  { id: 'status-reports', name: 'Status Reports', category: 'communication', description: 'Create structured weekly and monthly status reports with consistent formatting and actionable insights.', tags: ['status', 'reporting', 'weekly', 'tracking'], downloads: 4920, badge: '', date: '2026-01-25', content: `---
name: Status Reports
trigger: When asked to write or template a status report
version: 1.0.0
---

# Status Reports

## Purpose
Produce status reports that are scannable, consistent, and useful for tracking progress over time. A good status report takes 5 minutes to write and 2 minutes to read. When done consistently, status reports create a historical record that reveals patterns, builds trust with leadership, and provides evidence for resource requests and timeline discussions.

## When to Trigger
- When asked to write or template a status report for a project or team
- When establishing a recurring reporting cadence for a new initiative
- When leadership requests regular visibility into project progress
- When multiple stakeholders need a shared understanding of work status

## Context Gathering
Before starting, check:
- Who reads this report, and what decisions do they make based on it?
- What is the reporting cadence (weekly, biweekly, monthly)?
- Are there existing templates or formats used across the organization?
- What metrics or milestones does this project track?

## Core Rules

1. **Use a consistent template.** Every report should have the same sections in the same order: summary, accomplishments, upcoming, blockers, metrics. Consistency enables quick scanning and makes it easy to compare reports across weeks.
2. **Lead with a one-sentence summary.** State the overall project health and most important development in the first line. Many readers will only read this sentence, so it must carry the essential message.
3. **List accomplishments as completions, not activities.** Write "Shipped v2.1 with new billing module" not "Worked on billing." Focus on outcomes rather than effort because stakeholders care about what was delivered, not what was attempted.
4. **Separate blockers from risks.** Blockers are stopping work now and require immediate intervention. Risks might stop work later and require monitoring. Both need visibility but mixing them obscures the urgency of actual blockers.
5. **Include a rolling 4-week view.** Show what was planned vs delivered for the past 4 weeks to give readers a sense of velocity and reliability. This trend data is more valuable than any single week's snapshot.
6. **Quantify progress wherever possible.** Use percentages, counts, and dates rather than qualitative descriptions. "75% of API endpoints migrated (18 of 24)" is more useful than "API migration is going well."
7. **Flag dependencies proactively.** If the project depends on another team's deliverable, name the dependency, the expected date, and the impact if it slips. This gives leadership time to intervene before dependencies become blockers.
8. **Keep each section to 3-5 bullet points.** If a section requires more, summarize and link to a detailed document. Status reports that exceed one page lose readers and bury important information.
9. **Include a confidence indicator.** Beyond RAG status, express your confidence in hitting the next milestone as a percentage or high/medium/low rating. This candid self-assessment helps leadership calibrate their own expectations.
10. **Automate where possible.** Pull metrics directly from project management tools, dashboards, or CI/CD systems. Manual data entry introduces errors and makes report writing tedious enough that people skip it.

## Output Format
Templated report with header (project name, date, author, RAG status), one-sentence summary, accomplishments list, upcoming work list, blockers with escalation status, risks with mitigation plans, metrics section with trend data, and a rolling 4-week planned-vs-delivered comparison.

## Examples

### Example 1: Weekly Engineering Status Report
**Prompt:** "Create a weekly status report template for our backend engineering team."
The skill would produce a template with a RAG header, one-line summary, 3-5 accomplishments written as completions with links to PRs or tickets, upcoming work for the next week, blockers with escalation paths, a metrics section pulling sprint velocity and bug counts, and a 4-week rolling view comparing planned vs delivered story points.

## Advanced Techniques
- **Rolling risk register** — Maintain a persistent risk section that carries forward open risks from previous reports. When a risk is resolved, mark it as closed with the resolution. This creates a complete risk history.
- **Planned vs actual comparison** — For each item listed as "upcoming" in the previous report, note whether it was completed, deferred, or blocked. This accountability mechanism improves estimation accuracy over time.
- **Audience-layered format** — Structure the report so the first 3 lines serve executives, the full first section serves managers, and the complete report serves the working team. This single document serves all audiences.
- **Automated distribution** — Set up the report to auto-send at the same time each week from the project management tool, ensuring consistency even when the author is out of office.

## Common Mistakes
- Writing essay-style paragraphs instead of scannable bullet points, which forces readers to hunt for the information they need
- Reporting only what happened without flagging what is at risk, creating a false sense of security that hides upcoming problems
- Changing the report format frequently, which prevents readers from quickly scanning for changes and makes historical comparison impossible
- Conflating effort with outcomes by listing activities rather than completions, which obscures whether the project is actually making progress
- Omitting the summary line, forcing busy readers to parse the entire report to determine overall project health
` },
  { id: 'project-kickoff-docs', name: 'Project Kickoff Documents', category: 'communication', description: 'Create project kickoff documents that align the team on scope, goals, roles, timelines, and success criteria.', tags: ['kickoff', 'project', 'alignment', 'planning'], downloads: 5560, badge: '', date: '2026-02-02', content: `---
name: Project Kickoff Documents
trigger: When asked to create a project kickoff document or plan a kickoff meeting
version: 1.0.0
---

# Project Kickoff Documents

## Purpose
Produce kickoff documents that get the entire team aligned from day one on what they are building, why it matters, and how they will work together. A strong kickoff prevents costly misalignment downstream by creating a shared reference point that everyone can consult when questions arise. The kickoff document is the project's constitution, and every future decision should be traceable back to it.

## When to Trigger
- When asked to create a project kickoff document or plan a kickoff meeting
- When a new project or initiative is starting and the team needs formal alignment
- When restarting or resetting a project that lost direction
- When onboarding new team members to an in-progress project who need to understand the foundational decisions

## Context Gathering
Before starting, check:
- Who is the project sponsor, and what business outcome are they expecting?
- What is the team composition, and are there cross-functional dependencies?
- Are there existing project artifacts (briefs, RFCs, research) to build from?
- What is the expected timeline and budget envelope?

## Core Rules

1. **State the problem before the solution.** Open with the customer or business problem in concrete terms, including data on the pain point. Leading with the problem ensures the team understands why the project exists, not just what they are building.
2. **Define success criteria upfront.** List 3-5 measurable outcomes that will tell the team whether the project succeeded. Use the SMART framework for each criterion because vague goals lead to scope debates later.
3. **Document roles and responsibilities.** Use a RACI matrix or simple role table so every team member knows exactly what they own and who makes final decisions. Ambiguous ownership is the top cause of project delays.
4. **Include a milestone timeline.** Break the project into 3-6 milestones with dates, deliverables, and dependencies. Show the critical path clearly so the team understands which items are sequencing-sensitive.
5. **Establish communication norms.** Define where updates happen (Slack channel, email, wiki), how often, and the escalation path for blockers. Without explicit norms, communication becomes ad hoc and important information falls through the cracks.
6. **Define scope explicitly with in/out lists.** Create two lists: what is in scope and what is explicitly out of scope. The out-of-scope list is more important because it prevents the creep that kills timelines.
7. **Identify risks and dependencies early.** List the top 5 risks with likelihood, impact, and mitigation plans. Identify external dependencies with expected delivery dates and contingency plans if they slip.
8. **Get stakeholder sign-off.** Circulate the kickoff document for review and require explicit approval from the project sponsor and all team leads before work begins. Unsigned kickoff documents have no authority.
9. **Include a glossary for shared terminology.** Define key terms, acronyms, and concepts that the team will use throughout the project. Shared vocabulary prevents miscommunication, especially on cross-functional teams.
10. **Schedule the kickoff meeting.** The document is the foundation, but the meeting brings it to life. Walk through the document with the full team, answer questions, and confirm commitments verbally.

## Output Format
Kickoff document with problem statement, goals, success criteria, scope (in-scope and out-of-scope), RACI matrix, milestone timeline with dependencies, risks and mitigations, communication plan, glossary, and stakeholder sign-off section.

## Examples

### Example 1: Cross-Functional Product Launch Kickoff
**Prompt:** "Create a kickoff document for launching our new enterprise tier, involving engineering, design, marketing, and sales."
The skill would produce a document leading with the business case for the enterprise tier (revenue opportunity, customer demand data), defining success criteria (number of enterprise customers in 6 months, revenue target), RACI across all four teams, a milestone timeline from MVP through GA launch, scope boundaries (what the enterprise tier includes and explicitly excludes), and communication norms for the cross-functional working group.

## Advanced Techniques
- **Pre-mortem exercise** — During the kickoff meeting, ask the team to imagine the project has failed and brainstorm reasons why. This surfaces risks that traditional risk analysis misses and builds collective ownership of risk mitigation.
- **Working backward from launch** — Write a mock press release or customer announcement for the finished project, then work backward to define what must be true for that announcement to be accurate.
- **Decision log initialization** — Create the decision log as part of the kickoff document so the team has a place to record decisions from day one rather than retrofitting one later.
- **Assumption documentation** — List the key assumptions the project plan depends on (market conditions, technology choices, staffing levels) and schedule checkpoints to validate them.

## Common Mistakes
- Skipping the out-of-scope section, which leads to scope creep as stakeholders add requirements that were never explicitly excluded
- Assigning multiple owners to a single deliverable, which creates a diffusion of responsibility where everyone assumes someone else is handling it
- Launching without stakeholder sign-off on success criteria, which guarantees disagreement at the end about whether the project was successful
- Writing a kickoff document but never reviewing it with the team, leaving misunderstandings undiscovered until they cause conflicts
- Failing to update the kickoff document when scope or timeline changes are approved, allowing it to become obsolete and ignored
` },
  { id: 'project-postmortem', name: 'Project Postmortem', category: 'communication', description: 'Conduct blameless project postmortems that capture learnings and generate systemic improvements.', tags: ['postmortem', 'retrospective', 'learning', 'incident'], downloads: 4780, badge: '', date: '2026-02-08', content: `---
name: Project Postmortem
trigger: When asked to write a postmortem or after-action review
version: 1.0.0
---

# Project Postmortem

## Purpose
Write blameless postmortems that transform failures into organizational learning. A great postmortem identifies systemic causes and produces changes that prevent recurrence. The postmortem is not a punishment ritual but an investment in organizational resilience, and every incident that lacks a thorough postmortem is a wasted opportunity to become stronger.

## When to Trigger
- When asked to write a postmortem or after-action review following a project failure or incident
- When a significant outage, missed deadline, or quality failure needs formal analysis
- When a project completes and the team wants to capture lessons learned for future initiatives
- When patterns of repeated failures suggest systemic issues that need investigation

## Context Gathering
Before starting, check:
- What was the timeline and severity of the incident or failure?
- Who were the key participants, and are they available for interviews or timeline reconstruction?
- What monitoring data, logs, or communication records are available?
- Has the immediate issue been resolved, or is the team still in response mode?

## Core Rules

1. **Enforce blameless culture.** Focus on systems, processes, and information gaps rather than individuals. Use phrases like "the monitoring system did not alert" rather than "the engineer failed to check," because blame causes people to hide information in future incidents.
2. **Build a detailed timeline.** Reconstruct what happened minute-by-minute with timestamps, actions taken, and information available at each decision point. Include what people believed to be true at the time, because decisions that seem wrong in hindsight were often reasonable given the available information.
3. **Use the 5 Whys technique.** For each contributing factor, ask why at least 5 times to get to root causes. Surface causes are rarely the real problem, and fixing symptoms without addressing roots guarantees recurrence.
4. **Categorize contributing factors.** Group into process gaps, tooling deficiencies, knowledge gaps, communication failures, and external factors. This categorization reveals patterns across postmortems that point to systemic organizational weaknesses.
5. **Assign remediation items with deadlines.** Every root cause needs a concrete action item, an owner, and a due date. Track these in a shared system and review monthly, because postmortems without follow-through are just documentation exercises.
6. **Quantify the impact.** Measure the incident in concrete terms: duration, number of users affected, revenue lost, engineering hours spent on response, and reputational impact. Quantified impact justifies the investment in prevention.
7. **Conduct the postmortem within 5 business days.** Memories fade rapidly, and the emotional urgency to prevent recurrence dissipates. Schedule the postmortem meeting while the incident is still fresh.
8. **Include what went well.** Document the parts of the response that worked effectively: detection that triggered quickly, communication that was clear, or escalation that was smooth. Reinforcing what works is as important as fixing what broke.
9. **Distinguish between contributing factors and root causes.** A contributing factor made the incident worse or more likely. A root cause is the fundamental reason it happened. Both deserve attention, but root causes get priority in remediation.
10. **Share the postmortem widely.** Publish the completed postmortem to the entire engineering organization or company. Transparency builds trust, and other teams often discover they have similar vulnerabilities.

## Output Format
Postmortem document with executive summary, detailed timeline with timestamps, impact assessment with quantified metrics, root cause analysis using 5 Whys, categorized contributing factors, what-went-well section, action items table with owners and deadlines, and lessons learned summary.

## Examples

### Example 1: Production Outage Postmortem
**Prompt:** "Write a postmortem for our 3-hour database outage that affected all US customers last Tuesday."
The skill would reconstruct a minute-by-minute timeline from detection through resolution, quantify the impact (3 hours, 150K users, estimated $45K revenue loss), apply 5 Whys to trace the root cause (a missing connection pool limit compounded by a traffic spike), categorize contributing factors (monitoring gap, no load testing at scale, manual failover process), note what worked well (fast customer communication), and produce 4 remediation items with owners and deadlines.

## Advanced Techniques
- **Counterfactual analysis** — For each root cause, ask "What would have had to be different for this incident not to happen?" This identifies the minimum intervention needed to prevent recurrence.
- **Cross-postmortem pattern analysis** — Quarterly, review all postmortems and look for recurring themes. If "monitoring gaps" appear in 3 of 5 postmortems, that is a systemic investment need, not a one-off fix.
- **Incident severity classification** — Use a severity matrix (S1-S4) with clear criteria so teams consistently prioritize which incidents require full postmortems versus lighter after-action reviews.
- **Facilitated postmortem meetings** — Have someone who was not involved in the incident facilitate the postmortem meeting. An outsider asks better questions and has no defensive bias.

## Common Mistakes
- Writing the postmortem months after the event when memories have faded and the emotional urgency to prevent recurrence has dissipated
- Identifying root causes but not assigning remediation actions, which means the organization learns intellectually but does not change operationally
- Blaming individuals instead of examining systemic factors, which teaches people to hide mistakes and undermines the psychological safety needed for honest analysis
- Treating the postmortem as a one-time document rather than tracking remediation progress, letting action items quietly die without accountability
- Focusing exclusively on what went wrong without documenting what went well, missing the opportunity to reinforce effective practices
` },
  { id: 'cross-team-communication', name: 'Cross-Team Communication', category: 'communication', description: 'Establish effective cross-team communication patterns for dependencies, shared goals, and collaborative projects.', tags: ['cross-functional', 'collaboration', 'coordination', 'teams'], downloads: 3650, badge: '', date: '2026-03-01', content: `---
name: Cross-Team Communication
trigger: When asked to improve cross-team coordination or communication
version: 1.0.0
---

# Cross-Team Communication

## Purpose
Build communication patterns that enable teams to collaborate effectively across organizational boundaries. Cross-team friction is usually a communication problem, not a people problem, and the solution is almost always more structure rather than more goodwill. Effective cross-team communication transforms dependent teams from bottlenecks into force multipliers.

## When to Trigger
- When asked to improve cross-team coordination or communication
- When launching a cross-functional project that requires tight collaboration between separate teams
- When teams are experiencing friction, misaligned priorities, or dropped handoffs
- When organizational growth has created silos that need bridging

## Context Gathering
Before starting, check:
- Which teams need to coordinate, and what is the nature of their dependency (shared codebase, API integration, sequential workflow)?
- What communication tools and channels already exist between the teams?
- What specific problems have occurred due to cross-team communication failures?
- Who are the managers and leads on each team, and do they have an existing working relationship?

## Core Rules

1. **Establish interface agreements.** Define how teams interact: API contracts, shared Slack channels, weekly sync meetings, and escalation paths. Write these down in a shared wiki so expectations are explicit rather than assumed.
2. **Appoint liaison roles.** Each team in a cross-functional project should designate one person as the communication bridge who attends the other team's standup weekly. This single point of contact prevents fragmented, inconsistent communication.
3. **Use shared dashboards for visibility.** Create a single source of truth for cross-team project status that both teams update. Avoid relying on email chains that only some people are on, because information asymmetry breeds mistrust.
4. **Document decisions in a shared log.** When cross-team decisions are made verbally, write them down within 24 hours with context, alternatives considered, and rationale. Undocumented verbal agreements are the leading source of cross-team disputes.
5. **Schedule regular cross-team retros.** Monthly, bring both teams together to discuss what is working, what is not, and what to change in the collaboration process. This creates a structured space to address friction before it escalates.
6. **Align on shared goals.** Define at least one shared OKR or metric that both teams are accountable for. When teams share a goal, collaboration becomes self-motivated rather than externally imposed.
7. **Standardize handoff protocols.** Define exactly what information must accompany a handoff between teams: acceptance criteria, testing status, documentation, and known issues. Sloppy handoffs create rework and frustration.
8. **Create a shared glossary.** Teams often use the same terms to mean different things. A shared glossary of key terms, acronyms, and concepts prevents miscommunication that masquerades as agreement.
9. **Escalate with transparency.** When escalating an issue to management, always inform the other team first. Surprise escalations feel like betrayal and permanently damage working relationships.
10. **Celebrate joint wins.** When a cross-team collaboration produces results, recognize both teams publicly. Shared recognition reinforces the value of collaboration and motivates future cooperation.

## Output Format
Cross-team communication plan with channels and tools, meeting cadences, liaison assignments, shared dashboard design, decision log template, handoff protocol, escalation matrix, and a shared glossary template.

## Examples

### Example 1: Platform and Product Team Coordination
**Prompt:** "Improve communication between our platform infrastructure team and the product engineering team. They keep stepping on each other's toes."
The skill would diagnose the friction points (likely around deployment schedules, API changes, or shared services), establish a weekly sync between liaisons, create a shared dashboard for infrastructure changes that affect product, define a change notification protocol with lead times, and set up a monthly cross-team retro to continuously improve the working relationship.

## Advanced Techniques
- **Dependency mapping** — Create a visual map of all dependencies between teams, including data flows, API calls, shared services, and approval chains. This reveals hidden coupling that causes surprise failures.
- **Cross-team pairing** — Periodically embed an engineer from one team into the other for a sprint. This builds empathy, transfers knowledge, and creates informal communication channels that persist after the pairing ends.
- **Service-level agreements between teams** — Define internal SLAs for response times, review turnarounds, and deployment support. Treating internal dependencies with the same rigor as external ones prevents them from being deprioritized.
- **Shared on-call rotation** — For tightly coupled systems, create a shared on-call rotation that includes members from both teams. This ensures incidents are resolved by the people with the right context regardless of team boundaries.

## Common Mistakes
- Relying solely on managers to relay information between teams, which creates a bottleneck and introduces distortion as messages pass through the chain
- Making assumptions about the other team's priorities or constraints instead of asking directly, leading to frustration when expectations are not met
- Duplicating communication across too many channels, causing confusion about which channel contains the authoritative information
- Failing to define escalation paths, which means minor issues either fester unaddressed or skip directly to executive attention
- Treating cross-team communication as a one-time setup rather than an ongoing practice that requires regular maintenance and adaptation
` },
  { id: 'remote-communication', name: 'Remote Communication', category: 'communication', description: 'Design remote-first communication practices that keep distributed teams aligned, connected, and productive.', tags: ['remote', 'distributed', 'async', 'virtual'], downloads: 5990, badge: 'popular', date: '2026-01-15', content: `---
name: Remote Communication
trigger: When asked to improve remote or distributed team communication
version: 1.0.0
---

# Remote Communication

## Purpose
Build communication systems for distributed teams that replicate the best of in-office collaboration while leveraging the unique advantages of remote work. The default should be async with escalation to sync only when necessary. Effective remote communication is not about mimicking an office online but about designing information flows that work better than physical proximity ever could.

## When to Trigger
- When asked to improve remote or distributed team communication
- When transitioning a co-located team to remote or hybrid work
- When a team spans multiple time zones and is struggling with coordination
- When remote employees report feeling disconnected, uninformed, or excluded from decisions

## Context Gathering
Before starting, check:
- How many time zones does the team span, and what is the maximum offset?
- What communication tools are currently in use, and which ones cause frustration?
- Is the team fully remote, or is there a hybrid mix with some co-located members?
- What specific communication breakdowns have occurred (missed decisions, delayed responses, social isolation)?

## Core Rules

1. **Write things down by default.** Every decision, plan, and discussion outcome should be documented in a searchable, linkable location. Remote teams cannot rely on hallway conversations, and undocumented decisions create information inequality between those who were present and those who were not.
2. **Define communication tiers.** Tier 1 (async, respond within 24h): Slack, email, wiki edits. Tier 2 (near-sync, respond within 2h): DMs, @mentions. Tier 3 (sync, immediate): video calls, reserved only for urgent or complex topics. Clear tiers prevent everything from feeling urgent.
3. **Overlap hours policy.** Establish 3-4 hours of shared availability per day across time zones and schedule all sync meetings within this window. This protects everyone's focused work time while ensuring sufficient real-time collaboration.
4. **Record and summarize all meetings.** Every sync meeting should produce a written summary with decisions and action items posted to the team channel within 1 hour. This ensures team members who could not attend stay fully informed.
5. **Create virtual watercooler spaces.** Designate channels for non-work chat, schedule optional social calls, and start meetings with 5 minutes of casual conversation. Social connection is not a luxury in remote work; it is infrastructure that enables trust and collaboration.
6. **Design for the most remote person.** If even one person is remote, run the meeting as if everyone is remote. Use individual screens, chat for questions, and shared digital whiteboards. Hybrid meetings that favor in-room participants create a two-tier experience.
7. **Establish response time expectations by channel.** Document expected response times for each tool (Slack: same business day, email: 48 hours, urgent DM: 2 hours). Unspoken expectations cause anxiety for senders and guilt for receivers.
8. **Use video intentionally, not constantly.** Default to cameras-on for collaborative discussions but cameras-optional for information broadcasts. Mandatory video for every meeting causes fatigue and reduces meeting tolerance.
9. **Create timezone-aware norms.** Do not schedule recurring meetings that consistently fall outside business hours for any team member. Rotate meeting times if necessary so the inconvenience is shared fairly.
10. **Invest in async-first documentation.** Build templates for async decision-making (RFC docs), async standups (structured message posts), and async brainstorming (collaborative documents with deadlines). These tools make async the efficient default rather than the awkward fallback.

## Output Format
Remote communication playbook with tier definitions and response time expectations, tool assignments per tier, overlap hours schedule, meeting summary template, async standup format, social connection practices, and hybrid meeting guidelines.

## Examples

### Example 1: Communication Playbook for a Globally Distributed Team
**Prompt:** "Create a communication guide for our team of 12 engineers spread across US Pacific, US Eastern, UK, and India time zones."
The skill would calculate the overlap window (approximately 2 hours), establish an async-first culture with twice-weekly sync meetings during overlap hours, define which tools handle which communication tier, create templates for async standups and decision documents, and design a social connection program with rotating coffee chat pairings and a monthly optional team game session.

## Advanced Techniques
- **Async decision-making protocol** — Create a standard process: post a decision document, set a 48-hour comment period, address objections in writing, and declare the decision at the deadline. This replaces meetings for most decisions.
- **Communication audit** — Quarterly, survey the team on which channels work, which feel noisy, and where information gets lost. Use the data to adjust the communication architecture.
- **Timezone empathy calendar** — Display a shared calendar showing each team member's working hours. This visual reminder prevents accidentally scheduling meetings at 11pm for someone.
- **Structured escalation from async to sync** — Define clear triggers for when an async thread should become a meeting (more than 10 messages without resolution, emotional tone detected, blocker lasting more than 24 hours).

## Common Mistakes
- Scheduling meetings that could be an async document, which consumes synchronous time and discriminates against team members in unfavorable time zones
- Assuming all team members are available simultaneously and designing processes that require real-time presence, which forces some members to work outside their hours
- Neglecting social connection in favor of pure efficiency, which erodes trust and team cohesion over time, eventually degrading the efficiency it was meant to protect
- Creating a hybrid meeting experience that gives in-room participants a better experience than remote participants, building a de facto two-class system
- Failing to document the communication norms themselves, leaving new team members to guess at unwritten rules and learn expectations only through violations
` },
  { id: 'async-communication-guidelines', name: 'Async Communication Guidelines', category: 'communication', description: 'Create async-first communication guidelines that reduce meeting load while keeping teams informed and unblocked.', tags: ['async', 'guidelines', 'productivity', 'remote'], downloads: 4870, badge: '', date: '2026-02-20', content: `---
name: Async Communication Guidelines
trigger: When asked to create async communication standards or reduce meeting culture
version: 1.0.0
---

# Async Communication Guidelines

## Purpose
Establish async-first communication practices that free people for deep work while ensuring nothing falls through the cracks. Good async communication means fewer meetings, faster decisions, and better documentation. The quality of async communication directly determines whether a team can operate effectively across time zones and protect the focused work time that produces their best output.

## When to Trigger
- When asked to create async communication standards or reduce meeting culture
- When a team is drowning in meetings and needs to reclaim focused work time
- When establishing communication norms for a distributed or remote-first team
- When async messages are frequently causing confusion, delays, or missed actions

## Context Gathering
Before starting, check:
- What percentage of the team's time is currently spent in meetings?
- What communication tools are in use, and which ones are used for async vs sync?
- What types of decisions or discussions currently require meetings that could be async?
- Are there existing norms around response times, or is the culture undefined?

## Core Rules

1. **Write for a future reader.** Every async message should include full context without assuming the reader was in a previous conversation. Link to relevant docs, include screenshots, and explain why this matters now, because context-free messages create a chain of clarifying follow-ups that defeats the purpose of async.
2. **Use structured formats.** Replace paragraphs with headers, bullet points, and clearly labeled sections: Context, Proposal, Options, Ask. Scannable formatting respects the reader's time and ensures the key points are not buried.
3. **Set explicit response expectations.** State when you need a response by and who specifically needs to respond. "FYI" and "Need decision by Friday" are very different messages, and ambiguity about urgency causes either unnecessary stress or missed deadlines.
4. **Define escalation triggers.** If no response within 24 hours on a blocking issue, DM the person. If no response within 48 hours, loop in their manager. Document this policy so escalation feels procedural rather than personal.
5. **Use async video for nuance.** When tone matters or the topic is complex, record a 3-5 minute Loom video instead of writing a lengthy doc. Video conveys emotion, demonstrates concepts visually, and saves both writing and reading time.
6. **Batch async responses.** Encourage team members to check and respond to async messages at 2-3 designated times per day rather than continuously. Constant message-checking fragments attention and eliminates the deep work time that async is meant to protect.
7. **Thread conversations consistently.** Reply in threads rather than the main channel to keep topics organized and reduce noise for people not involved in the specific discussion. Unthreaded conversations in busy channels become impossible to follow.
8. **Close the loop explicitly.** When an async discussion reaches a conclusion, post a summary message: "Decision: we will do X. Owner: Y. Deadline: Z." Open threads without closure create ambiguity about whether a decision was actually made.
9. **Label message types clearly.** Prefix messages with tags like [FYI], [Decision Needed], [Blocker], [Discussion], or [Update] so recipients can prioritize based on the tag without reading the full message first.
10. **Review and prune async channels quarterly.** Audit which channels are active, which are redundant, and which have become noisy. Archive inactive channels and consolidate overlapping ones to keep the async environment manageable.

## Output Format
Async communication policy document with message templates for each message type, response time SLAs by channel and urgency level, escalation ladder with triggers and timelines, tool usage guidelines, and a quarterly channel audit checklist.

## Examples

### Example 1: Replacing a Weekly Decision Meeting with Async
**Prompt:** "Our weekly product review meeting takes 90 minutes. Help us move it to async."
The skill would design an async product review process where the PM posts a structured update document every Monday with decisions needed, team members comment with their input by Wednesday, the PM synthesizes feedback and posts the decision by Thursday, and a 30-minute sync is held only when there are unresolved disagreements. This would recover approximately 60 minutes per week for every attendee.

## Advanced Techniques
- **Decision document templates** — Create standardized templates for async decisions that include context, options, recommendation, and a deadline for objections. Silence after the deadline constitutes consent.
- **Async standup bots** — Use automated prompts that ask team members to post their standup update at their local morning time, aggregating responses into a single digest for the team.
- **Rich media messages** — Combine text with annotated screenshots, short screen recordings, and linked documents in a single message to communicate complex topics without scheduling a meeting.
- **Response time dashboards** — Track average response times per channel and person to identify bottlenecks in the async workflow and adjust expectations or escalation policies accordingly.

## Common Mistakes
- Sending urgent requests via async channels where they may not be seen for hours, putting critical work at risk because the channel was not designed for urgency
- Writing messages without clear action items or owners, leaving readers unsure whether they need to do anything or just be aware
- Expecting instant responses on async platforms, which creates the worst of both worlds: the interruption of sync communication without the richness of a real-time conversation
- Over-relying on async for topics that genuinely need real-time discussion, such as emotionally sensitive issues or complex design debates where rapid iteration is needed
- Failing to close async threads with a clear decision summary, leaving participants uncertain about what was actually decided and who is responsible
` },
  { id: 'slack-channel-management', name: 'Slack Channel Management', category: 'communication', description: 'Organize Slack channels with clear naming conventions, purposes, and lifecycle management to reduce noise.', tags: ['slack', 'channels', 'organization', 'messaging'], downloads: 3470, badge: '', date: '2026-03-05', content: `---
name: Slack Channel Management
trigger: When asked to organize or improve Slack workspace structure
version: 1.0.0
---

# Slack Channel Management

## Purpose
Design a Slack channel structure that reduces noise, improves discoverability, and ensures messages reach the right audience. A well-organized Slack workspace is the backbone of modern team communication. As organizations scale, an unmanaged Slack workspace becomes a productivity drain where important messages are lost in noise and people default to DMs because they cannot find the right channel.

## When to Trigger
- When asked to organize or improve Slack workspace structure
- When a growing organization's Slack channels have become chaotic and hard to navigate
- When onboarding new employees who struggle to find the right channels to join
- When establishing Slack norms for a new team or organization

## Context Gathering
Before starting, check:
- How many channels exist in the workspace, and what percentage are actively used?
- Is there an existing naming convention, even if inconsistently applied?
- What are the main communication pain points (noise, missed messages, channel proliferation)?
- What other tools does the organization use alongside Slack (email, wiki, project management)?

## Core Rules

1. **Use a consistent naming convention.** Prefix channels by type: team- (team channels), proj- (projects), help- (support), announce- (broadcasts), social- (fun). Include a description for every channel so people know what belongs there without guessing.
2. **Set channel purposes and bookmarks.** Every channel should have a purpose statement, pinned onboarding message, and bookmarked links to relevant docs or dashboards. This reduces repeated questions and helps new members get oriented immediately.
3. **Archive aggressively.** Review channels quarterly and archive any project-based channel with no messages in 30 days. This keeps the workspace lean and searchable, because stale channels dilute search results and confuse new members.
4. **Establish posting norms.** Use threads for discussions, reactions for acknowledgment, @channel sparingly (3x/week max), and @here only during working hours. Without norms, notification fatigue causes people to mute channels and miss important messages.
5. **Create a channel directory.** Maintain a pinned message or wiki page listing all active channels with their purpose, audience, and key contacts. Update it monthly so new employees can self-serve their channel setup.
6. **Separate announcements from discussions.** Create read-only announcement channels where only designated people can post, and link each announcement to a discussion thread or separate channel. This prevents important announcements from being buried under replies.
7. **Limit channel creation authority.** Require channels to be approved through a simple process (form submission, Slack request) with a mandatory name prefix and purpose statement. Ungated channel creation leads to duplicates and sprawl.
8. **Use channel-specific workflows.** Set up automated workflows for common requests in help- channels (IT support, HR questions) so that requests are structured and trackable rather than free-form messages.
9. **Define DM vs channel boundaries.** Establish a clear norm: if a decision affects the team, it belongs in a channel, not a DM. DMs are for private, personal, or truly one-on-one matters only.
10. **Onboard new members systematically.** Create a Slack onboarding checklist that lists the channels every new hire should join, organized by role. Automate this with a Slackbot welcome message that links to the directory.

## Output Format
Channel naming convention document with prefix definitions, channel directory template, posting norms guide, quarterly audit checklist, channel creation request form, and new hire onboarding channel list template.

## Examples

### Example 1: Restructuring a 200-Person Startup's Slack
**Prompt:** "Our Slack has 350 channels and nobody can find anything. Help us reorganize."
The skill would audit all channels for activity and relevance, propose a naming convention with mandatory prefixes, identify and archive 150+ inactive channels, consolidate overlapping channels, create a searchable directory, establish posting norms with a one-page guide, and design a quarterly audit process to prevent future sprawl.

## Advanced Techniques
- **Channel lifecycle management** — For project channels, set a review date at creation time. When the date arrives, an automated reminder asks the channel creator whether the channel is still active or should be archived.
- **Topic-based channel splitting** — When a channel consistently generates more than 50 messages per day, consider splitting it into subtopics. High-volume channels cause important messages to scroll past unseen.
- **Emoji reaction standards** — Define standard reactions (checkmark for "done," eyes for "looking into it," thumbs up for "acknowledged") so reactions carry consistent meaning and reduce the need for written responses.
- **Slack analytics review** — Use Slack's built-in analytics to identify underused channels, peak communication hours, and the ratio of DMs to channel messages. Data-driven decisions improve the workspace faster than intuition.

## Common Mistakes
- Creating overlapping channels with unclear boundaries, forcing people to guess where a message belongs and often posting in multiple channels
- Using DMs for decisions that should be visible to the team, creating information silos that exclude people who need to know
- Letting channels proliferate without a review process, resulting in a workspace where finding the right channel requires tribal knowledge
- Overusing @channel and @here notifications, which trains people to mute channels and miss the genuinely important announcements
- Failing to enforce threading, which turns busy channels into unreadable streams where multiple conversations interleave and context is lost
` },
  { id: 'internal-wiki-management', name: 'Internal Wiki Management', category: 'communication', description: 'Build and maintain an internal wiki that serves as the single source of truth for organizational knowledge.', tags: ['wiki', 'knowledge-base', 'documentation', 'confluence'], downloads: 4120, badge: '', date: '2026-02-25', content: `---
name: Internal Wiki Management
trigger: When asked to structure or improve an internal wiki or knowledge base
version: 1.0.0
---

# Internal Wiki Management

## Purpose
Create a wiki structure that makes organizational knowledge findable, reliable, and maintained. A well-run wiki reduces repetitive questions by 60% and accelerates onboarding significantly. The wiki is the organization's long-term memory, and without active management it decays into a graveyard of outdated pages that nobody trusts, forcing people back to asking colleagues directly.

## When to Trigger
- When asked to structure or improve an internal wiki or knowledge base
- When onboarding takes too long because institutional knowledge is scattered or undocumented
- When the same questions are asked repeatedly because answers are not discoverable
- When a wiki exists but is underused because people do not trust its accuracy

## Context Gathering
Before starting, check:
- What wiki platform is in use (Confluence, Notion, GitBook, etc.), and what are its structural capabilities?
- How many pages exist, and what percentage are actively maintained?
- Who are the primary audiences for the wiki (new hires, engineers, managers, all employees)?
- What are the top 10 questions that people ask repeatedly that should be answered by the wiki?

## Core Rules

1. **Design a clear information architecture.** Organize by team, then by topic within each team: processes, how-tos, decisions, references. Use a consistent template for each page type so users know what to expect.
2. **Assign page owners.** Every wiki page must have a named owner who is responsible for keeping it current. Display the owner and last-reviewed date prominently at the top, because ownership without visibility creates no accountability.
3. **Implement a review cadence.** Pages should be reviewed quarterly for accuracy. Use automated reminders, and flag pages not reviewed in 6 months with a staleness warning banner that alerts readers to verify information.
4. **Use templates for consistency.** Create templates for common page types: runbooks, meeting notes, process docs, decision records. Templates ensure completeness, make pages scannable, and lower the barrier to creating new pages.
5. **Make search the primary navigation.** Optimize page titles and first paragraphs for search. Use consistent terminology and add keyword tags to every page, because most users will never browse the hierarchy and rely entirely on search.
6. **Create a wiki onboarding guide.** Write a meta-page that explains how the wiki is organized, how to find things, how to create new pages, and who to contact with questions. This page should be the first thing new employees read.
7. **Deduplicate ruthlessly.** When a new page is created, search for existing pages on the same topic. If a duplicate exists, merge or redirect. Duplicate pages with conflicting information destroy wiki trust faster than missing pages.
8. **Write actionable page titles.** Use titles that describe what the reader will learn or do: "How to set up your development environment" rather than "Dev Setup." Good titles improve search results and browsability.
9. **Include a context header on every page.** Each page should open with who this page is for, when to use it, and prerequisites. Context headers help readers quickly determine whether they are on the right page.
10. **Measure wiki effectiveness.** Track page views, search success rate, and the ratio of "page found" to "question asked in Slack." Use these metrics to identify gaps in coverage and prioritize new content.

## Output Format
Wiki structure proposal with information architecture diagram, page templates for each document type, ownership model, review cadence with automated reminder design, governance process, onboarding guide, and effectiveness metrics dashboard.

## Examples

### Example 1: Rebuilding a Neglected Engineering Wiki
**Prompt:** "Our Confluence has 2,000 pages but engineers say they can never find anything useful. Fix it."
The skill would audit existing pages for accuracy and relevance, identify the top 50 most-viewed and most-needed pages, reorganize them into a clear hierarchy by team and topic, assign owners to each page, flag stale pages for update or archival, create templates for common page types, and design a quarterly review process with automated reminders to prevent future decay.

## Advanced Techniques
- **Wiki gardening rotation** — Assign a weekly "wiki gardener" rotation where one team member spends 30 minutes reviewing and improving wiki pages. Distributed maintenance prevents the wiki from becoming any single person's burden.
- **Link-from-workflow integration** — Embed wiki links directly into common workflows: onboarding checklists, runbooks triggered by alerts, and Slack bot responses to common questions. The best wiki is one that surfaces answers where people are already working.
- **Search analytics** — Monitor what people search for and do not find. These failed searches are the highest-priority content gaps, because they represent active demand that the wiki is not serving.
- **Version history for decision pages** — For pages that document policies or decisions, maintain a visible changelog so readers can understand how and why the policy evolved over time.

## Common Mistakes
- Creating pages without context on when and how to use them, resulting in pages that are technically accurate but practically useless because readers cannot determine their relevance
- Allowing duplicate pages on the same topic, which creates conflicting information and forces readers to guess which version is authoritative
- Relying on deep folder hierarchies instead of search and tags, which buries content in structures that only the author understands
- Treating wiki creation as a one-time project rather than an ongoing practice, resulting in initial enthusiasm followed by gradual decay
- Not assigning page owners, which means nobody is responsible for accuracy and every page slowly becomes unreliable
` },
  { id: 'documentation-strategy', name: 'Documentation Strategy', category: 'communication', description: 'Develop a comprehensive documentation strategy that ensures the right docs exist, stay current, and are findable.', tags: ['documentation', 'strategy', 'knowledge', 'governance'], downloads: 3780, badge: '', date: '2026-03-10', content: `---
name: Documentation Strategy
trigger: When asked to create a documentation strategy or improve documentation practices
version: 1.0.0
---

# Documentation Strategy

## Purpose
Build a documentation strategy that treats docs as a product designed for specific audiences, maintained on a schedule, and measured for effectiveness. Great documentation scales knowledge across the organization and reduces the bus factor for critical processes. Without a strategy, documentation efforts produce scattered, inconsistent, and quickly outdated pages that nobody trusts.

## When to Trigger
- When asked to create a documentation strategy or improve documentation practices
- When an organization recognizes that documentation is inconsistent, incomplete, or outdated
- When scaling rapidly and institutional knowledge needs to be formalized before key people leave
- When support tickets or repeated questions reveal gaps in self-service documentation

## Context Gathering
Before starting, check:
- Who are the primary documentation audiences, and what are their most common information needs?
- What documentation platforms and tools are currently in use?
- Is there an existing style guide or documentation standard, even if unenforced?
- What is the current documentation coverage: where are the biggest gaps and the most outdated content?

## Core Rules

1. **Map documentation to user journeys.** Identify who reads your docs and when. New hires need onboarding guides, engineers need API references, managers need process docs. Designing for each persona ensures the documentation meets real needs rather than reflecting the author's knowledge.
2. **Define the documentation taxonomy.** Categorize docs into tutorials (learning-oriented), how-to guides (task-oriented), reference (information-oriented), and explanation (understanding-oriented) per the Diataxis framework. This taxonomy prevents the common problem of mixing instructional and reference content in a single confusing document.
3. **Establish freshness standards.** Classify docs by volatility: stable (review annually), active (review quarterly), volatile (review monthly). Automate staleness alerts because stale documentation is worse than no documentation when it contains incorrect information.
4. **Measure documentation effectiveness.** Track page views, search-to-click ratio, support ticket deflection, and direct user feedback. Use data to prioritize documentation work, because effort should flow toward the highest-impact gaps.
5. **Create a contribution workflow.** Define how anyone can propose, write, review, and publish docs. Include a style guide, review checklist, and approval process to maintain quality while lowering the barrier to contribution.
6. **Prioritize documentation like product features.** Maintain a documentation backlog, prioritize based on impact and demand, and allocate dedicated time for documentation work. Documentation that competes with feature work for "spare time" never gets written.
7. **Write a style guide and enforce it.** Define tone, terminology, formatting standards, and structural patterns. Consistency across documents makes the entire documentation library feel professional and trustworthy.
8. **Design for discoverability.** Documentation that exists but cannot be found is effectively nonexistent. Invest in search optimization, cross-linking between related pages, and prominent navigation entry points.
9. **Include documentation in the definition of done.** For product features and process changes, require documentation updates as part of the completion criteria. Retrofitting documentation is far more expensive than writing it at creation time.
10. **Appoint a documentation owner.** Designate someone (or a rotating role) who is responsible for the overall health of the documentation system: conducting audits, enforcing standards, and championing documentation culture.

## Output Format
Documentation strategy document with audience personas, Diataxis taxonomy mapping, freshness policy with automation specs, metrics dashboard specification, contribution workflow with style guide, documentation backlog and prioritization framework, and governance model.

## Examples

### Example 1: Engineering Documentation Strategy
**Prompt:** "Create a documentation strategy for our 80-person engineering organization that currently has scattered docs across Confluence, Google Docs, and README files."
The skill would audit existing documentation across all platforms, propose consolidation into a single platform, define a taxonomy for engineering docs (architecture decisions, runbooks, API references, onboarding tutorials), establish freshness standards by document type, create a contribution workflow with peer review, design a metrics dashboard tracking search success and ticket deflection, and recommend integrating documentation requirements into the sprint definition of done.

## Advanced Techniques
- **Documentation sprints** — Dedicate one sprint per quarter entirely to documentation. The entire team focuses on closing documentation gaps, updating stale pages, and improving structure. This concentrated effort produces more results than continuous low-effort maintenance.
- **User testing for documentation** — Have someone unfamiliar with a process try to complete it using only the documentation. Record where they get confused. This reveals gaps that the author, who has tacit knowledge, cannot see.
- **Documentation-driven onboarding** — Design the onboarding experience as a documentation walkthrough. If new hires can complete onboarding using only docs, the documentation is comprehensive. If they cannot, the gaps are the highest-priority content to create.
- **Automated documentation from code** — For API references and configuration documentation, generate docs directly from code comments, schemas, or type definitions. This ensures reference documentation stays synchronized with the implementation.

## Common Mistakes
- Writing documentation without knowing who will read it, resulting in content that serves the author's need to document rather than the reader's need to learn
- Creating docs that nobody maintains after initial publication, building a library that becomes progressively less trustworthy over time
- Treating all documentation as equally important, spreading effort thinly across low-impact pages instead of concentrating on high-demand content
- Storing documentation across multiple platforms without a clear directory, forcing users to search multiple systems before finding what they need
- Relying on voluntary contributions without dedicated time, which means documentation is always deprioritized in favor of more urgent visible work
` },
  { id: 'technical-rfc', name: 'Technical RFC Writing', category: 'communication', description: 'Write technical RFCs that clearly propose solutions, evaluate alternatives, and drive consensus on architectural decisions.', tags: ['rfc', 'technical', 'architecture', 'proposal'], downloads: 6780, badge: 'popular', date: '2026-01-08', content: `---
name: Technical RFC Writing
trigger: When asked to write a technical RFC or design proposal
version: 1.0.0
---

# Technical RFC Writing

## Purpose
Write RFCs that communicate technical proposals clearly, evaluate alternatives rigorously, and enable efficient decision-making. A good RFC replaces dozens of meetings with one focused document by giving every reviewer the same context and a structured way to contribute feedback. The RFC process is also a forcing function for clear thinking, because the discipline of writing reveals gaps that verbal discussions hide.

## When to Trigger
- When asked to write a technical RFC or design proposal
- When a technical decision has significant architectural, performance, or cost implications
- When multiple teams are affected by a proposed change and need a structured way to provide input
- When a team wants to document the reasoning behind a technical approach for future reference

## Context Gathering
Before starting, check:
- What is the specific technical problem, and what evidence (metrics, incidents, user feedback) quantifies its impact?
- Who are the stakeholders and reviewers who need to weigh in on this decision?
- What is the timeline for the decision, and what is the cost of delay?
- Are there existing ADRs, RFCs, or technical documents that provide relevant context?

## Core Rules

1. **State the problem with data.** Open with the specific problem, who it affects, and quantified impact. Include links to bug reports, performance graphs, or user complaints because an RFC without a clear problem statement is a solution looking for a justification.
2. **Propose a solution with specifics.** Describe the proposed approach with enough detail that an engineer could start implementing. Include diagrams, API sketches, and data models to remove ambiguity.
3. **Evaluate at least 3 alternatives.** For each alternative, describe the approach, its pros, its cons, and why it was not selected. This shows the author has thought broadly and prevents reviewers from suggesting alternatives that were already considered.
4. **Address operational concerns.** Include sections on migration plan, rollback strategy, monitoring, performance impact, and security implications. Reviewers always ask about these, and addressing them upfront saves at least one round of review comments.
5. **Set a decision deadline.** State when comments are due and how the decision will be made (author decides, tech lead decides, committee votes). Open-ended reviews never converge and create decision paralysis.
6. **Include a one-paragraph summary at the top.** Busy reviewers should understand the proposal's essence in 30 seconds. The summary should state the problem, the proposed solution, and the key trade-off in 3-5 sentences.
7. **Scope the RFC precisely.** State what the RFC covers and what it explicitly does not cover. Related but separate decisions should be deferred to their own RFCs to prevent scope creep in the review process.
8. **List open questions explicitly.** Call out unresolved questions that need reviewer input. Labeling open questions focuses the review conversation on the areas where the author genuinely needs help.
9. **Include a proof of concept if feasible.** A working prototype, benchmark, or spike that validates the core technical risk dramatically increases reviewer confidence and accelerates the decision.
10. **Plan for reversibility.** Explicitly state whether the proposed change is reversible or irreversible. Irreversible decisions require more rigorous review, while reversible ones can move faster with less consensus.

## Output Format
RFC document with sections: One-paragraph summary, Problem Statement with data, Proposed Solution with diagrams and API sketches, Alternatives Considered with pros/cons matrix, Migration Plan, Operational Concerns (rollback, monitoring, performance, security), Open Questions, Scope boundaries, and Decision Timeline with process.

## Examples

### Example 1: Database Migration RFC
**Prompt:** "Write an RFC proposing we migrate from MySQL to PostgreSQL for our user service."
The skill would open with quantified problems (query performance degradation at scale, missing JSONB support requiring workarounds), propose a phased migration plan with dual-write strategy, evaluate alternatives (staying on MySQL with optimization, migrating to DynamoDB, or using CockroachDB), address rollback strategy and data integrity verification, and set a two-week review period with the principal engineer as decision-maker.

## Advanced Techniques
- **Risk matrix for alternatives** — Create a comparison table rating each alternative on 5-6 criteria (performance, cost, complexity, risk, reversibility, team expertise) to make the trade-offs visual and objective.
- **Incremental RFC approach** — For large changes, write a high-level RFC that establishes the direction, then follow up with detailed RFCs for each implementation phase. This prevents the review process from stalling on implementation details.
- **Pre-review socialization** — Share the draft RFC informally with 2-3 key reviewers before the formal review. Their early feedback improves the document and reduces surprise objections during the formal review.
- **Decision record extraction** — After the RFC is approved, extract the decision into a formal ADR that captures just the conclusion and rationale. The RFC preserves the full deliberation; the ADR preserves the decision.

## Common Mistakes
- Writing an RFC after the decision has already been made, which turns the review process into a rubber stamp and erodes trust in the RFC system
- Proposing a solution without exploring alternatives, which makes reviewers suspicious that the author has not considered the full solution space
- Leaving the RFC open indefinitely without reaching a decision, wasting reviewer effort and blocking implementation while the discussion meanders
- Writing an RFC that is too long and detailed for the decision at hand, causing reviewer fatigue and reducing the quality of feedback
- Omitting the migration and rollback plan, forcing reviewers to ask about operational concerns that should have been addressed upfront
` },
  { id: 'architecture-decision-records', name: 'Architecture Decision Records', category: 'communication', description: 'Document architecture decisions using ADRs to create an auditable trail of technical choices and their rationale.', tags: ['adr', 'architecture', 'decisions', 'documentation'], downloads: 4350, badge: '', date: '2026-02-12', content: `---
name: Architecture Decision Records
trigger: When asked to create an ADR or document an architecture decision
version: 1.0.0
---

# Architecture Decision Records

## Purpose
Create ADRs that capture the why behind technical decisions so future team members can understand context, constraints, and trade-offs. ADRs prevent re-debating settled decisions and preserve institutional knowledge that would otherwise exist only in the minds of people who may no longer be on the team. A well-maintained ADR repository is one of the highest-leverage documentation investments an engineering organization can make.

## When to Trigger
- When asked to create an ADR or document an architecture decision
- When a significant technical decision has been made that affects system design, technology choices, or integration patterns
- When the team finds itself repeatedly debating a decision that was already made
- When onboarding new engineers who need to understand why the system is built the way it is

## Context Gathering
Before starting, check:
- What was the decision, and who made it (individual, committee, team consensus)?
- What constraints and forces shaped the decision (business requirements, timeline, budget, team skills)?
- What alternatives were considered, and why were they rejected?
- Are there related ADRs that this decision depends on or supersedes?

## Core Rules

1. **Use the standard ADR format.** Title (ADR-NNN: Decision Title), Status (Proposed/Accepted/Deprecated/Superseded), Context, Decision, Consequences, Date. Consistency makes ADRs scannable and searchable across the entire repository.
2. **Write context richly.** Describe the forces at play: business constraints, technical constraints, team skills, timeline pressure, existing systems. Future readers need to understand the situation because a decision that seems wrong out of context often made perfect sense given the constraints of the time.
3. **State the decision in one sentence.** "We will use PostgreSQL as our primary datastore" should be clear, unambiguous, and concrete. If the decision cannot be stated in one sentence, it may need to be broken into multiple ADRs.
4. **Document both positive and negative consequences.** Every decision has trade-offs. Being explicit about downsides shows the team understood them and accepted them deliberately rather than overlooking them.
5. **Link ADRs together.** When one ADR supersedes another, update the old ADR's status and link to the new one. Create a chronological index of all ADRs so the decision history reads as a coherent narrative.
6. **Document the alternatives considered.** For each rejected alternative, briefly state what it was and why it was not chosen. This prevents future team members from proposing the same alternatives without understanding why they were already eliminated.
7. **Keep ADRs immutable once accepted.** Never edit an accepted ADR's context, decision, or consequences sections. If a decision changes, create a new ADR that supersedes the old one. Immutability preserves the historical record.
8. **Write the ADR close to the decision time.** The further from the decision, the more context is lost. Aim to draft the ADR within one week of the decision being made.
9. **Make ADRs discoverable.** Store ADRs in a location that engineers naturally encounter (the code repository, the engineering wiki, or a dedicated ADR directory). ADRs stored in obscure locations are effectively nonexistent.
10. **Use ADRs for non-obvious decisions.** Obvious decisions do not need ADRs. Document decisions that future engineers might question, disagree with, or not understand without context. The test is: "Would a smart engineer joining in 6 months wonder why we did this?"

## Output Format
ADR template with sequential numbering (ADR-NNN), status badge, date, context section describing forces and constraints, decision statement in one clear sentence, consequences list (positive and negative), alternatives considered with rejection rationale, and links to related ADRs.

## Examples

### Example 1: ADR for Choosing an Event Streaming Platform
**Prompt:** "Document our decision to use Kafka over RabbitMQ for event streaming."
The skill would produce ADR-042 with rich context (event volume projections, team experience, latency requirements, existing infrastructure), a one-sentence decision ("We will use Apache Kafka as our event streaming platform for all inter-service communication"), positive consequences (horizontal scalability, replay capability), negative consequences (operational complexity, team learning curve), alternatives (RabbitMQ, AWS Kinesis, Pulsar) with specific rejection rationale for each, and links to related ADRs on microservice architecture.

## Advanced Techniques
- **Lightweight ADR process** — For smaller decisions, use a simplified format: Title, Context (2-3 sentences), Decision (1 sentence), Consequences (3-5 bullets). This keeps the barrier to creating ADRs low and prevents only major decisions being documented.
- **ADR-driven code review** — When reviewing code that introduces a new technology or pattern, ask "Is there an ADR for this?" If not, request one as part of the PR. This creates natural triggers for documentation.
- **Quarterly ADR review** — Review all ADRs quarterly to identify decisions that may need revisiting due to changed circumstances. Mark these as candidates for supersession.
- **ADR index with tags** — Maintain a master index that tags ADRs by domain (database, API, infrastructure, security) so engineers can quickly find all decisions related to their area of work.

## Common Mistakes
- Writing ADRs so briefly that future readers cannot understand the reasoning, defeating the purpose of preserving context
- Failing to update ADR status when decisions are reversed, leaving the repository in an inconsistent state that confuses new team members
- Documenting only the decision without the alternatives that were rejected, which invites future engineers to propose the same alternatives again
- Creating ADRs only for greenfield decisions and neglecting to document decisions made during incident response or refactoring, which are often the most questioned later
- Storing ADRs in a location separate from the codebase, which makes them hard to find and easy to forget when making related technical changes
` },
  { id: 'change-management-comms', name: 'Change Management Communications', category: 'communication', description: 'Plan and execute communication strategies for organizational changes that build understanding and reduce resistance.', tags: ['change-management', 'organizational', 'transformation', 'leadership'], downloads: 3920, badge: '', date: '2026-03-15', content: `---
name: Change Management Communications
trigger: When asked to communicate an organizational change or create a change communication plan
version: 1.0.0
---

# Change Management Communications

## Purpose
Design communication plans that guide people through organizational changes with clarity and empathy. Resistance to change is usually resistance to uncertainty, and good communication is the antidote. The way a change is communicated often matters more than the change itself, because people can handle difficult news but cannot handle feeling blindsided or uninformed.

## When to Trigger
- When asked to communicate an organizational change or create a change communication plan
- When planning a reorganization, process overhaul, tool migration, or policy change that affects multiple people
- When leadership recognizes that a previous change was poorly communicated and wants to avoid repeating the mistake
- When employee sentiment indicates confusion or resistance to an ongoing change initiative

## Context Gathering
Before starting, check:
- What is the change, and who is affected directly versus indirectly?
- What is the timeline for implementation, and what decisions are still pending?
- What is the current employee sentiment, and are there rumors or concerns already circulating?
- Who are the change champions and managers who will need to cascade communications?

## Core Rules

1. **Communicate the why before the what.** Explain the business context, the problem being solved, and what happens if the organization does not change. People accept change when they understand the reason, and they resist when they feel manipulated by announcements that lack context.
2. **Use the ADKAR sequence.** Plan communications in order: build Awareness (why change), create Desire (what is in it for me), provide Knowledge (how to change), enable Ability (training), and Reinforce (celebrate wins). This sequence matches how people psychologically process change.
3. **Segment your audience.** Managers, individual contributors, and external stakeholders need different messages, levels of detail, and timing. Create separate communication tracks because a single generic message fails to address anyone's specific concerns.
4. **Communicate early and often.** Share information as soon as possible, even if incomplete. Say "here is what we know, here is what we do not know yet, and here is when we will share more." Silence breeds anxiety and rumor.
5. **Create feedback channels.** Establish anonymous Q&A, office hours, and a dedicated Slack channel. Monitor sentiment and address concerns within 48 hours, because unanswered questions become entrenched resistance.
6. **Equip managers first.** Brief managers 24-48 hours before the broader announcement so they can answer their team's questions. Managers who learn about changes at the same time as their reports lose credibility.
7. **Acknowledge what is being lost.** Even positive changes involve loss (familiar processes, existing teams, comfortable tools). Acknowledge the emotional impact honestly rather than dismissing concerns with relentless positivity.
8. **Provide a clear personal impact statement.** For each audience segment, answer: "What does this mean for me specifically?" in plain language. Abstract organizational changes become real when translated to individual impact.
9. **Use multiple channels.** Communicate the same message through email, town hall, manager cascades, and FAQ documents. People need to hear a message 5-7 times through different channels before they internalize it.
10. **Celebrate early wins.** Within the first 30 days of the change, identify and publicly celebrate a concrete success. Early wins build momentum and provide evidence that the change is working.

## Output Format
Change communication plan with audience segmentation matrix, ADKAR-sequenced message timeline, channel strategy, manager briefing guide, FAQ document, personal impact statements per audience, feedback loop design, and early wins identification plan.

## Examples

### Example 1: Communicating a Major Tool Migration
**Prompt:** "We are moving the entire company from Slack to Microsoft Teams. Help me plan the communication."
The skill would segment the audience (power users, casual users, managers, IT), create an ADKAR communication timeline starting with the business rationale, address common concerns (workflow disruption, feature gaps, learning curve), equip managers with talking points and a FAQ, schedule training sessions with the Knowledge phase, and design a feedback channel to capture and address migration issues in real time.

## Advanced Techniques
- **Change impact assessment matrix** — Map every affected group against the degree of change (low/medium/high) and their current readiness. This identifies where communication and training effort should be concentrated.
- **Storytelling through change** — Use narratives of employees who have successfully navigated the change (or similar changes) to make the path feel achievable. Stories are more persuasive than data when emotions are involved.
- **Resistance mapping** — Identify likely sources of resistance, categorize them (fear, loss of status, skill gap, philosophical disagreement), and design targeted communication for each type.
- **Communication pulse surveys** — Run weekly 2-question pulse surveys during the change to track understanding and sentiment. Adjust communication in real time based on what the data reveals.

## Common Mistakes
- Announcing change via email blast with no follow-up, which feels transactional and does not provide space for the questions and emotions that change inevitably generates
- Waiting until every detail is finalized before communicating anything, which allows rumors and anxiety to fill the information vacuum
- Using corporate jargon that obscures the human impact, making people feel like they are being managed rather than informed
- Failing to equip managers with answers before the broader announcement, undermining their credibility and creating frustration in both directions
- Treating resistance as a problem to overcome rather than feedback to understand, missing legitimate concerns that could improve the change plan
` },
  { id: 'crisis-communication', name: 'Crisis Communication', category: 'communication', description: 'Manage crisis communications with rapid response frameworks, stakeholder messaging, and reputation preservation strategies.', tags: ['crisis', 'emergency', 'reputation', 'response'], downloads: 2980, badge: '', date: '2026-03-20', content: `---
name: Crisis Communication
trigger: When asked to plan or execute crisis communication
version: 1.0.0
---

# Crisis Communication

## Purpose
Execute crisis communications that protect stakeholder trust through transparency, speed, and empathy. How you communicate during a crisis defines your organization's character more than any mission statement. Crises are the moments when communication matters most, because stakeholders judge organizations not by whether they have problems but by how honestly and effectively they respond to them.

## When to Trigger
- When asked to plan or execute crisis communication for an active or anticipated incident
- When a data breach, major outage, PR incident, or safety issue requires coordinated external messaging
- When developing a crisis communication playbook as part of organizational preparedness
- When post-crisis analysis reveals that communication failures worsened the impact

## Context Gathering
Before starting, check:
- What is the nature and severity of the crisis, and what is the current status (active, contained, resolved)?
- Who is affected: customers, employees, regulators, media, partners, investors?
- What do we know for certain, what is still being investigated, and what is the timeline for more information?
- Is there a designated spokesperson, and have they been briefed on current facts?

## Core Rules

1. **Respond within the first hour.** Issue an initial acknowledgment within 60 minutes stating what you know, what you do not know, what you are doing about it, and when the next update will come. Speed beats perfection because silence in a crisis is always interpreted as negligence.
2. **Designate a single spokesperson.** One person speaks to external audiences, and all other team members direct inquiries to this person. Inconsistent messaging from multiple sources amplifies crises and creates contradictions that media will exploit.
3. **Follow the 3C framework.** Show Concern (we take this seriously), demonstrate Control (here is what we are doing), and maintain Commitment (here is how we will prevent recurrence). This sequence addresses the emotional, practical, and forward-looking needs of every stakeholder.
4. **Prepare holding statements in advance.** Have pre-drafted templates for common crisis types: data breach, service outage, PR incident, product safety. Fill in specifics during the event rather than drafting from scratch under pressure.
5. **Provide regular updates on a fixed cadence.** Update every 2 hours during active crisis, then daily, then weekly. Each update should include what changed since the last one, because predictable communication reduces anxiety even when the news is not good.
6. **Separate internal and external communications.** Employees need more context and candor than external audiences. Brief employees before or simultaneously with external announcements so they are never surprised by their own company's news.
7. **Document everything in real time.** Maintain a crisis log with timestamps for all communications sent, decisions made, and facts discovered. This record is essential for the post-crisis review and potential legal proceedings.
8. **Anticipate and prepare for follow-up questions.** For every statement released, identify the 5 most likely follow-up questions and prepare answers. Being prepared for the second round of questions demonstrates competence and control.
9. **Coordinate with legal without letting legal control the message.** Legal review is necessary but must not turn communications into defensive, jargon-filled statements that sound evasive. The message should be legally sound and humanly compassionate.
10. **Conduct a post-crisis communication review.** Within one week of resolution, review all communications for timeliness, accuracy, tone, and effectiveness. Identify what to improve for the next crisis.

## Output Format
Crisis communication playbook with severity level definitions, response timeline per severity, stakeholder matrix with communication channels, holding statement templates for each crisis type, internal communication guidelines, spokesperson briefing template, crisis log format, and post-crisis review checklist.

## Examples

### Example 1: Customer Data Breach Response
**Prompt:** "We discovered that customer email addresses and hashed passwords were exposed. Help us communicate this."
The skill would draft an immediate internal brief for the response team, a customer notification email following the 3C framework (concern for their data, control measures taken including password resets, commitment to security improvements), a press statement, regulatory notifications, an FAQ for customer support, and a cadenced update schedule with pre-drafted templates for the next 72 hours of updates.

## Advanced Techniques
- **Dark site preparation** — Maintain a pre-built crisis information page that can be activated within minutes. The page should have a clear URL, mobile-friendly design, and real-time update capability.
- **Social media monitoring** — During a crisis, monitor social media in real time to gauge public sentiment, identify misinformation that needs correcting, and discover affected stakeholders who need direct outreach.
- **Stakeholder priority matrix** — Rank stakeholders by impact severity and communication urgency. Those most directly affected should hear from you first, before they learn about the crisis from media or social channels.
- **Tabletop exercises** — Quarterly, run a simulated crisis scenario and practice the communication response. These rehearsals reveal gaps in the playbook, train the spokesperson, and build team confidence.

## Common Mistakes
- Going silent during a crisis, which invites speculation, rumor, and the assumption that the organization does not care or is hiding something
- Minimizing the impact or being defensive, which destroys credibility and provokes a more aggressive response from media and affected parties
- Making promises you cannot keep about timelines or outcomes, which creates a second credibility crisis when the promises are broken
- Allowing multiple people to speak to media with inconsistent information, which creates the narrative that the organization is disorganized and not in control
- Failing to communicate internally, leaving employees to learn about the crisis from external sources and damaging their trust in leadership
` },
  { id: 'customer-communication', name: 'Customer Communication', category: 'communication', description: 'Write professional customer communications that build trust, manage expectations, and strengthen relationships.', tags: ['customer', 'client', 'relationship', 'support'], downloads: 5430, badge: '', date: '2026-01-20', content: `---
name: Customer Communication
trigger: When asked to write customer-facing communications
version: 1.0.0
---

# Customer Communication

## Purpose
Craft customer communications that build lasting trust through honesty, clarity, and genuine helpfulness. Every customer interaction is an opportunity to strengthen or weaken the relationship. The cumulative effect of consistent, high-quality communication is the difference between customers who tolerate you and customers who advocate for you.

## When to Trigger
- When asked to write customer-facing communications of any type
- When delivering good news (feature launches, account upgrades) or bad news (outages, pricing changes, deprecations)
- When responding to customer complaints, inquiries, or escalations
- When creating templates for recurring customer communication needs

## Context Gathering
Before starting, check:
- Who is the customer, and what is their relationship history with the company (new, long-standing, at-risk)?
- What is the purpose of this communication (inform, apologize, upsell, retain)?
- What channel is appropriate (email, in-app notification, phone call, letter)?
- What is the customer's likely emotional state when they receive this message?

## Core Rules

1. **Lead with the customer's perspective.** Start every communication with what the customer needs to know or do, not with your internal context. Ask "what would I want to hear right now?" because customers care about their outcomes, not your processes.
2. **Be direct about bad news.** State problems clearly in the first paragraph. Do not bury bad news under pleasantries, and follow immediately with what you are doing about it and the timeline. Customers respect directness and resent discovering buried bad news.
3. **Use plain language.** Write at an 8th-grade reading level. Avoid jargon, acronyms, and corporate speak because if a 12-year-old cannot understand the core message, a busy customer will not invest the effort to decode it.
4. **Include a clear next step.** Every customer communication should end with exactly what the customer needs to do next, or explicitly state that no action is required. Ambiguous endings create anxiety and support tickets.
5. **Personalize beyond the name.** Reference the customer's specific situation, account history, or previous interactions. Generic mass communications damage relationships by signaling that the company sees customers as interchangeable.
6. **Match the tone to the situation.** A feature announcement should be enthusiastic. An apology should be humble and direct. A billing notice should be clear and neutral. Tone mismatches (cheerful during an outage) feel tone-deaf.
7. **Proofread for accuracy and completeness.** Check that all names, dates, amounts, and links are correct. A single error in a customer communication undermines the professionalism of the entire message.
8. **Anticipate follow-up questions.** After drafting, ask yourself what questions a customer will have after reading. Either address them in the communication or prepare the support team with answers.
9. **Close the loop on previous communications.** If this message relates to a previous interaction, reference it explicitly. "Following up on your support ticket from March 15" shows continuity and care.
10. **Test before sending at scale.** For communications going to more than 100 customers, send to internal stakeholders and a small test group first. Catch errors, confusing language, and broken links before they reach the full audience.

## Output Format
Communication draft with subject line, key message, context paragraph, action items with deadlines, timeline for resolution or next steps, and sign-off. Include a revision checklist covering tone, accuracy, clarity, and completeness.

## Examples

### Example 1: Communicating a Pricing Change
**Prompt:** "Write an email to customers informing them that our Pro plan is increasing from $29/month to $39/month."
The skill would lead with the customer impact (what is changing and when), explain the reason (specific improvements and new features that justify the increase), provide exact details (current price, new price, effective date), offer grandfathering or alternative options, include a clear action item (what they need to do if anything), and close with a personal sign-off from a named executive.

## Advanced Techniques
- **Empathy mapping before writing** — Before drafting, map the customer's likely thoughts ("What does this mean for me?"), feelings ("Am I being taken advantage of?"), and actions ("Should I switch to a competitor?"). Write to address all three.
- **A/B testing subject lines** — For mass communications, test 2-3 subject lines with a small group to identify which gets the highest open rate before sending to the full audience.
- **Readability scoring** — Run every customer communication through a readability tool (Flesch-Kincaid, Hemingway) and aim for grade 8 or below. Complex language signals that the company values sounding smart over being understood.
- **Communication lifecycle management** — For ongoing customer relationships, maintain a communication calendar that ensures customers hear from you at regular intervals with valuable content, not just when you need something.

## Common Mistakes
- Using passive voice to avoid accountability ("mistakes were made") instead of owning the issue directly, which customers perceive as evasive
- Sending communications with unresolved placeholders or template variables, which instantly destroys professionalism and trust
- Over-promising on timelines to make the customer feel better, which creates a second disappointment when the promise is not met
- Writing from the company's perspective instead of the customer's, resulting in messages that feel self-serving rather than helpful
- Failing to segment the audience, sending the same message to affected and unaffected customers, which confuses those who are not involved
` },
  { id: 'incident-response-emails', name: 'Incident Response Emails', category: 'communication', description: 'Draft incident notification emails that inform affected users about outages, breaches, or service degradation with appropriate urgency.', tags: ['incident', 'outage', 'notification', 'email'], downloads: 3240, badge: '', date: '2026-03-08', content: `---
name: Incident Response Emails
trigger: When asked to write an incident notification or outage communication
version: 1.0.0
---

# Incident Response Emails

## Purpose
Write incident emails that inform affected users quickly, honestly, and completely. Good incident communication maintains trust even when things break. The quality of incident communication often has more lasting impact on customer relationships than the incident itself, because customers remember how you communicated more than how long the outage lasted.

## When to Trigger
- When asked to write an incident notification or outage communication
- When a service outage, security incident, or data issue requires customer notification
- When creating incident communication templates for the operations team
- When improving the incident communication process after a post-incident review

## Context Gathering
Before starting, check:
- What is the nature and current status of the incident (investigating, identified, mitigated, resolved)?
- Who is affected, and can the impact be quantified (number of users, geographic scope, affected features)?
- What is the customer-facing status page URL where updates will be posted?
- Are there regulatory or contractual notification requirements (SLA commitments, GDPR, HIPAA)?

## Core Rules

1. **Send the first notification within 30 minutes.** State what is happening, who is affected, and that the team is actively investigating. Perfection is the enemy of speed here, because 30 minutes of silence feels like indifference to affected customers.
2. **Structure with a clear hierarchy.** Subject line states the issue. First line states impact. Second line states current status. Third line states next update time. Details follow for those who want them. This hierarchy lets readers absorb the key facts in 10 seconds.
3. **Be specific about impact.** Say "users in the EU region cannot log in" not "some users may experience issues." Vague language erodes trust because customers know when you are being evasive about the extent of a problem.
4. **Provide regular updates.** Update every 30-60 minutes during active incidents. Each update should include current status, what has been tried, what is being tried next, and ETA if known. Regular cadence prevents customers from speculating.
5. **Send a resolution email with RCA commitment.** When resolved, confirm the fix, state the total duration, apologize for impact, and commit to a root cause analysis within 48-72 hours. The resolution email is not the end; it is the bridge to the post-incident follow-up.
6. **Use consistent severity indicators.** Define severity levels (Critical, Major, Minor) with clear criteria and use the same classification in every communication. Consistency helps customers calibrate their own response.
7. **Provide workarounds when available.** If there is any way customers can partially work around the issue, include it in the notification. Even an imperfect workaround demonstrates that you are thinking about the customer's immediate needs.
8. **Translate technical causes into customer impact.** Replace "database replication lag" with "some recent changes may not appear in your account." Customers need to understand impact, not implementation details.
9. **Include contact information for urgent cases.** Provide a support email or phone number for customers who need immediate assistance beyond what the status update covers. Not every customer impact fits a general notification.
10. **Follow up with the RCA summary.** Within 72 hours, send a plain-language summary of what happened, why it happened, and specifically what the company is doing to prevent it from happening again. This closure step is where trust is rebuilt.

## Output Format
Email templates for each incident phase: initial notification (within 30 minutes), ongoing updates (every 30-60 minutes), resolution confirmation, and follow-up RCA summary (within 72 hours). Each template includes subject line, structured body, and distribution list guidance.

## Examples

### Example 1: SaaS Platform Outage Notification
**Prompt:** "Write incident emails for our payment processing outage affecting US customers."
The skill would produce an initial notification ("Payment processing is currently unavailable for US customers. We are investigating and will update within 30 minutes."), a follow-up update identifying the cause and providing an ETA, a resolution email confirming the fix with duration and apology, and an RCA follow-up explaining the root cause (misconfigured load balancer during deployment) and the two preventive measures being implemented.

## Advanced Techniques
- **Automated status page integration** — Connect incident emails to a public status page that updates in real time. Reference the status page URL in every email so customers can self-serve for the latest information.
- **Customer impact tiering** — Segment notifications so that customers experiencing direct impact receive more detailed and frequent updates than those who are potentially affected but not currently impacted.
- **Pre-approved template library** — Maintain a library of legal-approved templates for common incident types so the first notification can be sent in under 15 minutes by filling in specifics rather than drafting from scratch.
- **SLA credit proactive communication** — If the incident breaches SLA commitments, proactively offer credits in the resolution email rather than waiting for customers to claim them. Proactive generosity builds loyalty.

## Common Mistakes
- Using technical jargon in customer-facing incident emails, which confuses customers and makes them feel the communication is for engineers rather than for them
- Blaming third parties without confirming the root cause, which appears deflective and unprofessional even if the third party is ultimately responsible
- Failing to follow up after resolution with a post-incident summary, leaving customers wondering what happened and whether it will happen again
- Sending vague updates like "we are continuing to investigate" without adding new information, which feels like the team is not making progress
- Waiting too long for perfect information before sending the first notification, allowing customers to discover the problem on their own and lose confidence in the company's awareness
` },
  { id: 'feature-announcement', name: 'Feature Announcement', category: 'communication', description: 'Write compelling feature announcements that drive adoption by connecting new capabilities to customer value.', tags: ['feature', 'announcement', 'product', 'launch'], downloads: 4680, badge: '', date: '2026-02-15', content: `---
name: Feature Announcement
trigger: When asked to write a feature announcement or release communication
version: 1.0.0
---

# Feature Announcement

## Purpose
Write feature announcements that drive adoption by clearly connecting new capabilities to customer problems. A great announcement makes the reader think "I need to try this right now." Feature announcements are a critical moment in the product lifecycle because even the best feature fails if customers do not know about it or understand how it helps them.

## When to Trigger
- When asked to write a feature announcement or release communication
- When launching a new product capability, significant update, or major improvement
- When communicating a feature to internal teams (sales, support, customer success) for enablement
- When creating a multi-channel announcement strategy for a product launch

## Context Gathering
Before starting, check:
- What customer problem does this feature solve, and what evidence exists for that demand (feature requests, support tickets, user research)?
- Is the feature available to all customers or a specific segment (plan tier, geography, beta group)?
- What visual assets (screenshots, GIFs, videos) are available or need to be created?
- What is the rollout plan (instant availability, phased, opt-in)?

## Core Rules

1. **Lead with the benefit, not the feature.** Write "Save 2 hours per week on reporting" not "New Report Builder v2 released." The customer cares about their outcome, not your feature name, and benefit-first headlines dramatically increase email open rates and click-through.
2. **Show, do not just tell.** Include a screenshot, GIF, or short video demonstrating the feature in action. Visual proof of value converts better than any paragraph because customers need to see themselves using the feature.
3. **Provide a clear getting-started path.** Within the first 3 sentences of the body, link to where they can try the feature. Remove friction between excitement and action, because every click between the announcement and the feature loses a percentage of interested users.
4. **Segment announcements by audience.** Power users want technical details. Casual users want the quick win. Admins want to know about settings and permissions. Consider separate versions because a one-size-fits-all announcement fails to resonate with any group.
5. **Include social proof if available.** Quote a beta user, share early metrics, or reference the number of customers who requested this. Social proof accelerates adoption because people are more likely to try something others have already validated.
6. **Explain the "why now."** Connect the feature to a broader product vision or customer trend. "As your teams grow, coordinating approvals gets harder. That is why we built..." gives the feature a narrative context that makes it feel intentional rather than random.
7. **Address migration or setup requirements.** If the feature requires any configuration, data migration, or admin action, explain this upfront. Customers who discover hidden setup requirements after getting excited feel misled.
8. **Include a feedback mechanism.** Add a link or button for customers to share their experience with the new feature. This shows you value their input and creates a channel for catching issues early.
9. **Coordinate with internal teams.** Brief customer success, sales, and support teams before the external announcement so they can answer questions, demo the feature, and incorporate it into their workflows.
10. **Time the announcement strategically.** Send announcements on Tuesday through Thursday mornings when engagement is highest. Avoid Mondays, Fridays, and days adjacent to major holidays when email attention is lowest.

## Output Format
Announcement with benefit-first headline, visual asset (screenshot/GIF), getting-started CTA above the fold, detailed feature description, audience-segmented messaging notes, FAQ section, feedback collection link, and internal enablement brief for sales and support.

## Examples

### Example 1: Announcing a New Analytics Dashboard
**Prompt:** "Write a feature announcement for our new real-time analytics dashboard that replaces the old static reporting."
The skill would lead with the benefit ("See your business performance in real time, not last week's numbers"), include an animated GIF of the dashboard in action, provide a direct link to try it, explain the improvement over the old system, include a beta user quote, add an FAQ addressing data migration from old reports, and include setup instructions for admins who need to enable it for their teams.

## Advanced Techniques
- **Multi-channel announcement cascade** — Announce through email, in-app notification, blog post, and social media in a coordinated sequence. Each channel serves a different reach and engagement purpose.
- **Feature adoption tracking** — Define adoption metrics before the announcement (activation rate, usage frequency, feature retention) and track them weekly for the first month to evaluate announcement effectiveness.
- **Personalized announcements** — Use customer data to personalize the benefit message. A customer who frequently uses reporting gets "Your reporting just got 10x faster" while an occasional user gets "See your key numbers in one click."
- **Launch partner program** — Identify 5-10 power users willing to share their experience with the feature. Their authentic testimonials in the announcement carry more weight than company-authored marketing copy.

## Common Mistakes
- Announcing features nobody asked for without explaining the rationale, which makes customers feel the product team is building in a vacuum
- Burying the call to action at the bottom of a long email, losing the majority of readers who never scroll that far
- Announcing features that are not yet fully available or stable, creating frustration when early adopters encounter bugs or missing functionality
- Writing the announcement in technical language that product and engineering teams understand but customers do not
- Failing to coordinate with customer-facing teams, leaving support and sales unable to answer basic questions about the new feature
` },
  { id: 'deprecation-notices', name: 'Deprecation Notices', category: 'communication', description: 'Communicate feature or API deprecations with clear timelines, migration paths, and minimal customer disruption.', tags: ['deprecation', 'migration', 'api', 'end-of-life'], downloads: 2760, badge: '', date: '2026-03-22', content: `---
name: Deprecation Notices
trigger: When asked to write a deprecation notice or end-of-life communication
version: 1.0.0
---

# Deprecation Notices

## Purpose
Communicate deprecations in a way that gives customers ample time and clear guidance to migrate. A well-handled deprecation can strengthen trust by demonstrating that the company manages change responsibly, while a poorly handled one causes churn and erodes the relationship. Deprecations are inevitable in any evolving product, and the communication quality determines whether customers see them as a sign of progress or a source of frustration.

## When to Trigger
- When asked to write a deprecation notice or end-of-life communication
- When a feature, API endpoint, product tier, or integration is being retired
- When creating a deprecation communication plan and timeline
- When a product change removes functionality that customers currently depend on

## Context Gathering
Before starting, check:
- How many customers currently use the feature being deprecated, and what is their usage intensity?
- What is the replacement or alternative, and is it fully available before deprecation begins?
- What is the earliest feasible deprecation date that gives customers adequate migration time?
- Are there contractual obligations (SLA, enterprise agreements) that affect the deprecation timeline?

## Core Rules

1. **Give at least 6 months notice.** For major features or APIs, announce deprecation at least 6 months before end-of-life. For minor features, 3 months minimum. Inadequate notice forces customers into emergency migrations that damage the relationship.
2. **Provide a complete migration guide.** Include step-by-step instructions, code examples for API changes, and a comparison table showing old vs new. Make migration as painless as possible because the friction of migration is the primary source of customer frustration.
3. **Communicate in multiple waves.** Send an initial announcement, a 90-day reminder, a 30-day reminder, and a final 7-day warning. Use email, in-app banners, and documentation updates because a single notice is insufficient for a change that requires customer action.
4. **Offer migration support.** Provide a dedicated support channel, migration scripts if applicable, and office hours for complex migrations. Proactive help reduces escalations and shows customers that you are invested in their successful transition.
5. **Explain why.** Be transparent about the reason for deprecation: security concerns, maintenance burden, better alternative. Customers accept deprecation when they understand the rationale and feel respected rather than dismissed.
6. **Ensure the replacement is ready.** Never announce a deprecation before the replacement is fully available and documented. Asking customers to migrate to something that does not yet exist generates justified anger.
7. **Monitor migration progress.** Track how many customers have migrated at each wave and proactively reach out to those who have not. Customers who miss the deadline should not be surprised by a sudden loss of functionality.
8. **Provide a grace period mechanism.** For enterprise customers or those with complex integrations, offer an extension process. A rigid deadline that ignores legitimate migration complexity alienates your highest-value customers.
9. **Update all documentation simultaneously.** When announcing deprecation, update API docs, help center articles, and developer guides to reference the deprecation timeline and link to migration resources.
10. **Archive, do not delete.** After end-of-life, keep deprecation documentation and migration guides accessible. Customers who migrate late need the same resources, and the documentation serves as a reference for future deprecations.

## Output Format
Deprecation communication plan with timeline, multi-wave messaging templates (initial, 90-day, 30-day, 7-day, and final), migration guide outline with step-by-step instructions, FAQ addressing common concerns, support resources and escalation paths, migration tracking dashboard specification, and documentation update checklist.

## Examples

### Example 1: API Version Deprecation
**Prompt:** "Write the deprecation communication for API v1 as we transition all customers to API v2."
The skill would produce a 6-month communication plan starting with an announcement email explaining why v2 is better (performance, security, new capabilities), a detailed migration guide mapping every v1 endpoint to its v2 equivalent with code examples, a multi-wave reminder schedule, a dedicated Slack channel for migration questions, usage monitoring to identify customers still on v1, and a grace period process for enterprise customers with complex integrations.

## Advanced Techniques
- **Usage-based urgency tiering** — Segment customers by their usage intensity of the deprecated feature. Heavy users get personalized outreach and dedicated migration support; light users get standard communications.
- **Automated deprecation warnings** — Inject deprecation warnings into API responses (such as Sunset and Deprecation HTTP headers) so developers see the notice in their logs and monitoring, not just their email.
- **Migration incentives** — Offer early-mover benefits (extended trial of new features, migration credit, priority support) to customers who complete migration before the halfway point.
- **Backwards-compatible shim layer** — If feasible, provide a compatibility layer that translates old API calls to the new API, giving customers a no-code transition while they plan a proper migration.

## Common Mistakes
- Deprecating features without providing a viable alternative, which forces customers to choose between migration effort and losing functionality
- Giving inadequate notice for widely-used features, creating emergency migration projects that consume customer engineering resources
- Breaking backward compatibility without any transition period, which violates customer trust and may breach contractual obligations
- Failing to track migration progress and being surprised when the deadline arrives with many customers still on the deprecated feature
- Communicating deprecation only through email and missing customers who do not read those emails, resulting in unexpected service disruption
` },
  { id: 'partner-communication', name: 'Partner Communication', category: 'communication', description: 'Manage partner and alliance communications with professional cadences, joint planning updates, and relationship nurturing.', tags: ['partners', 'alliances', 'relationships', 'business-dev'], downloads: 2540, badge: '', date: '2026-03-12', content: `---
name: Partner Communication
trigger: When asked to write partner communications or manage a partner relationship
version: 1.0.0
---

# Partner Communication

## Purpose
Maintain productive partner relationships through structured, professional communications that build mutual trust and drive joint value creation. Strong partner communication turns agreements into active collaborations that produce results neither organization could achieve alone. The quality of communication between partners is the leading indicator of whether a partnership will thrive or quietly die.

## When to Trigger
- When asked to write partner communications or manage a partner relationship
- When establishing communication norms at the start of a new partnership
- When a partnership is underperforming and communication patterns need to be reset
- When preparing for a quarterly business review with a strategic partner

## Context Gathering
Before starting, check:
- What is the nature of the partnership (technology integration, co-selling, strategic alliance)?
- What are each organization's goals for the partnership, and are they aligned?
- Who are the key contacts on both sides, and what are their roles and communication preferences?
- Are there existing communication cadences, and what is working or not working about them?

## Core Rules

1. **Establish a communication cadence.** Weekly operational updates, monthly strategic reviews, and quarterly executive check-ins. Document and share the cadence in the partnership agreement so both sides have matching expectations.
2. **Lead with mutual value.** Frame every communication around how both parties benefit. Use "we" language and show how your requests align with the partner's goals, because partnerships erode when one side consistently asks without giving.
3. **Share roadmaps proactively.** Give partners 90-day visibility into your product or business plans that affect them. Surprises damage partnerships faster than bad news delivered early, and proactive sharing demonstrates commitment.
4. **Document shared commitments.** After every meeting, send a summary of agreed actions, owners, and deadlines. Both sides should confirm in writing within 24 hours to prevent misunderstandings about what was agreed.
5. **Escalate respectfully through proper channels.** When issues arise, start at the working level. If unresolved in one week, escalate to relationship managers. Executive escalation is the last resort, and skipping levels damages the working relationship.
6. **Celebrate joint wins publicly.** When the partnership produces results, share the success story with both organizations and externally if appropriate. Visible wins build internal support for the partnership on both sides.
7. **Maintain a partnership health scorecard.** Track metrics like joint revenue, integration adoption, response times, and NPS between partner contacts. Regular measurement reveals trends before they become problems.
8. **Prepare thoroughly for partner meetings.** Arrive with an agenda, data on partnership performance, and specific proposals. Unprepared meetings waste the partner's time and signal that the relationship is not a priority.
9. **Manage information boundaries carefully.** Be clear about what information can and cannot be shared under the partnership agreement. Accidental disclosure of confidential information can create legal issues and destroy trust.
10. **Invest in personal relationships.** Schedule occasional informal interactions (dinners, conferences, social calls) alongside business meetings. Personal rapport accelerates issue resolution and creates goodwill that survives difficult conversations.

## Output Format
Partner communication playbook with cadence calendar, meeting agenda templates for each cadence level, commitment tracking template, escalation matrix with contact details, quarterly review format with scorecard, and a relationship management checklist.

## Examples

### Example 1: Technology Integration Partnership
**Prompt:** "Create a communication plan for our new API integration partnership with a CRM vendor."
The skill would establish a weekly engineering sync for integration development, a monthly business review tracking mutual customer adoption, a quarterly executive check-in on strategic direction, a shared Slack channel for real-time technical coordination, commitment documentation templates, and a joint launch communication plan for when the integration goes live.

## Advanced Techniques
- **Joint planning sessions** — Quarterly, conduct a half-day planning session where both organizations share roadmaps, identify synergies, and commit to joint initiatives. This creates shared ownership of the partnership's direction.
- **Partner NPS** — Survey your partner contacts quarterly with a simple NPS question and open feedback. This provides early warning of relationship health issues and demonstrates that you value their experience.
- **Shared success metrics dashboard** — Create a jointly accessible dashboard tracking metrics both organizations care about. Shared visibility drives shared accountability.
- **Cross-organizational social events** — Organize joint team events (virtual or in-person) to build relationships beyond the primary contacts. Broader relationship networks make the partnership resilient to individual departures.

## Common Mistakes
- Going silent for weeks and then asking for something urgent, which signals that the partner is only valued when you need something
- Sharing confidential information beyond what the partnership agreement permits, creating legal liability and eroding the partner's trust in your discretion
- Making commitments without checking with your own team first, leading to promises that cannot be kept and damaging credibility
- Treating the partnership as a one-sided vendor relationship rather than a mutual collaboration, which demotivates the partner from investing in the relationship
- Failing to celebrate joint wins, letting the partnership become defined by problems and requests rather than shared successes
` },
  { id: 'vendor-communication', name: 'Vendor Communication', category: 'communication', description: 'Communicate effectively with vendors through RFP responses, contract discussions, performance reviews, and issue resolution.', tags: ['vendor', 'procurement', 'negotiation', 'management'], downloads: 2310, badge: '', date: '2026-04-01', content: `---
name: Vendor Communication
trigger: When asked to write vendor communications or manage vendor relationships
version: 1.0.0
---

# Vendor Communication

## Purpose
Communicate with vendors in a way that builds productive relationships while protecting your organization's interests. Professional vendor communication gets better service, better pricing, and faster issue resolution. Vendors who feel respected and fairly treated will prioritize your requests and proactively offer solutions, while vendors who feel mistreated will do the contractual minimum.

## When to Trigger
- When asked to write vendor communications or manage vendor relationships
- When issuing RFPs, evaluating proposals, or negotiating contracts
- When conducting vendor performance reviews or escalating issues
- When onboarding a new vendor or transitioning between vendors

## Context Gathering
Before starting, check:
- What is the nature of the vendor relationship (commodity supplier, strategic partner, sole-source provider)?
- What is the history of the relationship, including any unresolved issues or outstanding commitments?
- What is the business criticality of this vendor, and are there alternatives available?
- Are there procurement policies or legal requirements that govern vendor communication?

## Core Rules

1. **Be specific in requirements.** When requesting proposals or reporting issues, include exact specifications, acceptance criteria, timelines, and budget constraints. Ambiguity costs both parties time and money by creating multiple rounds of clarification.
2. **Document everything in writing.** Follow up verbal agreements with email confirmation and maintain a log of all commitments, change orders, and issue resolutions. Written records prevent disputes and protect both parties.
3. **Provide structured feedback.** Use quarterly business reviews with scorecards covering quality, responsiveness, cost, and innovation. Share the scorecard framework upfront so expectations are clear and performance discussions feel fair rather than arbitrary.
4. **Separate the relationship from the negotiation.** Be firm on business terms while remaining respectful and professional. A good vendor relationship survives tough negotiations, and mutual respect enables creative problem-solving.
5. **Escalate with a clear trail.** When issues persist, escalate in writing with a timeline of previous communications and the specific resolution you need by a specific date. Documentation turns escalation from a confrontation into an evidence-based discussion.
6. **Honor your commitments.** Pay on time, provide feedback when promised, and follow through on decisions. Your reliability as a customer directly influences the vendor's willingness to go above and beyond.
7. **Communicate changes early.** If your requirements, timeline, or budget change, inform the vendor as soon as possible. Late-stage changes are exponentially more disruptive and costly than early notifications.
8. **Evaluate fairly during RFP processes.** Use a structured evaluation matrix with weighted criteria. Share evaluation criteria with vendors upfront, and debrief unsuccessful vendors on why they were not selected. Fair processes attract better vendors in the future.
9. **Maintain a balanced relationship.** Avoid becoming overly dependent on a single vendor for critical services without a contingency plan. Vendor concentration risk is a business risk that should be managed proactively.
10. **Conduct annual relationship reviews.** Beyond quarterly scorecards, hold an annual strategic review assessing whether the vendor relationship is meeting long-term needs and whether the partnership should deepen, maintain, or sunset.

## Output Format
Vendor communication templates for RFP requests with evaluation criteria, performance review scorecards, issue escalation letters with timeline documentation, contract renewal discussion guides, and annual relationship review format.

## Examples

### Example 1: Escalating a Persistent Vendor Issue
**Prompt:** "Our cloud hosting vendor has missed their SLA three times this quarter. Help me write an escalation."
The skill would draft a professional escalation letter documenting each SLA breach with dates, impact, and previous communications, referencing the contractual SLA terms, stating the specific remediation expected (root cause analysis, credit, prevention plan), setting a deadline for response, and identifying the next escalation level if the issue is not resolved, all while maintaining a tone that is firm but professional.

## Advanced Techniques
- **Total cost of ownership analysis** — When evaluating vendors, communicate in terms of TCO rather than unit price. This includes implementation, training, maintenance, and switching costs, leading to more productive pricing discussions.
- **Joint improvement plans** — For strategic vendors who are underperforming, collaborate on a 90-day improvement plan with specific milestones rather than immediately threatening to switch. This often produces better results than adversarial approaches.
- **Vendor innovation requests** — In quarterly reviews, ask vendors how they would solve your emerging challenges. The best vendors bring proactive ideas when they understand your strategic direction.
- **Multi-vendor coordination** — When multiple vendors contribute to the same workflow, establish joint communication channels and regular coordination meetings to prevent finger-pointing during incidents.

## Common Mistakes
- Using aggressive or threatening language in negotiations, which poisons the relationship and motivates the vendor to protect themselves rather than solve problems
- Paying late and then demanding urgency on your requests, which destroys credibility and reduces the vendor's motivation to prioritize your needs
- Switching vendors without giving the current vendor a chance to remediate, losing institutional knowledge and incurring transition costs that may exceed the benefit
- Treating vendor contacts disrespectfully, forgetting that they are professionals who will work harder for clients they enjoy serving
- Failing to document verbal agreements, creating disputes when memories differ about what was committed to and when
` },
  { id: 'interview-communication', name: 'Interview Communication', category: 'communication', description: 'Manage candidate communications throughout the hiring process with professionalism, warmth, and timely follow-ups.', tags: ['hiring', 'interviews', 'recruiting', 'candidates'], downloads: 3870, badge: '', date: '2026-02-22', content: `---
name: Interview Communication
trigger: When asked to write hiring-related communications or improve interview processes
version: 1.0.0
---

# Interview Communication

## Purpose
Communicate with candidates in a way that reflects well on your organization and creates a positive experience regardless of outcome. Every candidate interaction shapes your employer brand, and in a competitive talent market, how you communicate is as important as what you offer. Candidates who have a great interview experience become advocates for your company even if they are not hired.

## When to Trigger
- When asked to write hiring-related communications or improve interview processes
- When creating templates for the recruiting team's candidate outreach
- When the candidate experience is generating negative feedback or Glassdoor reviews
- When scaling the hiring process and needing consistent communication standards

## Context Gathering
Before starting, check:
- What stages does the interview process include, and how long does each typically take?
- What is the current candidate experience feedback (surveys, Glassdoor reviews, recruiter anecdotes)?
- What tools does the recruiting team use for communication (ATS, email, scheduling software)?
- Are there specific roles or departments where communication breakdowns are most common?

## Core Rules

1. **Respond to every application within 5 business days.** Even if it is an automated acknowledgment, candidates should know their application was received and what to expect next. Silence after applying signals disorganization and disrespect.
2. **Provide clear interview logistics.** Include date, time (with time zone), duration, interviewer names and titles, format (behavioral, technical, case), and preparation tips. Thorough logistics reduce candidate anxiety and demonstrate operational competence.
3. **Give feedback within 48 hours of each round.** Quick feedback signals respect. If a decision is pending, communicate the timeline explicitly. Never leave candidates in limbo because the uncertainty damages your brand and causes top candidates to accept other offers.
4. **Deliver rejections with respect.** Call or email personally for candidates who completed interviews. Thank them, provide brief constructive feedback if possible, and invite them to apply for future roles. How you reject someone defines your reputation as an employer.
5. **Sell the opportunity throughout.** Every communication should reinforce why this is a great place to work by sharing team culture, growth opportunities, and the impact of the role. Recruiting is a two-way evaluation that continues until the offer is signed.
6. **Personalize outreach for passive candidates.** When reaching out to candidates who did not apply, reference their specific work, skills, or background. Generic "I came across your profile" messages have extremely low response rates.
7. **Set expectations about the process upfront.** In the first substantive communication, outline the full interview process: number of rounds, timeline, who they will meet, and when they can expect a decision. Transparency reduces anxiety and demonstrates respect.
8. **Coordinate internally before communicating externally.** Ensure all interviewers have provided feedback before communicating a decision to the candidate. Mixed signals from different interviewers destroy candidate trust.
9. **Accommodate candidate needs proactively.** Ask about scheduling preferences, accessibility needs, and time zone considerations. Flexibility in the process signals that the company values people as individuals.
10. **Follow up after acceptance.** Between offer acceptance and start date, maintain regular communication (welcome email, pre-boarding materials, team introductions). The acceptance-to-start gap is when buyer's remorse and counter-offers are most dangerous.

## Output Format
Email templates for each interview stage: application acknowledgment, phone screen invitation, technical round logistics, on-site preparation guide, offer extension with enthusiasm, rejection with constructive feedback, and pre-boarding welcome sequence. Include timing guidelines for each communication.

## Examples

### Example 1: Full-Cycle Interview Communication Kit
**Prompt:** "Create a complete set of interview communication templates for our engineering hiring process."
The skill would produce templates for initial outreach (personalized to passive candidates), application acknowledgment with process overview, phone screen scheduling with preparation tips, technical assessment instructions with clear expectations, on-site logistics with interviewer bios, offer letter with total compensation breakdown, thoughtful rejection emails with feedback, and a pre-boarding welcome sequence for accepted candidates.

## Advanced Techniques
- **Candidate experience survey** — Send a brief survey to all candidates (including rejected ones) after the process concludes. Use the data to identify communication breakdowns and improve systematically.
- **Interview prep packages** — Create detailed preparation guides for each interview type so candidates can perform at their best. Companies that help candidates prepare get better signal and better candidate experiences.
- **Rejection talent pool** — Maintain a curated list of strong candidates who were rejected for fit or timing reasons. When new roles open, reach out personally with a note about why you thought of them.
- **Hiring manager involvement** — Have the hiring manager send a personal note to finalists before the on-site round. A message from the future boss creates connection and differentiates the experience from other companies.

## Common Mistakes
- Ghosting candidates at any stage of the process, which is the most damaging single action for employer brand and generates lasting negative word-of-mouth
- Sending impersonal rejection form letters after on-site interviews, disrespecting the significant time and emotional investment the candidate made
- Asking candidates to follow up on their own application status, which signals that the company does not have its process under control
- Taking weeks to make a decision after final interviews, losing top candidates to faster-moving competitors
- Providing no feedback with rejections, leaving candidates with no understanding of how to improve and no positive impression of the company
` },
  { id: 'offer-letter-writing', name: 'Offer Letter Writing', category: 'communication', description: 'Draft clear, compelling offer letters that communicate total compensation, start details, and next steps with enthusiasm.', tags: ['offer-letter', 'hiring', 'compensation', 'hr'], downloads: 3150, badge: '', date: '2026-03-18', content: `---
name: Offer Letter Writing
trigger: When asked to write an offer letter or improve offer communications
version: 1.0.0
---

# Offer Letter Writing

## Purpose
Write offer letters that are legally sound, clearly communicate the full value of the compensation package, and make the candidate excited to accept. The offer letter is your closing argument in the hiring process, and it must balance legal precision with genuine enthusiasm. A well-crafted offer letter reduces the risk of counter-offers and sets the tone for the entire employment relationship.

## When to Trigger
- When asked to write an offer letter or improve offer communications
- When standardizing the offer letter process across the organization
- When a candidate is in a competitive offer situation and the letter needs to be especially compelling
- When extending offers for executive or senior roles that require detailed compensation breakdowns

## Context Gathering
Before starting, check:
- What is the complete compensation package (base, bonus, equity, sign-on, benefits)?
- What did the candidate express as most important during the interview process (role scope, growth, flexibility, compensation)?
- Are there competing offers or counter-offer risks to address?
- What are the jurisdiction-specific legal requirements for offer letters?

## Core Rules

1. **Open with enthusiasm.** Start with a personal sentence about why the team is excited to extend this offer, referencing something specific from the interview process. A warm opening transforms the offer letter from a legal document into a welcome message.
2. **Present total compensation clearly.** Break down base salary, bonus target, equity (with vesting schedule), sign-on bonus, and benefits value. Use a table format for quick scanning because confusion about compensation creates anxiety and delays decisions.
3. **Specify all logistics.** Include start date, reporting manager, work location or remote policy, first-week agenda overview, and any pre-start requirements (background check, equipment setup). Clear logistics reduce new-hire anxiety.
4. **State the acceptance deadline.** Give candidates 5-7 business days to decide and provide the name and contact of the person to reach out to with questions. A reasonable deadline creates gentle urgency without pressure.
5. **Include required legal language.** At-will employment statement, contingencies (background check, work authorization), confidentiality agreement reference, and any non-compete disclosures required by jurisdiction. Legal compliance protects both parties.
6. **Highlight the total value proposition.** Beyond cash compensation, quantify the value of benefits: health insurance contribution, 401k match, professional development budget, PTO value. Many candidates undervalue non-cash compensation until it is made explicit.
7. **Address what the candidate cares about.** If the candidate emphasized career growth during interviews, highlight the development opportunities. If they care about impact, describe the role's strategic importance. Personalized offers close better than generic ones.
8. **Explain equity in plain language.** If offering stock options or RSUs, explain the grant size, vesting schedule, exercise price (if applicable), and potential value scenarios. Equity is often the most confusing and undervalued part of an offer.
9. **Include a brief team introduction.** Name the immediate team members the candidate will work with and briefly describe the team's current focus. This helps the candidate envision their first weeks and feel welcomed before day one.
10. **Make the acceptance process simple.** Provide a clear, single-step acceptance method (sign and return the letter, click a link, reply to an email). Complex acceptance processes add unnecessary friction at a critical moment.

## Output Format
Offer letter with personal opening referencing interview highlights, total compensation table with base/bonus/equity/benefits breakdown, logistics section, team introduction, legal terms, acceptance deadline, simple acceptance process, and signature block. Include a separate total compensation summary document if the package is complex.

## Examples

### Example 1: Senior Engineer Offer with Equity
**Prompt:** "Write an offer letter for a senior engineer with $185K base, $30K sign-on, and 10,000 stock options."
The skill would open with enthusiasm referencing the candidate's strong system design interview, present compensation in a clear table including the equity vesting schedule explained in plain language with example value scenarios, detail the start logistics and first-week plan, introduce the immediate team, include jurisdiction-appropriate legal language, and provide a 7-day acceptance window with the recruiter's direct contact.

## Advanced Techniques
- **Total compensation visualization** — Include a simple bar chart or infographic showing the total first-year value of the offer (cash + equity + benefits). Visual representation makes the full package impact more tangible.
- **Competing offer addressing** — If the candidate has mentioned competing offers, include a brief section highlighting unique differentiators (team, mission, growth trajectory, work environment) that money alone cannot capture.
- **Spouse/family consideration** — For relocation offers, include information about the area, schools, partner employment resources, and relocation support. Decisions are rarely made by the candidate alone.
- **Welcome video attachment** — Include a short video from the hiring manager and team welcoming the candidate. This personal touch is especially impactful for remote hires who have not visited the office.

## Common Mistakes
- Burying equity details or making compensation confusing, causing candidates to undervalue the offer and potentially reject it based on incomplete understanding
- Omitting important contingencies that could cause issues later, such as background check requirements or work authorization conditions
- Using cold, legal-only language without any warmth or personalization, making the candidate feel like a transaction rather than a valued new team member
- Failing to explain equity in accessible terms, which is especially damaging when equity is a significant portion of the total compensation
- Sending the offer letter without a phone call first, missing the opportunity to build excitement and address concerns in real time before the formal document arrives
` },
  { id: 'performance-review-writing', name: 'Performance Review Writing', category: 'communication', description: 'Write balanced, actionable performance reviews with specific examples, growth-oriented feedback, and clear development plans.', tags: ['performance', 'reviews', 'feedback', 'management'], downloads: 5670, badge: 'popular', date: '2026-01-30', content: `---
name: Performance Review Writing
trigger: When asked to write or improve a performance review
version: 1.0.0
---

# Performance Review Writing

## Purpose
Write performance reviews that are fair, specific, and growth-oriented. A good review should contain no surprises, reinforce strengths, address development areas constructively, and motivate continued excellence. Performance reviews are the formal record of an employee's contributions and growth trajectory, and they shape compensation, promotion decisions, and career development in ways that far outlast the review conversation itself.

## When to Trigger
- When asked to write or improve a performance review
- When preparing for annual, semi-annual, or quarterly review cycles
- When a manager needs guidance on how to structure effective performance feedback
- When creating performance review templates or calibration frameworks

## Context Gathering
Before starting, check:
- What is the review period, and what were the employee's goals and key projects during that time?
- What does the job level framework or competency matrix define as expectations for this role?
- What feedback has been gathered from peers, cross-functional partners, and direct reports?
- Has the employee received regular feedback throughout the period, or will this review contain new information?

## Core Rules

1. **Use specific examples for every point.** Never write "good communicator" without citing a specific instance. Use the SBI model: Situation, Behavior, Impact for each piece of feedback, because specificity makes feedback credible, actionable, and defensible.
2. **Balance strengths and development areas.** Cover 3-4 strengths with examples and 2-3 development areas with specific suggestions. Be direct but kind, avoiding the sandwich technique which dilutes both praise and criticism.
3. **Align feedback to role expectations.** Reference the job level framework or competency matrix. Show how performance maps to current level and what is needed for the next level, giving the employee a clear growth path.
4. **Include measurable outcomes.** Cite metrics, project outcomes, customer feedback, or peer input. Subjective impressions should be supported by observable data because unsupported opinions feel arbitrary and are difficult to act on.
5. **Co-create the development plan.** End with 2-3 specific growth goals for the next period. Each goal should include what success looks like, resources available, and how progress will be measured.
6. **Cover the full review period.** Actively combat recency bias by reviewing notes, project completions, and feedback from the entire period. A review that only covers the last month shortchanges early-period accomplishments.
7. **Acknowledge context and constraints.** If the employee faced unusual challenges (team changes, scope shifts, personal circumstances), acknowledge these in the review. Evaluating performance without context is unfair.
8. **Write for multiple audiences.** The review will be read by the employee, their future managers, HR, and potentially compensation committees. Ensure it is clear, professional, and provides enough context for someone unfamiliar with the employee's daily work.
9. **Differentiate between performance and potential.** Performance is what someone accomplished in the review period. Potential is their capacity for growth. Address both, but label them clearly so expectations are appropriately set.
10. **Deliver the review in a conversation, not just a document.** The written review should be a foundation for a dialogue, not a substitute for one. Schedule adequate time for discussion, questions, and collaborative goal-setting.

## Output Format
Review document with strengths section (each with SBI example), development areas (each with SBI example and specific improvement suggestion), overall assessment aligned to level framework, context acknowledgment, and forward-looking development plan with 2-3 goals including success criteria and resources.

## Examples

### Example 1: Mid-Level Engineer Performance Review
**Prompt:** "Write a performance review for a mid-level engineer who shipped two major features but needs to improve cross-team communication."
The skill would cite specific project examples with measurable outcomes for the strengths section, describe specific communication breakdowns using SBI format for the development area, reference the engineering level framework to show where the engineer meets and exceeds current-level expectations, and propose a development plan with concrete steps like leading a cross-team project and attending a communication workshop.

## Advanced Techniques
- **Calibration preparation** — Before writing, compare your assessment against the level framework and peer performance. Uncalibrated reviews create inequity across teams and undermine trust in the review process.
- **Growth trajectory framing** — Frame the review in terms of the employee's growth arc: where they started the period, how they have developed, and where they are heading. This narrative is more motivating than a static snapshot.
- **Self-review integration** — Ask the employee to write a self-review first, then compare it with your assessment. Gaps between self-perception and manager perception are the most valuable discussion topics.
- **Impact quantification** — For each major accomplishment, estimate the business impact in dollars, time saved, or customers served. Quantified impact makes the review more compelling and supports promotion cases.

## Common Mistakes
- Recency bias, covering only the last month instead of the full review period, which unfairly penalizes strong early-period performance
- Vague feedback that the employee cannot act on, such as "needs to be more proactive" without specific examples or guidance
- Surprising the employee with feedback they have never heard before, which signals a management failure rather than a performance failure
- Writing reviews that are so positive they provide no development direction, leaving the employee without a growth path
- Using the review as the first and only time to address serious performance issues that should have been raised in real-time conversations
` },
  { id: 'feedback-delivery', name: 'Feedback Delivery', category: 'communication', description: 'Deliver constructive feedback effectively using proven frameworks that maintain relationships and drive behavior change.', tags: ['feedback', 'coaching', 'management', 'growth'], downloads: 4910, badge: '', date: '2026-02-06', content: `---
name: Feedback Delivery
trigger: When asked how to give feedback or prepare for a feedback conversation
version: 1.0.0
---

# Feedback Delivery

## Purpose
Deliver feedback that changes behavior while preserving the relationship. Effective feedback is specific, timely, and focused on observable actions rather than character judgments. The ability to give and receive feedback well is the foundation of high-performing teams, and most workplace friction can be traced to feedback that was either never given or given poorly.

## When to Trigger
- When asked how to give feedback or prepare for a feedback conversation
- When a manager needs to address a specific behavior or performance issue
- When positive feedback needs to be delivered in a way that reinforces specific behaviors
- When coaching someone on how to improve their own feedback delivery skills

## Context Gathering
Before starting, check:
- What specific behavior or incident prompted the feedback need?
- What is the relationship between the feedback giver and receiver (manager, peer, skip-level)?
- Has this feedback been given before, or is this the first time the issue is being addressed?
- What is the receiver's typical response to feedback (receptive, defensive, avoidant)?

## Core Rules

1. **Deliver within 48 hours.** Feedback loses impact with time. Give it as close to the event as possible while ensuring you are calm and prepared, because delayed feedback feels disconnected from the behavior and harder for the receiver to act on.
2. **Use the SBI-I framework.** Situation (when and where), Behavior (what you observed), Impact (the effect it had), and Intent (what you would like to see instead). This structured approach removes judgment from the conversation and keeps it focused on observable facts.
3. **Ask before telling.** Start with "Can I share an observation?" and ask for their perspective: "How do you think that meeting went?" People are more receptive when they have agency in the conversation and do not feel ambushed.
4. **Focus on one thing at a time.** Overloading someone with multiple feedback points causes shutdown. Pick the highest-impact behavior and address it fully, because attempting to fix everything at once achieves nothing.
5. **Follow up.** Check in one week later to see if the feedback landed. Recognize improvement immediately and provide additional support if the behavior has not changed. Feedback without follow-up is just venting.
6. **Separate the person from the behavior.** Say "When you interrupted during the meeting" not "You are an interrupter." Behavior-focused feedback is easier to accept because it describes something the person did, not who they are.
7. **Give positive feedback with the same specificity.** "Great job" is not useful feedback. "The way you broke down the complex problem into three clear options in that presentation helped the executive team decide in one meeting" reinforces the exact behavior you want repeated.
8. **Choose the right setting.** Deliver constructive feedback in private, one-on-one, and ideally face-to-face or via video. Critical feedback delivered over chat or in public triggers defensiveness and humiliation.
9. **Prepare for emotional responses.** The receiver may become upset, defensive, or silent. Acknowledge their emotion ("I can see this is difficult to hear"), pause, and give them space before continuing. Emotional regulation is your responsibility as the feedback giver.
10. **Make it a dialogue, not a monologue.** After sharing the feedback, listen more than you talk. The receiver may have context you lack, and their perspective may change how you understand the situation.

## Output Format
Feedback preparation template with SBI-I framework filled in, conversation opening script, anticipated emotional responses with de-escalation tactics, suggested follow-up questions, and a follow-up plan with check-in date.

## Examples

### Example 1: Addressing Meeting Domination
**Prompt:** "Help me give feedback to a senior engineer who dominates every meeting and does not let junior team members speak."
The skill would prepare the SBI-I framework (Situation: last three team meetings, Behavior: spoke for 70% of the time and interrupted two junior engineers, Impact: junior members stopped contributing ideas and the team is missing diverse perspectives, Intent: create space by pausing after key points and directly inviting others to share), draft an opening script, anticipate defensive responses ("I'm just passionate about the topic"), and plan a two-week follow-up.

## Advanced Techniques
- **Feedforward instead of feedback** — Instead of focusing on what went wrong, ask "What would you do differently next time?" This future-oriented framing feels less judgmental and puts the receiver in a problem-solving mindset.
- **Radical candor calibration** — Plot your feedback on the Care Personally / Challenge Directly matrix. Aim for the upper right quadrant (caring and direct). If you are being direct without caring, it is obnoxious aggression. If you are caring without being direct, it is ruinous empathy.
- **Written feedback for high-stakes situations** — For complex or sensitive feedback, write it down before the conversation. This forces clarity of thought and ensures you do not forget key points or get sidetracked by emotion.
- **Feedback culture building** — Normalize feedback by regularly asking for it yourself. "What is one thing I could do better as your manager?" models the behavior and makes feedback a mutual practice rather than a top-down exercise.

## Common Mistakes
- Giving feedback when angry or frustrated, which contaminates the message with emotion and triggers defensiveness rather than reflection
- Using words like "always" and "never" which trigger defensiveness because they feel like character attacks rather than specific observations
- Delivering critical feedback in public or over chat, which humiliates the receiver and ensures they will not be receptive to the content
- Sandwiching negative feedback between positive compliments, which teaches people to brace for bad news whenever they hear praise
- Giving feedback only when something goes wrong, creating a negative association that makes people dread all feedback conversations
` },
  { id: '360-review-facilitation', name: '360 Review Facilitation', category: 'communication', description: 'Design and facilitate 360-degree feedback processes that generate honest, actionable multi-perspective insights.', tags: ['360-review', 'peer-feedback', 'leadership', 'development'], downloads: 3340, badge: '', date: '2026-03-02', content: `---
name: 360 Review Facilitation
trigger: When asked to set up or facilitate a 360-degree review process
version: 1.0.0
---

# 360 Review Facilitation

## Purpose
Run 360-degree review processes that collect honest, diverse perspectives and synthesize them into actionable development insights. Well-run 360s reveal blind spots that no other feedback mechanism can surface. When a leader hears consistent themes from peers, reports, and cross-functional partners, the feedback carries a weight and credibility that no single manager's perspective can match.

## When to Trigger
- When asked to set up or facilitate a 360-degree review process
- When developing leaders who need multi-perspective feedback on their effectiveness
- When onboarding an executive and wanting to establish a baseline for their leadership
- When an employee's self-perception diverges significantly from how others experience them

## Context Gathering
Before starting, check:
- What is the purpose of this 360: development, leadership assessment, or coaching baseline?
- What competency framework or leadership model should the questions be built around?
- How experienced is the organization with 360 processes, and what is the trust level?
- Who will facilitate the results delivery, and are they trained in coaching conversations?

## Core Rules

1. **Select 6-10 diverse reviewers.** Include 2-3 peers, 2-3 direct reports, 1-2 skip-level reports, 1-2 cross-functional partners, and the manager. The subject should nominate half and the manager the other half to balance blind spots with trusted perspectives.
2. **Use a structured questionnaire.** Combine 8-10 Likert-scale items tied to competencies with 3-4 open-ended questions. Keep it under 15 minutes to complete because longer surveys have dramatically lower completion rates and lower response quality.
3. **Guarantee confidentiality.** Aggregate feedback from at least 3 respondents per group to protect anonymity. Never share individual responses, and state the confidentiality policy clearly upfront because honesty requires safety.
4. **Synthesize themes, not quotes.** The facilitator should identify 3-5 clear themes across all feedback, supported by paraphrased examples. Do not cherry-pick individual comments because isolated quotes without context can be misleading and hurtful.
5. **Deliver results in a coaching conversation.** Walk through the results in a 60-90 minute session with a trained facilitator. Focus on patterns rather than outliers, and co-create a development plan that leverages strengths and addresses gaps.
6. **Frame the 360 as a development tool.** Explicitly communicate that the 360 is for personal growth, not for performance ratings or compensation decisions. When 360s carry evaluative weight, respondents become political rather than honest.
7. **Prepare the subject beforehand.** Before launching the 360, meet with the subject to explain the process, set expectations about what the report will look like, and discuss how results will be used. Preparation reduces anxiety and increases receptivity.
8. **Include a self-assessment.** Have the subject complete the same questionnaire about themselves. Comparing self-perception with others' perceptions is one of the most powerful insights the 360 produces.
9. **Follow up on the development plan.** Schedule a 90-day check-in to review progress on the development goals created from the 360. Without follow-up, the insights are absorbed emotionally but never translated into behavior change.
10. **Repeat annually.** A single 360 is a snapshot. Annual 360s create a development trajectory that shows growth over time and provides ongoing accountability for leadership development.

## Output Format
360 process plan with reviewer selection criteria and nomination process, questionnaire template tied to competency framework, confidentiality agreement, self-assessment form, synthesis report format with theme identification methodology, coaching session facilitation guide, development plan template, and 90-day follow-up schedule.

## Examples

### Example 1: Leadership 360 for a VP of Engineering
**Prompt:** "Set up a 360 review for our VP of Engineering who is being considered for a promotion to SVP."
The skill would design a questionnaire aligned to the company's senior leadership competencies, select reviewers from engineering reports, peer VPs, product and design cross-functional partners, and the CTO, ensure confidentiality with at least 3 respondents per group, create a synthesis report format that highlights themes across all perspectives, and design a coaching session that helps the VP understand the gap between current and SVP-level expectations.

## Advanced Techniques
- **Strength-based framing** — Structure the synthesis to lead with strengths and frame development areas as "growth opportunities that would amplify existing strengths." This increases receptivity and motivation.
- **Behavioral anchoring** — For Likert-scale items, provide behavioral descriptions for each rating level so respondents calibrate consistently. "Meets expectations" means different things to different people without anchors.
- **Longitudinal tracking** — If running 360s annually, show year-over-year trends in the report. Visible improvement on previously identified development areas is deeply motivating.
- **Peer coaching circles** — After individual 360s, offer optional peer groups where leaders share their development goals and support each other's growth. This normalizes vulnerability and creates accountability.

## Common Mistakes
- Running 360s without trained facilitators to deliver results, which risks the subject misinterpreting feedback or becoming overwhelmed without support
- Using 360 data for performance ratings rather than development, which corrupts the honesty of responses and turns the process into a political exercise
- Allowing fewer than 3 respondents per group, which compromises anonymity and makes respondents fear identification
- Delivering 360 results via email rather than in a facilitated conversation, which removes the coaching context needed to process emotional reactions constructively
- Running the 360 once without follow-up, treating it as a check-the-box exercise rather than the beginning of a sustained development effort
` },
  { id: 'team-charter', name: 'Team Charter', category: 'communication', description: 'Create team charters that define purpose, working agreements, roles, and norms for newly formed or restructured teams.', tags: ['team', 'charter', 'norms', 'alignment'], downloads: 3680, badge: '', date: '2026-02-28', content: `---
name: Team Charter
trigger: When asked to create a team charter or define team working agreements
version: 1.0.0
---

# Team Charter

## Purpose
Build team charters that create alignment on how the team works together before diving into what they work on. A charter prevents most team dysfunction by making implicit expectations explicit. Teams without charters rely on unspoken norms that fragment as the team grows, leading to friction that feels personal but is actually structural.

## When to Trigger
- When asked to create a team charter or define team working agreements
- When a new team is forming and needs to establish its operating norms
- When an existing team is experiencing friction that stems from misaligned expectations
- When team composition changes significantly and norms need to be renegotiated

## Context Gathering
Before starting, check:
- Is this a new team or an existing team resetting its norms?
- What is the team size, and are members co-located or distributed?
- Are there organizational guidelines (engineering standards, meeting policies) the charter should incorporate?
- What specific problems or friction points prompted the charter creation?

## Core Rules

1. **Define the team's mission in one sentence.** Answer: what does this team exist to do, and for whom? Every team member should be able to recite this from memory because the mission guides prioritization when everything feels urgent.
2. **List working agreements collaboratively.** Facilitate a session where the team decides together on communication norms, meeting etiquette, code review expectations, and conflict resolution approach. Collaborative creation builds ownership that top-down mandates cannot achieve.
3. **Clarify decision-making authority.** Specify which decisions individuals can make alone, which require team consensus, and which require manager approval. Use a decision matrix because unclear authority creates either paralysis or unilateral decisions that blindside the team.
4. **Establish quality standards.** Define what "done" means for the team: code review requirements, testing coverage, documentation expectations, and deployment criteria. Shared quality standards prevent the debates that arise when each person has their own definition.
5. **Schedule a charter review.** Revisit the charter every quarter or when team composition changes by more than 30%. The charter is a living document, not a one-time exercise, because norms that were right for the original team may not fit the evolved team.
6. **Keep it to one page.** A charter that nobody reads is worse than no charter. Distill the essentials into a single-page document that can be pinned in the team channel and referenced quickly.
7. **Include communication norms explicitly.** Define expected response times for different channels, meeting-free blocks, working hours, and how to signal urgency. These seemingly minor details cause the majority of day-to-day friction when left undefined.
8. **Define how conflicts will be resolved.** Establish a clear process: first attempt direct conversation, then involve the team, then involve the manager. Without a process, conflicts either fester silently or escalate unnecessarily.
9. **Onboard new members with the charter.** Every new team member should review the charter in their first week and have the opportunity to ask questions. This accelerates integration and prevents the new person from unknowingly violating team norms.
10. **Record the team's values, not just rules.** Include 3-5 team values (such as "We default to transparency" or "We finish what we start") that guide behavior in situations the rules do not explicitly cover.

## Output Format
Team charter document with mission statement, team roster, team values, working agreements, decision-making matrix, quality standards, communication norms, conflict resolution process, onboarding reference, and quarterly review schedule. Keep it to one page.

## Examples

### Example 1: Charter for a Newly Formed Product Team
**Prompt:** "Create a team charter for our new cross-functional product team of 6 (2 engineers, 1 designer, 1 PM, 1 data analyst, 1 QA)."
The skill would facilitate a charter creation session producing a one-page document with the team's mission, working agreements covering standups, sprint cadence, and review processes, a decision matrix clarifying PM vs engineering vs design authority, quality standards for each discipline, communication norms respecting time zones, and values like "Ship small and learn fast."

## Advanced Techniques
- **Charter retrospective** — Dedicate 15 minutes in each quarterly retro to reviewing the charter. Ask: "Which agreements are serving us well? Which are we not following? Which need to change?"
- **Visual charter** — Create a poster or infographic version of the charter that can be displayed in the physical or virtual workspace. Visual formats are more memorable than documents.
- **Charter ceremony for new members** — When someone joins the team, have a current member walk through the charter in a dedicated 30-minute session. This signals that the charter is taken seriously and gives the new member permission to ask questions.
- **Conflict resolution practice** — During charter creation, role-play a minor conflict using the agreed resolution process. Practicing when stakes are low makes the process feel natural when real conflicts arise.

## Common Mistakes
- Manager dictating the charter instead of co-creating it with the team, which creates compliance rather than commitment
- Making the charter too long or detailed to remember, turning it into a bureaucratic document that nobody references
- Creating the charter and never revisiting it, allowing it to become outdated and irrelevant as the team and context evolve
- Focusing only on process rules without including team values, which means the charter cannot guide behavior in novel situations
- Skipping the conflict resolution section, leaving the team without a clear path when disagreements inevitably arise
` },
  { id: 'meeting-minutes', name: 'Meeting Minutes', category: 'communication', description: 'Take clear, actionable meeting minutes that capture decisions, action items, and key discussion points without unnecessary detail.', tags: ['meetings', 'minutes', 'notes', 'documentation'], downloads: 4540, badge: '', date: '2026-01-16', content: `---
name: Meeting Minutes
trigger: When asked to take meeting minutes or create a meeting notes template
version: 1.0.0
---

# Meeting Minutes

## Purpose
Capture meeting outcomes in a format that enables people who were not present to understand what was decided and what happens next. Good minutes are both a historical record and an accountability tool. Well-kept minutes eliminate the "I thought we agreed on something different" problem and create an institutional memory that survives staff turnover.

## When to Trigger
- When asked to take meeting minutes or create a meeting notes template
- When establishing documentation practices for recurring meetings
- When meetings consistently fail to produce follow-through on decisions and action items
- When stakeholders who cannot attend meetings need a reliable way to stay informed

## Context Gathering
Before starting, check:
- What type of meeting is this (decision meeting, brainstorm, status update, governance)?
- Who is the audience for the minutes (attendees only, broader team, leadership)?
- Is there an existing template or standard format in use?
- What tool will be used for capturing and distributing minutes?

## Core Rules

1. **Capture decisions, not discussions.** Record what was decided, not every argument made. For important context, note "Discussion covered X, Y, Z. Decision: Z because of [brief rationale]." This synthesis saves readers time and focuses on outcomes.
2. **Use a standard header.** Every set of minutes includes: meeting name, date, attendees, absent members, and link to agenda. This metadata is essential for searchability and provides context for anyone reading the minutes later.
3. **Format action items consistently.** Each action item includes: task description, owner name, due date. Bold or highlight action items so they stand out when scanning, because the action items are the most important output of any meeting.
4. **Distribute within 24 hours.** Send minutes to all attendees and relevant stakeholders within one business day. Delayed minutes lose accountability value because memories diverge and commitment weakens.
5. **Track action items across meetings.** Maintain a running action item log that carries forward unfinished items from previous meetings. Open each meeting by reviewing outstanding actions to create a rhythm of accountability.
6. **Separate decisions from open items.** Create distinct sections for decisions made and topics deferred to future meetings. This clarity prevents confusion about what was resolved and what remains open.
7. **Record who made key decisions.** Note the decision-maker for significant choices. This creates accountability and helps future readers understand the authority behind the decision.
8. **Keep minutes concise.** Aim for one page for a 60-minute meeting. If minutes are longer than the meeting, the note-taker is capturing too much detail.
9. **Include a parking lot section.** Record topics raised but not discussed, with an indication of when they will be addressed. This validates that the topic was heard and prevents it from being permanently forgotten.
10. **Use a consistent tool and location.** Store all minutes in one searchable location (wiki, shared drive, project management tool). Scattered minutes across emails, docs, and chat messages become unfindable.

## Output Format
Meeting minutes template with header block (meeting name, date, attendees, absentees, agenda link), agenda items with synthesized notes, decisions log with decision-makers, action items table (task, owner, due date, status), parking lot for deferred topics, and next meeting date.

## Examples

### Example 1: Engineering Leadership Meeting Minutes
**Prompt:** "Create a minutes template for our weekly engineering leadership meeting."
The skill would produce a template with a header including attendees and date, a section for reviewing previous action items with status, agenda items with space for synthesized discussion notes, a dedicated decisions log, an action items table with owner/deadline columns, a parking lot for topics that need more time, and a footer with the next meeting date and preliminary agenda items.

## Advanced Techniques
- **Real-time collaborative minutes** — Use a shared document where multiple people can contribute notes simultaneously during the meeting. This captures more context and distributes the note-taking burden.
- **Minutes review at meeting close** — Reserve the last 3 minutes of every meeting to review the captured action items and decisions with the group. This catches errors and ensures everyone leaves with the same understanding.
- **Action item automation** — Integrate minutes with a task management tool so action items automatically create tickets or tasks with the assigned owner and due date.
- **Summary-first format** — Place a 3-line executive summary at the top of the minutes for stakeholders who only need the headlines. Detailed notes follow for those who want depth.

## Common Mistakes
- Transcribing conversations verbatim instead of synthesizing, which produces long documents that nobody reads and buries the decisions in a wall of text
- Omitting the names of action item owners, which means nobody is specifically accountable and the action item is effectively orphaned
- Distributing minutes days or weeks after the meeting, by which time participants have forgotten context and lost the urgency to act on commitments
- Failing to track action items across meetings, letting commitments quietly die when they are not reviewed in subsequent sessions
- Taking minutes that capture what was said but not what was decided, leaving readers unable to distinguish between discussion and resolution
` },
  { id: 'action-item-tracking', name: 'Action Item Tracking', category: 'communication', description: 'Design action item tracking systems that ensure follow-through from meetings and prevent tasks from falling through the cracks.', tags: ['action-items', 'tracking', 'accountability', 'follow-up'], downloads: 3920, badge: '', date: '2026-02-16', content: `---
name: Action Item Tracking
trigger: When asked to improve action item tracking or follow-up processes
version: 1.0.0
---

# Action Item Tracking

## Purpose
Create action item tracking systems that close the loop between discussions and execution. Most organizational dysfunction comes from decisions being made but never implemented. A robust action item tracking system transforms meetings from talking sessions into execution engines by creating visible accountability for every commitment.

## When to Trigger
- When asked to improve action item tracking or follow-up processes
- When meetings consistently produce commitments that are forgotten or never completed
- When accountability is weak and the same issues are discussed meeting after meeting
- When establishing governance practices for a new team, project, or organization

## Context Gathering
Before starting, check:
- How are action items currently captured and tracked (if at all)?
- What tools does the organization use for task management and collaboration?
- How many meetings per week generate action items, and what is the current completion rate?
- Is there a culture of accountability, or is follow-through generally weak?

## Core Rules

1. **Capture at the moment of creation.** Record action items in real-time during the meeting, not after. Use a shared doc visible to all attendees so everyone sees and confirms the commitment as it is made.
2. **Every action item needs three things.** A specific deliverable (what), a single owner (who), and a deadline (when). If any of these is missing, the action item is incomplete and unlikely to be executed.
3. **Use a single centralized tracker.** Maintain one source of truth for all action items across all meetings. This could be a shared spreadsheet, project board, or issue tracker, because fragmented tracking guarantees items will be lost.
4. **Send weekly reminders.** Every Monday, send each person their open action items with due dates. Overdue items should be highlighted and escalated if more than one week late, because visibility drives action.
5. **Review completion rates.** Monthly, analyze what percentage of action items are completed on time. Share this metric with the team because what gets measured gets managed.
6. **Make action items specific and verifiable.** "Look into the billing issue" is vague. "Identify root cause of duplicate billing for Account XYZ and propose a fix" is specific and verifiable. The owner should be able to clearly determine when the item is complete.
7. **Open every recurring meeting with action review.** The first 5 minutes of each meeting should review outstanding action items from previous meetings. This creates a rhythm of accountability that prevents items from quietly disappearing.
8. **Escalate overdue items systematically.** Define escalation triggers: 1 week overdue triggers a reminder, 2 weeks triggers a conversation about blockers, 3 weeks triggers manager involvement. Systematic escalation removes the personal discomfort from follow-up.
9. **Allow action items to be renegotiated.** If an owner cannot meet a deadline, they should proactively communicate and propose a new deadline before it passes. Renegotiation is professional; silent non-delivery is not.
10. **Archive completed items for reference.** Do not delete completed action items. Archive them with completion date and outcome so you can track historical performance and reference past decisions.

## Output Format
Action item tracking system design with real-time capture template, centralized tracker format with required fields, automated reminder workflow specification, escalation rules with triggers, monthly review dashboard with completion rate metrics, and archival process.

## Examples

### Example 1: Setting Up Tracking for a Leadership Team
**Prompt:** "Our leadership team meets weekly but action items from meetings are rarely completed. Fix this."
The skill would design a centralized tracker (such as a shared spreadsheet or Notion database), establish a real-time capture protocol during meetings, create an automated Monday reminder system, define an escalation policy for overdue items, build a monthly completion rate dashboard, and recommend that the first 5 minutes of every leadership meeting be dedicated to reviewing outstanding actions.

## Advanced Techniques
- **Action item SLAs by type** — Classify action items by type (decision, research, delivery, communication) and assign default deadlines for each. This prevents arbitrary deadline-setting and creates consistent expectations.
- **Dependency chain visualization** — When action items depend on each other across teams, visualize the dependency chain so blockers are immediately apparent and sequencing is clear.
- **Completion velocity tracking** — Track not just whether items are completed but how long they take. Teams that consistently complete items faster are either better at execution or better at right-sizing their commitments.
- **Action item retrospective** — Quarterly, review all overdue and abandoned action items to understand why they were not completed. Patterns (too many items, wrong owners, unclear scope) reveal systemic issues.

## Common Mistakes
- Assigning action items to multiple people, which creates a diffusion of responsibility where everyone assumes someone else is handling it
- Creating action items without deadlines, which means there is no urgency and no way to determine if the item is overdue
- Tracking action items in multiple disconnected systems, causing items to be lost and making it impossible to get a complete view of outstanding commitments
- Capturing action items but never reviewing them in subsequent meetings, which signals that commitments are not taken seriously
- Making the tracking system so complex that people avoid using it, defeating the purpose of having a system at all
` },
  { id: 'decision-log', name: 'Decision Log', category: 'communication', description: 'Maintain decision logs that record what was decided, why, by whom, and what alternatives were considered.', tags: ['decisions', 'log', 'documentation', 'governance'], downloads: 3560, badge: 'new', date: '2026-03-25', content: `---
name: Decision Log
trigger: When asked to create or maintain a decision log
version: 1.0.0
---

# Decision Log

## Purpose
Maintain a decision log that prevents re-litigating past decisions and helps new team members understand the history of choices. A decision log is an organization's institutional memory, capturing not just what was decided but why, so that future teams can learn from past reasoning rather than repeating past debates. Without a decision log, organizations waste enormous time revisiting decisions that were already made.

## When to Trigger
- When asked to create or maintain a decision log
- When a team finds itself repeatedly debating decisions that were already resolved
- When new team members join and need to understand the reasoning behind existing systems and processes
- When organizational governance requires an auditable trail of key decisions

## Context Gathering
Before starting, check:
- What types of decisions need to be logged (technical, business, organizational, all)?
- What is the current state of decision documentation (nothing, scattered, inconsistent)?
- Who will be responsible for maintaining the log, and what is the approval process for entries?
- What tools does the organization use for documentation (wiki, spreadsheet, custom system)?

## Core Rules

1. **Log every significant decision within 24 hours.** If a decision affects scope, budget, architecture, team structure, or timeline, it belongs in the log. When in doubt, log it, because an over-documented decision is far less costly than a forgotten one.
2. **Use a consistent entry format.** Each entry includes: decision ID, date, decision statement, context/rationale, alternatives considered, decision maker, stakeholders consulted, and status. Consistency makes the log scannable and searchable.
3. **Record the rationale explicitly.** The most valuable part of a decision log is the why. Future readers need to understand the constraints, trade-offs, and information that drove the decision, because a decision without rationale invites constant re-debate.
4. **Link to supporting artifacts.** Reference the RFC, meeting minutes, Slack thread, or data analysis that informed the decision. This creates an auditable trail that gives readers the ability to go deeper when the log entry summary is not sufficient.
5. **Allow status updates.** Decisions can be Active, Revisited, Reversed, or Superseded. When revisiting a decision, create a new entry that links to the original rather than editing the original, preserving the historical record.
6. **Make the log easily searchable.** Use tags, categories, and clear titles so people can find relevant decisions quickly. A decision log that requires scrolling through hundreds of entries sequentially will not be used.
7. **Distinguish between tentative and final decisions.** Mark decisions as "Proposed" until they are confirmed, then update to "Active." This prevents premature commitments while still capturing the decision trail.
8. **Include the decision scope.** Note which teams, products, or systems the decision applies to. A decision that is relevant to one team but misapplied to another creates confusion.
9. **Schedule quarterly reviews.** Every quarter, review active decisions to identify any that should be revisited due to changed circumstances. This prevents the log from accumulating decisions that are no longer appropriate.
10. **Keep the logging process lightweight.** The format should take no more than 10 minutes to fill out for a straightforward decision. If the process is burdensome, people will skip it and the log will have gaps.

## Output Format
Decision log template with searchable columns (ID, date, title, status, category, decision maker), entry format specification with required and optional fields, governance rules for when to log, tagging taxonomy, review cadence, and instructions for creating linked entries when revisiting decisions.

## Examples

### Example 1: Product Decision Log for a Growing Startup
**Prompt:** "Create a decision log for our product team. We keep re-debating the same decisions because nobody remembers what we agreed."
The skill would design a Notion database or spreadsheet with standardized columns, create an entry template that takes under 10 minutes to complete, establish a threshold for which decisions require logging, assign a rotating "decision logger" role, and set up a quarterly review process to identify decisions that may need revisiting due to changed circumstances.

## Advanced Techniques
- **Decision impact tracking** — For major decisions, record the expected outcome at decision time and compare it to actual results 3-6 months later. This retrospective analysis improves future decision-making.
- **Cross-reference index** — Maintain an index that links related decisions across different domains. A pricing decision may be connected to a product scope decision and an engineering architecture decision.
- **Decision debt identification** — Use the quarterly review to identify "decision debt" where past decisions are constraining the organization in ways that are no longer justified.
- **New member onboarding path** — Create a curated reading list of the 10-15 most important decisions for each role. New team members can understand the organization's key choices without reading the entire log.

## Common Mistakes
- Logging decisions without recording the alternatives that were rejected, which invites future team members to propose the same alternatives without understanding why they were eliminated
- Editing past entries instead of creating new linked entries, which destroys the historical record and makes it impossible to understand how thinking evolved
- Making the logging process so heavy that people skip it, creating gaps that undermine the log's value as a comprehensive record
- Logging only technical decisions and ignoring business, organizational, and process decisions that are equally important to institutional memory
- Storing the decision log in an inaccessible location where only a few people know it exists, defeating the purpose of shared organizational memory
` },
  { id: 'raci-matrix', name: 'RACI Matrix', category: 'communication', description: 'Build RACI matrices that clarify who is Responsible, Accountable, Consulted, and Informed for every key activity.', tags: ['raci', 'roles', 'accountability', 'governance'], downloads: 5230, badge: '', date: '2026-01-25', content: `---
name: RACI Matrix
trigger: When asked to create a RACI matrix or clarify roles and responsibilities
version: 1.0.0
---

# RACI Matrix

## Purpose
Create RACI matrices that eliminate ambiguity about who does what. Most project delays and conflicts stem from unclear ownership, and RACI makes implicit expectations explicit and visible. A well-crafted RACI matrix is the fastest way to resolve the "I thought you were handling that" problem that plagues cross-functional work.

## When to Trigger
- When asked to create a RACI matrix or clarify roles and responsibilities
- When a project involves multiple teams or stakeholders with overlapping interests
- When role confusion is causing delays, conflicts, or duplicated effort
- When onboarding new team members who need to understand the decision-making structure

## Context Gathering
Before starting, check:
- What are the key decisions and deliverables that need clear ownership?
- Who are all the people and roles involved in this project or process?
- Are there existing role definitions or job descriptions that inform the RACI?
- What specific conflicts or confusion prompted the need for a RACI?

## Core Rules

1. **One Accountable person per activity.** Every row in the RACI must have exactly one A. If nobody is Accountable, nobody owns it. If two people are Accountable, neither truly owns it because shared accountability is no accountability.
2. **Minimize Consulted and Informed.** More Cs slow decisions because every consultant must be asked before proceeding. More Is create noise. Be ruthless about who truly needs to be consulted versus merely informed.
3. **Validate with all parties.** Share the draft RACI with every person named in it. Each person should confirm they understand and accept their assignments, because undiscussed RACIs are useless artifacts that fail at the moment of execution.
4. **Align RACI to decisions and deliverables.** Rows should represent decisions to be made or deliverables to produce, not vague topics. "Approve the Q2 budget" is better than "Budget" because specificity prevents interpretation disagreements.
5. **Review when scope or team changes.** Update the RACI whenever a team member joins, leaves, or when project scope shifts. Treat it as a living document because a stale RACI is worse than no RACI.
6. **Distinguish between Responsible and Accountable clearly.** Responsible (R) means "does the work." Accountable (A) means "approves the work and is answerable for the outcome." One person can be both R and A, but the A has final authority.
7. **Limit R assignments per row.** If more than 3 people are Responsible for a single activity, the activity is probably too broadly defined and should be broken into smaller, more specific tasks.
8. **Use RACI for cross-functional boundaries.** RACI is most valuable where teams intersect. Within a single team, simpler tools like task boards may suffice. Apply RACI where coordination complexity justifies the overhead.
9. **Document what each A can decide unilaterally.** Create a companion document that specifies the decision authority for each Accountable person: budget thresholds, scope boundaries, and escalation triggers.
10. **Introduce the RACI in a team meeting.** Walk through the RACI with everyone present so questions, concerns, and adjustments happen in real time. A RACI shared silently via email is likely to be ignored.

## Output Format
RACI matrix table with specific activities as rows, team members or roles as columns, R/A/C/I assignments in each cell, a companion document explaining decision rights for each Accountable person, and a review schedule.

## Examples

### Example 1: RACI for a Website Redesign Project
**Prompt:** "Create a RACI for our website redesign involving product, engineering, design, marketing, and legal."
The skill would identify key activities (requirements gathering, UX design, front-end development, content creation, legal review, final launch approval), assign one Accountable person per activity (PM for requirements, design lead for UX, engineering lead for development, marketing lead for content, legal counsel for compliance, PM for launch), minimize C and I assignments, and validate the matrix with all parties in a kickoff meeting.

## Advanced Techniques
- **RACI-VS extension** — Add two columns: Verify (checks quality before delivery) and Sign-off (formally approves). This is useful for regulated industries where verification and approval are distinct from accountability.
- **Heat map analysis** — Color-code the RACI to identify overloaded individuals (too many As and Rs) or underutilized participants (only Is). Rebalance assignments based on the visual.
- **RACI for recurring processes** — Apply RACI to ongoing processes (hiring, quarterly planning, incident response) in addition to projects. Process RACIs prevent role confusion in repeated activities.
- **Escalation path mapping** — For each row, define what happens when the A cannot make a decision (budget exceeded, stakeholder disagreement). This prevents escalation confusion during high-pressure moments.

## Common Mistakes
- Assigning Accountable to a group instead of an individual, which diffuses accountability and guarantees that nobody truly owns the outcome
- Creating a RACI and never sharing it with the team, producing a document that looks good in a filing system but changes nothing about how work gets done
- Using RACI for routine tasks that do not need formal role clarity, creating bureaucratic overhead that slows down simple work
- Making everyone Consulted on everything, which slows every decision because all consultations must happen before action is taken
- Confusing the RACI with a task list, using vague topics as rows instead of specific decisions and deliverables
` },
  { id: 'okr-communication', name: 'OKR Communication & Updates', category: 'communication', description: 'Communicate OKR progress effectively with clear status updates, scoring, and alignment narratives.', tags: ['okr', 'goals', 'alignment', 'reporting'], downloads: 4790, badge: '', date: '2026-02-10', content: `---
name: OKR Communication & Updates
trigger: When asked to write OKR updates or communicate goal progress
version: 1.0.0
---

# OKR Communication & Updates

## Purpose
Communicate OKR progress in a way that drives alignment, enables course correction, and maintains organizational focus. Good OKR communication turns goals from a planning artifact into a daily operating system. The value of OKRs is not in the setting but in the regular cadence of transparent progress updates that keep every team pulling in the same direction.

## When to Trigger
- When asked to write OKR updates or communicate goal progress
- When establishing an OKR reporting cadence for a team or organization
- When OKRs exist on paper but are not actively driving decisions
- When preparing quarterly OKR scoring and next-quarter planning communications

## Context Gathering
Before starting, check:
- What is the current OKR scoring methodology, and is it consistently applied across teams?
- How frequently are OKR updates currently shared, and what format is used?
- Is the OKR system well-established or new to the organization?
- What level of granularity do leadership and teams expect in updates?

## Core Rules

1. **Score key results with data, not opinions.** Each key result should have a clear metric and a 0.0-1.0 score based on actual data. Share the raw data alongside the score because transparency about the source builds trust in the system.
2. **Provide context for off-track OKRs.** For any key result scoring below 0.5 at mid-quarter, include a root cause analysis and a specific recovery plan with milestones. Off-track OKRs without recovery plans are just bad news without a path forward.
3. **Show alignment vertically and horizontally.** Each team's OKR update should reference which company objectives their work supports and highlight cross-team dependencies. This alignment visibility prevents teams from optimizing locally at the expense of company-wide goals.
4. **Update on a consistent cadence.** Weekly check-ins for key result progress, monthly for objective-level narratives, and quarterly for scoring and planning. Consistent cadence turns OKRs into an operating rhythm rather than a quarterly paperwork exercise.
5. **Celebrate learning from ambitious misses.** An OKR system should encourage stretch goals. Frame 0.6-0.7 scores as healthy ambition, because consistently scoring 1.0 means goals were too easy and the system is not driving the organization toward breakthroughs.
6. **Distinguish between committed and aspirational OKRs.** Committed OKRs must score 1.0 (these are promises). Aspirational OKRs should score 0.6-0.7 on average (these are stretches). Communicating this distinction prevents unfair evaluation of stretch misses.
7. **Use OKR updates to drive resource reallocation.** When an update reveals that a key result is at risk, the discussion should immediately turn to what resources, support, or trade-offs could get it back on track.
8. **Include qualitative narrative alongside quantitative scores.** Numbers tell you the score; narrative tells you the story. "Key result scored 0.4 because the partner integration was delayed by 6 weeks" provides the context that a bare score cannot.
9. **Archive historical OKRs.** Maintain a searchable archive of past OKRs with final scores. This history reveals patterns in goal-setting accuracy, recurring themes, and organizational learning over time.
10. **Decouple OKR scoring from performance compensation.** Communicate explicitly that OKR scores do not directly determine bonuses or promotions. Tying scores to compensation incentivizes sandbagging and undermines the stretch-goal culture OKRs are meant to create.

## Output Format
OKR update template with objective statement, key results with current score and supporting data, qualitative narrative on progress, blockers with escalation status, alignment mapping to company objectives, and next period adjustments or recovery plans.

## Examples

### Example 1: Mid-Quarter OKR Check-In for Engineering
**Prompt:** "Write a mid-quarter OKR update for our engineering team. Two of four key results are off-track."
The skill would score each key result with current data, provide detailed context for the two off-track items (root causes, what has been attempted, what is planned), show how each objective aligns to the company's top priority, propose specific recovery actions with owners and deadlines, and note any resource requests needed to get back on track.

## Advanced Techniques
- **OKR confidence ratings** — In weekly check-ins, have each key result owner rate their confidence (high/medium/low) in hitting the target. This early warning system surfaces concerns before the numbers show it.
- **Dependency traffic lights** — For cross-team dependencies, include a red/yellow/green status in each update. This makes it immediately visible when one team's progress threatens another's OKRs.
- **Quarterly reflection narrative** — At quarter end, write a 1-page narrative per objective that tells the story of the quarter: what was learned, what surprised the team, and what would be done differently.
- **OKR inheritance visualization** — Create a visual tree showing how company OKRs cascade to team OKRs to individual OKRs. This one-page view makes alignment visible and gaps obvious.

## Common Mistakes
- Updating OKRs only at quarter end when it is too late to course-correct, wasting the primary value of OKRs as an operational management tool
- Treating OKR scoring as a performance evaluation tool, which incentivizes sandbagging and kills the stretch-goal culture
- Setting key results that cannot be measured objectively, leading to subjective scoring debates that undermine trust in the system
- Writing OKR updates that report scores without narrative context, leaving readers unable to understand why results are what they are
- Ignoring cross-team dependencies in updates, which means misalignment is not discovered until deadlines are missed
` },
  { id: 'quarterly-business-review', name: 'Quarterly Business Review', category: 'communication', description: 'Prepare and present quarterly business reviews that drive strategic discussion with comprehensive performance analysis.', tags: ['qbr', 'quarterly', 'review', 'strategy'], downloads: 4130, badge: '', date: '2026-01-28', content: `---
name: Quarterly Business Review
trigger: When asked to prepare a quarterly business review or QBR
version: 1.0.0
---

# Quarterly Business Review

## Purpose
Prepare QBRs that drive strategic decisions by presenting a clear, data-rich picture of business performance. A great QBR balances backward-looking analysis with forward-looking planning. The QBR is the organization's primary rhythm for strategic course correction, and its quality directly determines whether leadership makes informed decisions or operates on intuition.

## When to Trigger
- When asked to prepare a quarterly business review or QBR
- When leadership needs a comprehensive performance assessment for the past quarter
- When creating a QBR template or standardized review format for the organization
- When preparing for an executive or board-level quarterly strategy session

## Context Gathering
Before starting, check:
- What metrics does leadership consider most important for evaluating business health?
- What strategic initiatives were launched or continued this quarter?
- Are there significant variances from plan that require root cause analysis?
- What decisions does leadership need to make during or after the QBR?

## Core Rules

1. **Structure in three acts.** Act 1: Last quarter results vs plan (30 minutes). Act 2: Key insights and learnings (20 minutes). Act 3: Next quarter plan and resource needs (30 minutes plus 10 minutes discussion). This structure creates a narrative arc from analysis through decision.
2. **Lead with the scorecard.** Open with a one-page dashboard showing all key metrics vs target, vs prior quarter, and vs prior year. Use green/yellow/red coding for instant comprehension because executives need to absorb overall health in under 60 seconds.
3. **Perform variance analysis on misses.** For every metric that missed target by more than 10%, provide a root cause analysis and corrective action plan. Do not just report the miss because variance without explanation is useless data.
4. **Highlight strategic bets and their status.** Track the major initiatives launched that quarter. For each, report progress, learnings, and a recommendation to continue, pivot, or kill. This section is where the QBR creates strategic value beyond routine reporting.
5. **Present the next quarter plan with trade-offs.** Show what you plan to prioritize, what you are deprioritizing, and why. Include resource requests with ROI justification because leaders approve investments when the return is quantified.
6. **Include customer and market context.** Present customer satisfaction trends, competitive developments, and market changes that affect the business. Internal metrics without external context can be misleading.
7. **Show cohort or segment breakdowns.** Aggregate metrics hide important variation. Break down key metrics by customer segment, geography, product line, or cohort to reveal where performance is strong and where it is weak.
8. **Reserve time for discussion.** The QBR should be a working session, not a presentation. Allocate at least 25% of the time for questions, debate, and decisions. The conversation is often more valuable than the slides.
9. **Track decisions made during the QBR.** Document decisions, owners, and deadlines during the meeting and distribute them within 24 hours. QBR decisions that are not captured formally tend to be forgotten.
10. **Compare plan accuracy over time.** Show how well previous quarter's plans predicted actual results. This meta-analysis improves planning accuracy and builds credibility when presenting future projections.

## Output Format
QBR deck with one-page scorecard, metric deep-dives with variance analysis, strategic initiative reviews with recommendations, customer and market context, next quarter plan with trade-offs, resource requests with ROI, discussion questions, and appendix with detailed data tables.

## Examples

### Example 1: SaaS Company Quarterly Business Review
**Prompt:** "Prepare our Q3 QBR. Revenue was 8% below plan but customer retention improved significantly."
The skill would build a scorecard showing revenue miss and retention improvement, perform root cause analysis on the revenue gap (delayed enterprise deals, longer sales cycles), highlight the retention win with data on reduced churn and increased NPS, review strategic initiative status, present Q4 plan focused on accelerating the enterprise pipeline, and include resource requests for additional sales capacity with projected revenue impact.

## Advanced Techniques
- **Pre-read with discussion questions** — Distribute the QBR deck 3 days before the meeting with 3-5 specific discussion questions. This allows attendees to come prepared and maximizes the quality of in-meeting conversation.
- **Rolling 4-quarter trend analysis** — For all key metrics, show the trend across the past 4 quarters rather than just quarter-over-quarter. Longer-term trends reveal whether the business is improving structurally or just fluctuating.
- **Initiative portfolio view** — Present all strategic initiatives on a single page showing their stage (planning, executing, measuring), health status, and expected payoff timeline. This portfolio view helps leadership balance near-term and long-term bets.
- **Scenario planning for next quarter** — Present base, upside, and downside scenarios for the next quarter with the assumptions underlying each. This prepares leadership for different outcomes and identifies the levers that distinguish scenarios.

## Common Mistakes
- Presenting only vanity metrics that always look good, which erodes leadership trust and prevents the organization from addressing real problems
- Filling the entire QBR with backward-looking data and leaving no time for planning, missing the opportunity to shape the next quarter
- Asking for resources without quantifying the expected return, which makes it impossible for leadership to prioritize competing requests
- Presenting data without insights, leaving the audience to draw their own conclusions rather than providing a clear analytical perspective
- Scheduling the QBR too late in the quarter transition, missing the window to influence next quarter's plans before they are already in motion
` },
  { id: 'investor-updates', name: 'Investor Updates', category: 'communication', description: 'Write monthly investor updates that build confidence through transparency, metrics, and strategic narrative.', tags: ['investors', 'fundraising', 'updates', 'startup'], downloads: 3410, badge: '', date: '2026-02-20', content: `---
name: Investor Updates
trigger: When asked to write an investor update or investor communication
version: 1.0.0
---

# Investor Updates

## Purpose
Write investor updates that maintain trust and engagement between funding rounds. Consistent, honest updates keep investors informed and ready to help when you need them. Investor updates are not just a reporting obligation; they are a strategic tool for building a network of engaged investors who proactively share introductions, advice, and support precisely because they feel connected to the company's journey.

## When to Trigger
- When asked to write an investor update or investor communication
- When establishing a regular reporting cadence with existing investors
- When preparing for a fundraising round and wanting to build investor confidence beforehand
- When a significant company event (pivot, major win, crisis) requires proactive investor communication

## Context Gathering
Before starting, check:
- What stage is the company (pre-seed, seed, Series A+) and what level of detail do investors expect?
- What are the key metrics that investors track for this type of business?
- Are there any sensitive topics (potential layoffs, runway concerns, co-founder issues) that need careful framing?
- What specific help would be most valuable from investors this month?

## Core Rules

1. **Send monthly, without fail.** Consistency builds trust. Even if the month was challenging, send the update because investors worry most when they hear nothing, and silence is always interpreted as bad news.
2. **Use a standard format.** Highlights (3 wins), Lowlights (2-3 challenges with mitigation), Metrics (MRR, runway, burn, key KPIs), Asks (specific help needed), and Fundraising status. Consistency lets investors scan quickly and compare across months.
3. **Include hard numbers.** MRR/ARR, month-over-month growth rate, burn rate, cash runway in months, customer count, churn rate. Use a table for quick scanning because investors evaluate companies through metrics, and vague descriptions erode confidence.
4. **Make specific asks.** "Need intro to head of engineering at Company X" is actionable. "Need help with hiring" is not. Investors help when asks are concrete and easy to act on, and vague asks get ignored.
5. **Be honest about challenges.** Investors respect founders who are transparent about problems and show a plan to address them. Hiding bad news until it becomes a crisis destroys trust permanently, while early transparency builds it.
6. **Highlight customer and product milestones.** Beyond financial metrics, share product launches, customer wins, and market validation. These qualitative milestones give investors confidence in the trajectory beyond what numbers alone convey.
7. **Show burn rate and runway explicitly.** Always include how many months of runway remain. This is the single most important number for investors because it determines the urgency of any action needed.
8. **Frame lowlights with recovery plans.** Never present a challenge without describing what you are doing about it. "Churn increased to 8% because of onboarding issues; we are implementing a new onboarding flow that launches next month" demonstrates management competence.
9. **Keep it concise.** The entire update should be readable in under 5 minutes. Use bullet points, not paragraphs. Investors receive updates from many portfolio companies and will not read lengthy emails.
10. **Close with a forward look.** End with 2-3 priorities for the next month. This shows strategic thinking and gives investors context for what to expect in the next update.

## Output Format
Monthly update email with highlight bullets, lowlight bullets with recovery plans, metrics table with month-over-month trends and commentary, specific asks with enough context to act on, fundraising status line, and forward-looking priorities for next month.

## Examples

### Example 1: Post-Pivot Investor Update
**Prompt:** "Write our monthly investor update. We pivoted our product last month and are rebuilding the pipeline."
The skill would frame the pivot positively with the data that drove the decision, present the new product direction and early validation signals, be transparent about the temporary revenue impact and pipeline reset, include updated runway calculations, make specific asks for introductions to potential customers in the new market, and outline 3-month milestones for the new direction.

## Advanced Techniques
- **Annual review letter** — In addition to monthly updates, send an annual letter that tells the year's story with a strategic narrative, not just metrics. This deeper reflection builds investor confidence in the founder's strategic thinking.
- **Investor-specific asks** — Tailor the "Asks" section to individual investors' networks and expertise. Send a personalized follow-up to specific investors when you have a targeted request that plays to their strengths.
- **Metrics trending visualization** — Include a simple sparkline or small chart showing 6-12 months of key metric trends. Visual trends are more compelling than month-over-month numbers alone.
- **Pre-fundraising momentum building** — In the 3 months before a fundraise, deliberately structure updates to build a narrative of acceleration. Investors who see a clear upward trajectory are primed to participate.

## Common Mistakes
- Skipping updates during difficult months, which causes investors to assume the worst and makes the next update feel like a confession rather than a communication
- Inflating metrics or cherry-picking data, which investors eventually discover and which permanently damages founder credibility
- Sending updates with no specific asks, missing an opportunity for help from a group of experienced professionals who want to assist
- Writing updates that are too long and detailed, causing investor fatigue and reducing the likelihood that the update is read
- Failing to include runway and burn rate, which is the single piece of information investors most need to assess the company's situation
` },
  { id: 'board-deck-creation', name: 'Board Deck Creation', category: 'communication', description: 'Create professional board presentation decks with financial summaries, strategic updates, and governance materials.', tags: ['board', 'deck', 'presentation', 'governance'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: Board Deck Creation
trigger: When asked to create a board deck or board presentation
version: 1.0.0
---

# Board Deck Creation

## Purpose
Build board decks that enable productive governance conversations by presenting the right information at the right level of detail. A great board deck earns the board's confidence in management by demonstrating strategic clarity, financial literacy, and honest self-assessment. The deck is the primary artifact through which the board evaluates management competence, making its quality a direct reflection of leadership capability.

## When to Trigger
- When asked to create a board deck or board presentation
- When preparing for a regular board meeting or special board session
- When creating a board deck template for recurring use
- When a board member requests additional materials or a specific analysis

## Context Gathering
Before starting, check:
- What decisions does the board need to make at this meeting?
- What topics generated the most discussion or concern at the last board meeting?
- What are the board members' areas of expertise and typical questions?
- Are there any major company events (fundraising, M&A, leadership changes) that require board attention?

## Core Rules

1. **Follow a standard deck structure.** CEO update (2 slides), financial dashboard (2 slides), product/sales update (2 slides), strategic discussion topic (3-4 slides), and appendix with detailed data. A consistent structure respects board members' time by letting them know where to find specific information.
2. **Use the newspaper test for each slide.** If the slide appeared in a newspaper, would it accurately represent your company? This ensures clarity and prevents misleading presentations that could create governance risks.
3. **Include a financial summary slide.** Show revenue (actual vs plan), expenses by category, cash balance, runway, and key financial ratios in a single dashboard view. Financial transparency is the foundation of board trust.
4. **Frame strategic topics as choices.** Present strategic discussion items as "Option A vs Option B" with data supporting each. Board members engage more when asked to advise on real decisions rather than passively receiving information.
5. **Prepare a backup appendix.** Include 10-15 detailed slides covering product metrics, sales pipeline, hiring plan, and competitive landscape. Reference these during Q&A without cluttering the main deck because the main deck should tell a story, not dump data.
6. **Tell a narrative, not just present data.** Each section should follow a story: where were we, what happened, what does it mean, what are we doing next. Data without narrative leaves the board to draw their own conclusions, which may differ from yours.
7. **Highlight risks alongside achievements.** Dedicate at least one slide to the top 3-5 risks facing the company, each with a mitigation plan. Boards that only hear good news become suspicious, while boards that hear balanced reporting trust management more.
8. **Include a competitive landscape update.** At least quarterly, present a slide on competitive moves, market trends, and positioning changes. Board members bring valuable external perspective when given the right context.
9. **Design each slide for a 60-second scan.** Board members should grasp the key message of each slide within one minute. Use headlines that state the insight (not the topic), and keep supporting text minimal.
10. **End with specific asks.** Whether you need a vote, guidance, introductions, or simply awareness, state clearly what you need from the board. The last slide should articulate exactly what management wants from the session.

## Output Format
Board deck outline with slide-by-slide specifications including title, key message, data visualization type, speaker notes, and estimated discussion time. Include appendix inventory and pre-read distribution plan.

## Examples

### Example 1: Series B Board Deck
**Prompt:** "Create a board deck for our Q2 board meeting. We beat revenue target but missed our hiring plan."
The skill would structure the deck with a CEO update narrative framing the quarter as a revenue win with an operational challenge, a financial dashboard showing the beat with variance analysis, a section on the hiring gap with root cause (competitive market, comp benchmarking) and recovery plan, a strategic discussion topic (geographic expansion options), and an appendix with detailed product metrics, pipeline data, and competitive analysis.

## Advanced Techniques
- **Board member dossiers** — Maintain a profile for each board member noting their expertise, typical questions, and hot-button topics. Design deck sections that play to their strengths and preemptively address their concerns.
- **Decision pre-alignment** — For major decisions, brief board members individually before the meeting. The deck then confirms alignment rather than starting the conversation from scratch.
- **Year-over-year comparisons** — Include a slide showing the same metrics from the same quarter last year. Growth trajectory is more compelling than any single quarter's snapshot.
- **Executive summary slide** — Open with a single slide that summarizes the entire board package in 5 bullet points. Board members who only have 5 minutes before the meeting can absorb the essentials.

## Common Mistakes
- Cramming too much information into the main deck, overwhelming board members and leaving no time for strategic discussion
- Presenting only good news without acknowledging risks, which erodes board trust and reduces the value of governance oversight
- Spending the entire meeting on backward-looking metrics, missing the opportunity to leverage the board's strategic expertise for forward planning
- Using different formats and metrics each quarter, making it impossible for board members to track trends and compare performance
- Failing to include specific asks for the board, turning the meeting into a passive information session rather than an active governance conversation
` },
  { id: 'annual-report-writing', name: 'Annual Report Writing', category: 'communication', description: 'Write engaging annual reports that celebrate achievements, present financial performance, and articulate forward vision.', tags: ['annual-report', 'corporate', 'narrative', 'financials'], downloads: 2450, badge: '', date: '2026-04-05', content: `---
name: Annual Report Writing
trigger: When asked to write or structure an annual report
version: 1.0.0
---

# Annual Report Writing

## Purpose
Write annual reports that inform stakeholders about the year's performance while inspiring confidence in the organization's future direction. The annual report is your organization's yearly narrative, telling the story of where you have been and where you are going. A great annual report serves multiple audiences simultaneously: investors evaluating performance, employees feeling pride in their contributions, and the market understanding your strategic position.

## When to Trigger
- When asked to write or structure an annual report
- When preparing a year-end summary for stakeholders, investors, or the public
- When creating an impact report for a nonprofit or mission-driven organization
- When designing the narrative structure for a comprehensive organizational review

## Context Gathering
Before starting, check:
- Who are the primary audiences (investors, employees, customers, regulators, public)?
- What were the year's major achievements, challenges, and pivotal moments?
- What financial data, metrics, and impact measurements are available?
- Are there regulatory requirements for the annual report content or format?

## Core Rules

1. **Open with a compelling letter from leadership.** The CEO or executive director's letter should tell a story: where you started the year, what you achieved, what you learned, and where you are headed. This personal narrative sets the tone for the entire report.
2. **Balance numbers with narratives.** For every financial metric, include a human story or customer example that brings the number to life. Data informs but stories inspire, and the combination creates a report that is both credible and engaging.
3. **Present year-over-year comparisons.** Show at least 3 years of trends for key metrics. Growth looks more impressive in context, and transparency about flat or declining areas builds credibility with sophisticated readers.
4. **Highlight people and culture.** Include sections on team growth, diversity metrics, employee engagement, and community impact. Stakeholders increasingly evaluate organizations on human and social factors alongside financial returns.
5. **Close with a forward-looking vision.** End with 3-5 strategic priorities for the coming year and the capabilities being built to achieve them. Leave readers optimistic and informed because the annual report should generate excitement about the future, not just document the past.
6. **Tell customer impact stories.** Include 3-5 detailed stories of how the organization created value for specific customers or beneficiaries. These stories make abstract impact claims concrete and memorable.
7. **Be honest about challenges.** Dedicate a section to what did not go as planned, what was learned, and how the organization responded. Credible reports acknowledge difficulty rather than painting an unrealistically rosy picture.
8. **Design for readability.** Use visual elements (photographs, infographics, pull quotes, data visualizations) to break up text and create a report that invites browsing. Dense text-only reports are rarely read beyond the first few pages.
9. **Include a clear financial summary.** Present financial highlights in a format accessible to non-financial readers: revenue or funding, expenses by category, key ratios, and a one-paragraph narrative explaining the financial story.
10. **Make it shareable.** Design sections that stand alone as social media content, blog posts, or press excerpts. The annual report should be a content engine, not just a document.

## Output Format
Annual report outline with CEO letter, year-in-review narrative organized by theme or quarter, financial highlights with visualizations, customer impact stories, team and culture section, challenges and learnings, strategic outlook with priorities, and design specifications for visual elements.

## Examples

### Example 1: Technology Startup Annual Report
**Prompt:** "Write our first annual report. We launched 18 months ago, raised Series A, and grew from 10 to 45 employees."
The skill would craft a CEO letter telling the founding story, highlight product launch milestones and customer acquisition metrics, present financial growth with ARR trajectory, feature 3 customer success stories, showcase the team growth with culture photos and diversity data, honestly address early challenges (product-market fit iteration, growing pains), and close with the Series A vision for the coming year.

## Advanced Techniques
- **Multi-format distribution** — Produce the annual report in multiple formats: a full PDF for formal distribution, an interactive web version for browsing, and a 2-page executive summary for quick consumption.
- **Stakeholder-specific sections** — Include clearly labeled sections for different audiences (investors, employees, customers) so each group can find the content most relevant to them quickly.
- **Visual data storytelling** — Commission custom infographics for the 3-5 most important metrics. Custom visuals are more memorable and shareable than standard charts.
- **Year-in-review timeline** — Create a visual timeline of the year's key events, organized chronologically. This format naturally tells a story and helps readers understand the sequence and context of developments.

## Common Mistakes
- Writing dense, jargon-filled text that only insiders understand, alienating the broader audience the annual report is meant to reach
- Omitting challenges and presenting an unrealistically positive picture, which undermines credibility with sophisticated readers who know every year has difficulties
- Designing the report without visual elements that break up text, producing a document that is technically complete but practically unreadable
- Focusing exclusively on financial metrics and ignoring the human, cultural, and social dimensions that stakeholders increasingly value
- Publishing the report so late that the information feels stale and the forward-looking section is already outdated by the time readers see it
` },
  { id: 'company-newsletter', name: 'Company Newsletter', category: 'communication', description: 'Design internal company newsletters that keep employees informed, connected, and aligned with organizational priorities.', tags: ['newsletter', 'internal-comms', 'culture', 'employee'], downloads: 3950, badge: '', date: '2026-02-12', content: `---
name: Company Newsletter
trigger: When asked to create or improve an internal company newsletter
version: 1.0.0
---

# Company Newsletter

## Purpose
Produce internal newsletters that employees actually read by mixing strategic updates with human-interest content. A great newsletter makes every employee feel connected to the company's mission and each other. In a world of information overload, an internal newsletter that people look forward to reading is a powerful cultural artifact that reinforces shared identity and keeps a distributed workforce feeling unified.

## When to Trigger
- When asked to create or improve an internal company newsletter
- When launching an internal communications program for a growing organization
- When employees report feeling disconnected from company strategy or each other
- When creating a content calendar and contributor guide for ongoing newsletter production

## Context Gathering
Before starting, check:
- How large is the company, and how distributed are employees?
- Is there an existing newsletter, and what feedback has it received?
- What internal communication channels already exist (Slack, email, intranet)?
- What content would employees find most valuable (strategy, recognition, learning, social)?

## Core Rules

1. **Keep it brief and scannable.** Target 5-7 minute read time using headlines, bullet points, and short paragraphs. Include a TL;DR section at the top for the truly time-pressed, because a newsletter that takes 20 minutes to read will not be read.
2. **Mix content types.** Include strategic updates (25%), team spotlights (25%), employee stories (25%), and fun or cultural content (25%). Pure business updates get ignored because people crave connection and recognition alongside information.
3. **Maintain a consistent cadence.** Weekly or biweekly, sent on the same day and time. Consistency builds a reading habit, while monthly newsletters are too infrequent to stay top of mind.
4. **Feature different teams each issue.** Rotate spotlights across departments so everyone sees their work represented. This builds cross-functional awareness and appreciation that is especially valuable in large or distributed organizations.
5. **Include a feedback mechanism.** Add a one-click "Was this useful?" rating and an open suggestion form. Track engagement metrics (open rate, click rate) and adapt based on data because the newsletter should evolve with audience preferences.
6. **Write in a warm, conversational tone.** The newsletter is not a press release. Use first-person voice, humor where appropriate, and language that sounds like a colleague talking, not a corporation broadcasting.
7. **Crowdsource content.** Create a simple submission process where any employee can suggest stories, celebrate colleagues, or share interesting finds. Employee-generated content is more authentic and creates broader engagement.
8. **Include a recurring "ask the leadership" section.** Address one employee-submitted question per issue with a candid answer from a leader. This creates transparency and makes the newsletter feel like a dialogue.
9. **Celebrate milestones and new hires.** Include a section for work anniversaries, promotions, new team members, and personal milestones (with permission). These small recognitions create a sense of community.
10. **Design for mobile.** Many employees will read the newsletter on their phone, especially in distributed workforces. Use a single-column layout, large text, and mobile-friendly images.

## Output Format
Newsletter template with defined sections and formatting, content calendar for 4-8 issues, contributor guide explaining how anyone can submit content, engagement tracking dashboard specification, and tone/style guide.

## Examples

### Example 1: Launching a Biweekly Newsletter for a 200-Person Company
**Prompt:** "Create an internal newsletter for our growing company. We have never had one before."
The skill would design a biweekly template with TL;DR header, CEO strategic update, rotating team spotlight, employee story feature, new hire welcome section, and a fun element (poll, trivia, pet photos). It would produce a 3-month content calendar, a contributor guide explaining submission process, and a measurement plan tracking open rates with a target of 70%.

## Advanced Techniques
- **Thematic issues** — Periodically organize an issue around a theme (innovation, customer stories, year in review) to create variety and give the newsletter a "special edition" feel.
- **Video newsletters** — Experiment with a short video format (3-5 minutes) as an alternative or supplement to the written newsletter. Video is more personal and engages a different audience segment.
- **Newsletter committee** — Establish a rotating editorial committee of 3-5 employees from different departments who contribute ideas, source stories, and ensure diverse representation.
- **Analytics-driven iteration** — Track which sections get the most engagement (clicks, reactions, replies) and invest more in those content types. Let data rather than assumptions drive the content mix.

## Common Mistakes
- Making the newsletter purely top-down corporate messaging, which employees quickly learn to ignore because it does not serve their needs
- Irregular publishing that erodes the reading habit, training employees that the newsletter is unreliable and not worth watching for
- Writing in a formal, distant tone instead of a warm, conversational one, creating a newsletter that feels like a press release rather than a community communication
- Failing to feature diverse teams and voices, making the newsletter feel like it represents only certain departments or leadership
- Not tracking engagement metrics, publishing into a void without knowing whether anyone reads or values the content
` },
  { id: 'town-hall-preparation', name: 'Town Hall Preparation', category: 'communication', description: 'Plan and execute engaging town hall meetings that foster transparency, address employee concerns, and build culture.', tags: ['town-hall', 'company-meeting', 'transparency', 'culture'], downloads: 3760, badge: '', date: '2026-03-15', content: `---
name: Town Hall Preparation
trigger: When asked to plan a town hall meeting or company-wide Q&A
version: 1.0.0
---

# Town Hall Preparation

## Purpose
Plan town halls that foster genuine two-way communication between leadership and employees. A well-run town hall builds trust through transparency and demonstrates that leadership listens. Town halls are one of the few forums where employees interact directly with senior leaders, making them a uniquely powerful tool for building organizational trust when done well and a uniquely damaging one when done poorly.

## When to Trigger
- When asked to plan a town hall meeting or company-wide Q&A
- When leadership needs to address employee concerns, announce changes, or share strategic direction
- When employee engagement surveys indicate a desire for more leadership transparency
- When creating a repeatable town hall format for recurring use

## Context Gathering
Before starting, check:
- What is the current employee sentiment, and are there hot-button topics circulating?
- How large is the audience, and will the event be in-person, virtual, or hybrid?
- Who will be presenting, and what is their comfort level with unscripted Q&A?
- What topics from the last town hall need follow-up or continuation?

## Core Rules

1. **Collect questions in advance.** Open an anonymous question submission form 1 week before the event. This ensures sensitive topics are surfaced and leaders can prepare thoughtful, honest responses rather than being caught off guard.
2. **Limit presentations to 30%.** In a 60-minute town hall, spend no more than 20 minutes on presentations. Reserve 40+ minutes for Q&A and discussion because employees value dialogue over monologue.
3. **Address the elephant in the room.** If there is a topic everyone is talking about (layoffs, reorgs, competitors), address it proactively. Ignoring it creates distrust because employees notice what leadership avoids more than what leadership discusses.
4. **Use real-time polling.** Incorporate 2-3 live polls during the session to gauge sentiment, gather input on decisions, or simply engage the audience. Share results immediately to demonstrate that employee input is valued.
5. **Follow up on unanswered questions.** Publish written answers to all submitted questions within 48 hours. This shows every employee's question matters, even if time ran out, and creates a permanent record.
6. **Open with recognition.** Start the town hall with 3-5 minutes of celebrating wins and recognizing contributions. This sets a positive tone and signals that the company notices individual efforts.
7. **Prepare leaders for tough questions.** Brief presenters on the top 10 submitted questions and help them prepare honest, direct responses. Evasive answers are worse than difficult truths.
8. **Design for remote equity.** If any employees are joining remotely, ensure they can see, hear, and participate equally through chat Q&A, remote-first polling, and dedicated time for virtual hand-raises.
9. **Include diverse voices.** Feature speakers from different departments and levels, not just the executive team. Hearing from peers and frontline employees makes the town hall feel more representative and authentic.
10. **Record and share.** Record the town hall and make it available within 24 hours for employees who could not attend. Include a written summary of key announcements and Q&A highlights.

## Output Format
Town hall run-of-show with timed segments, question collection process and timeline, presentation outlines with key messages, polling questions, speaker briefing notes, remote participation plan, post-event follow-up plan with Q&A document, and recording distribution plan.

## Examples

### Example 1: Town Hall After a Reorganization
**Prompt:** "Plan a town hall to address employee concerns after we announced a major reorganization last week."
The skill would open the anonymous question form immediately, brief leaders on the most common concerns (job security, reporting changes, strategy rationale), design a 75-minute agenda with a 15-minute presentation on the reorg rationale and expected benefits, 45 minutes of Q&A organized by theme, and 15 minutes of closing remarks. It would prepare honest responses for tough questions, include live polling on employee understanding, and plan a 48-hour written follow-up.

## Advanced Techniques
- **Temperature check polling** — Open the town hall with a simple "How are you feeling about the company right now?" poll on a 1-5 scale. The anonymous aggregate result creates an honest starting point that acknowledges the room's energy.
- **Fishbowl format** — Instead of traditional Q&A, invite 4-5 employees into a conversation circle with the CEO while others observe. This creates a more intimate, authentic dialogue than standard microphone-based Q&A.
- **Post-town-hall feedback survey** — Send a 3-question survey within 24 hours: Was this useful? What topic should we cover next? How could we improve the format? Use responses to iterate.
- **Town hall content repurposing** — Extract key announcements and Q&A pairs from the town hall and publish them as standalone wiki pages, Slack posts, or FAQ documents for ongoing reference.

## Common Mistakes
- Scripting answers so heavily that responses feel inauthentic, which employees detect instantly and which undermines the credibility of the entire session
- Allowing the town hall to become a one-way broadcast, missing the primary value of direct employee-leadership interaction
- Punishing or dismissing employees who ask challenging questions, which teaches everyone else that honest questions are unwelcome
- Failing to follow up on questions that were not answered, signaling that the company collected questions to appear open but did not actually commit to responding
- Running consistently over time, which disrespects employees' schedules and trains people to avoid attending
` },
  { id: 'conflict-resolution', name: 'Conflict Resolution', category: 'communication', description: 'Mediate workplace conflicts using structured frameworks that address root causes and restore productive working relationships.', tags: ['conflict', 'mediation', 'workplace', 'resolution'], downloads: 4280, badge: '', date: '2026-01-22', content: `---
name: Conflict Resolution
trigger: When asked to mediate a conflict or resolve a workplace disagreement
version: 1.0.0
---

# Conflict Resolution

## Purpose
Resolve workplace conflicts in a way that addresses root causes, preserves relationships, and prevents recurrence. Unresolved conflict is the number one destroyer of team productivity and morale, yet most organizations lack a structured approach for handling it. Effective conflict resolution transforms destructive tension into productive disagreement that actually improves outcomes.

## When to Trigger
- When asked to mediate a conflict or resolve a workplace disagreement
- When tensions between team members are affecting productivity, morale, or collaboration
- When a manager needs guidance on handling a dispute between direct reports or with a peer
- When establishing conflict resolution processes for a team or organization

## Context Gathering
Before starting, check:
- What is the nature of the conflict (task, process, relationship, or values-based)?
- How long has the conflict been ongoing, and has it escalated?
- Have the parties attempted to resolve it themselves, and what happened?
- Is there a power imbalance between the parties (manager/report, senior/junior)?

## Core Rules

1. **Diagnose the conflict type first.** Determine whether the conflict is task-based (disagreement about work), process-based (disagreement about how to work), or relationship-based (personal friction). Each type requires a different approach, and misdiagnosis leads to interventions that miss the point.
2. **Listen to each party separately first.** Meet individually with each person to understand their perspective, concerns, and desired outcome without the pressure of the other party present. Private conversations surface information people will not share in a joint setting.
3. **Use the Interest-Based Relational approach.** Separate people from the problem. Focus on interests (why they want something) rather than positions (what they want), because positions are often incompatible while underlying interests frequently have creative solutions.
4. **Establish ground rules for the joint conversation.** No interrupting, use "I" statements, focus on specific behaviors rather than character, and commit to finding a resolution both parties can live with. Ground rules create the safety needed for honest dialogue.
5. **Document agreements and follow up.** Write down what both parties agreed to, including specific behavior changes and timelines. Check in at 2 weeks and 6 weeks to ensure the resolution holds, because agreements without follow-up frequently revert.
6. **Normalize conflict as healthy.** Frame the mediation as a sign of professional maturity, not failure. Teams that disagree productively outperform teams that suppress disagreement, and the goal is not to eliminate conflict but to resolve it constructively.
7. **Address the systemic cause.** Look beyond the interpersonal dynamic to identify structural factors: unclear roles, competing metrics, resource scarcity, or poor communication channels. Fixing the system prevents the same conflict from recurring between different people.
8. **Maintain strict neutrality.** As mediator, do not express opinions about who is right. Your role is to facilitate understanding and agreement, not to judge. Even a perceived bias toward one party invalidates the entire process.
9. **Know when to escalate.** If the conflict involves harassment, discrimination, ethical violations, or threats, stop mediation and involve HR or legal immediately. Not all conflicts are appropriate for peer mediation.
10. **Build conflict resolution skills across the team.** After resolving the immediate issue, consider training the team on constructive disagreement, feedback delivery, and interest-based negotiation to prevent future conflicts from escalating.

## Output Format
Conflict resolution process guide with diagnosis framework, individual meeting template, joint meeting facilitation guide with ground rules, agreement documentation template with specific commitments, follow-up schedule, and escalation criteria for HR involvement.

## Examples

### Example 1: Resolving a Cross-Functional Disagreement
**Prompt:** "Two leads on a shared project are in constant conflict about priorities. It is slowing the project down."
The skill would diagnose the conflict as likely process-based (competing prioritization frameworks), meet each lead individually to understand their constraints and interests, facilitate a joint session focused on shared goals and mutual dependencies, help them create a shared prioritization framework with clear decision authority, document the agreement, and schedule follow-ups at 2 and 6 weeks to ensure the new process is working.

## Advanced Techniques
- **Conflict mapping** — Create a visual diagram showing the parties, their interests, the issues, and the relationships between them. This visual makes complex multi-party conflicts more manageable and reveals connections that are not obvious in conversation.
- **Pre-mortem technique** — Ask both parties: "If this conflict continues unresolved for 6 months, what happens?" This future projection creates urgency and motivation to find a resolution now.
- **Reframing practice** — When one party makes an accusatory statement ("They never listen"), reframe it as an interest statement ("It sounds like you need to feel your input is valued in the decision process"). This shifts the conversation from blame to needs.
- **Written reflection before the joint meeting** — Ask each party to write down their understanding of the other person's perspective. This exercise builds empathy and often reveals that the other person's position is more reasonable than assumed.

## Common Mistakes
- Taking sides or appearing to favor one party, which invalidates the mediation process and makes the disfavored party feel unheard
- Forcing a resolution before both parties feel heard, which produces agreements that will not hold because the underlying resentment was never addressed
- Treating symptoms instead of underlying causes, which means the same conflict will resurface in a different form within weeks
- Avoiding the conflict entirely and hoping it resolves itself, which allows it to escalate and damage team dynamics far beyond the original parties
- Mediation without follow-up, allowing agreements to be silently abandoned and the conflict to reignite
` },
  { id: 'negotiation-preparation', name: 'Negotiation Preparation', category: 'communication', description: 'Prepare for negotiations with structured research, BATNA analysis, and strategic communication planning.', tags: ['negotiation', 'strategy', 'preparation', 'communication'], downloads: 4560, badge: '', date: '2026-02-04', content: `---
name: Negotiation Preparation
trigger: When asked to prepare for a negotiation or develop a negotiation strategy
version: 1.0.0
---

# Negotiation Preparation

## Purpose
Prepare thoroughly for negotiations so you enter every conversation knowing your goals, limits, and the other party's likely position. Preparation is the single biggest predictor of negotiation outcomes, yet most people spend more time thinking about what they will say than systematically analyzing the negotiation landscape. A structured preparation process transforms negotiations from confrontations into collaborative problem-solving sessions.

## When to Trigger
- When asked to prepare for a negotiation or develop a negotiation strategy
- When entering contract discussions, salary negotiations, partnership terms, or vendor agreements
- When a negotiation has stalled and needs a fresh approach
- When coaching someone on negotiation preparation for a high-stakes conversation

## Context Gathering
Before starting, check:
- What is being negotiated, and what are the key terms under discussion?
- What is your relationship with the other party (new, ongoing, adversarial, collaborative)?
- What are the time pressures on both sides, and who has more urgency?
- What information do you have about the other party's constraints, alternatives, and priorities?

## Core Rules

1. **Define your BATNA.** Know your Best Alternative To a Negotiated Agreement before you begin. Your BATNA determines your walk-away point and your confidence at the table because a negotiator without a BATNA has no leverage.
2. **Research the other party deeply.** Understand their constraints, motivations, decision-making process, and alternatives. The more you know about their situation, the more creative your proposals can be and the less likely you are to be surprised.
3. **Prepare a ZOPA analysis.** Identify the Zone of Possible Agreement, the range between your minimum acceptable outcome and theirs. If no ZOPA exists, no deal is possible and you should invest your energy elsewhere.
4. **Plan your opening and concession strategy.** Decide your opening offer (ambitious but justifiable), your concession sequence (start large, get smaller), and your must-haves versus nice-to-haves. Unplanned concessions create a pattern of weakness.
5. **Anticipate objections and prepare responses.** List the top 5 objections the other party is likely to raise. For each, prepare a reframe or counter-proposal backed by data, because being caught off guard by a predictable objection signals poor preparation.
6. **Identify value-creating opportunities.** Look for trades where you give something of low cost to you but high value to them, and vice versa. The best negotiations expand the pie before dividing it.
7. **Prepare your anchor.** The first number or term put on the table significantly influences the final outcome (anchoring effect). Make your anchor ambitious but justifiable with objective criteria.
8. **Plan the choreography.** Decide who will speak, when to pause, when to ask questions, and when to take a break. Negotiation is a performance, and rehearsal improves delivery.
9. **Prepare a walk-away script.** Know exactly what you will say if the negotiation reaches your bottom line. "I appreciate the discussion, but we cannot make this work at those terms. Here is what would need to change for us to move forward" is better than an emotional exit.
10. **Document your preparation.** Write everything down in a negotiation prep sheet. Having a physical reference during the negotiation prevents you from forgetting key points under pressure and ensures you do not make concessions you had planned to avoid.

## Output Format
Negotiation prep sheet with BATNA analysis, ZOPA estimate, opening position with justification, concession ladder with triggers, must-haves vs nice-to-haves classification, objection response matrix, value-creation opportunities, walk-away script, and key talking points.

## Examples

### Example 1: Software Contract Renewal Negotiation
**Prompt:** "Prepare me for negotiating our enterprise software renewal. The vendor wants a 25% price increase."
The skill would analyze the company's BATNA (alternative vendors, building in-house, status quo risks), research the vendor's likely constraints (renewal revenue targets, churn prevention), estimate the ZOPA (likely 8-15% increase), prepare a counter-proposal emphasizing multi-year commitment in exchange for lower increases, identify value-creation trades (case study participation, beta testing access), anticipate the vendor's likely objections, and prepare a walk-away plan if the increase exceeds the threshold.

## Advanced Techniques
- **Negotiation simulation** — Role-play the negotiation with a colleague playing the other party. Practicing responses to tough moments builds confidence and reveals gaps in preparation.
- **Multi-issue scoring matrix** — Assign numerical weights to each negotiation issue based on importance. This allows you to quickly evaluate proposals during the negotiation by calculating total value rather than reacting to individual terms.
- **Strategic question preparation** — Prepare open-ended questions that elicit information about the other party's constraints and priorities without revealing your own. "What would make this deal really work for you?" often reveals tradeable terms.
- **Post-negotiation review** — After each negotiation, document what worked, what surprised you, and what you would prepare differently. This retrospective builds negotiation skill over time.

## Common Mistakes
- Entering a negotiation without knowing your walk-away point, which means you cannot distinguish between a good deal and a bad one under pressure
- Making unilateral concessions without getting something in return, which trains the other party to keep asking for more
- Focusing only on price when other terms (timeline, scope, support, payment terms) can create value for both parties
- Failing to research the other party's alternatives, which leads to overestimating your leverage or underestimating theirs
- Negotiating reactively instead of proactively, responding to the other party's proposals rather than shaping the conversation with your own prepared positions
` },
  { id: 'difficult-conversations', name: 'Difficult Conversations', category: 'communication', description: 'Navigate difficult workplace conversations about performance, layoffs, reorganizations, and sensitive topics with empathy and clarity.', tags: ['difficult', 'conversations', 'empathy', 'leadership'], downloads: 5120, badge: 'popular', date: '2026-01-14', content: `---
name: Difficult Conversations
trigger: When asked to prepare for a difficult conversation or deliver sensitive news
version: 1.0.0
---

# Difficult Conversations

## Purpose
Navigate difficult conversations with a balance of directness and empathy that respects the other person while being honest about the situation. Avoidance makes difficult conversations harder, not easier, because problems that are not addressed directly tend to grow in severity and complexity. The ability to have difficult conversations is the single most important leadership communication skill, and it can be learned through preparation and practice.

## When to Trigger
- When asked to prepare for a difficult conversation or deliver sensitive news
- When addressing performance issues, behavioral concerns, or interpersonal conflicts
- When delivering bad news such as layoffs, role changes, project cancellations, or denied promotions
- When coaching a manager on how to handle a sensitive situation with their team

## Context Gathering
Before starting, check:
- What is the core message that must be communicated, regardless of how the conversation unfolds?
- What is the relationship history with the person, and how have they responded to difficult feedback before?
- What is the organizational context (are others being affected similarly, is there a policy or precedent)?
- What support resources are available if the person needs them (HR, EAP, career coaching)?

## Core Rules

1. **Prepare the first 60 seconds.** Script your opening statement. It should name the topic, state the core message, and signal your intent to have a respectful discussion. The first minute sets the entire tone, and fumbling the opening makes recovery difficult.
2. **Use the DESC framework.** Describe the situation factually, Express how it affects you or the team, Specify what you need, and state the Consequences of change or no change. This structure keeps the conversation focused and prevents it from becoming an emotional confrontation.
3. **Manage emotions, do not suppress them.** Acknowledge feelings, both yours and theirs, as natural and valid. Say "I understand this is difficult" and mean it. Pause if either party needs to collect themselves because pushing through emotions creates resentment.
4. **Listen more than you talk.** After delivering the core message, stop and listen. Ask "What is your perspective?" and give them space to process and respond. The goal is dialogue, not a monologue, and the other person may have context you lack.
5. **End with clarity on next steps.** Both parties should leave knowing exactly what happens next, what support is available, and when the next check-in will be. Ambiguity after a difficult conversation creates anxiety and rumination.
6. **Choose the right time and setting.** Have the conversation in a private space, during normal working hours, and never right before a weekend, holiday, or the person's vacation. Timing affects how the message is received and processed.
7. **Be direct without being cruel.** State the core message clearly in the first 2-3 sentences. Do not soften the message so much that the person leaves confused about what was said. Clarity is kindness.
8. **Separate the message from your anxiety.** Your discomfort with delivering the message is not the other person's problem. Do not make the conversation about how hard it is for you to say this; focus on what they need to hear and what support they will receive.
9. **Prepare for multiple emotional responses.** The person may react with anger, tears, denial, bargaining, or silence. Each requires a different response. Prepare a brief pause script for each: "I can see you are upset. Would you like a moment?"
10. **Follow up within 48 hours.** Send a brief message checking in on how they are processing the conversation and reiterating the agreed next steps. This demonstrates that the conversation came from a place of care, not indifference.

## Output Format
Conversation preparation template with scripted opening (first 60 seconds), DESC framework filled in, anticipated emotional responses with de-escalation scripts for each, key phrases to use and avoid, next steps checklist, support resources to offer, and follow-up plan.

## Examples

### Example 1: Performance Improvement Conversation
**Prompt:** "I need to tell a senior engineer that their performance has declined significantly over the past quarter and we are placing them on a PIP."
The skill would prepare a scripted opening naming the topic directly, use DESC to describe the specific performance gaps with examples, express the impact on the team and project, specify the PIP requirements including measurable improvement targets, state the consequences (continued employment if targets are met, separation if not), prepare de-escalation responses for likely reactions (surprise, defensiveness, anger), and include follow-up steps and available support resources.

## Advanced Techniques
- **Role reversal preparation** — Before the conversation, write a paragraph from the other person's perspective describing how they might experience this conversation. This builds empathy and helps you anticipate their reactions.
- **Conversation notes template** — Bring a written outline (not a full script) to the conversation. This prevents you from forgetting key points under stress and ensures the core message is delivered even if the conversation takes unexpected turns.
- **The 24-hour rule** — If you are emotionally charged about the topic, wait 24 hours before having the conversation. Preparation done while calm is categorically better than preparation done while frustrated.
- **Debrief with a trusted advisor** — After the conversation, discuss it with a mentor, HR partner, or peer to process your own emotions, evaluate what went well, and identify what to improve for next time.

## Common Mistakes
- Delivering difficult news on a Friday afternoon or before holidays, which leaves the person to process alone without access to support or follow-up
- Using euphemisms that obscure the message, such as "We are exploring new directions" when you mean "Your role is being eliminated"
- Having the conversation over email or chat instead of face-to-face or video, which removes the human connection needed to deliver sensitive messages with empathy
- Avoiding the conversation entirely, which allows the problem to worsen and communicates that management lacks the courage to address issues directly
- Over-explaining or over-apologizing, which dilutes the core message and sometimes makes the recipient feel worse by amplifying how bad the situation supposedly is
` },
  { id: 'public-speaking-prep', name: 'Public Speaking Preparation', category: 'communication', description: 'Prepare for public speaking engagements with structured content development, delivery techniques, and anxiety management.', tags: ['public-speaking', 'presentation', 'delivery', 'confidence'], downloads: 5890, badge: 'official', date: '2026-01-10', content: `---
name: Public Speaking Preparation
trigger: When asked to prepare a speech, keynote, or public speaking engagement
version: 1.0.0
---

# Public Speaking Preparation

## Purpose
Prepare speakers to deliver compelling talks that inform, persuade, and move audiences to action. Great public speaking is a skill that can be learned through structured preparation and deliberate practice, not an innate talent that some people have and others lack. The difference between a forgettable presentation and a transformative one almost always lies in the quality and depth of preparation, not in natural charisma.

## When to Trigger
- When asked to prepare a speech, keynote, or public speaking engagement
- When coaching someone on presentation delivery and stage presence
- When preparing for a conference talk, panel, TED-style presentation, or company event
- When managing speaking anxiety and building confidence for a high-stakes presentation

## Context Gathering
Before starting, check:
- Who is the audience, what do they know, and what do they want to learn or feel?
- What is the venue format (keynote, breakout, panel, workshop) and how much time is allocated?
- Will there be slides, and if so, who is designing them?
- What is the speaker's experience level and primary anxiety about this specific talk?

## Core Rules

1. **Know your audience deeply.** Research who is in the room, what they already know, what they care about, and what they are skeptical of. A talk designed for the audience always outperforms a generic one because audiences can feel when a speaker is talking to them versus talking at them.
2. **Structure with a strong opening and closing.** Open with a story, surprising statistic, or provocative question. Close by returning to the opening theme and delivering a clear call to action. The middle is flexible, but the ends must be memorable because audiences remember the first and last things they hear.
3. **Use the Rule of Three.** Organize the body around three main points. Three is the maximum number of ideas an audience will retain, and each point should have one supporting story or data point that makes the abstract concrete.
4. **Practice delivery, not just content.** Rehearse the full talk at least 3 times out loud. Record yourself and review. Practice pauses, vocal variety, and movement. Time each section because a talk that has only been practiced silently will be delivered poorly.
5. **Manage anxiety with preparation rituals.** Arrive early to familiarize yourself with the space. Do a breathing exercise (4-7-8 technique). Visualize a successful delivery. Channel nervousness as energy rather than trying to eliminate it.
6. **Tell stories, not just facts.** For every key point, include a concrete story that illustrates it. Stories activate the audience's imagination and emotions in ways that data alone cannot. The most remembered talks are built on memorable stories.
7. **Master the pause.** The most powerful tool in public speaking is silence. Pause after key points to let them land. Pause before transitions to signal a shift. Pause instead of using filler words. Silence feels longer to the speaker than to the audience.
8. **Design slides that support, not replace, the speaker.** Slides should be visual aids, not teleprompters. Use images, single statistics, or keywords rather than full sentences. If the slides work without the speaker, the speaker is unnecessary.
9. **Prepare for Q&A.** Anticipate the top 10 questions the audience might ask and prepare concise answers. If you do not know an answer, say "I do not know, but I will follow up" rather than improvising a bad answer.
10. **End on time or early.** Running over time is the most common and most disrespectful mistake in public speaking. Plan to finish 2-3 minutes early and use the buffer for Q&A or a graceful close.

## Output Format
Speech preparation guide with audience analysis, talk outline (opening hook, 3 body points with stories, closing call to action), slide notes per section, rehearsal schedule with recording checkpoints, Q&A preparation with anticipated questions, pre-talk anxiety management checklist, and day-of logistics timeline.

## Examples

### Example 1: Conference Keynote Preparation
**Prompt:** "Help me prepare a 30-minute keynote on engineering culture for a tech conference with 500 attendees."
The skill would research the conference audience, help craft an opening story that illustrates the importance of engineering culture, organize the body around three key principles with a supporting story for each, design a closing that returns to the opening theme with a call to action, create a rehearsal schedule spanning 2 weeks with 3 full run-throughs, prepare for Q&A with 10 likely questions, and include a day-of checklist covering arrival time, AV check, and pre-stage breathing exercise.

## Advanced Techniques
- **The mirror exercise** — Practice the opening 2 minutes in front of a mirror 10 times. This builds familiarity with the material so the opening feels effortless, which sets a confident tone for the rest of the talk.
- **Audience plant technique** — Before the talk, identify 3 friendly faces in the audience and make eye contact with them during the first minute. Friendly faces reduce anxiety and create a sense of conversation rather than performance.
- **Energy mapping** — Plan the energy arc of the talk: start with moderate energy (accessible), build to high energy in the middle (compelling data or story), drop to reflective energy for the transition, and finish with high energy for the call to action.
- **Callback technique** — Reference something from earlier in the talk during the closing. Callbacks create a sense of narrative completeness and make the audience feel they have been on a journey together.

## Common Mistakes
- Reading slides verbatim to the audience, which signals that the speaker either did not prepare or does not respect the audience enough to engage directly
- Apologizing for nervousness or the content at the start, which sets a negative frame that the audience would not have noticed otherwise
- Running over time, which disrespects the audience and event organizers and signals poor preparation
- Trying to cover too much material, which results in a surface-level talk that rushes through points instead of exploring three ideas deeply
- Failing to rehearse out loud, which means the speaker encounters timing issues, awkward transitions, and tongue-twisters for the first time on stage
` },
  { id: 'elevator-pitch', name: 'Elevator Pitch', category: 'communication', description: 'Craft concise, compelling elevator pitches that communicate value propositions in 30-60 seconds.', tags: ['pitch', 'elevator-pitch', 'value-prop', 'networking'], downloads: 6340, badge: 'popular', date: '2026-01-06', content: `---
name: Elevator Pitch
trigger: When asked to create an elevator pitch or concise value proposition
version: 1.0.0
---

# Elevator Pitch

## Purpose
Create elevator pitches that clearly communicate who you are, what you do, and why it matters in 30-60 seconds. A great pitch opens doors by making the listener want to learn more. The elevator pitch is the most fundamental communication tool in business, because the ability to articulate your value proposition concisely determines whether conversations, meetings, and opportunities happen at all.

## When to Trigger
- When asked to create an elevator pitch or concise value proposition
- When preparing for networking events, investor meetings, or sales conversations
- When someone needs to explain their product, service, or role quickly and compellingly
- When refining messaging for a new product, startup, or career transition

## Context Gathering
Before starting, check:
- What is being pitched (a company, product, personal brand, or idea)?
- Who are the primary audiences (customers, investors, partners, recruiters)?
- What is the single most compelling proof point (traction metric, customer result, unique capability)?
- What action do you want the listener to take after hearing the pitch?

## Core Rules

1. **Start with the problem.** Open with a relatable problem statement that your audience recognizes. "You know how [problem]?" immediately creates engagement and a framework for your solution because people pay attention when you describe their pain.
2. **State the solution in one sentence.** Describe what you do in plain language that a non-expert would understand. If your pitch requires industry jargon, you have not simplified enough, and a confused listener never becomes a customer or investor.
3. **Quantify the value.** Include one compelling number: "saves teams 10 hours per week" or "used by 500 companies" or "reduces costs by 40%." Numbers make abstract value concrete and give the listener something memorable to repeat.
4. **Tailor to the listener.** Have 3 versions of your pitch: one for potential customers, one for investors, and one for casual networking. The core message is the same but the emphasis shifts to match what each audience cares about most.
5. **End with a hook, not a hard sell.** Close with an intriguing statement or question that invites the listener to ask more. "Want to see how it works?" is better than "Can I schedule a demo?" because the best pitches create curiosity rather than pressure.
6. **Practice until it sounds natural.** Rehearse the pitch 20+ times until it flows conversationally. A pitch that sounds rehearsed creates distance, while a pitch that sounds spontaneous creates connection, even though both are prepared.
7. **Adapt in real time.** Watch the listener's face during delivery. If they light up at a specific point, expand on it. If they look confused, simplify. The pitch is a conversation starter, not a monologue.
8. **Include a differentiator.** In one phrase, explain what makes your approach different from alternatives. "Unlike existing tools that require weeks of setup, we work in minutes" positions you competitively without naming competitors.
9. **Keep emotional resonance.** The best pitches make people feel something: excitement, curiosity, relief, or recognition. If your pitch is purely logical, add an element that connects emotionally (a relatable frustration, an aspirational outcome).
10. **Test and iterate.** Deliver the pitch to 10 different people and note which version gets the most engaged response. The market will tell you which message resonates better than any internal brainstorm.

## Output Format
Three pitch versions (customer, investor, networking) each under 60 seconds, with annotations on emphasis points, delivery tips, suggested follow-up questions to prepare for, and a one-sentence differentiator statement.

## Examples

### Example 1: B2B SaaS Startup Pitch
**Prompt:** "Create an elevator pitch for our project management tool designed for remote engineering teams."
The skill would craft three versions: Customer pitch leading with the problem of remote coordination overhead and closing with a trial invitation. Investor pitch leading with market size and traction metrics, emphasizing growth rate and unit economics. Networking pitch using a casual, relatable tone about the frustrations of remote work. Each version would be under 60 seconds with delivery notes on pace, emphasis, and where to pause for engagement.

## Advanced Techniques
- **The "so what" chain** — After each sentence in your pitch, ask "so what?" from the listener's perspective. If you cannot answer it, that sentence is not earning its place in the 60 seconds.
- **Analogies for complex products** — "We are like Uber but for enterprise data integration" instantly communicates a complex concept by borrowing understanding from a familiar brand. Use analogies sparingly and precisely.
- **The specificity principle** — Specific details are more compelling than general claims. "We helped Acme Corp reduce onboarding time from 3 weeks to 2 days" beats "We speed up onboarding significantly."
- **Two-sentence email version** — Distill the pitch into exactly two sentences that work in a cold email subject line and opening. This forces maximum compression and creates a versatile written version.

## Common Mistakes
- Stuffing too many features into a short pitch, which overwhelms the listener and makes the product sound complicated rather than compelling
- Using buzzwords like "synergy" or "disruptive" without substance, which signals that the pitcher cannot articulate actual value
- Delivering the pitch in a monotone rehearsed voice, which creates the impression that the speaker is bored by their own product
- Focusing on what the product does instead of what the customer gets, which is the difference between a feature list and a value proposition
- Making the pitch too long, losing the listener's attention and missing the window for the hook that creates further conversation
` },
];
