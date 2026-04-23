export const COMMUNICATION_SKILLS = [
  { id: 'presentation-creation', name: 'Presentation Creation', category: 'communication', description: 'Build compelling presentations with clear narrative arcs, persuasive visuals, and audience-appropriate messaging.', tags: ['presentations', 'storytelling', 'visuals', 'persuasion'], downloads: 7230, badge: 'popular', date: '2026-01-08', content: `---
name: Presentation Creation
trigger: When asked to create, structure, or improve a presentation
version: 1.0.0
---

# Presentation Creation

## Purpose
Craft presentations that inform, persuade, and inspire action by combining a strong narrative arc with clear visuals. Every slide should earn its place by advancing the core argument.

## Core Rules

1. **Start with one core message.** Distill the entire presentation into a single sentence before building any slides — every slide must trace back to this thesis.
2. **Follow the Situation-Complication-Resolution arc.** Open with the current state, introduce the tension or problem, then present your solution with evidence.
3. **One idea per slide.** Each slide should have a single takeaway stated in the title. If you need a second idea, create a second slide.
4. **Use the 10-20-30 guideline.** Aim for no more than 10 key slides, 20 minutes of talk time, and 30-point minimum font size for readability.
5. **End with a clear call to action.** The final slide should tell the audience exactly what you want them to do next, with a timeline if applicable.

## Output Format
Slide-by-slide outline with title, key message, speaker notes, and suggested visual for each slide.

## Things to Avoid
- Walls of text on slides (use speaker notes instead)
- Decorative graphics that don't reinforce the message
- Starting with an agenda slide instead of a hook
` },
  { id: 'slide-deck-design', name: 'Slide Deck Design', category: 'communication', description: 'Design visually clean and professional slide decks with consistent layouts, typography, and data visualization.', tags: ['slides', 'design', 'layout', 'data-viz'], downloads: 5120, badge: '', date: '2026-01-12', content: `---
name: Slide Deck Design
trigger: When asked to design or improve the visual layout of slides
version: 1.0.0
---

# Slide Deck Design

## Purpose
Create visually cohesive slide decks that amplify the message through layout, typography, and color. Good design reduces cognitive load and keeps the audience focused on what matters.

## Core Rules

1. **Establish a visual grid.** Use consistent margins, alignment, and spacing across all slides — anchor content to a 12-column grid for professional alignment.
2. **Limit your palette.** Choose one primary color, one accent color, and neutral grays. Apply accent color only to the elements you want the audience to notice first.
3. **Use typography hierarchy.** Slide titles in 28-36pt bold, body text in 18-24pt regular, annotations in 14-16pt light. Never use more than two font families.
4. **Visualize data appropriately.** Bar charts for comparisons, line charts for trends, pie charts only for 2-3 segment breakdowns. Label directly on the chart, not in a separate legend.
5. **Create visual breathing room.** White space is a design element — at least 30% of each slide should be empty to prevent the cluttered look.

## Output Format
Design specifications per slide: layout type, color codes, font sizes, image placement, and data viz recommendations.

## Things to Avoid
- Clip art or low-resolution stock photos
- More than six bullet points per slide
- Inconsistent slide transitions or animations
` },
  { id: 'executive-summary', name: 'Executive Summary', category: 'communication', description: 'Write concise executive summaries that give leaders the context, key findings, and recommended actions in under two pages.', tags: ['executive', 'summary', 'leadership', 'decision-making'], downloads: 8140, badge: 'popular', date: '2026-01-05', content: `---
name: Executive Summary
trigger: When asked to write an executive summary or brief for leadership
version: 1.0.0
---

# Executive Summary

## Purpose
Produce executive summaries that enable fast, informed decision-making by distilling complex topics into their essential components. Leaders should be able to act on the summary without reading the full document.

## Core Rules

1. **Lead with the recommendation.** State your bottom-line recommendation in the first paragraph — executives read top-down and may stop after paragraph one.
2. **Provide context in two sentences.** Briefly state the situation and why it matters now, without repeating background the reader already knows.
3. **Structure findings as numbered insights.** Present 3-5 key findings, each with a bolded headline sentence followed by one supporting detail.
4. **Quantify impact.** Every recommendation should include a projected outcome with numbers — revenue impact, time saved, risk reduced.
5. **Close with next steps and owners.** List 2-3 concrete actions, who is responsible, and the deadline for each.

## Output Format
One to two page document: recommendation paragraph, context, numbered findings, impact analysis, and next steps table.

## Things to Avoid
- Burying the recommendation at the end
- Including technical jargon without brief definitions
- Presenting findings without clear so-what implications
` },
  { id: 'board-meeting-prep', name: 'Board Meeting Prep', category: 'communication', description: 'Prepare comprehensive board meeting materials including agendas, pre-reads, financial summaries, and discussion guides.', tags: ['board', 'governance', 'meetings', 'leadership'], downloads: 3890, badge: '', date: '2026-02-10', content: `---
name: Board Meeting Prep
trigger: When asked to prepare materials for a board meeting
version: 1.0.0
---

# Board Meeting Prep

## Purpose
Prepare thorough board meeting packages that respect directors' time and enable strategic governance. Well-prepared materials build board confidence and lead to productive discussions.

## Core Rules

1. **Send the pre-read package 5-7 days early.** Include the agenda, financial summary, CEO update, and any decision-requiring documents so board members arrive prepared.
2. **Structure the agenda by decision type.** Group items into consent items (approve quickly), discussion items (debate needed), and information items (FYI). Assign time blocks.
3. **Prepare a financial dashboard.** Include revenue vs plan, cash runway, burn rate, key metrics vs prior quarter, and a one-paragraph CFO narrative explaining variances.
4. **Draft discussion guides for strategic topics.** Frame each topic with context, options with pros/cons, management recommendation, and specific questions for the board.
5. **Include a consent agenda package.** Bundle routine approvals (minutes, committee reports) into a single motion to maximize time for strategic discussion.

## Output Format
Board package with agenda (timed), financial dashboard, CEO letter, strategic discussion guides, and consent agenda bundle.

## Things to Avoid
- Surprising board members with new information during the meeting
- Overly detailed operational updates that belong in committee meetings
- Agendas without clear time allocations
` },
  { id: 'all-hands-agenda', name: 'All-Hands Meeting Agenda', category: 'communication', description: 'Design engaging all-hands meeting agendas that inform, align, and energize the entire organization.', tags: ['all-hands', 'company-meeting', 'alignment', 'culture'], downloads: 4670, badge: '', date: '2026-01-18', content: `---
name: All-Hands Meeting Agenda
trigger: When asked to plan or structure an all-hands or company-wide meeting
version: 1.0.0
---

# All-Hands Meeting Agenda

## Purpose
Plan all-hands meetings that keep the whole company informed, aligned on goals, and motivated. A great all-hands balances transparency with inspiration and leaves time for genuine employee interaction.

## Core Rules

1. **Open with wins and recognition.** Start with 3-5 minutes celebrating recent achievements and shout-outs — this sets a positive, energizing tone.
2. **Deliver the strategic update in under 10 minutes.** Cover company metrics, progress against OKRs, and 1-2 strategic priorities. Use dashboards, not paragraphs.
3. **Feature a team spotlight.** Rotate one team per meeting to present their work for 5-7 minutes — this builds cross-functional awareness and recognition.
4. **Reserve 15-20 minutes for live Q&A.** Collect questions anonymously beforehand and take live questions. Leaders should answer candidly, even if the answer is uncertain.
5. **Close with a forward-looking message.** End with what is ahead in the next quarter and a specific call to action or rallying theme.

## Output Format
Timed agenda with segments, speaker assignments, and talking points for each section.

## Things to Avoid
- Running over the scheduled time
- Making it a one-way broadcast with no interaction
- Avoiding difficult topics that employees are already discussing
` },
  { id: 'one-on-one-templates', name: 'One-on-One Meeting Templates', category: 'communication', description: 'Structure productive one-on-one meetings with templates for career growth, performance check-ins, and skip-levels.', tags: ['1-on-1', 'management', 'coaching', 'career'], downloads: 6510, badge: 'popular', date: '2026-01-22', content: `---
name: One-on-One Meeting Templates
trigger: When asked to create or improve one-on-one meeting structures
version: 1.0.0
---

# One-on-One Meeting Templates

## Purpose
Provide structured templates for one-on-one meetings that drive career development, build trust, and surface issues early. Consistent one-on-ones are the most impactful management practice.

## Core Rules

1. **Let the report set the agenda.** Share a shared doc where the direct report adds topics first. The manager adds topics second. This signals that the meeting is for them.
2. **Rotate between four meeting types.** Weekly tactical (blockers and priorities), monthly growth (career and skills), quarterly review (performance trends), and ad-hoc (urgent issues).
3. **Ask open-ended questions.** Use prompts like "What is the biggest obstacle you are facing?" and "What would you do differently if you were in my role?" to surface real issues.
4. **Document action items with owners.** End every one-on-one with 1-3 action items, each assigned to a person with a due date. Review them at the start of the next meeting.
5. **Track themes over time.** After each meeting, note recurring topics. Patterns across months reveal systemic issues worth addressing at a team or org level.

## Output Format
Template document with sections for agenda items, discussion notes, action items, and a quarterly career development section.

## Things to Avoid
- Using one-on-ones purely for status updates (use standups for that)
- Canceling one-on-ones frequently (signals low priority)
- Dominating the conversation as the manager
` },
  { id: 'standup-facilitation', name: 'Standup Facilitation', category: 'communication', description: 'Run efficient daily standups that surface blockers quickly without becoming status report meetings.', tags: ['standup', 'agile', 'daily-sync', 'facilitation'], downloads: 4230, badge: '', date: '2026-02-05', content: `---
name: Standup Facilitation
trigger: When asked to improve or structure daily standup meetings
version: 1.0.0
---

# Standup Facilitation

## Purpose
Facilitate standups that are brief, blocker-focused, and genuinely useful for coordination. A good standup takes 10-15 minutes and leaves the team more aligned than before.

## Core Rules

1. **Walk the board, not the people.** Instead of going person-by-person, walk through the work items on the board from right to left (closest to done first) to focus on flow.
2. **Timebox to 15 minutes maximum.** If a topic needs more than 30 seconds of discussion, park it in an after-standup breakout with only the relevant people.
3. **Focus on blockers and handoffs.** The most valuable output of standup is identifying what is stuck and who needs to coordinate. Celebrate completions, then move to blockers.
4. **Rotate the facilitator.** Change who runs standup weekly so everyone practices facilitation and no single person becomes a bottleneck.
5. **Use async standups for distributed teams.** If the team spans more than 4 time zones, switch to an async format posted by 10am local time with a sync meeting twice weekly.

## Output Format
Standup format guide with board-walk structure, parking lot template, and async standup message template.

## Things to Avoid
- Letting standup become a status report to the manager
- Going over 15 minutes regularly
- Discussing solutions during standup instead of after
` },
  { id: 'retrospective-facilitation', name: 'Retrospective Facilitation', category: 'communication', description: 'Facilitate team retrospectives that generate honest feedback and concrete improvement actions.', tags: ['retrospective', 'agile', 'continuous-improvement', 'facilitation'], downloads: 5340, badge: '', date: '2026-01-28', content: `---
name: Retrospective Facilitation
trigger: When asked to plan or facilitate a sprint retrospective
version: 1.0.0
---

# Retrospective Facilitation

## Purpose
Run retrospectives that surface honest feedback and produce actionable improvements. The retro is the team's primary mechanism for continuous improvement and must feel psychologically safe.

## Core Rules

1. **Vary the format.** Rotate between Start/Stop/Continue, 4Ls (Liked/Learned/Lacked/Longed for), Sailboat (wind/anchors), and timeline exercises to prevent retro fatigue.
2. **Use silent brainstorming first.** Give everyone 5 minutes to write individually before any discussion. This prevents anchoring and ensures introverted voices are heard.
3. **Dot-vote to prioritize.** After grouping similar items, give each person 3 votes. Discuss only the top 2-3 themes to keep the meeting focused.
4. **Produce exactly 1-3 action items.** Each action must have a single owner and a specific deadline. More than 3 actions means none will get done.
5. **Review last retro's actions first.** Start every retrospective by checking whether previous improvement actions were completed. This builds accountability.

## Output Format
Retro plan with format description, materials needed, timed facilitation guide, and action item template.

## Things to Avoid
- Allowing blame or personal attacks during discussion
- Generating action items with no owner
- Skipping the retro because the team is busy
` },
  { id: 'workshop-design', name: 'Workshop Design', category: 'communication', description: 'Design interactive workshops with clear learning objectives, engaging activities, and structured facilitation guides.', tags: ['workshop', 'facilitation', 'training', 'interactive'], downloads: 3980, badge: '', date: '2026-02-14', content: `---
name: Workshop Design
trigger: When asked to design or plan a workshop
version: 1.0.0
---

# Workshop Design

## Purpose
Design workshops that produce tangible outcomes through structured collaboration. A well-designed workshop replaces weeks of meetings by getting the right people in a room with the right process.

## Core Rules

1. **Define the artifact.** Start with what the group will produce by the end — a prioritized list, a prototype, a decision, a plan. Work backward from that output to design activities.
2. **Alternate between divergent and convergent phases.** Brainstorm broadly (diverge), then synthesize and decide (converge). Each 90-minute block should include at least one cycle.
3. **Design for energy management.** Place creative activities in the morning, decision-making after lunch, and reflection at the end. Include a 10-minute break every 75 minutes.
4. **Prepare a detailed facilitation guide.** Write minute-by-minute instructions so any skilled facilitator can run the workshop. Include setup instructions, materials list, and contingency plans.
5. **Include pre-work and follow-up.** Send participants reading or reflection questions 3 days before. Send a summary with photos of outputs and action items within 24 hours after.

## Output Format
Workshop plan document with objectives, participant list, timed activity guide, materials checklist, pre-work instructions, and follow-up template.

## Things to Avoid
- Scheduling workshops longer than 4 hours without substantial breaks
- Mixing too many objectives into one workshop
- Failing to send pre-work, leaving participants unprepared
` },
  { id: 'brainstorming-facilitation', name: 'Brainstorming Facilitation', category: 'communication', description: 'Facilitate brainstorming sessions that generate diverse, creative ideas using proven ideation frameworks.', tags: ['brainstorming', 'ideation', 'creativity', 'facilitation'], downloads: 4450, badge: '', date: '2026-02-18', content: `---
name: Brainstorming Facilitation
trigger: When asked to lead or structure a brainstorming session
version: 1.0.0
---

# Brainstorming Facilitation

## Purpose
Facilitate brainstorming sessions that produce a high volume of diverse ideas by creating psychological safety and using structured ideation techniques. Quantity leads to quality.

## Core Rules

1. **Separate ideation from evaluation.** Strictly enforce a no-judgment phase during brainstorming. Evaluation happens only after all ideas are captured.
2. **Use structured techniques.** Apply SCAMPER (Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Reverse), Worst Possible Idea, or Brainwriting 6-3-5 to push beyond obvious solutions.
3. **Set a quantity target.** Aim for 50-100 raw ideas in a 30-minute session. High quantity creates permission to be wild and often yields the most innovative ideas.
4. **Build on others' ideas.** Encourage "Yes, and..." responses. Use round-robin or brainwriting so every participant contributes equally.
5. **Cluster and prioritize to close.** Group related ideas into themes, then use impact-effort matrix scoring to identify the top 5 ideas worth exploring further.

## Output Format
Session plan with warm-up activity, ideation technique instructions, clustering method, and prioritization framework.

## Things to Avoid
- Letting the highest-paid person dominate the session
- Critiquing ideas during the divergent phase
- Ending without clear next steps for top ideas
` },
  { id: 'stakeholder-updates', name: 'Stakeholder Updates', category: 'communication', description: 'Write clear stakeholder updates that communicate project status, risks, and decisions needed across organizational levels.', tags: ['stakeholders', 'status', 'communication', 'project-mgmt'], downloads: 5870, badge: 'popular', date: '2026-01-10', content: `---
name: Stakeholder Updates
trigger: When asked to write a stakeholder update or status communication
version: 1.0.0
---

# Stakeholder Updates

## Purpose
Write stakeholder updates that keep everyone informed at the right level of detail and proactively surface risks and decisions. Good stakeholder communication prevents surprises and builds trust.

## Core Rules

1. **Tailor depth to the audience.** Executives get a 3-line summary with RAG status. Working teams get detailed progress. Adjust technical depth and length accordingly.
2. **Use the RAG framework.** Green (on track), Amber (at risk with mitigation plan), Red (off track, needs help). Lead with the RAG status so readers know the situation instantly.
3. **Highlight decisions needed.** If you need a stakeholder to decide something, put it at the top in bold with a deadline. Do not bury asks in a wall of text.
4. **Report risks with mitigations.** Never report a risk without a mitigation plan. Format as: Risk description, likelihood (H/M/L), impact (H/M/L), mitigation action, owner.
5. **Include metrics and milestones.** Show progress with numbers — percent complete, velocity, burndown chart link, or milestone dates compared to plan.

## Output Format
Structured update with RAG summary, decisions needed, key metrics, risks table, and next period outlook.

## Things to Avoid
- Sending updates with only good news and hiding problems
- Writing updates so long that nobody reads them
- Using different formats each time, making comparison difficult
` },
  { id: 'status-reports', name: 'Status Reports', category: 'communication', description: 'Create structured weekly and monthly status reports with consistent formatting and actionable insights.', tags: ['status', 'reporting', 'weekly', 'tracking'], downloads: 4920, badge: '', date: '2026-01-25', content: `---
name: Status Reports
trigger: When asked to write or template a status report
version: 1.0.0
---

# Status Reports

## Purpose
Produce status reports that are scannable, consistent, and useful for tracking progress over time. A good status report takes 5 minutes to write and 2 minutes to read.

## Core Rules

1. **Use a consistent template.** Every report should have the same sections in the same order: summary, accomplishments, upcoming, blockers, metrics. Consistency enables quick scanning.
2. **Lead with a one-sentence summary.** State the overall project health and most important development in the first line. Many readers will only read this.
3. **List accomplishments as completions, not activities.** Write "Shipped v2.1 with new billing module" not "Worked on billing." Focus on outcomes, not effort.
4. **Separate blockers from risks.** Blockers are stopping work now. Risks might stop work later. Both need visibility but require different responses.
5. **Include a rolling 4-week view.** Show what was planned vs delivered for the past 4 weeks to give readers a sense of velocity and reliability.

## Output Format
Templated report with header (project, date, author, RAG), summary, accomplishments list, upcoming list, blockers, risks, and metrics section.

## Things to Avoid
- Writing essay-style paragraphs instead of scannable bullet points
- Reporting only what happened without flagging what is at risk
- Changing the report format frequently
` },
  { id: 'project-kickoff-docs', name: 'Project Kickoff Documents', category: 'communication', description: 'Create project kickoff documents that align the team on scope, goals, roles, timelines, and success criteria.', tags: ['kickoff', 'project', 'alignment', 'planning'], downloads: 5560, badge: '', date: '2026-02-02', content: `---
name: Project Kickoff Documents
trigger: When asked to create a project kickoff document or plan a kickoff meeting
version: 1.0.0
---

# Project Kickoff Documents

## Purpose
Produce kickoff documents that get the entire team aligned from day one on what they are building, why it matters, and how they will work together. A strong kickoff prevents costly misalignment downstream.

## Core Rules

1. **State the problem before the solution.** Open with the customer or business problem in concrete terms. Include data on the pain point. Then introduce the proposed solution.
2. **Define success criteria upfront.** List 3-5 measurable outcomes that will tell the team whether the project succeeded. Use the SMART framework for each criterion.
3. **Document roles and responsibilities.** Use a RACI matrix or simple role table so every team member knows exactly what they own and who makes final decisions.
4. **Include a milestone timeline.** Break the project into 3-6 milestones with dates, deliverables, and dependencies. Show the critical path clearly.
5. **Establish communication norms.** Define where updates happen (Slack channel, email, wiki), how often, and the escalation path for blockers.

## Output Format
Kickoff document with problem statement, goals, success criteria, scope (in/out), RACI, milestone timeline, risks, and communication plan.

## Things to Avoid
- Skipping the out-of-scope section, which leads to scope creep
- Assigning multiple owners to a single deliverable
- Launching without stakeholder sign-off on success criteria
` },
  { id: 'project-postmortem', name: 'Project Postmortem', category: 'communication', description: 'Conduct blameless project postmortems that capture learnings and generate systemic improvements.', tags: ['postmortem', 'retrospective', 'learning', 'incident'], downloads: 4780, badge: '', date: '2026-02-08', content: `---
name: Project Postmortem
trigger: When asked to write a postmortem or after-action review
version: 1.0.0
---

# Project Postmortem

## Purpose
Write blameless postmortems that transform failures into organizational learning. A great postmortem identifies systemic causes and produces changes that prevent recurrence.

## Core Rules

1. **Enforce blameless culture.** Focus on systems, processes, and information gaps — never on individuals. Use phrases like "the monitoring system did not alert" rather than "the engineer failed to check."
2. **Build a detailed timeline.** Reconstruct what happened minute-by-minute with timestamps, actions taken, and information available at each decision point. Include what people believed to be true at the time.
3. **Use the 5 Whys technique.** For each contributing factor, ask why at least 5 times to get to root causes. Surface causes are rarely the real problem.
4. **Categorize contributing factors.** Group into process gaps, tooling deficiencies, knowledge gaps, communication failures, and external factors. This reveals patterns across postmortems.
5. **Assign remediation items with deadlines.** Every root cause needs a concrete action item, an owner, and a due date. Track these in a shared system and review monthly.

## Output Format
Postmortem document with executive summary, timeline, impact assessment, root cause analysis, contributing factors, action items table, and lessons learned.

## Things to Avoid
- Writing the postmortem months after the event when memories have faded
- Identifying root causes but not assigning remediation actions
- Blaming individuals instead of examining systemic factors
` },
  { id: 'cross-team-communication', name: 'Cross-Team Communication', category: 'communication', description: 'Establish effective cross-team communication patterns for dependencies, shared goals, and collaborative projects.', tags: ['cross-functional', 'collaboration', 'coordination', 'teams'], downloads: 3650, badge: '', date: '2026-03-01', content: `---
name: Cross-Team Communication
trigger: When asked to improve cross-team coordination or communication
version: 1.0.0
---

# Cross-Team Communication

## Purpose
Build communication patterns that enable teams to collaborate effectively across organizational boundaries. Cross-team friction is usually a communication problem, not a people problem.

## Core Rules

1. **Establish interface agreements.** Define how teams interact: API contracts, shared Slack channels, weekly sync meetings, and escalation paths. Write these down in a shared wiki.
2. **Appoint liaison roles.** Each team in a cross-functional project should designate one person as the communication bridge. This person attends the other team's standup weekly.
3. **Use shared dashboards for visibility.** Create a single source of truth for cross-team project status. Avoid relying on email chains that only some people are on.
4. **Document decisions in a shared log.** When cross-team decisions are made verbally, write them down within 24 hours with context, alternatives considered, and rationale.
5. **Schedule regular cross-team retros.** Monthly, bring both teams together to discuss what is working, what is not, and what to change in the collaboration process.

## Output Format
Cross-team communication plan with channels, cadences, liaison assignments, decision log template, and escalation matrix.

## Things to Avoid
- Relying solely on managers to relay information between teams
- Making assumptions about the other team's priorities or constraints
- Duplicating communication across too many channels
` },
  { id: 'remote-communication', name: 'Remote Communication', category: 'communication', description: 'Design remote-first communication practices that keep distributed teams aligned, connected, and productive.', tags: ['remote', 'distributed', 'async', 'virtual'], downloads: 5990, badge: 'popular', date: '2026-01-15', content: `---
name: Remote Communication
trigger: When asked to improve remote or distributed team communication
version: 1.0.0
---

# Remote Communication

## Purpose
Build communication systems for distributed teams that replicate the best of in-office collaboration while leveraging the unique advantages of remote work. Default to async, escalate to sync.

## Core Rules

1. **Write things down by default.** Every decision, plan, and discussion outcome should be documented in a searchable, linkable location. Remote teams cannot rely on hallway conversations.
2. **Define communication tiers.** Tier 1 (async, respond within 24h): Slack, email, wiki edits. Tier 2 (near-sync, respond within 2h): DMs, @mentions. Tier 3 (sync, immediate): video calls, only for urgent or complex topics.
3. **Overlap hours policy.** Establish 3-4 hours of shared availability per day across time zones. Schedule all sync meetings within this window.
4. **Record and summarize all meetings.** Every sync meeting should produce a written summary with decisions and action items posted to the team channel within 1 hour.
5. **Create virtual watercooler spaces.** Designate channels for non-work chat, schedule optional social calls, and start meetings with 5 minutes of casual conversation to maintain team bonds.

## Output Format
Remote communication playbook with tier definitions, tool assignments, overlap hours schedule, meeting summary template, and social connection practices.

## Things to Avoid
- Scheduling meetings that could be an async document
- Assuming all team members are available simultaneously
- Neglecting social connection in favor of pure efficiency
` },
  { id: 'async-communication-guidelines', name: 'Async Communication Guidelines', category: 'communication', description: 'Create async-first communication guidelines that reduce meeting load while keeping teams informed and unblocked.', tags: ['async', 'guidelines', 'productivity', 'remote'], downloads: 4870, badge: '', date: '2026-02-20', content: `---
name: Async Communication Guidelines
trigger: When asked to create async communication standards or reduce meeting culture
version: 1.0.0
---

# Async Communication Guidelines

## Purpose
Establish async-first communication practices that free people for deep work while ensuring nothing falls through the cracks. Good async communication means fewer meetings, faster decisions, and better documentation.

## Core Rules

1. **Write for a future reader.** Every async message should include full context — do not assume the reader was in a previous conversation. Link to relevant docs, include screenshots, and explain why this matters now.
2. **Use structured formats.** Replace paragraphs with headers, bullet points, and clearly labeled sections: Context, Proposal, Options, Ask. Make it scannable.
3. **Set explicit response expectations.** State when you need a response by and who specifically needs to respond. "FYI" and "Need decision by Friday" are very different messages.
4. **Define escalation triggers.** If no response within 24 hours on a blocking issue, DM the person. If no response within 48 hours, loop in their manager. Document this policy.
5. **Use async video for nuance.** When tone matters or the topic is complex, record a 3-5 minute Loom video instead of writing a lengthy doc. It conveys emotion and saves writing time.

## Output Format
Async communication policy document with message templates, response time SLAs, escalation ladder, and tool usage guidelines.

## Things to Avoid
- Sending urgent requests via async channels
- Writing messages without clear action items or owners
- Expecting instant responses on async platforms
` },
  { id: 'slack-channel-management', name: 'Slack Channel Management', category: 'communication', description: 'Organize Slack channels with clear naming conventions, purposes, and lifecycle management to reduce noise.', tags: ['slack', 'channels', 'organization', 'messaging'], downloads: 3470, badge: '', date: '2026-03-05', content: `---
name: Slack Channel Management
trigger: When asked to organize or improve Slack workspace structure
version: 1.0.0
---

# Slack Channel Management

## Purpose
Design a Slack channel structure that reduces noise, improves discoverability, and ensures messages reach the right audience. A well-organized Slack workspace is the backbone of modern team communication.

## Core Rules

1. **Use a consistent naming convention.** Prefix channels by type: team- (team channels), proj- (projects), help- (support), announce- (broadcasts), social- (fun). Include a description for every channel.
2. **Set channel purposes and bookmarks.** Every channel should have a purpose statement, pinned onboarding message, and bookmarked links to relevant docs or dashboards.
3. **Archive aggressively.** Review channels quarterly. If a channel has had no messages in 30 days and is project-based, archive it. This keeps the workspace lean and searchable.
4. **Establish posting norms.** Use threads for discussions, reactions for acknowledgment, @channel sparingly (3x/week max), and @here only during working hours.
5. **Create a channel directory.** Maintain a pinned message or wiki page listing all active channels with their purpose, audience, and key contacts. Update it monthly.

## Output Format
Channel naming convention document, channel directory template, posting norms guide, and quarterly audit checklist.

## Things to Avoid
- Creating overlapping channels with unclear boundaries
- Using DMs for decisions that should be visible to the team
- Letting channels proliferate without a review process
` },
  { id: 'internal-wiki-management', name: 'Internal Wiki Management', category: 'communication', description: 'Build and maintain an internal wiki that serves as the single source of truth for organizational knowledge.', tags: ['wiki', 'knowledge-base', 'documentation', 'confluence'], downloads: 4120, badge: '', date: '2026-02-25', content: `---
name: Internal Wiki Management
trigger: When asked to structure or improve an internal wiki or knowledge base
version: 1.0.0
---

# Internal Wiki Management

## Purpose
Create a wiki structure that makes organizational knowledge findable, reliable, and maintained. A well-run wiki reduces repetitive questions by 60% and accelerates onboarding significantly.

## Core Rules

1. **Design a clear information architecture.** Organize by team, then by topic within each team: processes, how-tos, decisions, references. Use a consistent template for each page type.
2. **Assign page owners.** Every wiki page must have a named owner who is responsible for keeping it current. Display the owner and last-reviewed date prominently at the top.
3. **Implement a review cadence.** Pages should be reviewed quarterly for accuracy. Use automated reminders. Pages not reviewed in 6 months get a staleness warning banner.
4. **Use templates for consistency.** Create templates for common page types: runbooks, meeting notes, process docs, decision records. Templates ensure completeness and make pages scannable.
5. **Make search the primary navigation.** Optimize page titles and first paragraphs for search. Use consistent terminology. Add keyword tags to every page.

## Output Format
Wiki structure proposal with information architecture diagram, page templates, ownership model, review cadence, and governance process.

## Things to Avoid
- Creating pages without context on when and how to use them
- Allowing duplicate pages on the same topic
- Relying on deep folder hierarchies instead of search and tags
` },
  { id: 'documentation-strategy', name: 'Documentation Strategy', category: 'communication', description: 'Develop a comprehensive documentation strategy that ensures the right docs exist, stay current, and are findable.', tags: ['documentation', 'strategy', 'knowledge', 'governance'], downloads: 3780, badge: '', date: '2026-03-10', content: `---
name: Documentation Strategy
trigger: When asked to create a documentation strategy or improve documentation practices
version: 1.0.0
---

# Documentation Strategy

## Purpose
Build a documentation strategy that treats docs as a product — designed for specific audiences, maintained on a schedule, and measured for effectiveness. Great documentation scales knowledge across the organization.

## Core Rules

1. **Map documentation to user journeys.** Identify who reads your docs and when. New hires need onboarding guides, engineers need API references, managers need process docs. Design for each persona.
2. **Define the documentation taxonomy.** Categorize docs into tutorials (learning-oriented), how-to guides (task-oriented), reference (information-oriented), and explanation (understanding-oriented) per the Diataxis framework.
3. **Establish freshness standards.** Classify docs by volatility: stable (review annually), active (review quarterly), volatile (review monthly). Automate staleness alerts.
4. **Measure documentation effectiveness.** Track page views, search-to-click ratio, support ticket deflection, and direct user feedback. Use data to prioritize documentation work.
5. **Create a contribution workflow.** Define how anyone can propose, write, review, and publish docs. Include style guide, review checklist, and approval process.

## Output Format
Documentation strategy document with audience personas, taxonomy, freshness policy, metrics dashboard spec, and contribution workflow.

## Things to Avoid
- Writing documentation without knowing who will read it
- Creating docs that nobody maintains after initial publication
- Treating all documentation as equally important
` },
  { id: 'technical-rfc', name: 'Technical RFC Writing', category: 'communication', description: 'Write technical RFCs that clearly propose solutions, evaluate alternatives, and drive consensus on architectural decisions.', tags: ['rfc', 'technical', 'architecture', 'proposal'], downloads: 6780, badge: 'popular', date: '2026-01-08', content: `---
name: Technical RFC Writing
trigger: When asked to write a technical RFC or design proposal
version: 1.0.0
---

# Technical RFC Writing

## Purpose
Write RFCs that communicate technical proposals clearly, evaluate alternatives rigorously, and enable efficient decision-making. A good RFC replaces dozens of meetings with one focused document.

## Core Rules

1. **State the problem with data.** Open with the specific problem, who it affects, and quantified impact. Include links to bug reports, performance graphs, or user complaints.
2. **Propose a solution with specifics.** Describe the proposed approach with enough detail that an engineer could start implementing. Include diagrams, API sketches, and data models.
3. **Evaluate at least 3 alternatives.** For each alternative, describe the approach, its pros, its cons, and why it was not selected. This shows the author has thought broadly.
4. **Address operational concerns.** Include sections on migration plan, rollback strategy, monitoring, performance impact, and security implications. Reviewers always ask about these.
5. **Set a decision deadline.** State when comments are due and how the decision will be made (author decides, tech lead decides, committee votes). Open-ended reviews never converge.

## Output Format
RFC document with sections: Summary, Problem Statement, Proposed Solution, Alternatives Considered, Migration Plan, Operational Concerns, Open Questions, and Decision Timeline.

## Things to Avoid
- Writing an RFC after the decision has already been made
- Proposing a solution without exploring alternatives
- Leaving the RFC open indefinitely without reaching a decision
` },
  { id: 'architecture-decision-records', name: 'Architecture Decision Records', category: 'communication', description: 'Document architecture decisions using ADRs to create an auditable trail of technical choices and their rationale.', tags: ['adr', 'architecture', 'decisions', 'documentation'], downloads: 4350, badge: '', date: '2026-02-12', content: `---
name: Architecture Decision Records
trigger: When asked to create an ADR or document an architecture decision
version: 1.0.0
---

# Architecture Decision Records

## Purpose
Create ADRs that capture the why behind technical decisions so future team members can understand context, constraints, and trade-offs. ADRs prevent re-debating settled decisions and preserve institutional knowledge.

## Core Rules

1. **Use the standard ADR format.** Title (ADR-NNN: Decision Title), Status (Proposed/Accepted/Deprecated/Superseded), Context, Decision, Consequences, Date.
2. **Write context richly.** Describe the forces at play: business constraints, technical constraints, team skills, timeline pressure, existing systems. Future readers need to understand the situation.
3. **State the decision in one sentence.** "We will use PostgreSQL as our primary datastore" — clear, unambiguous, and concrete.
4. **Document both positive and negative consequences.** Every decision has trade-offs. Being explicit about downsides shows the team understood them and accepted them deliberately.
5. **Link ADRs together.** When one ADR supersedes another, update the old ADR's status and link to the new one. Create a chronological index of all ADRs.

## Output Format
ADR template with numbered title, status badge, context section, decision statement, consequences list, and links to related ADRs.

## Things to Avoid
- Writing ADRs so briefly that future readers cannot understand the reasoning
- Failing to update ADR status when decisions are reversed
- Documenting only the decision without the alternatives that were rejected
` },
  { id: 'change-management-comms', name: 'Change Management Communications', category: 'communication', description: 'Plan and execute communication strategies for organizational changes that build understanding and reduce resistance.', tags: ['change-management', 'organizational', 'transformation', 'leadership'], downloads: 3920, badge: '', date: '2026-03-15', content: `---
name: Change Management Communications
trigger: When asked to communicate an organizational change or create a change communication plan
version: 1.0.0
---

# Change Management Communications

## Purpose
Design communication plans that guide people through organizational changes with clarity and empathy. Resistance to change is usually resistance to uncertainty — good communication is the antidote.

## Core Rules

1. **Communicate the why before the what.** Explain the business context, the problem being solved, and what happens if the organization does not change. People accept change when they understand the reason.
2. **Use the ADKAR sequence.** Plan communications in order: build Awareness (why change), create Desire (what is in it for me), provide Knowledge (how to change), enable Ability (training), and Reinforce (celebrate wins).
3. **Segment your audience.** Managers, individual contributors, and external stakeholders need different messages, levels of detail, and timing. Create separate communication tracks.
4. **Communicate early and often.** Share information as soon as possible, even if incomplete. Say "here is what we know, here is what we do not know yet, and here is when we will share more."
5. **Create feedback channels.** Establish anonymous Q&A, office hours, and a dedicated Slack channel. Monitor sentiment and address concerns within 48 hours.

## Output Format
Change communication plan with audience segmentation, message timeline, channel strategy, FAQ document, and feedback loop design.

## Things to Avoid
- Announcing change via email blast with no follow-up
- Waiting until every detail is finalized before communicating anything
- Using corporate jargon that obscures the human impact
` },
  { id: 'crisis-communication', name: 'Crisis Communication', category: 'communication', description: 'Manage crisis communications with rapid response frameworks, stakeholder messaging, and reputation preservation strategies.', tags: ['crisis', 'emergency', 'reputation', 'response'], downloads: 2980, badge: '', date: '2026-03-20', content: `---
name: Crisis Communication
trigger: When asked to plan or execute crisis communication
version: 1.0.0
---

# Crisis Communication

## Purpose
Execute crisis communications that protect stakeholder trust through transparency, speed, and empathy. How you communicate during a crisis defines your organization's character more than any mission statement.

## Core Rules

1. **Respond within the first hour.** Issue an initial acknowledgment within 60 minutes. State what you know, what you do not know, what you are doing about it, and when the next update will come.
2. **Designate a single spokesperson.** One person speaks to external audiences. All other team members direct inquiries to this person. Inconsistent messaging amplifies crises.
3. **Follow the 3C framework.** Show Concern (we take this seriously), demonstrate Control (here is what we are doing), and maintain Commitment (here is how we will prevent recurrence).
4. **Prepare holding statements in advance.** Have pre-drafted templates for common crisis types: data breach, service outage, PR incident, product safety. Fill in specifics during the event.
5. **Provide regular updates on a fixed cadence.** Update every 2 hours during active crisis, then daily, then weekly. Each update should include what changed since the last one.

## Output Format
Crisis communication playbook with severity levels, response timelines, stakeholder matrix, holding statement templates, and post-crisis review process.

## Things to Avoid
- Going silent during a crisis, which invites speculation
- Minimizing the impact or being defensive
- Making promises you cannot keep about timelines or outcomes
` },
  { id: 'customer-communication', name: 'Customer Communication', category: 'communication', description: 'Write professional customer communications that build trust, manage expectations, and strengthen relationships.', tags: ['customer', 'client', 'relationship', 'support'], downloads: 5430, badge: '', date: '2026-01-20', content: `---
name: Customer Communication
trigger: When asked to write customer-facing communications
version: 1.0.0
---

# Customer Communication

## Purpose
Craft customer communications that build lasting trust through honesty, clarity, and genuine helpfulness. Every customer interaction is an opportunity to strengthen or weaken the relationship.

## Core Rules

1. **Lead with the customer's perspective.** Start every communication with what the customer needs to know or do, not with your internal context. Ask "what would I want to hear right now?"
2. **Be direct about bad news.** State problems clearly in the first paragraph. Do not bury bad news under pleasantries. Follow immediately with what you are doing about it and the timeline.
3. **Use plain language.** Write at an 8th-grade reading level. Avoid jargon, acronyms, and corporate speak. If a 12-year-old cannot understand the core message, rewrite it.
4. **Include a clear next step.** Every customer communication should end with exactly what the customer needs to do next, or explicitly state that no action is required.
5. **Personalize beyond the name.** Reference the customer's specific situation, account history, or previous interactions. Generic mass communications damage relationships.

## Output Format
Communication draft with subject line, key message, context, action items, timeline, and sign-off. Include a revision checklist.

## Things to Avoid
- Using passive voice to avoid accountability ("mistakes were made")
- Sending communications with unresolved placeholders or template variables
- Over-promising on timelines to make the customer feel better
` },
  { id: 'incident-response-emails', name: 'Incident Response Emails', category: 'communication', description: 'Draft incident notification emails that inform affected users about outages, breaches, or service degradation with appropriate urgency.', tags: ['incident', 'outage', 'notification', 'email'], downloads: 3240, badge: '', date: '2026-03-08', content: `---
name: Incident Response Emails
trigger: When asked to write an incident notification or outage communication
version: 1.0.0
---

# Incident Response Emails

## Purpose
Write incident emails that inform affected users quickly, honestly, and completely. Good incident communication maintains trust even when things break.

## Core Rules

1. **Send the first notification within 30 minutes.** State what is happening, who is affected, and that the team is actively investigating. Perfection is the enemy of speed here.
2. **Structure with a clear hierarchy.** Subject line states the issue. First line states impact. Second line states current status. Third line states next update time. Details follow.
3. **Be specific about impact.** Say "users in the EU region cannot log in" not "some users may experience issues." Vague language erodes trust.
4. **Provide regular updates.** Update every 30-60 minutes during active incidents. Each update should include: current status, what has been tried, what is being tried next, and ETA if known.
5. **Send a resolution email with RCA commitment.** When resolved, confirm the fix, state the total duration, apologize for impact, and commit to a root cause analysis within 48-72 hours.

## Output Format
Email templates for each incident phase: initial notification, ongoing updates, resolution, and follow-up RCA summary.

## Things to Avoid
- Using technical jargon in customer-facing incident emails
- Blaming third parties without confirming the root cause
- Failing to follow up after resolution with a post-incident summary
` },
  { id: 'feature-announcement', name: 'Feature Announcement', category: 'communication', description: 'Write compelling feature announcements that drive adoption by connecting new capabilities to customer value.', tags: ['feature', 'announcement', 'product', 'launch'], downloads: 4680, badge: '', date: '2026-02-15', content: `---
name: Feature Announcement
trigger: When asked to write a feature announcement or release communication
version: 1.0.0
---

# Feature Announcement

## Purpose
Write feature announcements that drive adoption by clearly connecting new capabilities to customer problems. A great announcement makes the reader think "I need to try this right now."

## Core Rules

1. **Lead with the benefit, not the feature.** Write "Save 2 hours per week on reporting" not "New Report Builder v2 released." The customer cares about their outcome, not your feature name.
2. **Show, do not just tell.** Include a screenshot, GIF, or short video demonstrating the feature in action. Visual proof of value converts better than any paragraph.
3. **Provide a clear getting-started path.** Within the first 3 sentences of the body, link to where they can try the feature. Remove friction between excitement and action.
4. **Segment announcements by audience.** Power users want technical details. Casual users want the quick win. Admins want to know about settings and permissions. Consider separate versions.
5. **Include social proof if available.** Quote a beta user, share early metrics, or reference the number of customers who requested this. Social proof accelerates adoption.

## Output Format
Announcement with benefit headline, visual asset, getting-started CTA, detailed description, FAQ section, and feedback collection link.

## Things to Avoid
- Announcing features nobody asked for without explaining the rationale
- Burying the call to action at the bottom of a long email
- Announcing features that are not yet fully available or stable
` },
  { id: 'deprecation-notices', name: 'Deprecation Notices', category: 'communication', description: 'Communicate feature or API deprecations with clear timelines, migration paths, and minimal customer disruption.', tags: ['deprecation', 'migration', 'api', 'end-of-life'], downloads: 2760, badge: '', date: '2026-03-22', content: `---
name: Deprecation Notices
trigger: When asked to write a deprecation notice or end-of-life communication
version: 1.0.0
---

# Deprecation Notices

## Purpose
Communicate deprecations in a way that gives customers ample time and clear guidance to migrate. A well-handled deprecation can strengthen trust; a poorly handled one causes churn.

## Core Rules

1. **Give at least 6 months notice.** For major features or APIs, announce deprecation at least 6 months before end-of-life. For minor features, 3 months minimum.
2. **Provide a complete migration guide.** Include step-by-step instructions, code examples for API changes, and a comparison table showing old vs new. Make migration as painless as possible.
3. **Communicate in multiple waves.** Send an initial announcement, a 90-day reminder, a 30-day reminder, and a final 7-day warning. Use email, in-app banners, and docs.
4. **Offer migration support.** Provide a dedicated support channel, migration scripts if applicable, and office hours for complex migrations. Proactive help reduces escalations.
5. **Explain why.** Be transparent about the reason for deprecation: security concerns, maintenance burden, better alternative. Customers accept deprecation when they understand the rationale.

## Output Format
Deprecation communication plan with timeline, multi-wave messaging templates, migration guide outline, FAQ, and support resources.

## Things to Avoid
- Deprecating features without providing a viable alternative
- Giving inadequate notice for widely-used features
- Breaking backward compatibility without any transition period
` },
  { id: 'partner-communication', name: 'Partner Communication', category: 'communication', description: 'Manage partner and alliance communications with professional cadences, joint planning updates, and relationship nurturing.', tags: ['partners', 'alliances', 'relationships', 'business-dev'], downloads: 2540, badge: '', date: '2026-03-12', content: `---
name: Partner Communication
trigger: When asked to write partner communications or manage a partner relationship
version: 1.0.0
---

# Partner Communication

## Purpose
Maintain productive partner relationships through structured, professional communications that build mutual trust and drive joint value creation. Strong partner communication turns agreements into active collaborations.

## Core Rules

1. **Establish a communication cadence.** Weekly operational updates, monthly strategic reviews, and quarterly executive check-ins. Document and share the cadence in the partnership agreement.
2. **Lead with mutual value.** Frame every communication around how both parties benefit. Use "we" language. Show how your requests align with the partner's goals.
3. **Share roadmaps proactively.** Give partners 90-day visibility into your product or business plans that affect them. Surprises damage partnerships faster than bad news delivered early.
4. **Document shared commitments.** After every meeting, send a summary of agreed actions, owners, and deadlines. Both sides should confirm in writing within 24 hours.
5. **Escalate respectfully through proper channels.** When issues arise, start at the working level. If unresolved in one week, escalate to relationship managers. Executive escalation is the last resort.

## Output Format
Partner communication playbook with cadence calendar, meeting agenda templates, commitment tracking template, escalation matrix, and quarterly review format.

## Things to Avoid
- Going silent for weeks and then asking for something urgent
- Sharing confidential information beyond what the partnership agreement permits
- Making commitments without checking with your own team first
` },
  { id: 'vendor-communication', name: 'Vendor Communication', category: 'communication', description: 'Communicate effectively with vendors through RFP responses, contract discussions, performance reviews, and issue resolution.', tags: ['vendor', 'procurement', 'negotiation', 'management'], downloads: 2310, badge: '', date: '2026-04-01', content: `---
name: Vendor Communication
trigger: When asked to write vendor communications or manage vendor relationships
version: 1.0.0
---

# Vendor Communication

## Purpose
Communicate with vendors in a way that builds productive relationships while protecting your organization's interests. Professional vendor communication gets better service, better pricing, and faster issue resolution.

## Core Rules

1. **Be specific in requirements.** When requesting proposals or reporting issues, include exact specifications, acceptance criteria, timelines, and budget constraints. Ambiguity costs both parties time and money.
2. **Document everything in writing.** Follow up verbal agreements with email confirmation. Maintain a log of all commitments, change orders, and issue resolutions.
3. **Provide structured feedback.** Use quarterly business reviews with scorecards covering quality, responsiveness, cost, and innovation. Share the scorecard framework upfront so expectations are clear.
4. **Separate the relationship from the negotiation.** Be firm on business terms while remaining respectful and professional. A good vendor relationship survives tough negotiations.
5. **Escalate with a clear trail.** When issues persist, escalate in writing with a timeline of previous communications and the specific resolution you need by a specific date.

## Output Format
Vendor communication templates for RFP requests, performance reviews, issue escalations, and contract renewal discussions.

## Things to Avoid
- Using aggressive or threatening language in negotiations
- Paying late and then demanding urgency on your requests
- Switching vendors without giving the current vendor a chance to remediate
` },
  { id: 'interview-communication', name: 'Interview Communication', category: 'communication', description: 'Manage candidate communications throughout the hiring process with professionalism, warmth, and timely follow-ups.', tags: ['hiring', 'interviews', 'recruiting', 'candidates'], downloads: 3870, badge: '', date: '2026-02-22', content: `---
name: Interview Communication
trigger: When asked to write hiring-related communications or improve interview processes
version: 1.0.0
---

# Interview Communication

## Purpose
Communicate with candidates in a way that reflects well on your organization and creates a positive experience regardless of outcome. Every candidate interaction shapes your employer brand.

## Core Rules

1. **Respond to every application within 5 business days.** Even if it is an automated acknowledgment, candidates should know their application was received and what to expect next.
2. **Provide clear interview logistics.** Include date, time (with time zone), duration, interviewer names and titles, format (behavioral, technical, case), and preparation tips.
3. **Give feedback within 48 hours of each round.** Quick feedback signals respect. If a decision is pending, communicate the timeline. Never leave candidates in limbo.
4. **Deliver rejections with respect.** Call or email personally for candidates who completed interviews. Thank them, provide brief constructive feedback if possible, and invite them to apply for future roles.
5. **Sell the opportunity throughout.** Every communication should reinforce why this is a great place to work. Share team culture, growth opportunities, and the impact of the role.

## Output Format
Email templates for each interview stage: application acknowledgment, phone screen invitation, on-site logistics, offer extension, and rejection with feedback.

## Things to Avoid
- Ghosting candidates at any stage of the process
- Sending impersonal rejection form letters after on-site interviews
- Asking candidates to follow up on their own application status
` },
  { id: 'offer-letter-writing', name: 'Offer Letter Writing', category: 'communication', description: 'Draft clear, compelling offer letters that communicate total compensation, start details, and next steps with enthusiasm.', tags: ['offer-letter', 'hiring', 'compensation', 'hr'], downloads: 3150, badge: '', date: '2026-03-18', content: `---
name: Offer Letter Writing
trigger: When asked to write an offer letter or improve offer communications
version: 1.0.0
---

# Offer Letter Writing

## Purpose
Write offer letters that are legally sound, clearly communicate the full value of the compensation package, and make the candidate excited to accept. The offer letter is your closing argument in the hiring process.

## Core Rules

1. **Open with enthusiasm.** Start with a personal sentence about why the team is excited to extend this offer. Reference something specific from the interview process.
2. **Present total compensation clearly.** Break down base salary, bonus target, equity (with vesting schedule), sign-on bonus, and benefits value. Use a table format for quick scanning.
3. **Specify all logistics.** Include start date, reporting manager, work location or remote policy, first-week agenda overview, and any pre-start requirements (background check, equipment setup).
4. **State the acceptance deadline.** Give candidates 5-7 business days to decide. Provide the name and contact of the person to reach out to with questions.
5. **Include required legal language.** At-will employment statement, contingencies (background check, work authorization), confidentiality agreement reference, and any non-compete disclosures required by jurisdiction.

## Output Format
Offer letter with personal opening, compensation table, logistics section, legal terms, acceptance deadline, and signature block.

## Things to Avoid
- Burying equity details or making compensation confusing
- Omitting important contingencies that could cause issues later
- Using cold, legal-only language without any warmth or personalization
` },
  { id: 'performance-review-writing', name: 'Performance Review Writing', category: 'communication', description: 'Write balanced, actionable performance reviews with specific examples, growth-oriented feedback, and clear development plans.', tags: ['performance', 'reviews', 'feedback', 'management'], downloads: 5670, badge: 'popular', date: '2026-01-30', content: `---
name: Performance Review Writing
trigger: When asked to write or improve a performance review
version: 1.0.0
---

# Performance Review Writing

## Purpose
Write performance reviews that are fair, specific, and growth-oriented. A good review should contain no surprises, reinforce strengths, address development areas constructively, and motivate continued excellence.

## Core Rules

1. **Use specific examples for every point.** Never write "good communicator" without citing a specific instance. Use the SBI model: Situation, Behavior, Impact for each piece of feedback.
2. **Balance strengths and development areas.** Cover 3-4 strengths with examples and 2-3 development areas with specific suggestions. Avoid the sandwich technique — be direct but kind.
3. **Align feedback to role expectations.** Reference the job level framework or competency matrix. Show how performance maps to current level and what is needed for the next level.
4. **Include measurable outcomes.** Cite metrics, project outcomes, customer feedback, or peer input. Subjective impressions should be supported by observable data.
5. **Co-create the development plan.** End with 2-3 specific growth goals for the next period. Each goal should include what success looks like, resources available, and how progress will be measured.

## Output Format
Review document with strengths section (with examples), development areas (with examples and suggestions), overall assessment, and forward-looking development plan.

## Things to Avoid
- Recency bias — covering only the last month instead of the full review period
- Vague feedback that the employee cannot act on
- Surprising the employee with feedback they have never heard before
` },
  { id: 'feedback-delivery', name: 'Feedback Delivery', category: 'communication', description: 'Deliver constructive feedback effectively using proven frameworks that maintain relationships and drive behavior change.', tags: ['feedback', 'coaching', 'management', 'growth'], downloads: 4910, badge: '', date: '2026-02-06', content: `---
name: Feedback Delivery
trigger: When asked how to give feedback or prepare for a feedback conversation
version: 1.0.0
---

# Feedback Delivery

## Purpose
Deliver feedback that changes behavior while preserving the relationship. Effective feedback is specific, timely, and focused on observable actions rather than character judgments.

## Core Rules

1. **Deliver within 48 hours.** Feedback loses impact with time. Give it as close to the event as possible while ensuring you are calm and prepared.
2. **Use the SBI-I framework.** Situation (when and where), Behavior (what you observed), Impact (the effect it had), and Intent (what you would like to see instead). This removes judgment from the conversation.
3. **Ask before telling.** Start with "Can I share an observation?" and ask for their perspective: "How do you think that meeting went?" People are more receptive when they have agency in the conversation.
4. **Focus on one thing at a time.** Overloading someone with multiple feedback points causes shutdown. Pick the highest-impact behavior and address it fully.
5. **Follow up.** Check in one week later to see if the feedback landed. Recognize improvement immediately. Provide additional support if the behavior has not changed.

## Output Format
Feedback preparation template with SBI-I framework filled in, conversation opening script, anticipated responses with suggested replies, and follow-up plan.

## Things to Avoid
- Giving feedback when angry or frustrated
- Using words like "always" and "never" which trigger defensiveness
- Delivering critical feedback in public or over chat
` },
  { id: '360-review-facilitation', name: '360 Review Facilitation', category: 'communication', description: 'Design and facilitate 360-degree feedback processes that generate honest, actionable multi-perspective insights.', tags: ['360-review', 'peer-feedback', 'leadership', 'development'], downloads: 3340, badge: '', date: '2026-03-02', content: `---
name: 360 Review Facilitation
trigger: When asked to set up or facilitate a 360-degree review process
version: 1.0.0
---

# 360 Review Facilitation

## Purpose
Run 360-degree review processes that collect honest, diverse perspectives and synthesize them into actionable development insights. Well-run 360s reveal blind spots that no other feedback mechanism can.

## Core Rules

1. **Select 6-10 diverse reviewers.** Include 2-3 peers, 2-3 direct reports, 1-2 skip-level reports, 1-2 cross-functional partners, and the manager. The subject should nominate half, the manager the other half.
2. **Use a structured questionnaire.** Combine 8-10 Likert-scale items tied to competencies with 3-4 open-ended questions. Keep it under 15 minutes to complete.
3. **Guarantee confidentiality.** Aggregate feedback from at least 3 respondents per group to protect anonymity. Never share individual responses. State the confidentiality policy clearly upfront.
4. **Synthesize themes, not quotes.** The facilitator should identify 3-5 clear themes across all feedback, supported by paraphrased examples. Do not cherry-pick individual comments.
5. **Deliver results in a coaching conversation.** Walk through the results in a 60-90 minute session with a trained facilitator. Focus on patterns, not outliers. Co-create a development plan.

## Output Format
360 process plan with reviewer selection criteria, questionnaire template, confidentiality agreement, synthesis report format, and coaching session guide.

## Things to Avoid
- Running 360s without trained facilitators to deliver results
- Using 360 data for performance ratings rather than development
- Allowing fewer than 3 respondents per group, which compromises anonymity
` },
  { id: 'team-charter', name: 'Team Charter', category: 'communication', description: 'Create team charters that define purpose, working agreements, roles, and norms for newly formed or restructured teams.', tags: ['team', 'charter', 'norms', 'alignment'], downloads: 3680, badge: '', date: '2026-02-28', content: `---
name: Team Charter
trigger: When asked to create a team charter or define team working agreements
version: 1.0.0
---

# Team Charter

## Purpose
Build team charters that create alignment on how the team works together before diving into what they work on. A charter prevents most team dysfunction by making implicit expectations explicit.

## Core Rules

1. **Define the team's mission in one sentence.** Answer: what does this team exist to do, and for whom? Every team member should be able to recite this from memory.
2. **List working agreements collaboratively.** Facilitate a session where the team decides together on communication norms, meeting etiquette, code review expectations, and conflict resolution approach.
3. **Clarify decision-making authority.** Specify which decisions individuals can make alone, which require team consensus, and which require manager approval. Use a decision matrix.
4. **Establish quality standards.** Define what "done" means for the team: code review requirements, testing coverage, documentation expectations, and deployment criteria.
5. **Schedule a charter review.** Revisit the charter every quarter or when team composition changes by more than 30%. The charter is a living document, not a one-time exercise.

## Output Format
Team charter document with mission statement, roster, working agreements, decision matrix, quality standards, communication norms, and review schedule.

## Things to Avoid
- Manager dictating the charter instead of co-creating it with the team
- Making the charter too long or detailed to remember
- Creating the charter and never revisiting it
` },
  { id: 'meeting-minutes', name: 'Meeting Minutes', category: 'communication', description: 'Take clear, actionable meeting minutes that capture decisions, action items, and key discussion points without unnecessary detail.', tags: ['meetings', 'minutes', 'notes', 'documentation'], downloads: 4540, badge: '', date: '2026-01-16', content: `---
name: Meeting Minutes
trigger: When asked to take meeting minutes or create a meeting notes template
version: 1.0.0
---

# Meeting Minutes

## Purpose
Capture meeting outcomes in a format that enables people who were not present to understand what was decided and what happens next. Good minutes are a historical record and an accountability tool.

## Core Rules

1. **Capture decisions, not discussions.** Record what was decided, not every argument made. For important context, note "Discussion covered X, Y, Z. Decision: Z because of [brief rationale]."
2. **Use a standard header.** Every set of minutes includes: meeting name, date, attendees, absent members, and link to agenda. This metadata is essential for searchability.
3. **Format action items consistently.** Each action item includes: task description, owner name, due date. Bold or highlight action items so they stand out when scanning.
4. **Distribute within 24 hours.** Send minutes to all attendees and relevant stakeholders within one business day. Delayed minutes lose accountability value.
5. **Track action items across meetings.** Maintain a running action item log that carries forward unfinished items from previous meetings. Open each meeting by reviewing outstanding actions.

## Output Format
Meeting minutes template with header block, agenda items with notes, decisions log, action items table, and parking lot for deferred topics.

## Things to Avoid
- Transcribing conversations verbatim instead of synthesizing
- Omitting the names of action item owners
- Distributing minutes days or weeks after the meeting
` },
  { id: 'action-item-tracking', name: 'Action Item Tracking', category: 'communication', description: 'Design action item tracking systems that ensure follow-through from meetings and prevent tasks from falling through the cracks.', tags: ['action-items', 'tracking', 'accountability', 'follow-up'], downloads: 3920, badge: '', date: '2026-02-16', content: `---
name: Action Item Tracking
trigger: When asked to improve action item tracking or follow-up processes
version: 1.0.0
---

# Action Item Tracking

## Purpose
Create action item tracking systems that close the loop between discussions and execution. Most organizational dysfunction comes from decisions being made but never implemented.

## Core Rules

1. **Capture at the moment of creation.** Record action items in real-time during the meeting, not after. Use a shared doc visible to all attendees.
2. **Every action item needs three things.** A specific deliverable (what), a single owner (who), and a deadline (when). If any of these is missing, the action item is incomplete.
3. **Use a single centralized tracker.** Maintain one source of truth for all action items across all meetings. This could be a shared spreadsheet, project board, or issue tracker.
4. **Send weekly reminders.** Every Monday, send each person their open action items with due dates. Overdue items should be highlighted and escalated if more than one week late.
5. **Review completion rates.** Monthly, analyze what percentage of action items are completed on time. Share this metric with the team. Tracking drives accountability.

## Output Format
Action item tracking system design with capture template, centralized tracker format, automated reminder workflow, escalation rules, and monthly review dashboard.

## Things to Avoid
- Assigning action items to multiple people (single owner only)
- Creating action items without deadlines
- Tracking action items in multiple disconnected systems
` },
  { id: 'decision-log', name: 'Decision Log', category: 'communication', description: 'Maintain decision logs that record what was decided, why, by whom, and what alternatives were considered.', tags: ['decisions', 'log', 'documentation', 'governance'], downloads: 3560, badge: 'new', date: '2026-03-25', content: `---
name: Decision Log
trigger: When asked to create or maintain a decision log
version: 1.0.0
---

# Decision Log

## Purpose
Maintain a decision log that prevents re-litigating past decisions and helps new team members understand the history of choices. A decision log is an organization's institutional memory.

## Core Rules

1. **Log every significant decision within 24 hours.** If a decision affects scope, budget, architecture, team structure, or timeline, it belongs in the log. When in doubt, log it.
2. **Use a consistent entry format.** Each entry includes: decision ID, date, decision statement, context/rationale, alternatives considered, decision maker, stakeholders consulted, and status.
3. **Record the rationale explicitly.** The most valuable part of a decision log is the why. Future readers need to understand the constraints, trade-offs, and information that drove the decision.
4. **Link to supporting artifacts.** Reference the RFC, meeting minutes, Slack thread, or data analysis that informed the decision. This creates an auditable trail.
5. **Allow status updates.** Decisions can be Active, Revisited, Reversed, or Superseded. When revisiting a decision, create a new entry that links to the original rather than editing the original.

## Output Format
Decision log template with searchable columns, entry format specification, governance rules for when to log, and review cadence.

## Things to Avoid
- Logging decisions without recording the alternatives that were rejected
- Editing past entries instead of creating new linked entries
- Making the logging process so heavy that people skip it
` },
  { id: 'raci-matrix', name: 'RACI Matrix', category: 'communication', description: 'Build RACI matrices that clarify who is Responsible, Accountable, Consulted, and Informed for every key activity.', tags: ['raci', 'roles', 'accountability', 'governance'], downloads: 5230, badge: '', date: '2026-01-25', content: `---
name: RACI Matrix
trigger: When asked to create a RACI matrix or clarify roles and responsibilities
version: 1.0.0
---

# RACI Matrix

## Purpose
Create RACI matrices that eliminate ambiguity about who does what. Most project delays and conflicts stem from unclear ownership. RACI makes implicit expectations explicit and visible.

## Core Rules

1. **One Accountable person per activity.** Every row in the RACI must have exactly one A. If nobody is Accountable, nobody owns it. If two people are Accountable, neither truly owns it.
2. **Minimize Consulted and Informed.** More Cs slow decisions. More Is create noise. Be ruthless about who truly needs to be consulted versus merely informed.
3. **Validate with all parties.** Share the draft RACI with every person named in it. Each person should confirm they understand and accept their assignments. Undiscussed RACIs are useless.
4. **Align RACI to decisions and deliverables.** Rows should represent decisions to be made or deliverables to produce, not vague topics. "Approve the Q2 budget" is better than "Budget."
5. **Review when scope or team changes.** Update the RACI whenever a team member joins, leaves, or when project scope shifts. Treat it as a living document.

## Output Format
RACI matrix table with activities as rows, team members as columns, R/A/C/I assignments, and a companion document explaining decision rights for each A.

## Things to Avoid
- Assigning Accountable to a group instead of an individual
- Creating a RACI and never sharing it with the team
- Using RACI for routine tasks that do not need formal role clarity
` },
  { id: 'okr-communication', name: 'OKR Communication & Updates', category: 'communication', description: 'Communicate OKR progress effectively with clear status updates, scoring, and alignment narratives.', tags: ['okr', 'goals', 'alignment', 'reporting'], downloads: 4790, badge: '', date: '2026-02-10', content: `---
name: OKR Communication & Updates
trigger: When asked to write OKR updates or communicate goal progress
version: 1.0.0
---

# OKR Communication & Updates

## Purpose
Communicate OKR progress in a way that drives alignment, enables course correction, and maintains organizational focus. Good OKR communication turns goals from a planning artifact into a daily operating system.

## Core Rules

1. **Score key results with data, not opinions.** Each key result should have a clear metric and a 0.0-1.0 score based on actual data. Share the raw data alongside the score.
2. **Provide context for off-track OKRs.** For any key result scoring below 0.5 at mid-quarter, include a root cause analysis and a specific recovery plan with milestones.
3. **Show alignment vertically and horizontally.** Each team's OKR update should reference which company objectives their work supports. Highlight cross-team dependencies.
4. **Update on a consistent cadence.** Weekly check-ins for key result progress, monthly for objective-level narratives, and quarterly for scoring and planning.
5. **Celebrate learning from ambitious misses.** An OKR system should encourage stretch goals. Frame 0.6-0.7 scores as healthy ambition. Consistently scoring 1.0 means goals were too easy.

## Output Format
OKR update template with objective statement, key results with current score and data, narrative on progress, blockers, and next period adjustments.

## Things to Avoid
- Updating OKRs only at quarter end when it is too late to course-correct
- Treating OKR scoring as a performance evaluation tool
- Setting key results that cannot be measured objectively
` },
  { id: 'quarterly-business-review', name: 'Quarterly Business Review', category: 'communication', description: 'Prepare and present quarterly business reviews that drive strategic discussion with comprehensive performance analysis.', tags: ['qbr', 'quarterly', 'review', 'strategy'], downloads: 4130, badge: '', date: '2026-01-28', content: `---
name: Quarterly Business Review
trigger: When asked to prepare a quarterly business review or QBR
version: 1.0.0
---

# Quarterly Business Review

## Purpose
Prepare QBRs that drive strategic decisions by presenting a clear, data-rich picture of business performance. A great QBR balances backward-looking analysis with forward-looking planning.

## Core Rules

1. **Structure in three acts.** Act 1: Last quarter results vs plan (30 minutes). Act 2: Key insights and learnings (20 minutes). Act 3: Next quarter plan and resource needs (30 minutes plus 10 minutes discussion).
2. **Lead with the scorecard.** Open with a one-page dashboard showing all key metrics vs target, vs prior quarter, and vs prior year. Green/yellow/red coding for instant comprehension.
3. **Perform variance analysis on misses.** For every metric that missed target by more than 10%, provide a root cause analysis and corrective action plan. Do not just report the miss.
4. **Highlight strategic bets and their status.** Track the major initiatives launched that quarter. For each, report progress, learnings, and whether to continue, pivot, or kill.
5. **Present the next quarter plan with trade-offs.** Show what you plan to prioritize, what you are deprioritizing, and why. Include resource requests with ROI justification.

## Output Format
QBR deck with scorecard, metric deep-dives, strategic initiative reviews, next quarter plan, resource requests, and appendix with detailed data.

## Things to Avoid
- Presenting only vanity metrics that always look good
- Filling the entire QBR with backward-looking data and leaving no time for planning
- Asking for resources without quantifying the expected return
` },
  { id: 'investor-updates', name: 'Investor Updates', category: 'communication', description: 'Write monthly investor updates that build confidence through transparency, metrics, and strategic narrative.', tags: ['investors', 'fundraising', 'updates', 'startup'], downloads: 3410, badge: '', date: '2026-02-20', content: `---
name: Investor Updates
trigger: When asked to write an investor update or investor communication
version: 1.0.0
---

# Investor Updates

## Purpose
Write investor updates that maintain trust and engagement between funding rounds. Consistent, honest updates keep investors informed and ready to help when you need them.

## Core Rules

1. **Send monthly, without fail.** Consistency builds trust. Even if the month was challenging, send the update. Investors worry most when they hear nothing.
2. **Use a standard format.** Highlights (3 wins), Lowlights (2-3 challenges with mitigation), Metrics (MRR, runway, burn, key KPIs), Asks (specific help needed), and Fundraising status.
3. **Include hard numbers.** MRR/ARR, month-over-month growth rate, burn rate, cash runway in months, customer count, churn rate. Use a table for quick scanning.
4. **Make specific asks.** "Need intro to head of engineering at Company X" is actionable. "Need help with hiring" is not. Investors help when asks are concrete and easy to act on.
5. **Be honest about challenges.** Investors respect founders who are transparent about problems and show a plan to address them. Hiding bad news until it becomes a crisis destroys trust.

## Output Format
Monthly update email with highlight bullets, lowlight bullets with plans, metrics table with month-over-month trends, specific asks, and fundraising status line.

## Things to Avoid
- Skipping updates during difficult months
- Inflating metrics or cherry-picking data
- Sending updates with no specific asks, missing an opportunity for help
` },
  { id: 'board-deck-creation', name: 'Board Deck Creation', category: 'communication', description: 'Create professional board presentation decks with financial summaries, strategic updates, and governance materials.', tags: ['board', 'deck', 'presentation', 'governance'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: Board Deck Creation
trigger: When asked to create a board deck or board presentation
version: 1.0.0
---

# Board Deck Creation

## Purpose
Build board decks that enable productive governance conversations by presenting the right information at the right level of detail. A great board deck earns the board's confidence in management.

## Core Rules

1. **Follow a standard deck structure.** CEO update (2 slides), financial dashboard (2 slides), product/sales update (2 slides), strategic discussion topic (3-4 slides), and appendix with detailed data.
2. **Use the newspaper test for each slide.** If the slide appeared in a newspaper, would it accurately represent your company? This ensures clarity and prevents misleading presentations.
3. **Include a financial summary slide.** Show revenue (actual vs plan), expenses by category, cash balance, runway, and key financial ratios in a single dashboard view.
4. **Frame strategic topics as choices.** Present strategic discussion items as "Option A vs Option B" with data supporting each. Board members engage more when asked to advise on real decisions.
5. **Prepare a backup appendix.** Include 10-15 detailed slides covering product metrics, sales pipeline, hiring plan, and competitive landscape. Reference these during Q&A without cluttering the main deck.

## Output Format
Board deck outline with slide-by-slide specifications: title, key message, data visualization type, and speaker notes.

## Things to Avoid
- Cramming too much information into the main deck
- Presenting only good news without acknowledging risks
- Spending the entire meeting on backward-looking metrics
` },
  { id: 'annual-report-writing', name: 'Annual Report Writing', category: 'communication', description: 'Write engaging annual reports that celebrate achievements, present financial performance, and articulate forward vision.', tags: ['annual-report', 'corporate', 'narrative', 'financials'], downloads: 2450, badge: '', date: '2026-04-05', content: `---
name: Annual Report Writing
trigger: When asked to write or structure an annual report
version: 1.0.0
---

# Annual Report Writing

## Purpose
Write annual reports that inform stakeholders about the year's performance while inspiring confidence in the organization's future direction. The annual report is your organization's yearly narrative.

## Core Rules

1. **Open with a compelling letter from leadership.** The CEO or executive director's letter should tell a story: where you started the year, what you achieved, what you learned, and where you are headed.
2. **Balance numbers with narratives.** For every financial metric, include a human story or customer example that brings the number to life. Data informs; stories inspire.
3. **Present year-over-year comparisons.** Show at least 3 years of trends for key metrics. Growth looks more impressive in context, and transparency about flat or declining areas builds credibility.
4. **Highlight people and culture.** Include sections on team growth, diversity metrics, employee engagement, and community impact. Stakeholders increasingly care about more than financial returns.
5. **Close with a forward-looking vision.** End with 3-5 strategic priorities for the coming year and the capabilities being built to achieve them. Leave readers optimistic and informed.

## Output Format
Annual report outline with CEO letter, year-in-review narrative, financial highlights, team spotlight, impact stories, and strategic outlook.

## Things to Avoid
- Writing dense, jargon-filled text that only insiders understand
- Omitting challenges and presenting an unrealistically positive picture
- Designing the report without visual elements that break up text
` },
  { id: 'company-newsletter', name: 'Company Newsletter', category: 'communication', description: 'Design internal company newsletters that keep employees informed, connected, and aligned with organizational priorities.', tags: ['newsletter', 'internal-comms', 'culture', 'employee'], downloads: 3950, badge: '', date: '2026-02-12', content: `---
name: Company Newsletter
trigger: When asked to create or improve an internal company newsletter
version: 1.0.0
---

# Company Newsletter

## Purpose
Produce internal newsletters that employees actually read by mixing strategic updates with human-interest content. A great newsletter makes every employee feel connected to the company's mission and each other.

## Core Rules

1. **Keep it brief and scannable.** Target 5-7 minute read time. Use headlines, bullet points, and short paragraphs. Include a TL;DR section at the top for the truly time-pressed.
2. **Mix content types.** Include strategic updates (25%), team spotlights (25%), employee stories (25%), and fun or cultural content (25%). Pure business updates get ignored.
3. **Maintain a consistent cadence.** Weekly or biweekly, sent on the same day and time. Consistency builds a reading habit. Monthly newsletters are too infrequent to stay top of mind.
4. **Feature different teams each issue.** Rotate spotlights across departments so everyone sees their work represented. This builds cross-functional awareness and appreciation.
5. **Include a feedback mechanism.** Add a one-click "Was this useful?" rating and an open suggestion form. Track engagement metrics (open rate, click rate) and adapt based on data.

## Output Format
Newsletter template with sections, content calendar for 4 issues, contributor guide, and engagement tracking dashboard.

## Things to Avoid
- Making the newsletter purely top-down corporate messaging
- Irregular publishing that erodes the reading habit
- Writing in a formal, distant tone instead of a warm, conversational one
` },
  { id: 'town-hall-preparation', name: 'Town Hall Preparation', category: 'communication', description: 'Plan and execute engaging town hall meetings that foster transparency, address employee concerns, and build culture.', tags: ['town-hall', 'company-meeting', 'transparency', 'culture'], downloads: 3760, badge: '', date: '2026-03-15', content: `---
name: Town Hall Preparation
trigger: When asked to plan a town hall meeting or company-wide Q&A
version: 1.0.0
---

# Town Hall Preparation

## Purpose
Plan town halls that foster genuine two-way communication between leadership and employees. A well-run town hall builds trust through transparency and demonstrates that leadership listens.

## Core Rules

1. **Collect questions in advance.** Open an anonymous question submission form 1 week before. This ensures sensitive topics are surfaced and leaders can prepare thoughtful responses.
2. **Limit presentations to 30%.** In a 60-minute town hall, spend no more than 20 minutes on presentations. Reserve 40+ minutes for Q&A and discussion. Employees value dialogue over monologue.
3. **Address the elephant in the room.** If there is a topic everyone is talking about (layoffs, reorgs, competitors), address it proactively. Ignoring it creates distrust.
4. **Use real-time polling.** Incorporate 2-3 live polls during the session to gauge sentiment, gather input on decisions, or simply engage the audience. Share results immediately.
5. **Follow up on unanswered questions.** Publish written answers to all submitted questions within 48 hours. This shows every employee's question matters, even if time ran out.

## Output Format
Town hall run-of-show with timed segments, question collection process, presentation outlines, polling questions, and post-event follow-up plan.

## Things to Avoid
- Scripting answers so heavily that responses feel inauthentic
- Allowing the town hall to become a one-way broadcast
- Punishing or dismissing employees who ask challenging questions
` },
  { id: 'conflict-resolution', name: 'Conflict Resolution', category: 'communication', description: 'Mediate workplace conflicts using structured frameworks that address root causes and restore productive working relationships.', tags: ['conflict', 'mediation', 'workplace', 'resolution'], downloads: 4280, badge: '', date: '2026-01-22', content: `---
name: Conflict Resolution
trigger: When asked to mediate a conflict or resolve a workplace disagreement
version: 1.0.0
---

# Conflict Resolution

## Purpose
Resolve workplace conflicts in a way that addresses root causes, preserves relationships, and prevents recurrence. Unresolved conflict is the number one destroyer of team productivity and morale.

## Core Rules

1. **Diagnose the conflict type first.** Determine whether the conflict is task-based (disagreement about work), process-based (disagreement about how to work), or relationship-based (personal friction). Each type requires a different approach.
2. **Listen to each party separately first.** Meet individually with each person to understand their perspective, concerns, and desired outcome without the pressure of the other party present.
3. **Use the Interest-Based Relational approach.** Separate people from the problem. Focus on interests (why they want something) rather than positions (what they want). Generate options for mutual gain.
4. **Establish ground rules for the joint conversation.** No interrupting, use "I" statements, focus on specific behaviors rather than character, and commit to finding a resolution both parties can live with.
5. **Document agreements and follow up.** Write down what both parties agreed to, including specific behavior changes and timelines. Check in at 2 weeks and 6 weeks to ensure the resolution holds.

## Output Format
Conflict resolution process guide with individual meeting template, joint meeting facilitation guide, agreement documentation template, and follow-up schedule.

## Things to Avoid
- Taking sides or appearing to favor one party
- Forcing a resolution before both parties feel heard
- Treating symptoms instead of underlying causes
` },
  { id: 'negotiation-preparation', name: 'Negotiation Preparation', category: 'communication', description: 'Prepare for negotiations with structured research, BATNA analysis, and strategic communication planning.', tags: ['negotiation', 'strategy', 'preparation', 'communication'], downloads: 4560, badge: '', date: '2026-02-04', content: `---
name: Negotiation Preparation
trigger: When asked to prepare for a negotiation or develop a negotiation strategy
version: 1.0.0
---

# Negotiation Preparation

## Purpose
Prepare thoroughly for negotiations so you enter every conversation knowing your goals, limits, and the other party's likely position. Preparation is the single biggest predictor of negotiation outcomes.

## Core Rules

1. **Define your BATNA.** Know your Best Alternative To a Negotiated Agreement before you begin. Your BATNA determines your walk-away point and your confidence at the table.
2. **Research the other party deeply.** Understand their constraints, motivations, decision-making process, and alternatives. The more you know about their situation, the more creative your proposals can be.
3. **Prepare a ZOPA analysis.** Identify the Zone of Possible Agreement — the range between your minimum acceptable outcome and theirs. If no ZOPA exists, no deal is possible.
4. **Plan your opening and concession strategy.** Decide your opening offer (ambitious but justifiable), your concession sequence (start large, get smaller), and your must-haves versus nice-to-haves.
5. **Anticipate objections and prepare responses.** List the top 5 objections the other party is likely to raise. For each, prepare a reframe or counter-proposal backed by data.

## Output Format
Negotiation prep sheet with BATNA, ZOPA analysis, opening position, concession ladder, objection responses, and key talking points.

## Things to Avoid
- Entering a negotiation without knowing your walk-away point
- Making unilateral concessions without getting something in return
- Focusing only on price when other terms (timeline, scope, support) can create value
` },
  { id: 'difficult-conversations', name: 'Difficult Conversations', category: 'communication', description: 'Navigate difficult workplace conversations about performance, layoffs, reorganizations, and sensitive topics with empathy and clarity.', tags: ['difficult', 'conversations', 'empathy', 'leadership'], downloads: 5120, badge: 'popular', date: '2026-01-14', content: `---
name: Difficult Conversations
trigger: When asked to prepare for a difficult conversation or deliver sensitive news
version: 1.0.0
---

# Difficult Conversations

## Purpose
Navigate difficult conversations with a balance of directness and empathy that respects the other person while being honest about the situation. Avoidance makes difficult conversations harder, not easier.

## Core Rules

1. **Prepare the first 60 seconds.** Script your opening statement. It should name the topic, state the core message, and signal your intent to have a respectful discussion. The first minute sets the entire tone.
2. **Use the DESC framework.** Describe the situation factually, Express how it affects you or the team, Specify what you need, and state the Consequences of change or no change.
3. **Manage emotions, do not suppress them.** Acknowledge feelings — both yours and theirs — as natural and valid. Say "I understand this is difficult" and mean it. Pause if either party needs to collect themselves.
4. **Listen more than you talk.** After delivering the core message, stop and listen. Ask "What is your perspective?" and give them space to process and respond. The goal is dialogue, not a monologue.
5. **End with clarity on next steps.** Both parties should leave knowing exactly what happens next, what support is available, and when the next check-in will be.

## Output Format
Conversation preparation template with opening script, DESC framework filled in, anticipated emotional responses with de-escalation tactics, and next steps checklist.

## Things to Avoid
- Delivering difficult news on a Friday afternoon or before holidays
- Using euphemisms that obscure the message
- Having the conversation over email or chat instead of face-to-face or video
` },
  { id: 'public-speaking-prep', name: 'Public Speaking Preparation', category: 'communication', description: 'Prepare for public speaking engagements with structured content development, delivery techniques, and anxiety management.', tags: ['public-speaking', 'presentation', 'delivery', 'confidence'], downloads: 5890, badge: 'official', date: '2026-01-10', content: `---
name: Public Speaking Preparation
trigger: When asked to prepare a speech, keynote, or public speaking engagement
version: 1.0.0
---

# Public Speaking Preparation

## Purpose
Prepare speakers to deliver compelling talks that inform, persuade, and move audiences to action. Great public speaking is a skill that can be learned through structured preparation and deliberate practice.

## Core Rules

1. **Know your audience deeply.** Research who is in the room, what they already know, what they care about, and what they are skeptical of. A talk designed for the audience always outperforms a generic one.
2. **Structure with a strong opening and closing.** Open with a story, surprising statistic, or provocative question. Close by returning to the opening theme and delivering a clear call to action. The middle is flexible, but the ends must be memorable.
3. **Use the Rule of Three.** Organize the body around three main points. Three is the maximum number of ideas an audience will retain. Each point should have one supporting story or data point.
4. **Practice delivery, not just content.** Rehearse the full talk at least 3 times out loud. Record yourself. Practice pauses, vocal variety, and movement. Time each section.
5. **Manage anxiety with preparation rituals.** Arrive early to familiarize yourself with the space. Do a breathing exercise (4-7-8 technique). Visualize a successful delivery. Channel nervousness as energy.

## Output Format
Speech preparation guide with audience analysis, talk outline with opening/body/close, slide notes, rehearsal schedule, and pre-talk checklist.

## Things to Avoid
- Reading slides verbatim to the audience
- Apologizing for nervousness or the content at the start
- Running over time, which disrespects the audience and event organizers
` },
  { id: 'elevator-pitch', name: 'Elevator Pitch', category: 'communication', description: 'Craft concise, compelling elevator pitches that communicate value propositions in 30-60 seconds.', tags: ['pitch', 'elevator-pitch', 'value-prop', 'networking'], downloads: 6340, badge: 'popular', date: '2026-01-06', content: `---
name: Elevator Pitch
trigger: When asked to create an elevator pitch or concise value proposition
version: 1.0.0
---

# Elevator Pitch

## Purpose
Create elevator pitches that clearly communicate who you are, what you do, and why it matters in 30-60 seconds. A great pitch opens doors by making the listener want to learn more.

## Core Rules

1. **Start with the problem.** Open with a relatable problem statement that your audience recognizes. "You know how [problem]?" immediately creates engagement and a framework for your solution.
2. **State the solution in one sentence.** Describe what you do in plain language that a non-expert would understand. If your pitch requires industry jargon, you have not simplified enough.
3. **Quantify the value.** Include one compelling number: "saves teams 10 hours per week" or "used by 500 companies" or "reduces costs by 40%." Numbers make abstract value concrete.
4. **Tailor to the listener.** Have 3 versions of your pitch: one for potential customers, one for investors, and one for casual networking. The core message is the same; the emphasis shifts.
5. **End with a hook, not a hard sell.** Close with an intriguing statement or question that invites the listener to ask more. "Want to see how it works?" is better than "Can I schedule a demo?"

## Output Format
Three pitch versions (customer, investor, networking) each under 60 seconds, with annotations on emphasis and delivery tips.

## Things to Avoid
- Stuffing too many features into a short pitch
- Using buzzwords like "synergy" or "disruptive" without substance
- Delivering the pitch in a monotone rehearsed voice
` },
];
