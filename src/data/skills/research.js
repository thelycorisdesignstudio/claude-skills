export const RESEARCH_SKILLS = [
  { id: 'literature-review', name: 'Literature Review', category: 'research', description: 'Conduct comprehensive literature reviews that synthesize existing research and identify gaps in knowledge.', tags: ['literature', 'review', 'synthesis', 'academic'], downloads: 5840, badge: 'popular', date: '2026-01-12', content: `---
name: Literature Review
trigger: When asked to conduct, plan, or structure a literature review
version: 1.0.0
---

# Literature Review

## Purpose
Systematically search, evaluate, and synthesize published research on a specific topic to produce a coherent narrative that maps the current state of knowledge. A well-executed literature review identifies patterns, contradictions, and gaps that justify new research directions. It serves as the intellectual foundation for any study, demonstrating mastery of the field and positioning the reviewer's contribution within existing scholarship.

## When to Trigger
- When starting a new research project and needing to understand what is already known
- When writing the background section of a grant proposal, thesis, or manuscript
- When a stakeholder needs an evidence summary on a topic to inform decisions
- When updating an existing review to incorporate recent publications

## Context Gathering
Before starting, check:
- What is the specific research question or topic boundary for this review?
- What databases and date ranges are most relevant for the discipline?
- Is there an existing systematic review or meta-analysis on this topic that should be acknowledged?
- What is the intended audience and output format (thesis chapter, journal article, internal report)?

## Core Rules

1. **Define scope with PICO or PEO.** Use a structured framework to set population, intervention/exposure, comparison, and outcome boundaries before searching. Without clear boundaries, the review will either miss critical studies or drown in irrelevant ones.
2. **Search multiple databases.** Use at least 3 sources (e.g., PubMed, Scopus, Web of Science) with Boolean operators and controlled vocabulary (MeSH, Emtree). Each database has unique coverage, so relying on one guarantees blind spots.
3. **Screen with inclusion/exclusion criteria.** Document criteria upfront, screen titles and abstracts first, then full text. Track numbers at each stage using a PRISMA-style flow to ensure transparency and reproducibility.
4. **Synthesize thematically, not study-by-study.** Group findings by theme, methodology, or chronology. Draw connections and contradictions across studies because synthesis is what distinguishes a literature review from an annotated bibliography.
5. **Identify gaps and future directions.** Explicitly state what remains unknown, under-studied, or methodologically weak. These gaps are the justification for new research and should be stated with enough specificity to guide study design.
6. **Critically appraise study quality.** Do not treat all studies as equally credible. Note differences in sample size, design rigor, potential bias, and generalizability, and weight your synthesis accordingly.
7. **Track chronological and methodological evolution.** Show how understanding of the topic has developed over time and how methods have improved. This historical perspective reveals maturity of the evidence base.
8. **Maintain a citation management system.** Use tools like Zotero, Mendeley, or EndNote from the start. Tag each reference with themes, quality ratings, and relevance notes to facilitate later synthesis and prevent citation errors.
9. **Include grey literature when appropriate.** Theses, conference proceedings, working papers, and preprints may contain important findings not yet in peer-reviewed journals. Excluding them introduces publication bias toward positive results.
10. **Write the review iteratively.** Draft thematic sections as you read rather than waiting until all reading is complete. Early drafting reveals gaps in coverage and sharpens the analytical lens for subsequent reading.

## Output Format
Narrative organized by themes with in-text citations (Author, Year), a summary table of key studies including design, sample, findings, and quality rating, and a concluding section on identified gaps, methodological trends, and specific future research directions.

## Examples

### Example 1: Psychology thesis background
**Prompt:** "Review the literature on mindfulness-based interventions for college student anxiety"
Begin by defining scope using PICO: Population = college students, Intervention = mindfulness-based interventions, Comparison = control or active comparator, Outcome = anxiety symptoms. Search PubMed, PsycINFO, and ERIC. Organize the synthesis around themes such as intervention types, effect magnitudes, moderating factors, and measurement approaches.

## Advanced Techniques
- **Snowball searching** -- Follow reference lists of key papers (backward) and citation tracking of seminal works (forward) to find studies missed by database searches
- **Gap mapping matrices** -- Create a cross-tabulation of populations studied versus interventions tested to visually identify unstudied combinations
- **Vote counting with direction** -- When formal meta-analysis is not feasible, tally studies by direction and significance of findings to characterize overall evidence trends
- **Concept mapping software** -- Use tools like CmapTools or Miro to visually organize themes, subthemes, and their interconnections during synthesis

## Common Mistakes
- Listing studies one after another without synthesizing them into a coherent argument
- Relying on a single database or search string, missing entire bodies of relevant work
- Ignoring grey literature and preprints when they contain important emerging evidence
- Failing to critically appraise study quality and treating all findings as equally valid
- Writing a review that is so broad it lacks depth or so narrow it misses important context
` },
  { id: 'systematic-review', name: 'Systematic Review', category: 'research', description: 'Design and execute systematic reviews following PRISMA guidelines with reproducible search strategies.', tags: ['systematic', 'PRISMA', 'evidence', 'protocol'], downloads: 4720, badge: 'popular', date: '2026-01-18', content: `---
name: Systematic Review
trigger: When asked to plan or conduct a systematic review
version: 1.0.0
---

# Systematic Review

## Purpose
Plan and execute a rigorous, reproducible systematic review that follows PRISMA 2020 guidelines to answer a clearly defined research question. Systematic reviews minimize bias through transparent methodology, comprehensive searching, and pre-specified analytical procedures. They represent the highest level of evidence synthesis and directly inform clinical guidelines, policy decisions, and research agendas.

## When to Trigger
- When a well-defined clinical, policy, or scientific question needs an authoritative evidence summary
- When existing narrative reviews are outdated, conflicting, or lack methodological rigor
- When planning a meta-analysis that requires a systematic evidence search first
- When a funding body or guideline committee requests a formal evidence review

## Context Gathering
Before starting, check:
- Has this systematic review already been done recently (search PROSPERO, Cochrane Library, Campbell Collaboration)?
- Is there a registered protocol already in progress on this exact question?
- What is the team composition -- do you have at least two independent reviewers and access to a research librarian?
- Which reporting guideline applies (PRISMA 2020, PRISMA-P for protocols, PRISMA-S for searches)?

## Core Rules

1. **Register the protocol first.** Submit to PROSPERO or OSF before beginning searches. Include research question, eligibility criteria, search strategy, and analysis plan. Registration prevents post-hoc changes that introduce bias and demonstrates methodological commitment.
2. **Develop a reproducible search strategy.** Document exact search strings for each database using a combination of keywords and controlled vocabulary. Have a research librarian peer-review the strategy because poorly constructed searches are the most common source of systematic review failure.
3. **Use dual screening.** Two independent reviewers screen at each stage. Calculate inter-rater reliability (Cohen's kappa > 0.80 acceptable). Resolve disagreements through discussion or a third reviewer to prevent individual bias from determining inclusion.
4. **Assess risk of bias with validated tools.** Use RoB 2 for RCTs, ROBINS-I for non-randomized studies, Newcastle-Ottawa for observational designs, and QUADAS-2 for diagnostic studies. Risk-of-bias assessment is not optional -- it determines how much weight each study carries in the synthesis.
5. **Report per PRISMA 2020.** Include the flow diagram, characteristics table, risk-of-bias summary, forest plots if meta-analysis is conducted, and certainty-of-evidence assessment using GRADE. Transparent reporting is what makes a systematic review systematic.
6. **Search grey literature systematically.** Check clinical trial registries (ClinicalTrials.gov), conference proceedings, theses (ProQuest), and organizational reports. Publication bias toward positive results means peer-reviewed databases alone provide a skewed picture.
7. **Extract data using standardized forms.** Create a piloted data extraction form and have two reviewers extract independently. Discrepancies must be resolved by consensus or a third reviewer. Pre-test the form on 3-5 studies before full extraction.
8. **Assess certainty of evidence across outcomes.** Use the GRADE framework to rate overall certainty (high, moderate, low, very low) for each outcome. This tells decision-makers how much confidence to place in the review's conclusions.
9. **Document all deviations from the protocol.** Any changes made after registration (additional outcomes, modified eligibility criteria, altered analyses) must be reported with justification. Undocumented deviations undermine the review's credibility.
10. **Plan the timeline realistically.** A well-conducted systematic review typically takes 6-18 months. Rushing leads to shortcuts in screening, extraction, or quality assessment that compromise the review's entire purpose.

## Output Format
PRISMA-compliant report with completed PRISMA checklist, flow diagram showing study selection at each stage, search strategy appendix for every database, characteristics of included studies table, risk-of-bias assessment with summary figures, narrative or quantitative synthesis, GRADE evidence profile, and discussion of limitations.

## Examples

### Example 1: Clinical intervention review
**Prompt:** "Conduct a systematic review of telehealth interventions for managing type 2 diabetes"
Register the protocol on PROSPERO specifying PICO elements. Search MEDLINE, Embase, CINAHL, Cochrane CENTRAL, and ClinicalTrials.gov. Use dual screening with calibration exercises on the first 50 records. Assess RoB 2 for included RCTs. Synthesize results by outcome (HbA1c, self-management, adherence) using GRADE to rate certainty.

## Advanced Techniques
- **PRISMA-S for search reporting** -- Use the PRISMA search extension checklist to ensure every element of the search strategy is documented with sufficient detail for replication
- **Automation tools for screening** -- Use Rayyan, ASReview, or Covidence to accelerate title/abstract screening while maintaining dual-reviewer rigor through machine-learning assisted prioritization
- **Living systematic review** -- For rapidly evolving fields, plan a living review with scheduled update searches (e.g., quarterly) and pre-specified criteria for triggering a re-analysis
- **Network meta-analysis integration** -- When multiple interventions are compared across studies, plan for network meta-analysis to estimate relative effectiveness of all treatments simultaneously

## Common Mistakes
- Starting searches before protocol registration, allowing post-hoc changes to eligibility criteria
- Using a single reviewer for screening, which introduces undetected selection bias
- Omitting grey literature searches without providing a methodological justification
- Treating the PRISMA checklist as an afterthought rather than a guiding framework from the design stage
- Confusing a systematic search with a systematic review -- the review requires critical appraisal and synthesis, not just comprehensive searching
` },
  { id: 'meta-analysis', name: 'Meta-Analysis', category: 'research', description: 'Perform statistical meta-analyses combining effect sizes across studies with heterogeneity assessment.', tags: ['meta-analysis', 'statistics', 'effect-size', 'forest-plot'], downloads: 3950, badge: '', date: '2026-02-05', content: `---
name: Meta-Analysis
trigger: When asked to perform or plan a meta-analysis
version: 1.0.0
---

# Meta-Analysis

## Purpose
Statistically combine results from multiple studies to estimate a pooled effect size with greater precision than any individual study can provide. Meta-analysis quantifies the overall direction and magnitude of an effect while systematically assessing heterogeneity across studies and exploring its sources. When conducted rigorously, it produces the most reliable quantitative evidence available for clinical and policy decision-making.

## When to Trigger
- When a systematic review identifies sufficient comparable studies to warrant statistical pooling
- When decision-makers need a single best estimate of treatment effectiveness or risk
- When conflicting results across studies need to be reconciled quantitatively
- When exploring whether study-level characteristics explain variation in observed effects

## Context Gathering
Before starting, check:
- Are the included studies sufficiently similar in design, population, and outcome measurement to justify pooling?
- What effect measure is most appropriate given the outcome type (binary, continuous, time-to-event)?
- Is there sufficient variability in study characteristics to warrant subgroup analyses or meta-regression?
- What software will be used (R metafor, Stata metan, RevMan, Comprehensive Meta-Analysis)?

## Core Rules

1. **Select the correct effect measure.** Use odds ratio or risk ratio for binary outcomes, standardized mean difference (Hedges' g) for continuous outcomes on different scales, and mean difference for same scales. The choice of measure affects interpretability and statistical properties, so match it to the data and the audience.
2. **Choose fixed vs. random effects deliberately.** Use random-effects models (REML preferred over DerSimonian-Laird for better tau-squared estimation) when studies are clinically or methodologically diverse. Fixed-effects only when studies are truly homogeneous in design, population, and intervention. Document and justify the choice.
3. **Quantify heterogeneity comprehensively.** Report Q-statistic with p-value, I-squared with confidence interval, tau-squared, and the prediction interval. I-squared above 50% warrants investigation via subgroup analysis or meta-regression because a pooled estimate is misleading when studies differ substantially.
4. **Assess publication bias systematically.** Generate funnel plots, run Egger's regression test for small-study effects, and apply trim-and-fill if asymmetry is detected. Consider selection models (e.g., Vevea-Hedges) for more robust assessment. Report results transparently even when bias is detected.
5. **Conduct sensitivity analyses.** Test robustness by removing one study at a time (leave-one-out), restricting to low risk-of-bias studies, using alternative effect measures or models, and comparing fixed versus random effects. If conclusions change, report this prominently.
6. **Use meta-regression for moderator analysis.** When heterogeneity is substantial, use mixed-effects meta-regression to test whether study-level variables (year, dose, design quality, population age) explain variation. Report regression coefficients with confidence intervals and residual heterogeneity.
7. **Handle dependent effect sizes.** When studies contribute multiple effect sizes, use robust variance estimation (RVE) or multivariate meta-analysis rather than averaging or selecting one arbitrarily. Ignoring dependence inflates precision and biases standard errors.
8. **Report the prediction interval.** Unlike the confidence interval for the mean effect, the prediction interval estimates the range of true effects expected in future studies. This is essential for understanding real-world variability and is frequently omitted.
9. **Present forest plots with full information.** Each row should show study name, year, effect size, confidence interval, weight, and a graphical display. Order studies meaningfully (by year, subgroup, or effect size). Include the diamond for the pooled estimate with its confidence interval.
10. **Write a plain-language summary.** Translate the pooled estimate into terms that clinicians, policymakers, or patients can understand. For example, "for every 100 patients treated, 15 fewer experienced the adverse outcome compared to control."

## Output Format
Forest plot with individual and pooled estimates clearly labeled, heterogeneity statistics table (Q, I-squared with CI, tau-squared, prediction interval), funnel plot with Egger's test results, subgroup and sensitivity analysis results with corresponding forest plots, meta-regression output if applicable, and a plain-language summary of findings suitable for non-statistical audiences.

## Examples

### Example 1: Clinical treatment efficacy
**Prompt:** "Conduct a meta-analysis of CBT for insomnia across 18 RCTs"
Select standardized mean difference (Hedges' g) for the primary sleep outcome. Fit a random-effects model using REML. Report heterogeneity (likely substantial across different CBT formats). Conduct subgroup analyses by delivery format (individual vs. group vs. digital). Assess publication bias with funnel plot and Egger's test. Present leave-one-out sensitivity analysis to confirm no single study drives the result.

## Advanced Techniques
- **Multivariate meta-analysis** -- Model multiple correlated outcomes simultaneously (e.g., depression and anxiety from the same studies) to borrow strength across outcomes and properly account for within-study correlation
- **Network meta-analysis** -- When studies compare different pairs of treatments, use network meta-analysis to rank all interventions simultaneously and estimate effects for comparisons never directly studied
- **Cumulative meta-analysis** -- Re-run the meta-analysis adding one study at a time chronologically to show when evidence became conclusive and whether the effect estimate has stabilized over time
- **Bayesian meta-analysis** -- Use informative or skeptical priors to incorporate external information, handle sparse data, and produce posterior probability statements that are more intuitive than frequentist confidence intervals

## Common Mistakes
- Pooling clinically incomparable studies where a single summary estimate is meaningless
- Ignoring high heterogeneity and reporting only the pooled estimate as if studies agree
- Reporting only the pooled estimate without confidence intervals, prediction intervals, or heterogeneity measures
- Using Cohen's benchmarks for small/medium/large effects without considering what is clinically meaningful in the specific domain
- Failing to distinguish between statistical significance of the pooled effect and clinical importance of its magnitude
` },
  { id: 'research-questions', name: 'Research Question Development', category: 'research', description: 'Formulate clear, focused, and researchable questions using established frameworks like PICO and FINER.', tags: ['questions', 'PICO', 'FINER', 'hypothesis'], downloads: 6120, badge: 'popular', date: '2026-01-08', content: `---
name: Research Question Development
trigger: When asked to develop or refine research questions
version: 1.0.0
---

# Research Question Development

## Purpose
Craft precise, answerable research questions that guide every subsequent decision about study design, methodology, and analysis. A well-formulated research question is the single most important element of a study because it determines what methods are appropriate, what data to collect, and what constitutes an answer. Transforming broad curiosity into focused, researchable questions is a skill that distinguishes productive researchers from those who generate data without advancing knowledge.

## When to Trigger
- When beginning a new research project and needing to define its scope
- When a broad topic needs to be narrowed into a testable, bounded inquiry
- When existing research questions are vague and need sharpening for grant applications or ethics review
- When pivoting a research direction based on preliminary findings or literature review results

## Context Gathering
Before starting, check:
- What is the broad topic or problem area the researcher is interested in?
- What does the existing literature say -- are there established gaps or contradictions to target?
- What methodological resources and constraints exist (time, funding, access to participants, available instruments)?
- Who are the intended stakeholders for this research (academic community, clinicians, policymakers, industry)?

## Core Rules

1. **Apply the FINER criteria.** Every question must be Feasible (can be answered with available resources), Interesting (to the researcher and the field), Novel (adds something new), Ethical (can be studied without harm), and Relevant (matters to stakeholders). Questions that fail any criterion will produce studies that fail at the same point.
2. **Use appropriate frameworks.** PICO for clinical intervention questions, SPIDER for qualitative studies, PEO for observational research, ECLIPSE for health services, and CIMO for organizational design research. Match framework to methodology because the framework structures how you think about the question.
3. **Distinguish question types explicitly.** Descriptive questions (what is the prevalence of X?) demand surveys or cross-sectional designs. Relational questions (is X associated with Y?) require correlational designs. Causal questions (does X cause Y?) need experiments or strong quasi-experiments. Mismatching question type and design produces unanswerable studies.
4. **Specify variables and population with precision.** Name the independent variable, dependent variable, population, setting, and timeframe explicitly. Ambiguity in the research question cascades into ambiguity in methods, measures, and interpretation, wasting resources at every stage.
5. **Iterate through literature.** Draft an initial question, review existing evidence, then refine to target genuine gaps. Ensure originality without losing feasibility, as the most elegant question is worthless if it cannot be studied.
6. **Define the scope boundary.** Specify what the question does NOT include. Explicit exclusions prevent scope creep during data collection and analysis, and signal to reviewers that the researcher has thought carefully about boundaries.
7. **Test the question against analysis.** Before finalizing, ask: what statistical test or analytical approach would answer this question, and what data would that require? If you cannot specify the analysis, the question is not yet precise enough.
8. **Consider multiple levels of analysis.** Determine whether the question operates at the individual, group, organizational, or population level. Multi-level questions require multi-level designs and analyses, so clarity here prevents methodological confusion later.
9. **Formulate secondary questions deliberately.** Secondary questions should complement the primary question by addressing mechanisms, moderators, or boundary conditions. They are not afterthoughts but planned extensions that enrich the study's contribution.
10. **Align with theoretical frameworks.** Ground the question in existing theory to explain why you expect a relationship and what mechanism might underlie it. Atheoretical questions produce findings that are difficult to interpret or integrate into the literature.

## Output Format
Primary research question stated in full with all elements identified, 2-3 secondary questions with their relationship to the primary question explained, the framework used with justification, operational variable definitions, a brief justification linking each question to identified literature gaps, and a preliminary indication of the study design each question implies.

## Examples

### Example 1: Educational technology study
**Prompt:** "Develop research questions about AI tutoring tools in undergraduate education"
Apply PICO: Population = undergraduate STEM students, Intervention = AI-powered adaptive tutoring, Comparison = traditional human tutoring, Outcome = exam performance and self-efficacy. Primary question: "Among undergraduate STEM students, how does AI-powered adaptive tutoring compare to traditional human tutoring in improving exam performance over one semester?" Secondary questions address mechanisms (engagement patterns) and moderators (prior achievement level).

## Advanced Techniques
- **Question decomposition** -- Break complex questions into sub-questions that can each be addressed by a specific method or data source, then re-integrate findings during interpretation
- **Reverse engineering from gaps** -- Start with a specific literature gap statement and work backward to construct the question that, if answered, would fill that gap precisely
- **Stakeholder co-design** -- Involve practitioners, patients, or community members in question formulation to ensure relevance and increase the likelihood of impact
- **Feasibility pre-check** -- Before committing to a question, conduct a rapid feasibility assessment covering sample access, measurement availability, timeline, and budget constraints

## Common Mistakes
- Questions that are too broad to answer in a single study, leading to unfocused designs
- Value-laden or leading questions that presuppose the answer (e.g., "Why is X better than Y?")
- Questions already conclusively answered in existing literature, which wastes resources and adds nothing
- Confusing a research topic with a research question -- "social media and mental health" is a topic, not a question
- Writing questions that sound impressive but cannot be operationalized into measurable variables
` },
  { id: 'hypothesis-development', name: 'Hypothesis Development', category: 'research', description: 'Develop testable hypotheses with clear variables, directionality, and falsifiability criteria.', tags: ['hypothesis', 'variables', 'prediction', 'testing'], downloads: 4280, badge: '', date: '2026-02-14', content: `---
name: Hypothesis Development
trigger: When asked to formulate or refine research hypotheses
version: 1.0.0
---

# Hypothesis Development

## Purpose
Translate research questions into testable, falsifiable hypotheses that define the expected relationship between variables with enough precision to guide statistical testing and interpretation. Well-constructed hypotheses serve as the bridge between theory and data, specifying exactly what pattern of results would support or refute the proposed explanation. They prevent post-hoc rationalization by committing the researcher to predictions before data collection begins.

## When to Trigger
- When a research question has been finalized and needs to be converted into testable predictions
- When designing an experiment or quantitative study that requires pre-specified expected outcomes
- When pre-registering a study and needing to formally document expected results
- When a reviewer or advisor requests clearer, more specific predictions

## Context Gathering
Before starting, check:
- What does existing theory predict about the relationship between the variables of interest?
- What have prior empirical studies found -- is there enough evidence to justify a directional hypothesis?
- What instruments and scales are available to operationalize each variable?
- What is the planned statistical test, and does the hypothesis align with its requirements?

## Core Rules

1. **State null and alternative hypotheses.** H0 predicts no effect or relationship; H1 predicts the specific expected outcome. Both must be mutually exclusive and exhaustive. Writing both forces clarity about what "no finding" means and prevents moving goalposts after data collection.
2. **Specify directionality deliberately.** Choose one-tailed (directional: X increases Y) or two-tailed (non-directional: X affects Y) based on theory and prior evidence. Justify the choice explicitly, as it affects power calculations and p-value interpretation. Default to two-tailed unless strong theory supports directionality.
3. **Define operationalized variables.** State exactly how each variable is measured -- instrument, scale, units, and scoring method. A hypothesis is only testable if variables are operationalized, and vague operationalizations produce ambiguous results.
4. **Ground in theory or evidence.** Link each hypothesis to existing theoretical frameworks or empirical findings. Explain the mechanism by which the relationship is expected to occur, because hypotheses without theoretical grounding are mere guesses.
5. **Ensure falsifiability.** Specify what evidence would reject the hypothesis. If no possible data could disprove it, the hypothesis is not scientific. Include the threshold for rejection (e.g., alpha level, minimum effect size of interest).
6. **Distinguish primary from secondary hypotheses.** Label hypotheses as primary (the main question) or secondary/exploratory (additional questions of interest). This hierarchy determines multiple comparison corrections and prevents p-hacking across many tests.
7. **Align hypotheses with the analysis plan.** Each hypothesis should map directly to a specific statistical test. If the hypothesis requires a t-test, the variables must be structured for a t-test. Misalignment between hypothesis and analysis reveals unclear thinking.
8. **Consider effect size in the prediction.** When possible, specify not just the direction but the expected magnitude of the effect. This enables meaningful power analysis and distinguishes statistically significant but trivially small effects from meaningful ones.
9. **Account for potential confounders.** State which variables will be controlled and why. A hypothesis that ignores known confounders will produce results that cannot be interpreted causally, even if statistically significant.
10. **Pre-register the hypothesis.** Commit to the exact wording on OSF, AsPredicted, or in a registered report before data collection. Pre-registration is the strongest defense against the temptation to revise hypotheses after seeing results.

## Output Format
Formal H0 and H1 statements with explicit operationalizations, variable definitions including measurement instruments and scales, theoretical rationale (2-3 sentences per hypothesis), directionality justification with reasoning, proposed statistical test with alpha level, expected effect size with source, and designation as primary or secondary hypothesis.

## Examples

### Example 1: Educational intervention study
**Prompt:** "Develop hypotheses for a study testing spaced retrieval practice on exam performance"
H0: There is no difference in final exam scores between students using spaced retrieval practice and students using massed re-reading. H1: Students using spaced retrieval practice will score higher on the cumulative final exam (measured by percentage correct) than students using massed re-reading. Directional hypothesis justified by desirable difficulty theory and 15+ prior experiments showing spacing effects. Proposed test: independent samples t-test, alpha = 0.05, expected d = 0.60 based on Cepeda et al. (2006) meta-analysis.

## Advanced Techniques
- **Competing hypotheses** -- Formulate rival hypotheses derived from different theories to design a study that can discriminate between them, producing a stronger theoretical contribution regardless of outcome
- **Quantitative predictions** -- Move beyond directional hypotheses to predict specific numerical outcomes based on computational models, enabling stronger tests of theory
- **Equivalence hypotheses** -- Use TOST (Two One-Sided Tests) to formally test whether an effect is practically equivalent to zero, rather than merely failing to reject the null
- **Bayesian hypothesis specification** -- Define prior distributions for expected effects to enable Bayesian updating and sequential analysis with optional stopping

## Common Mistakes
- Vague predictions without measurable outcomes that cannot be confirmed or disconfirmed
- Hypotheses that cannot be tested with available methods or within practical constraints
- Confusing hypotheses with research questions or goals -- a hypothesis is a specific, testable prediction
- Writing directional hypotheses without sufficient theoretical or empirical justification
- Generating too many hypotheses without considering the multiple comparisons problem
` },
  { id: 'research-proposal', name: 'Research Proposal Writing', category: 'research', description: 'Write compelling research proposals with clear objectives, methodology, timeline, and significance.', tags: ['proposal', 'planning', 'methodology', 'funding'], downloads: 7210, badge: 'popular', date: '2026-01-05', content: `---
name: Research Proposal Writing
trigger: When asked to write or improve a research proposal
version: 1.0.0
---

# Research Proposal Writing

## Purpose
Craft persuasive, methodologically sound research proposals that clearly articulate significance, innovation, and feasibility to convince reviewers the research is worth funding or institutional approval. A strong proposal tells a compelling story: here is a problem that matters, here is what we do not yet know, here is how I will find out, and here is why I am the right person to do it. Proposal writing is a distinct skill from conducting research -- it requires persuasion combined with scientific rigor.

## When to Trigger
- When applying for grant funding from any agency (NIH, NSF, private foundations, internal grants)
- When preparing a thesis or dissertation proposal for committee approval
- When submitting a research plan for IRB or institutional review
- When developing a collaborative research project that needs a formal written plan

## Context Gathering
Before starting, check:
- What is the specific funding mechanism or review process, and what are its formatting and content requirements?
- What are the funder's stated priorities, and how does this research align with their mission?
- What preliminary data or pilot results are available to demonstrate feasibility?
- Who are the likely reviewers, and what level of methodological detail will they expect?

## Core Rules

1. **Lead with significance.** Open with the problem's importance, who it affects, and what happens without this research. Hook the reader in the first paragraph, because reviewers who are not engaged by the first page rarely become enthusiastic by the last.
2. **Establish the gap clearly.** Demonstrate mastery of existing literature, then pinpoint exactly what is missing and why your study fills that gap uniquely. The gap statement is the pivot on which the entire proposal turns -- without it, the study has no justification.
3. **Detail methodology precisely.** Describe design, participants, procedures, instruments, and analysis step-by-step. Reviewers reject vague methods because they cannot evaluate feasibility or rigor. Include power analysis for quantitative studies and saturation strategy for qualitative.
4. **Address feasibility head-on.** Include a realistic timeline (Gantt chart), budget justification, preliminary data or pilot results, and team qualifications. Feasibility concerns are the most common reason good ideas are not funded.
5. **Articulate innovation explicitly.** State what is new -- novel method, unexplored population, new application, or theoretical contribution. Differentiate from prior work in concrete terms, not vague claims of being "the first."
6. **Include alternative strategies for each aim.** Describe what could go wrong and what you will do about it. Reviewers want to see contingency planning because it signals research maturity and realistic expectations.
7. **Write the specific aims page as a standalone document.** For grant proposals, the specific aims page is the most important single page. It must work as an independent summary that captures the problem, approach, aims, and expected impact.
8. **Tailor the proposal to the review criteria.** Study the scoring rubric (e.g., NIH's five review criteria, NSF's intellectual merit and broader impacts). Organize the proposal so reviewers can easily assign scores to each criterion.
9. **Use preliminary data strategically.** Pilot data should demonstrate that the approach works and that you can execute it, not that the project is already done. Too much preliminary data suggests the work is not novel; too little suggests it is not feasible.
10. **Have the proposal reviewed before submission.** Ask colleagues who are not familiar with the project to read for clarity, and ask field experts to evaluate scientific merit. Internal review before external submission dramatically improves success rates.

## Output Format
Structured proposal with title, abstract or project summary, specific aims, background and significance with literature synthesis, innovation statement, detailed approach with methodology, timeline (Gantt chart), budget overview with justification, personnel qualifications, and formatted references. Follow the exact formatting requirements of the target funding mechanism.

## Examples

### Example 1: NIH R01 proposal structure
**Prompt:** "Write a research proposal for studying microbiome-gut-brain axis effects on anxiety disorders"
Lead with the public health burden of anxiety disorders and treatment gaps. Establish the gap: animal models show microbiome-brain pathways but human translational studies are lacking. Detail a longitudinal mixed-methods design with fecal microbiome sequencing, fMRI, and clinical outcomes. Present preliminary data from a pilot study showing microbiome differences in anxious vs. non-anxious participants. Structure the approach around 3 specific aims that are related but independently achievable.

## Advanced Techniques
- **Reviewer empathy mapping** -- Identify likely reviewer expertise and tailor the level of methodological detail, background explanation, and jargon accordingly
- **Red team review** -- Before submission, have colleagues attempt to find every weakness and write mock reviewer critiques, then revise to preemptively address each concern
- **Logic model development** -- Create a visual logic model showing inputs, activities, outputs, outcomes, and impact to demonstrate the conceptual clarity of the project
- **Resubmission strategy** -- If building on a prior unsuccessful submission, address every reviewer concern explicitly in an introduction page and demonstrate meaningful changes throughout

## Common Mistakes
- Burying the research question deep in the text instead of stating it prominently and early
- Overpromising outcomes without evidence of feasibility, which destroys credibility
- Submitting without aligning to the funder's priorities and review criteria
- Writing methods so vaguely that reviewers cannot evaluate whether the approach will work
- Treating the proposal as a formality rather than a persuasive argument that must compete against other excellent proposals
` },
  { id: 'irb-application', name: 'IRB Application', category: 'research', description: 'Prepare thorough IRB/ethics board applications with proper risk assessment and participant protections.', tags: ['IRB', 'ethics', 'compliance', 'human-subjects'], downloads: 3180, badge: '', date: '2026-03-02', content: `---
name: IRB Application
trigger: When asked to prepare an IRB or ethics board application
version: 1.0.0
---

# IRB Application

## Purpose
Prepare complete, approvable Institutional Review Board applications that demonstrate adequate participant protections and ethical research conduct while minimizing revision requests through thorough initial submissions. The IRB application is not a bureaucratic hurdle -- it is a systematic process for thinking through potential harms, ensuring informed consent is genuine, and protecting both participants and institutions. A well-prepared application typically clears review in one round; a poorly prepared one can delay research by months.

## When to Trigger
- When any research involving human participants needs ethics review before data collection
- When modifying an existing protocol and needing an amendment to the original IRB approval
- When conducting secondary analysis of identifiable data that may require new consent or exemption
- When collaborating across institutions and needing to establish reliance agreements between IRBs

## Context Gathering
Before starting, check:
- What review category does this study likely fall into (exempt, expedited, or full board)?
- Does the study involve vulnerable populations that require additional protections?
- What specific forms and templates does the institution's IRB require?
- Are there federal regulations (HIPAA, FERPA) or international regulations (GDPR) that apply to the data?

## Core Rules

1. **Classify review level correctly.** Determine if the study qualifies for exempt, expedited, or full board review based on risk level, population vulnerability, and data sensitivity. Cite the specific exempt category (45 CFR 46.104) if applicable, because incorrect classification delays review and damages credibility.
2. **Describe risks and mitigation thoroughly.** List all physical, psychological, social, economic, and legal risks however unlikely. For each risk, describe specific mitigation strategies and their adequacy. IRBs reject applications not because risks exist, but because researchers have not demonstrated awareness of them.
3. **Detail informed consent procedures.** Specify how consent is obtained, document the process for vulnerable populations (minors, prisoners, cognitively impaired), and address consent waivers with justification per 45 CFR 46.116. Include the process for ongoing consent in longitudinal studies.
4. **Address data protection comprehensively.** Describe collection methods, storage locations, access controls, de-identification procedures, retention period, and destruction procedures. Reference HIPAA, FERPA, or GDPR as applicable, specifying exactly which provisions apply and how compliance is maintained.
5. **Include all required documents.** Consent forms, recruitment materials (flyers, emails, social media posts), survey instruments, interview guides, debriefing scripts, and data management plans. Every document participants see must be submitted, and the IRB will reject incomplete packages.
6. **Plan for incidental findings.** Define what constitutes an incidental finding in your study context, specify the procedure for handling them (e.g., referral to appropriate services), and include this plan in both the application and consent form.
7. **Address recruitment specifics.** Describe how participants are identified, who makes initial contact, what incentives are offered, and how coercion is avoided. For online recruitment, specify platform-specific policies and data handling.
8. **Document training and qualifications.** Confirm that all research personnel have completed required CITI or equivalent training. Specify who will administer consent and collect data, and what supervision is provided for trainees.
9. **Address cultural and linguistic considerations.** If participants speak languages other than English, describe translation and back-translation procedures for all materials. Consider cultural appropriateness of questions and consent processes.
10. **Plan the amendment and reporting process.** Describe how protocol deviations, adverse events, and unanticipated problems will be reported to the IRB. Include the process for requesting amendments when changes become necessary during the study.

## Output Format
Completed IRB application form sections following the institution's template, consent form(s) at 8th-grade reading level, recruitment materials for each recruitment channel, all research instruments, risk-benefit assessment summary with mitigation table, data management plan, and a checklist of all submitted documents.

## Examples

### Example 1: Online survey with sensitive topics
**Prompt:** "Prepare an IRB application for a survey study on workplace harassment experiences"
Classify as expedited review (minimal risk, sensitive topic). Address psychological risks from recalling harassment experiences with specific mitigations: skip logic for distressing questions, crisis hotline information on every page, debriefing with resources. Detail online consent process with comprehension check questions. Address data security for sensitive disclosures: encrypted survey platform, no IP address collection, de-identification at download. Include all recruitment emails, the complete survey instrument, and debriefing page.

## Advanced Techniques
- **Layered consent** -- For complex studies, use a tiered consent process where participants consent to the main study first, then separately consent to optional components (biobanking, future contact, data sharing)
- **Process consent for vulnerable populations** -- Instead of one-time consent, implement ongoing verbal assent checks at each research encounter for participants with fluctuating capacity
- **Reliance agreements for multi-site studies** -- Establish a single IRB of record using the SMART IRB platform to avoid duplicative reviews across institutions while maintaining site-specific protections
- **Rapid IRB turnaround strategies** -- Schedule a pre-submission consultation with the IRB coordinator, use the institution's exact templates, and submit during low-volume periods to minimize review time

## Common Mistakes
- Underestimating risks to speed approval, which backfires when the IRB requests major revisions
- Using jargon in consent forms instead of writing at an 8th-grade reading level
- Forgetting to address incidental findings protocols, especially in studies involving health data or imaging
- Submitting incomplete packages missing instruments or recruitment materials, triggering administrative holds
- Assuming online research is automatically exempt when it may involve identifiable data or sensitive topics
` },
  { id: 'methodology-selection', name: 'Methodology Selection', category: 'research', description: 'Select the most appropriate research methodology by matching design to question type and constraints.', tags: ['methodology', 'design', 'qualitative', 'quantitative'], downloads: 5530, badge: 'popular', date: '2026-01-22', content: `---
name: Methodology Selection
trigger: When asked to choose or justify a research methodology
version: 1.0.0
---

# Methodology Selection

## Purpose
Match the research question to the optimal methodology by evaluating epistemological alignment, practical constraints, and analytical requirements to ensure the design can actually answer the question posed. Methodology selection is the most consequential decision in research design because a mismatched method either cannot answer the question or produces answers that lack credibility. This skill requires understanding the full landscape of available approaches and making a principled choice among them.

## When to Trigger
- When a research question has been formulated and the study design needs to be determined
- When evaluating whether a proposed methodology is appropriate for the stated research goals
- When a reviewer or advisor questions the choice of method and a justification is needed
- When practical constraints require reconsidering the originally planned approach

## Context Gathering
Before starting, check:
- What type of question is being asked (descriptive, relational, causal, exploratory, evaluative)?
- What is the researcher's epistemological stance (positivist, interpretivist, pragmatist, critical)?
- What are the practical constraints (budget, timeline, sample access, researcher expertise, available instruments)?
- What methods have prior studies on this topic used, and what were their acknowledged limitations?

## Core Rules

1. **Start with the question type.** Descriptive questions need surveys or observational designs. Causal questions need experiments or quasi-experiments. Exploratory questions need qualitative approaches. The question determines the method, never the reverse. If you choose a method first, you will distort the question to fit it.
2. **Consider the paradigm.** Positivist research requires quantitative methods with hypothesis testing. Interpretivist research uses qualitative methods for meaning-making. Pragmatist research uses mixed methods. Critical research prioritizes emancipatory approaches. The paradigm shapes what counts as valid evidence.
3. **Evaluate practical constraints honestly.** Access to participants, timeline, budget, available instruments, and researcher expertise all constrain methodology. The best design you cannot execute is useless, and an ambitious but poorly executed study is worse than a modest but rigorous one.
4. **Assess internal vs. external validity tradeoffs.** RCTs maximize internal validity but may lack generalizability. Observational studies have external validity but weaker causal inference. Name the tradeoff explicitly so readers can evaluate the conclusions appropriately.
5. **Plan for threats to validity.** Identify the top 3 threats (selection bias, attrition, confounding, social desirability, recall bias) and describe how the chosen design mitigates each. Unaddressed threats undermine the entire study.
6. **Consider mixed methods when questions span types.** If the research requires both measuring outcomes and understanding experiences, a single-method study will leave important questions unanswered. Mixed methods should be considered whenever the question has both quantitative and qualitative dimensions.
7. **Evaluate the evidence hierarchy in context.** While RCTs are gold standard for causal questions, they are inappropriate for many research questions. Match the level of evidence to the question type rather than defaulting to the highest possible level.
8. **Assess measurement feasibility.** The best design is meaningless if the key constructs cannot be validly measured. Before committing to a methodology, confirm that reliable and valid instruments exist or can be developed within the project timeline.
9. **Plan the analysis before collecting data.** The chosen methodology must connect to a clear analytical strategy. If the analytical approach is unclear, the methodology choice is not yet justified because you cannot demonstrate it will produce interpretable results.
10. **Document the decision rationale.** Write a methodology justification that explains why the chosen approach is optimal, what alternatives were considered, and why they were rejected. This transparency strengthens the proposal and manuscript.

## Output Format
Recommended methodology with detailed justification, comparison table of 2-3 alternative designs with pros and cons for each, identified validity threats with specific mitigation strategies, alignment matrix mapping research questions to methods, and a brief statement of the epistemological stance informing the choice.

## Examples

### Example 1: Workplace intervention study
**Prompt:** "Select a methodology for studying the impact of flexible work policies on employee wellbeing"
The causal question suggests an experimental approach, but random assignment of work policies is rarely feasible. Recommend a quasi-experimental difference-in-differences design comparing companies that adopted flexible policies to matched comparators. Alternative 1: RCT (strongest causal inference but likely infeasible). Alternative 2: cross-sectional survey (feasible but cannot establish causation). Alternative 3: mixed methods embedding qualitative interviews to explain mechanisms. Address threats: selection bias via propensity score matching, attrition tracking, and confounding from concurrent organizational changes.

## Advanced Techniques
- **Design triangulation** -- Use multiple complementary methods that compensate for each other's weaknesses, such as combining experimental causal evidence with qualitative process evidence
- **Pilot-driven method selection** -- Conduct a small pilot study to test the feasibility of the preferred method before committing, especially when access to participants or measurement quality is uncertain
- **Methodological consultation** -- Engage a methodologist outside your field who may identify blind spots in your design thinking and suggest approaches common in other disciplines
- **Adaptive designs** -- For uncertain contexts, consider sequential designs that allow methodology adjustments based on interim results while maintaining statistical rigor

## Common Mistakes
- Choosing a method because it is familiar rather than appropriate for the question
- Ignoring mixed-methods designs when questions span descriptive, causal, and exploratory types
- Failing to justify why alternative designs were rejected, leaving reviewers to wonder
- Selecting the most rigorous design without considering whether it is feasible to execute well
- Treating methodology as a technical choice disconnected from epistemological commitments
` },
  { id: 'survey-design', name: 'Survey Design', category: 'research', description: 'Design valid and reliable surveys with proper question types, scales, and administration strategies.', tags: ['survey', 'questionnaire', 'scales', 'measurement'], downloads: 6780, badge: 'popular', date: '2026-01-10', content: `---
name: Survey Design
trigger: When asked to create, review, or improve a survey instrument
version: 1.0.0
---

# Survey Design

## Purpose
Create surveys that produce valid, reliable data by following measurement science principles to design questions that respondents can understand and answer accurately. Survey design is deceptively difficult because poorly worded questions, biased response options, and illogical ordering systematically distort the data in ways that cannot be fixed during analysis. A well-designed survey minimizes measurement error, maximizes response rates, and produces data that actually measures what the researcher intends.

## When to Trigger
- When collecting self-report data from participants via questionnaire or structured interview
- When adapting an existing validated instrument for a new population or context
- When developing a new measurement instrument where no validated scale exists
- When reviewing or improving a draft survey before pilot testing or deployment

## Context Gathering
Before starting, check:
- What constructs need to be measured, and are there existing validated instruments available?
- What is the target population's literacy level, language, and cultural context?
- What is the administration mode (online, paper, telephone, in-person) and how does it affect design?
- What is the maximum acceptable survey length given the population and incentive structure?

## Core Rules

1. **Define constructs before writing items.** Clearly operationalize each variable you want to measure and map items to constructs in a specification table. This prevents both gaps (unmeasured facets) and redundancy (too many items per facet), and ensures content validity from the start.
2. **Use validated scales when available.** Check the literature for existing instruments with established reliability and validity. Adapt rather than reinvent, but always get permission and cite the original. Using validated scales also enables comparison with prior research findings.
3. **Write clear, unbiased items.** Use simple language, avoid double-barreled questions, leading wording, and double negatives. Each item should measure exactly one thing, because ambiguous items produce data that cannot be meaningfully interpreted.
4. **Structure response options properly.** Use balanced Likert scales (typically 5 or 7 points) with labeled endpoints. Decide on middle option (neutral) vs. forced choice deliberately based on whether a neutral position is meaningful. Keep response options exhaustive and mutually exclusive.
5. **Order questions strategically.** Start with engaging, non-sensitive items to build momentum. Group by topic for cognitive coherence. Place demographics at the end. Randomize item order within blocks to reduce order effects that bias responses to later items.
6. **Design skip logic carefully.** Map branching paths before building the survey. Test every logical path to ensure no respondent encounters irrelevant questions or dead ends. Document the skip logic in a flow diagram for transparency.
7. **Include attention and quality checks.** Embed 1-2 instructed response items ("Please select Strongly Agree") to identify careless respondents. Include a progress bar to reduce abandonment. Consider including a speeding threshold to flag responses completed impossibly fast.
8. **Pre-test with cognitive interviews.** Before pilot testing, conduct think-aloud cognitive interviews with 5-8 members of the target population. Ask them to verbalize their thought process while answering each question to identify misunderstandings invisible to the designer.
9. **Optimize for the administration mode.** Online surveys need mobile-responsive design and shorter matrix questions. Paper surveys need clear visual layout and explicit instructions. Telephone surveys need shorter items and fewer response options. Each mode has constraints that affect item design.
10. **Minimize respondent burden.** Calculate the estimated completion time and ruthlessly cut items that do not directly address a research question. Longer surveys produce lower response rates, more missing data, and satisficing behavior that degrades data quality.

## Output Format
Survey instrument with introduction text explaining purpose and confidentiality, section headers, numbered items with response options, skip logic notation or flow diagram, item-to-construct mapping table, estimated completion time, and administration instructions for data collectors.

## Examples

### Example 1: Employee engagement survey
**Prompt:** "Design a survey measuring remote worker engagement and productivity"
Define constructs: engagement (vigor, dedication, absorption from UWES), perceived productivity (self-rated output quality and quantity), and remote work conditions (workspace quality, technology access, social isolation). Use the validated UWES-9 for engagement. Develop new items for remote-specific conditions using cognitive interview testing. Structure with engaging remote work experience questions first, engagement scale in the middle, demographics last. Include one attention check. Target 10-minute completion for high response rates.

## Advanced Techniques
- **Anchoring vignettes** -- Include brief scenario descriptions alongside Likert items to calibrate response scales across respondents who may interpret scale points differently
- **Item response theory analysis** -- Use IRT models during pilot testing to evaluate item difficulty and discrimination, removing items that do not differentiate well between respondents at different trait levels
- **Adaptive testing** -- Implement computerized adaptive testing that selects items based on prior responses, reducing survey length while maintaining measurement precision
- **Matrix sampling** -- When measuring many constructs, randomly assign different subsets of items to different respondents to reduce individual burden while covering all constructs across the sample

## Common Mistakes
- Double-barreled questions asking about two things at once, making responses uninterpretable
- Leading or loaded question wording that biases responses toward a particular answer
- Surveys exceeding 15 minutes without strong justification, leading to attrition and satisficing
- Failing to pilot test the survey with members of the actual target population
- Using agree/disagree scales when item-specific response options would reduce acquiescence bias
` },
  { id: 'questionnaire-validation', name: 'Questionnaire Validation', category: 'research', description: 'Validate survey instruments through reliability testing, factor analysis, and convergent/discriminant validity.', tags: ['validation', 'reliability', 'factor-analysis', 'psychometrics'], downloads: 2890, badge: '', date: '2026-03-10', content: `---
name: Questionnaire Validation
trigger: When asked to validate a survey or questionnaire instrument
version: 1.0.0
---

# Questionnaire Validation

## Purpose
Establish that a measurement instrument actually measures what it claims to, consistently and accurately, following psychometric standards to demonstrate both validity and reliability. Instrument validation is essential because using an unvalidated measure is like using an uncalibrated thermometer -- you get numbers, but they may have no relationship to reality. Rigorous validation requires multiple studies, multiple samples, and multiple forms of evidence converging on the conclusion that the instrument works.

## When to Trigger
- When a new questionnaire has been developed and needs psychometric evaluation before use in research
- When adapting an existing validated instrument for a new population, language, or cultural context
- When reviewers or advisors question the validity of a measurement tool used in a study
- When conducting a psychometric study as the primary research contribution

## Context Gathering
Before starting, check:
- Is this a newly developed instrument or an adaptation of an existing one?
- What is the theoretical structure expected (number of factors, factor correlations)?
- What is the available sample size, and is it sufficient for both EFA and CFA on separate samples?
- What criterion or gold-standard measures exist for establishing convergent and discriminant validity?

## Core Rules

1. **Assess content validity first.** Convene an expert panel (minimum 5 experts) to rate item relevance and clarity. Calculate Content Validity Index (CVI > 0.78 per item, S-CVI/Ave > 0.90). Content validity is the foundation because statistically sound items that do not represent the construct are precisely measuring the wrong thing.
2. **Test reliability with appropriate metrics.** Cronbach's alpha (> 0.70) for internal consistency, test-retest ICC for temporal stability, and inter-rater kappa for observer-rated measures. Report confidence intervals for all reliability estimates because point estimates alone are insufficient for evaluating measurement quality.
3. **Run exploratory factor analysis (EFA).** Use a development sample with at least 5-10 participants per item. Check KMO (> 0.70) and Bartlett's test. Extract factors using parallel analysis or MAP criteria. Rotate with oblimin if factors are expected to correlate, varimax if orthogonal. Remove items with loadings below 0.40 or cross-loadings above 0.32.
4. **Confirm with confirmatory factor analysis (CFA).** Use a separate, independent sample. Report multiple fit indices: CFI > 0.95, RMSEA < 0.06 with 90% CI, SRMR < 0.08. Assess modification indices cautiously and only make theoretically justified changes, as data-driven modifications capitalize on sample-specific idiosyncrasies.
5. **Establish convergent and discriminant validity.** Correlate with established instruments measuring similar constructs (convergent: r > 0.50) and theoretically unrelated constructs (discriminant: r < 0.30). Report Average Variance Extracted (AVE > 0.50) and ensure AVE exceeds squared inter-factor correlations for discriminant validity.
6. **Conduct item analysis systematically.** Examine item means, standard deviations, skewness, corrected item-total correlations (> 0.30), and floor/ceiling effects. Items with poor statistical properties should be flagged regardless of their content validity ratings.
7. **Test measurement invariance.** If the instrument will be used across groups (gender, age, culture), test configural, metric, and scalar invariance using multi-group CFA. Without invariance, group comparisons on the measured construct may be invalid.
8. **Evaluate criterion validity when possible.** Correlate instrument scores with objective behavioral outcomes, clinical diagnoses, or performance measures. Predictive validity (scores predict future outcomes) is more compelling than concurrent validity (scores correlate with current criteria).
9. **Report the full validation process transparently.** Include items that were dropped and why, model modifications and their justification, and all fit indices (not just favorable ones). Selective reporting of validation evidence undermines the entire enterprise.
10. **Plan for ongoing validation.** A single validation study is necessary but not sufficient. Recommend replication in independent samples, cross-cultural validation, and periodic re-evaluation as the construct or population evolves over time.

## Output Format
Validation report with detailed sample characteristics for each sample, item analysis results table, EFA results with factor loadings and variance explained, CFA results with fit indices and standardized loadings, reliability coefficients with confidence intervals, convergent and discriminant validity correlations, measurement invariance results if applicable, final instrument with scoring instructions, and norms if sample permits.

## Examples

### Example 1: New resilience scale validation
**Prompt:** "Validate a 20-item workplace resilience questionnaire"
Recruit 600 working adults, randomly split into EFA sample (n=300) and CFA sample (n=300). Expert panel of 7 I/O psychologists rates content validity (target S-CVI/Ave > 0.90). Run EFA extracting factors via parallel analysis. CFA on holdout sample tests the EFA-derived structure. Convergent validity with Connor-Davidson Resilience Scale (expect r > 0.55). Discriminant validity with job satisfaction measure (expect r < 0.30). Test measurement invariance across gender and age groups. Report alpha, test-retest ICC at 2 weeks, and scoring instructions.

## Advanced Techniques
- **Bifactor modeling** -- Test a bifactor structure to separate the general factor from specific subscale factors, which reveals whether subscale scores provide information beyond the total score
- **IRT-based validation** -- Supplement classical test theory with item response theory to evaluate item functioning across the full trait continuum and identify items that work well at specific severity levels
- **Differential item functioning (DIF)** -- Use DIF analysis to detect items that function differently across demographic groups even when trait levels are equal, which threatens measurement fairness
- **Response process validity** -- Combine cognitive interview data with response time analysis to provide evidence that respondents interpret and process items as intended

## Common Mistakes
- Using the same sample for EFA and CFA, which capitalizes on sample-specific characteristics
- Modifying the CFA model post-hoc without cross-validating in a new sample
- Claiming validity from a single study or single method when multiple forms of evidence are needed
- Reporting only Cronbach's alpha as evidence of reliability while ignoring temporal stability
- Treating factor analysis thresholds as absolute rules rather than guidelines that require contextual judgment
` },
  { id: 'interview-guides', name: 'Interview Guide Design', category: 'research', description: 'Create semi-structured interview guides with open-ended questions, probes, and proper sequencing.', tags: ['interviews', 'qualitative', 'questions', 'probes'], downloads: 4160, badge: '', date: '2026-02-20', content: `---
name: Interview Guide Design
trigger: When asked to create or improve a research interview guide
version: 1.0.0
---

# Interview Guide Design

## Purpose
Design semi-structured interview guides that elicit rich, detailed data while maintaining consistency across interviews and interviewers. The interview guide is the primary instrument in qualitative research -- it must balance structure (ensuring all research questions are addressed) with flexibility (allowing the interviewer to follow unexpected insights and participant-led directions). A well-designed guide produces data that is both deep and comparable across participants.

## When to Trigger
- When planning qualitative data collection through individual or group interviews
- When developing a semi-structured or unstructured interview protocol for a research study
- When adapting an existing interview guide for a new population or research context
- When reviewing a draft guide to improve question quality and sequencing before deployment

## Context Gathering
Before starting, check:
- What are the specific research questions the interviews need to address?
- What is the target population, and what language, literacy, and cultural considerations apply?
- How long will each interview be, and is this realistic for the number of questions planned?
- Will the same interviewer conduct all interviews, or does the guide need to support multiple interviewers?

## Core Rules

1. **Align questions with research questions.** Create a matrix mapping each interview question to the research question it addresses. Ensure full coverage without redundancy, because gaps in the guide produce gaps in the data that cannot be filled after collection is complete.
2. **Use open-ended main questions.** Start each topic with broad, non-leading questions ("Tell me about..." "Describe your experience with..."). Avoid yes/no questions as primary items because they close down conversation and produce thin data.
3. **Prepare layered probes.** For each main question, prepare 3-4 follow-up probes: clarification ("What do you mean by..."), elaboration ("Can you tell me more..."), example-seeking ("Can you give me a specific example?"), and contrast ("How does that compare to..."). Probes are where the richest data comes from.
4. **Sequence from general to specific.** Begin with rapport-building questions, move to central topics, address sensitive issues in the middle (when rapport is highest), and close with reflective or forward-looking questions that leave participants feeling positive about the experience.
5. **Pilot test with at least 3 participants.** Test the guide for clarity, flow, timing, and question sensitivity. Revise based on pilot feedback before full data collection, paying special attention to questions that consistently produce confused or superficial responses.
6. **Include transition phrases between sections.** Write brief bridging statements that signal topic changes ("Now I'd like to shift to talking about..."). Abrupt topic switches disorient participants and disrupt the conversational flow that produces rich data.
7. **Build in flexibility for participant-led exploration.** Include notes indicating where the interviewer should follow the participant's lead even if it departs from the guide. The most valuable qualitative data often emerges from unexpected directions.
8. **Write an opening script that sets expectations.** Cover the study purpose, confidentiality, recording consent, estimated duration, and the participant's right to skip questions or stop at any time. A clear opening reduces anxiety and improves data quality.
9. **Prepare a closing protocol.** Include a wrap-up question ("Is there anything important we haven't discussed?"), a brief summary of what will happen next, and a debriefing for sensitive topics. How you end the interview affects participants' willingness to be contacted again.
10. **Adapt language to the participant population.** Use vocabulary and examples that match participants' lived experience. Academic language creates distance and signals power imbalance. Pre-test the guide with population-representative individuals to catch language problems.

## Output Format
Interview guide with opening script (including consent reminders), section headers with estimated time per section, numbered main questions, indented probes under each question, transition phrases between sections, closing script with debriefing elements, and an appended question-to-research-question alignment matrix.

## Examples

### Example 1: Patient experience study
**Prompt:** "Design an interview guide for exploring cancer survivors' return-to-work experiences"
Open with rapport-building questions about current daily life. Main questions organized around three phases: pre-return anticipation, the return process itself, and post-return adjustment. Include probes for emotional experiences, workplace interactions, and support systems. Sensitive probes about discrimination or inadequate support placed mid-interview. Closing question invites advice for other survivors. Time allocation: 5 min opening, 15 min pre-return, 20 min return process, 15 min adjustment, 5 min closing. Total: 60 minutes.

## Advanced Techniques
- **Photo-elicitation** -- Ask participants to bring or take photos related to the research topic, then use the images as interview prompts to access experiences that are difficult to articulate verbally
- **Timeline mapping** -- Have participants draw a timeline of key events during the interview, then use the visual as a scaffold for detailed narrative questions about specific periods
- **Dyadic interviewing** -- Interview pairs of related participants (couples, colleagues, parent-child) together, using the interaction between them as additional data about shared experiences
- **Critical incident technique** -- Structure questions around specific memorable events rather than general experiences, which produces more concrete and detailed responses

## Common Mistakes
- Leading questions that suggest expected answers, biasing participants toward researcher expectations
- Jargon or academic language that participants may not understand, creating barriers to authentic response
- Overloading the guide with too many questions, resulting in rushed interviews and superficial data
- Failing to pilot test the guide with members of the actual target population
- Treating the guide as a rigid script rather than a flexible framework that adapts to each conversation
` },
  { id: 'focus-groups', name: 'Focus Group Facilitation', category: 'research', description: 'Plan and facilitate focus groups with proper moderation techniques, group dynamics management, and analysis.', tags: ['focus-groups', 'qualitative', 'facilitation', 'group-dynamics'], downloads: 3340, badge: '', date: '2026-02-28', content: `---
name: Focus Group Facilitation
trigger: When asked to plan or facilitate research focus groups
version: 1.0.0
---

# Focus Group Facilitation

## Purpose
Design and moderate focus groups that leverage group interaction to generate insights not available through individual interviews, capturing both consensus and divergent perspectives. Focus groups produce a unique form of data: the interaction itself reveals how people negotiate meaning, challenge assumptions, and construct shared understanding. When properly facilitated, they surface collective norms, shared language, and social dynamics that no other method can access.

## When to Trigger
- When the research question involves understanding shared norms, group perceptions, or collective meaning-making
- When group interaction is expected to generate richer data than individual interviews alone
- When exploring a new topic where the range of views and vocabulary is not yet known
- When stakeholder or community input is needed for program development or evaluation

## Context Gathering
Before starting, check:
- What is the research question, and does it specifically benefit from group interaction data?
- What are the relevant demographic or experiential segments that should form separate groups?
- Is the topic sensitive enough that participants might self-censor in a group setting?
- What facilities, recording equipment, and note-taking support are available?

## Core Rules

1. **Compose groups strategically.** Aim for 6-8 participants per group, homogeneous enough for comfort but diverse enough for varied perspectives. Run 3-5 groups per segment until saturation is reached. Group composition is the most critical design decision because it determines who speaks, what is said, and what is silenced.
2. **Structure the discussion guide with timed sections.** Opening (5 min): introductions and ground rules. Introduction (10 min): broad topic engagement. Transition (10 min): move to key issues. Key (30 min): core research questions. Ending (10 min): summary and final thoughts. This funnel structure warms up participants before addressing the core questions.
3. **Use facilitation techniques actively.** Pause after questions (5-second rule to allow thinking). Use the 5-finger technique for quick polling. Redirect dominant speakers diplomatically ("Let's hear from others on this"). Draw out quiet participants by name with low-pressure invitations.
4. **Capture interaction data explicitly.** Focus groups are about group dynamics, not just individual opinions. Note agreements, disagreements, stories that trigger responses, shifts in opinion, and moments of surprise. This interaction data is what distinguishes focus groups from group interviews.
5. **Manage group effects systematically.** Watch for groupthink, social desirability bias, and dominant voices. Use anonymous written responses before discussion for sensitive topics. Employ ranking exercises to surface hidden disagreements that verbal discussion obscures.
6. **Over-recruit by 20-25%.** Expect 1-2 no-shows per session. If 6-8 participants are needed, invite 8-10. Have a plan for sessions where too few or too many arrive, including graceful ways to turn away excess participants.
7. **Create a welcoming physical environment.** Arrange seating in a circle without barriers. Provide refreshments. Place name tents where all participants can see them. Ensure recording equipment is visible but not intrusive. The environment directly affects participant comfort and openness.
8. **Use activities to vary interaction.** Incorporate card sorting, ranking exercises, scenario discussions, or visual prompts to break the monotony of discussion and engage different thinking styles. Activities also reduce facilitator dependence and give quieter participants structured opportunities to contribute.
9. **Debrief immediately after each session.** The moderator and note-taker should discuss key themes, surprising moments, group dynamics, and methodological reflections within 30 minutes of each session. These debriefing notes capture contextual information that recordings miss.
10. **Analyze across groups, not just within.** The unit of analysis is the group, not the individual. Compare themes, dynamics, and areas of consensus and disagreement across groups to identify patterns that are robust and those that are group-specific.

## Output Format
Focus group plan with recruitment criteria and screening questionnaire, discussion guide with timed sections and activities, facilitator instructions for managing dynamics, analysis framework specifying how interaction data will be coded, participant summary table, and template for post-session debriefing notes.

## Examples

### Example 1: Community health needs assessment
**Prompt:** "Plan focus groups to understand barriers to mental health service access in rural communities"
Compose 4 groups segmented by age (18-35, 36-55) and gender. Recruit through community organizations and healthcare providers. Discussion guide opens with general health conversations, transitions to mental health awareness, then focuses on specific barriers (access, stigma, cost, availability). Include an anonymous card-writing activity where participants list barriers they would not say aloud. Capture interaction data on how participants respond to stigma-related comments. Analyze across groups comparing age and gender differences in perceived barriers.

## Advanced Techniques
- **Online focus groups** -- Use video conferencing platforms with breakout rooms and chat functions to conduct focus groups with geographically dispersed participants, using the chat as a parallel data stream
- **Nominal group technique** -- Combine silent individual brainstorming with round-robin sharing and group ranking to ensure equal participation and quantifiable prioritization of ideas
- **Deliberative focus groups** -- Provide participants with evidence briefings before the discussion to examine informed opinion formation rather than top-of-mind reactions
- **Paired depth interviews** -- For very sensitive topics, conduct mini focus groups of 2-3 participants who know each other to maintain group interaction benefits while increasing comfort

## Common Mistakes
- Groups larger than 10 (unmanageable interaction) or smaller than 4 (limited dynamic)
- Treating focus group data as representative of a population when it reflects group dynamics
- Ignoring group dynamics in the analysis and reporting only individual-level themes
- Asking too many questions and rushing through topics without allowing natural group discussion
- Failing to distinguish between what individuals believe and what the group norm appears to be
` },
  { id: 'ethnographic-research', name: 'Ethnographic Research', category: 'research', description: 'Conduct ethnographic studies with participant observation, field notes, and cultural interpretation.', tags: ['ethnography', 'observation', 'field-notes', 'cultural'], downloads: 2540, badge: '', date: '2026-03-15', content: `---
name: Ethnographic Research
trigger: When asked to plan or conduct ethnographic research
version: 1.0.0
---

# Ethnographic Research

## Purpose
Immerse in a cultural context to understand behaviors, practices, and meaning-making from participants' own perspectives, producing thick description that reveals the cultural logic underlying observed phenomena. Ethnography is distinguished from other qualitative approaches by its emphasis on prolonged engagement, participant observation, and cultural interpretation. It answers questions about how people make sense of their worlds in ways that surveys and experiments fundamentally cannot.

## When to Trigger
- When the research question concerns cultural practices, social norms, or meaning-making in context
- When understanding "how things really work" in a setting requires sustained observation rather than self-report
- When existing literature on a group or phenomenon is thin and exploratory immersion is needed
- When studying phenomena that participants cannot easily articulate because they are embedded in taken-for-granted routines

## Context Gathering
Before starting, check:
- What is the specific cultural setting or community, and what are the access requirements?
- What is the researcher's relationship to the community (insider, outsider, partial insider)?
- How long can the researcher commit to fieldwork, and is it sufficient for the ethnographic aims?
- What ethical considerations are specific to this community (power dynamics, historical exploitation, consent norms)?

## Core Rules

1. **Negotiate access and roles carefully.** Define your observer role on the participant-observation continuum (complete observer to complete participant). Establish relationships with gatekeepers while maintaining independence. Be transparent about research purposes because trust, once broken, cannot be restored.
2. **Write detailed field notes immediately.** Record observations within 24 hours while sensory details are fresh. Separate descriptive notes (what happened), reflective notes (your interpretations), and methodological notes (process decisions). Aim for a 3:1 expansion ratio from jottings to full notes.
3. **Triangulate data sources continuously.** Combine observation, informal conversations, formal interviews, documents, and artifacts. No single source provides a complete picture, and cross-referencing reveals contradictions between what people say and what they do.
4. **Practice reflexivity as methodology.** Document your positionality, assumptions, emotional responses, and how your presence affects the setting. Reflexive journaling is a methodological requirement because the ethnographer is the research instrument and must be calibrated.
5. **Build toward thick description.** Move beyond surface behaviors to interpret meaning, context, and cultural significance. Explain not just what people do, but what they think they are doing and why it matters to them, embedding actions in their cultural web of significance.
6. **Establish a fieldwork rhythm.** Regular presence at consistent times builds familiarity and trust. Vary observation periods to capture different aspects of social life (morning vs. evening, weekday vs. weekend, routine vs. exceptional events).
7. **Attend to power dynamics in the field.** Document who has authority, who is marginalized, whose voices are heard, and whose are silenced. Your analytical position in these dynamics shapes what you can observe and what participants will share.
8. **Use member checking iteratively.** Share emerging interpretations with key informants to test whether your understanding reflects their experience. This is not about validating your interpretation but about deepening it through dialogue.
9. **Document the exit process.** Plan how you will leave the field, including how relationships will be maintained or closed, what you owe to participants, and how findings will be shared back with the community.
10. **Manage the tension between participation and observation.** Too much participation means losing analytical distance; too much observation means lacking the embodied understanding that comes from doing. Consciously adjust your position throughout fieldwork.

## Output Format
Ethnographic account with rich setting description, key themes supported by field note excerpts and participant quotes, analysis of cultural patterns and their significance, researcher reflexivity section documenting positionality and its influence, and theoretical interpretation connecting findings to broader scholarly conversations.

## Examples

### Example 1: Organizational ethnography
**Prompt:** "Conduct an ethnographic study of decision-making culture in a hospital emergency department"
Negotiate access through hospital administration and ED leadership. Spend 3-4 months observing across all shifts, documenting decision-making processes, communication patterns, and hierarchical interactions. Write field notes capturing both routine and crisis decision-making. Conduct formal interviews with doctors, nurses, techs, and administrators. Analyze artifacts (protocols, whiteboard notes, handoff sheets). Reflexive journal addresses the researcher's medical/non-medical background and its effect on observations. Build thick description of how clinical uncertainty is managed through cultural practices.

## Advanced Techniques
- **Multi-sited ethnography** -- Follow a phenomenon, object, or group across multiple locations to understand how culture operates in interconnected but geographically dispersed settings
- **Digital ethnography** -- Extend traditional methods to online spaces, analyzing how cultural practices manifest in social media, forums, and virtual communities while maintaining ethnographic depth
- **Sensory ethnography** -- Attend to non-visual sensory data (sounds, smells, textures, embodied feelings) that traditional observation overlooks but that participants experience as central to their cultural world
- **Collaborative ethnography** -- Involve community members as co-researchers who contribute to design, data collection, and interpretation, shifting the power dynamics of traditional ethnographic research

## Common Mistakes
- Going native and losing analytical distance, becoming an advocate rather than a researcher
- Privileging your interpretation over participant meaning, imposing external frameworks on lived experience
- Treating culture as static rather than contested, dynamic, and internally diverse
- Insufficient time in the field, producing thin description that reads like journalism rather than ethnography
- Neglecting to address how the researcher's presence and identity shaped what was observed and told
` },
  { id: 'grounded-theory', name: 'Grounded Theory', category: 'research', description: 'Apply grounded theory methodology with systematic coding, constant comparison, and theory generation.', tags: ['grounded-theory', 'coding', 'theory', 'qualitative'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: Grounded Theory
trigger: When asked to use or explain grounded theory methodology
version: 1.0.0
---

# Grounded Theory

## Purpose
Generate theory grounded in data through systematic coding and constant comparison, building explanatory frameworks from the bottom up rather than testing pre-existing theories. Grounded theory is the qualitative methodology of choice when existing theories are absent, incomplete, or poorly suited to a phenomenon. It produces mid-range theories that explain social processes, providing conceptual frameworks that are both empirically grounded and theoretically abstract enough to apply beyond the immediate study context.

## When to Trigger
- When the goal is to develop new theory rather than describe experiences or test existing frameworks
- When existing theories do not adequately explain the phenomenon under study
- When understanding a social process (how something unfolds over time) is the primary aim
- When the research question begins with "how" or "what is the process by which" rather than "what is the experience of"

## Context Gathering
Before starting, check:
- Which grounded theory tradition best fits the researcher's epistemological stance and the research question?
- What level of prior literature engagement is appropriate for the chosen tradition?
- Is the researcher prepared for the iterative, non-linear nature of simultaneous data collection and analysis?
- What software will support the coding and memoing process (NVivo, MAXQDA, or manual methods)?

## Core Rules

1. **Choose your tradition explicitly.** Classic Glaserian GT emphasizes emergence and minimal pre-reading. Straussian GT uses a structured coding paradigm with axial coding. Constructivist GT (Charmaz) acknowledges the researcher's co-construction of meaning. State which tradition you follow and why, because they differ in procedures, products, and philosophical assumptions.
2. **Code iteratively in stages.** Open/initial coding: line-by-line analysis staying close to data, using gerunds to capture action and process. Focused/selective coding: synthesize frequent or significant codes into conceptual categories. Theoretical coding: identify relationships between categories to form a coherent framework. Each stage increases the level of abstraction.
3. **Use constant comparison throughout.** Compare incident to incident, incident to code, code to code, code to category, and category to category. Constant comparison is the engine of grounded theory -- it drives the analytic process from description to conceptualization by forcing the researcher to ask what makes cases similar or different.
4. **Write memos continuously and substantively.** Memos are the intermediate step between coding and writing. Memo every code, every comparison insight, every emerging category. Good memos explore properties, dimensions, conditions, and consequences. They become draft sections of the theory.
5. **Sample theoretically, not representatively.** After initial purposive sampling, let emerging categories guide who or what to sample next. Seek data that develops, challenges, and saturates each category. Stop when theoretical saturation is reached -- when new data no longer reveal new properties of the core categories.
6. **Identify a core category.** The analysis should converge on a core category that accounts for most of the variation in the data and around which all other categories integrate. The core category is the central phenomenon the grounded theory explains.
7. **Demonstrate theoretical saturation rigorously.** Track new codes and category properties emerging from each data source. Saturation is reached when additional data confirm existing categories without adding new dimensions. Document the evidence for saturation rather than asserting it without demonstration.
8. **Integrate literature after theory development.** In classic and constructivist GT, engage with existing literature after the theory is developed, using it as additional data to compare with your categories. This prevents forcing data into pre-existing frameworks while still positioning your theory within the scholarly conversation.
9. **Diagram the theory.** Create visual representations showing categories, their relationships, and the process they describe. Diagrams clarify the logic of the theory and reveal gaps in the analytical framework that memos alone may not expose.
10. **Evaluate the theory against quality criteria.** A good grounded theory should have fit (categories match the data), workability (explains the process), relevance (addresses participant concerns), and modifiability (can accommodate new data). These criteria replace traditional validity frameworks.

## Output Format
Grounded theory with clearly articulated core category, subcategories with their properties and dimensions, relationships between categories (paradigm model if Straussian, process diagram if constructivist), supporting data excerpts for each category, process or theoretical diagram, memoing trail summary, and saturation evidence.

## Examples

### Example 1: Healthcare decision-making process
**Prompt:** "Use grounded theory to study how patients decide whether to participate in clinical trials"
Begin with purposive sampling of patients who were offered trial participation (both those who accepted and declined). Initial coding of first 5 interviews reveals codes around "weighing trust," "managing uncertainty," and "negotiating family input." Focused coding synthesizes these into categories of "information processing," "relational trust," and "identity negotiation." Theoretical sampling then targets patients at different stages of the decision process, patients with varying trust levels in healthcare, and family members. Core category emerges: "calibrating the unknown" -- a process by which patients balance informational, relational, and identity-based considerations.

## Advanced Techniques
- **Situational analysis** -- Extend grounded theory with Adele Clarke's mapping approach, creating situational maps, social worlds/arenas maps, and positional maps to visualize the complexity of the analytic situation
- **Dimensional analysis** -- Use Schatzman's dimensional analysis as an alternative to the coding paradigm, identifying dimensions, properties, and conditions of the central perspective
- **Constructivist GT with critical lens** -- Combine Charmaz's constructivist approach with critical theory to examine how power, inequality, and structural conditions shape the processes under study
- **Formal grounded theory** -- After developing substantive theory from one context, extend it across multiple substantive areas to build a higher-level formal theory with broader applicability

## Common Mistakes
- Reading literature extensively before data collection in classic GT, which pre-shapes perception of the data
- Forcing data into preconceived categories rather than allowing categories to emerge from comparison
- Claiming saturation without demonstrating it with evidence across all categories and their properties
- Producing a descriptive thematic analysis and calling it grounded theory, when no theoretical framework was actually generated
- Skipping the memoing process, which removes the analytical engine that transforms codes into theory
` },
  { id: 'case-study-methodology', name: 'Case Study Methodology', category: 'research', description: 'Design rigorous case studies using Yin or Stake frameworks with proper case selection and analysis.', tags: ['case-study', 'qualitative', 'in-depth', 'bounded-system'], downloads: 3760, badge: '', date: '2026-02-18', content: `---
name: Case Study Methodology
trigger: When asked to design or conduct a case study
version: 1.0.0
---

# Case Study Methodology

## Purpose
Investigate complex phenomena within their real-world context using in-depth, multi-source evidence to produce detailed understanding of how and why things happen in specific bounded systems. Case study research is uniquely suited for questions where the boundaries between phenomenon and context are blurred, where multiple variables interact in complex ways, and where the researcher needs to understand the full picture rather than isolated variables. It produces knowledge that is contextually rich and directly useful for practice.

## When to Trigger
- When the research question asks "how" or "why" about a contemporary phenomenon in its natural setting
- When the phenomenon cannot be separated from its context for experimental study
- When a rare, critical, or revelatory case offers unique analytical opportunities
- When theory needs to be tested, refined, or generated through detailed real-world investigation

## Context Gathering
Before starting, check:
- What is the unit of analysis (individual, organization, program, event, decision)?
- Is a single case or multiple cases more appropriate for the research question?
- What evidence sources are accessible, and are they sufficient for triangulation?
- Which case study tradition best fits the purpose (Yin for positivist, Stake for interpretivist, Merriam for pragmatic)?

## Core Rules

1. **Define the case and its boundaries.** A case is a bounded system -- specify what is included and excluded. Define temporal boundaries (time period), spatial boundaries (setting), and conceptual boundaries (focus areas). Without clear boundaries, the analysis has no focus and data collection becomes unwieldy.
2. **Select case type deliberately.** Single case: critical (tests a well-formulated theory), extreme/unique (rare phenomenon), revelatory (previously inaccessible), or longitudinal (same case over time). Multiple cases: literal replication (predict similar results) or theoretical replication (predict contrasting results for predictable reasons). Justify your choice explicitly.
3. **Use multiple evidence sources.** Combine documents, archival records, interviews, direct observation, participant observation, and physical artifacts. Build a chain of evidence linking questions to data to findings, because the strength of case study research lies in convergence across sources.
4. **Develop a case study database.** Store all raw data separately from the narrative report. Organize by evidence type and link to propositions. This enables independent verification, audit trails, and reanalysis by other researchers.
5. **Apply appropriate analytic strategies.** Pattern matching compares empirically observed patterns to predicted ones. Explanation building iteratively revises a narrative explanation. Time-series analysis examines sequences of events. Logic models link activities to outcomes. Use rival explanations as alternative patterns to test against.
6. **Develop and use theoretical propositions.** Case study design should be guided by propositions derived from theory or prior research. These propositions focus data collection and provide the structure for analysis, distinguishing case study from unfocused storytelling.
7. **Maintain a chain of evidence.** An external reader should be able to follow the derivation of any finding from the research question through the case study protocol, the database, and the specific evidence cited. Breaks in the chain undermine the study's credibility.
8. **Write the case narrative for multiple audiences.** Structure the report so that the case context can be understood by non-specialists while the analytical contribution is clear to researchers. Separate thick description from analytical interpretation.
9. **Address generalizability through analytical generalization.** Case studies generalize to theoretical propositions, not to populations. State explicitly how findings extend, refine, or challenge existing theory rather than claiming statistical representativeness.
10. **Conduct cross-case analysis systematically.** For multiple-case designs, analyze each case individually first (within-case analysis), then compare across cases looking for patterns of similarity and difference (cross-case analysis). Use replication logic to determine whether findings converge.

## Output Format
Case study report with executive summary, detailed case description and context, thematic findings with evidence chains traced to multiple sources, cross-case analysis (if multiple cases), propositions or theory contributions, rival explanations addressed, limitations, and the case study database as a supplementary archive.

## Examples

### Example 1: Organizational change case study
**Prompt:** "Design a case study of digital transformation failure in a large retail company"
Define the case as the digital transformation initiative from announcement to cancellation (temporal boundary) within the corporate headquarters and 3 pilot stores (spatial boundary). Use Yin's single revelatory case design -- the company's willingness to discuss failure is rare. Evidence sources: internal documents (strategy memos, board presentations), interviews with 15 stakeholders across organizational levels, observation of remaining technology implementations, and financial records. Develop propositions from organizational change theory (resistance, leadership alignment, resource adequacy). Analyze using explanation building, iteratively developing the causal narrative of how and why the initiative failed.

## Advanced Techniques
- **Nested case design** -- Embed sub-cases within a larger case (e.g., individual team experiences within an organizational case) to examine phenomena at multiple levels of analysis simultaneously
- **Process tracing** -- Map the causal chain linking the proposed cause to the observed outcome, testing each link with specific evidence to strengthen causal claims within the case
- **QCA integration** -- Combine qualitative case study with qualitative comparative analysis (QCA) to systematically compare conditions and outcomes across a modest number of cases using set-theoretic logic
- **Longitudinal case study** -- Return to the same case at multiple time points to study how dynamics evolve, how initial conditions shape later developments, and how context changes over time

## Common Mistakes
- Selecting cases for convenience without methodological justification for why this case is informative
- Relying on a single data source when the strength of case study lies in triangulation across multiple sources
- Generalizing from a case to a population rather than to theory, which misunderstands the epistemological basis of case study
- Producing a narrative description without analytical contribution or theoretical engagement
- Failing to address rival explanations that could account for the same observed patterns
` },
  { id: 'experimental-design', name: 'Experimental Design', category: 'research', description: 'Design controlled experiments with proper randomization, blinding, controls, and power analysis.', tags: ['experiment', 'RCT', 'randomization', 'control'], downloads: 5120, badge: 'popular', date: '2026-01-25', content: `---
name: Experimental Design
trigger: When asked to design a controlled experiment
version: 1.0.0
---

# Experimental Design

## Purpose
Design experiments that establish causal relationships through proper manipulation, randomization, and control, maximizing internal validity while maintaining ethical standards and practical feasibility. Experiments are the gold standard for causal inference because they isolate the effect of the independent variable by controlling everything else. However, this power comes with responsibilities: poor randomization, inadequate controls, or weak manipulations produce misleading results that masquerade as causal evidence.

## When to Trigger
- When the research question asks whether X causes Y and random assignment is feasible
- When testing an intervention, treatment, or program for effectiveness
- When evaluating competing theoretical predictions that require manipulation of conditions
- When a causal claim needs stronger evidence than observational data can provide

## Context Gathering
Before starting, check:
- Is random assignment to conditions ethical and practically feasible for this population?
- What is the expected effect size based on pilot data, meta-analyses, or theoretical predictions?
- What control condition is most appropriate (placebo, active comparator, waitlist, no treatment)?
- Are there known confounders that need to be controlled through design or analysis?

## Core Rules

1. **Manipulate the independent variable precisely.** Define treatment levels clearly with detailed protocols for each condition. Ensure the manipulation is strong enough to produce detectable effects and include manipulation checks to verify participants actually received the intended treatment.
2. **Randomize assignment properly.** Use true random assignment (not alternation or convenience allocation). For small samples, use stratified or block randomization to ensure balance on key covariates. Document the randomization procedure completely so it can be audited.
3. **Control confounds systematically.** Use appropriate controls: placebo, active comparator, waitlist, or attention control. Match groups on known confounders. Standardize procedures across conditions with detailed protocols that minimize experimenter degrees of freedom.
4. **Blind where possible.** Single-blind (participants unaware of condition) at minimum. Double-blind (participants and outcome assessors) when feasible. Document any unblinding events and formally assess blinding effectiveness at the end of the study.
5. **Power the study adequately.** Conduct a priori power analysis using expected effect size (from pilot data or meta-analyses), alpha (typically 0.05), and power (0.80 minimum, 0.90 preferred). Report all calculation parameters so readers can evaluate the assumptions.
6. **Pre-register the design and analysis plan.** Register on OSF, AsPredicted, or ClinicalTrials.gov before data collection begins. Pre-registration prevents p-hacking and HARKing by committing to hypotheses, analyses, and decision criteria in advance.
7. **Plan for attrition and noncompliance.** Define intention-to-treat (ITT) and per-protocol analysis populations. Track dropout rates by condition and test whether attrition is differential. Plan for what to do when participants do not complete the protocol as designed.
8. **Include active controls when possible.** Waitlist and no-treatment controls cannot distinguish specific treatment effects from nonspecific factors (attention, expectation, time). Active controls that equate everything except the theorized active ingredient provide much stronger evidence.
9. **Standardize measurement across conditions.** Use identical outcome measures, administered at the same time points, by assessors blind to condition. Unstandardized measurement introduces systematic error that masquerades as treatment effects.
10. **Report using CONSORT guidelines.** Follow the Consolidated Standards of Reporting Trials for all randomized experiments. The CONSORT flow diagram, in particular, ensures transparent reporting of enrollment, allocation, follow-up, and analysis.

## Output Format
Experimental protocol with design type and diagram, variables table with operational definitions, randomization procedure and software, sample size justification with full power analysis parameters, procedure timeline for each condition, measurement instruments with psychometric properties, complete statistical analysis plan, CONSORT-aligned reporting framework, and pre-registration reference.

## Examples

### Example 1: Educational technology experiment
**Prompt:** "Design an experiment testing whether AI-generated feedback improves student writing quality"
2x2 factorial design: feedback type (AI-generated vs. instructor) by feedback timing (immediate vs. 48-hour delay). Random assignment stratified by writing ability (pre-test essay score). N = 200 based on power analysis (f = 0.25, alpha = 0.05, power = 0.80, 4 groups). Manipulation check: participants rate perceived feedback source. Primary outcome: blind-rated essay quality on a validated rubric. Secondary outcomes: revision behavior and self-efficacy. ITT analysis with factorial ANOVA. Pre-registered on OSF.

## Advanced Techniques
- **Adaptive experimental designs** -- Use sequential analysis or Bayesian updating to adjust sample size or drop arms during the trial based on interim results while maintaining type I error control
- **Factorial designs for efficiency** -- Test multiple factors simultaneously in a single experiment, examining main effects and interactions without requiring separate studies for each factor
- **Crossover designs** -- Each participant serves as their own control by receiving all conditions in random order, dramatically reducing between-subject variability and required sample size
- **Cluster randomization** -- When individual randomization is impractical (e.g., classroom-level interventions), randomize intact groups while adjusting the analysis for intraclass correlation

## Common Mistakes
- Underpowered studies that cannot detect meaningful effects, wasting participants' time and resources
- Post-hoc hypothesis generation disguised as a priori predictions, inflating false positive rates
- Ignoring assumptions required by planned statistical tests until the data reveal violations
- Using waitlist controls when active controls are feasible, limiting what conclusions can be drawn
- Failing to report all conditions and outcome measures, enabling selective reporting of favorable results
` },
  { id: 'quasi-experimental', name: 'Quasi-Experimental Design', category: 'research', description: 'Design quasi-experimental studies with appropriate comparison groups and validity threat mitigation.', tags: ['quasi-experimental', 'natural-experiment', 'validity', 'comparison'], downloads: 2670, badge: '', date: '2026-03-22', content: `---
name: Quasi-Experimental Design
trigger: When asked to design a quasi-experimental study
version: 1.0.0
---

# Quasi-Experimental Design

## Purpose
Estimate causal effects when true randomization is impossible or unethical by using strategic design choices to strengthen causal inference despite the absence of random assignment. Quasi-experiments occupy a critical middle ground between observational studies and true experiments, and they are often the most rigorous design available in real-world settings where ethical, practical, or political constraints prevent randomization. Their value depends entirely on how well the design addresses the threats that randomization would have eliminated.

## When to Trigger
- When a causal question needs to be answered but random assignment is impossible or unethical
- When evaluating a policy, program, or intervention that was implemented without randomization
- When a natural experiment or policy change creates an opportunity for causal analysis
- When strengthening causal claims from observational data through design rather than analysis alone

## Context Gathering
Before starting, check:
- Why is randomization not feasible -- is it a practical constraint, an ethical issue, or a political barrier?
- Is there a plausible comparison group that was not exposed to the treatment or policy?
- Are pre-intervention data available to establish baseline trends and equivalence?
- What are the most likely confounders, and can they be measured and controlled?

## Core Rules

1. **Select the strongest feasible design.** The hierarchy from strongest to weakest: regression discontinuity > interrupted time series > difference-in-differences > non-equivalent control group > single-group pre-post. Each step down weakens causal inference, so always choose the strongest option that is feasible.
2. **Address selection bias explicitly.** Without randomization, treatment and comparison groups likely differ at baseline. Use propensity score matching, covariate adjustment, or instrumental variables to reduce observed confounding. Document remaining threats from unobserved confounders honestly.
3. **Add design elements for rigor.** Multiple pretests establish baseline trends and rule out regression to the mean. Nonequivalent dependent variables (outcomes expected to be affected vs. not) test specificity. Removed and repeated treatments, and switching replications across groups, further strengthen inference.
4. **Model the counterfactual carefully.** What would have happened without the intervention? Use comparison groups, baseline trends, or synthetic control methods to estimate this counterfactual. The quality of causal inference depends entirely on the quality of the counterfactual estimate.
5. **Report threats to validity transparently.** Name specific threats: maturation, history, regression to the mean, instrumentation, attrition, and selection-maturation interaction. For each, explain how the design addresses it or acknowledge the limitation. Transparent threat assessment is more credible than claiming the design has no weaknesses.
6. **Use design diagrams to communicate the structure.** Draw the study design using standard notation (O for observation, X for treatment, dashed lines for nonequivalent groups). A clear diagram prevents misunderstanding of the temporal and group structure.
7. **Test baseline equivalence.** Compare treatment and comparison groups on all available pre-treatment measures. Statistically significant differences or large standardized mean differences signal selection bias that must be addressed in the analysis.
8. **Consider sensitivity analysis for unmeasured confounding.** Use techniques like E-values or Rosenbaum bounds to quantify how strong an unmeasured confounder would need to be to explain away the observed effect. This helps readers assess the robustness of causal claims.
9. **Match the statistical method to the design.** Regression discontinuity requires local polynomial regression around the cutoff. Difference-in-differences requires parallel trends testing. Interrupted time series requires ARIMA or segmented regression. Using the wrong analytical method for the design negates the design's strengths.
10. **Interpret results with appropriate caution.** Quasi-experimental results support causal inference but do not prove causation with the certainty of a well-conducted RCT. Frame conclusions using language like "consistent with a causal effect" and discuss the specific conditions under which the causal interpretation is most and least credible.

## Output Format
Study design document with justification for the quasi-experimental approach, design diagram with standard notation, threat analysis table (threat, likelihood, mitigation strategy, residual concern), comparison group selection rationale with baseline equivalence tests, analytical strategy for causal estimation, sensitivity analysis for unmeasured confounding, and interpretation guidelines.

## Examples

### Example 1: Policy evaluation using difference-in-differences
**Prompt:** "Evaluate the causal effect of a state-level paid family leave policy on maternal mental health"
Use difference-in-differences comparing states that adopted the policy to similar states that did not, before and after implementation. Test the parallel trends assumption using 5+ years of pre-policy data. Match comparison states using synthetic control methods based on demographic and economic characteristics. Primary outcome: maternal depression diagnoses from insurance claims data. Address threats: concurrent policy changes (history), state-specific trends (selection-maturation), and compositional changes in the insured population. Sensitivity analysis using E-values to assess robustness to unmeasured confounding.

## Advanced Techniques
- **Synthetic control method** -- Construct a weighted combination of comparison units that best matches the treated unit's pre-treatment trajectory, providing a data-driven counterfactual for single treated-unit studies
- **Regression discontinuity with multiple cutoffs** -- Pool data across multiple cutoff values to increase statistical power and test whether the treatment effect is consistent across different assignment thresholds
- **Instrumental variables** -- Identify a variable that affects treatment assignment but not the outcome directly, using it to isolate the causal effect of treatment among compliers (local average treatment effect)
- **Staggered adoption designs** -- When multiple units adopt a treatment at different times, use recent advances in staggered difference-in-differences that correctly handle heterogeneous treatment effects across cohorts

## Common Mistakes
- Treating quasi-experimental results as equivalent to RCT evidence without acknowledging the additional assumptions required
- Ignoring pre-existing group differences and proceeding as if groups were comparable
- Using a single-group pre-post design when a comparison group is available, forfeiting the strongest feasible design
- Failing to test the key identifying assumptions (e.g., parallel trends in difference-in-differences)
- Applying standard regression when the quasi-experimental design requires a specialized analytical approach
` },
  { id: 'sampling-strategy', name: 'Sampling Strategy', category: 'research', description: 'Design sampling strategies that match study goals with probability or purposive selection methods.', tags: ['sampling', 'probability', 'purposive', 'recruitment'], downloads: 4440, badge: '', date: '2026-02-08', content: `---
name: Sampling Strategy
trigger: When asked to develop a sampling strategy for research
version: 1.0.0
---

# Sampling Strategy

## Purpose
Select participants or data points that enable valid conclusions about the population or phenomenon of interest by matching the sampling approach to the research design and analytical requirements. The sampling strategy determines whose voices are heard in the research, whose experiences count as data, and how far conclusions can generalize. A flawed sampling strategy invalidates everything that follows it, because the most sophisticated analysis cannot compensate for a biased or inadequate sample.

## When to Trigger
- When designing a new study and needing to determine who or what to include
- When the sampling approach needs to be justified in a proposal, protocol, or methods section
- When evaluating whether an existing study's sample supports the conclusions being drawn
- When practical constraints require revising the originally planned sampling approach

## Context Gathering
Before starting, check:
- What is the research question, and does it require generalizability (probability sampling) or depth (purposive sampling)?
- What sampling frames are accessible, and what populations do they cover or miss?
- What are the practical constraints on sample size (budget, timeline, access)?
- Are there key subgroups that must be represented for the analysis plan to work?

## Core Rules

1. **Define the target population and sampling frame.** Specify who qualifies (inclusion criteria) and who does not (exclusion criteria). Identify the accessible sampling frame and note gaps between the target population and frame, because these gaps define the limits of generalizability.
2. **Match method to study type.** Probability sampling (simple random, stratified, cluster, systematic) for generalizable quantitative studies. Purposive sampling (maximum variation, criterion, snowball, theoretical) for qualitative studies seeking depth. The method must serve the analytical goals.
3. **Stratify on key variables.** If the population has meaningful subgroups (age, gender, region, severity), use stratified sampling to ensure representation. Over-sample small but important subgroups if needed for subgroup analysis, and adjust with design weights during analysis.
4. **Plan for non-response and attrition.** Calculate adjusted sample size accounting for expected response rate. Document non-response patterns and assess non-response bias by comparing responders to known population parameters. Non-response is the most common threat to sample representativeness.
5. **Document the sampling process completely.** Record every step: how the frame was obtained, randomization method or selection criteria, contact attempts, refusal reasons, and substitution rules. Complete documentation enables replication and allows readers to assess potential bias.
6. **Use multi-stage sampling for complex populations.** When a single sampling frame does not exist, combine approaches (e.g., cluster sampling of schools, then stratified sampling of students within schools). Each stage introduces variance that must be accounted for in analysis using design-adjusted methods.
7. **Address coverage error.** The sampling frame rarely matches the target population perfectly. Document who is systematically excluded (e.g., people without phones, those not on registered lists) and discuss how this affects the conclusions.
8. **Consider respondent-driven sampling for hidden populations.** For populations without a sampling frame (drug users, undocumented immigrants, sex workers), use respondent-driven sampling with mathematical adjustments for network size and homophily rather than convenience approaches.
9. **Pilot the recruitment process.** Test the recruitment procedure with a small group before full deployment. Identify barriers to participation, refine recruitment messaging, and estimate realistic response rates to inform the final sample size calculation.
10. **Report the final sample against the plan.** In the methods section, compare the achieved sample to the planned sample. Document any deviations, the reasons for them, and their implications for the study's conclusions.

## Output Format
Sampling plan with target population definition, sampling frame description with coverage assessment, method selection with justification, sample size calculation with parameters, recruitment procedure with timeline, anticipated non-response strategy, and limitations analysis addressing coverage, sampling, and non-response error.

## Examples

### Example 1: National health survey
**Prompt:** "Design a sampling strategy for a national survey on diabetes self-management"
Define target population: adults aged 18+ diagnosed with Type 2 diabetes in the US. Sampling frame: electronic health records from a national health system network covering 35 states. Multi-stage stratified cluster sampling: first stage samples clinics stratified by region and urbanicity, second stage samples patients within clinics stratified by age and diabetes duration. Over-sample minority groups for subgroup analyses. Calculate sample size for 80% power with design effect of 1.5 for clustering. Plan for 45% response rate, requiring 4,400 invitations for target n = 2,000. Assess non-response bias by comparing responder demographics to clinic-wide diabetes registry.

## Advanced Techniques
- **Adaptive sampling** -- Modify the sampling strategy during data collection based on what has been found so far, useful for rare populations or geographically clustered phenomena
- **Dual-frame sampling** -- Combine two overlapping sampling frames (e.g., landline and mobile phone frames) to improve coverage, using composite estimation to handle the overlap
- **Time-location sampling** -- For populations that congregate at known venues, sample locations and time periods, then recruit all eligible individuals present at sampled time-location combinations
- **Sequential sampling** -- In qualitative research, sample and analyze sequentially, using findings from early participants to guide selection of subsequent participants for maximum informational yield

## Common Mistakes
- Convenience sampling when probability sampling is feasible, sacrificing generalizability unnecessarily
- Ignoring non-response bias and treating the achieved sample as representative without evidence
- Using snowball sampling without acknowledging network homophily limitations that bias the sample toward socially connected subgroups
- Failing to account for clustering in multi-stage designs, which underestimates standard errors and inflates Type I error
- Reporting demographic percentages without design weights when using complex sampling designs
` },
  { id: 'sample-size', name: 'Sample Size Calculation', category: 'research', description: 'Calculate appropriate sample sizes using power analysis for various study designs and statistical tests.', tags: ['sample-size', 'power-analysis', 'effect-size', 'precision'], downloads: 5280, badge: '', date: '2026-01-30', content: `---
name: Sample Size Calculation
trigger: When asked to determine sample size or conduct power analysis
version: 1.0.0
---

# Sample Size Calculation

## Purpose
Determine the minimum sample size needed to detect a meaningful effect with adequate statistical power, avoiding both underpowered studies that waste resources and overpowered studies that detect trivially small effects. Sample size calculation is where research planning meets resource allocation -- it ensures the study has a reasonable chance of finding what it is looking for. Publishing an underpowered study contributes to the replication crisis by producing unstable estimates and inflating effect sizes through selection bias.

## When to Trigger
- When designing any quantitative study and needing to justify the planned sample size
- When writing the methods section of a grant proposal or ethics application
- When evaluating whether an existing study had adequate power to detect the reported effects
- When practical constraints on sample size require understanding the minimum detectable effect

## Context Gathering
Before starting, check:
- What is the primary outcome variable and the planned statistical test?
- What is the expected or minimum meaningful effect size based on prior research or clinical significance?
- Are there clustering, stratification, or repeated measures structures that affect the calculation?
- What is the expected attrition or non-response rate for this population and study design?

## Core Rules

1. **Specify effect size from prior evidence.** Use pilot data, meta-analyses, or the minimum clinically important difference (MCID). Do not default to Cohen's benchmarks (small/medium/large) without domain-specific justification, because what counts as "medium" varies enormously across fields and outcomes.
2. **Set alpha and power appropriately.** Standard values are alpha = 0.05 (two-tailed) and power = 0.80. Use alpha = 0.01 or power = 0.90 for high-stakes studies where errors are costly. Adjust alpha for multiple comparisons using Bonferroni, Holm, or FDR correction before calculating sample size.
3. **Match calculation to the planned analysis.** t-test, ANOVA, regression, chi-square, mixed models, and survival analysis each have different sample size formulas. Use the most complex planned analysis (e.g., if testing an interaction in a 2x2 ANOVA, calculate for the interaction, not the main effect) because this is typically the most power-hungry test.
4. **Inflate for anticipated losses.** Divide calculated n by (1 - expected attrition rate). For surveys, divide by expected response rate. For cluster randomized designs, apply the design effect: n_adjusted = n * [1 + (m-1) * ICC], where m is cluster size and ICC is the intraclass correlation.
5. **Report all parameters transparently.** State the software used (G*Power, R pwr package, Stata), effect size with its source, alpha, power, test type, tails, and final calculated n. Include sensitivity analysis showing required n across a range of plausible effect sizes.
6. **Conduct a sensitivity analysis.** Because the assumed effect size is rarely certain, present a table or curve showing the required sample size for a range of effect sizes (e.g., d = 0.3, 0.4, 0.5, 0.6). This helps stakeholders understand how sensitive the design is to assumptions.
7. **Consider precision-based approaches.** For descriptive studies, estimate sample size based on the desired width of the confidence interval rather than hypothesis testing power. This approach is more appropriate when the goal is estimation rather than significance testing.
8. **Account for covariates and complex designs.** Adding covariates to an analysis generally increases power (by reducing error variance). Repeated measures designs gain power from within-subject correlation. Build these features into the calculation rather than using the simplest formula.
9. **Use simulation for complex scenarios.** When no closed-form formula exists (e.g., multilevel models with cross-random effects, Bayesian analyses), use Monte Carlo simulation to estimate power empirically. Generate many datasets under assumed parameters and determine what proportion yield the desired result.
10. **Revisit after pilot data.** Update the sample size calculation with actual pilot data for effect size, variance, ICC, and attrition rate. Plans based on uncertain assumptions should be treated as provisional and refined when better information becomes available.

## Output Format
Sample size justification table with all input parameters clearly stated, calculated n per group and total, adjusted n accounting for attrition, clustering, or other design features, sensitivity analysis table or curve across effect sizes, the software and version used, and a brief narrative explaining the calculation logic and key assumptions.

## Examples

### Example 1: Clinical trial power analysis
**Prompt:** "Calculate sample size for an RCT comparing a new anxiety treatment to active control"
Primary outcome: Beck Anxiety Inventory change score. Expected effect size: d = 0.45 based on meta-analysis of similar interventions. Alpha = 0.05, two-tailed. Power = 0.80. Using G*Power for independent samples t-test: n = 79 per group. Inflate for 20% attrition: 79 / 0.80 = 99 per group, 198 total. Sensitivity analysis shows n per group for d = 0.30 (176), d = 0.40 (100), d = 0.50 (64). Secondary analysis (ANCOVA with baseline covariate, R-squared = 0.30): n reduces to 70 per group before attrition adjustment.

## Advanced Techniques
- **Bayesian sample size determination** -- Calculate the sample size needed to achieve a specified posterior probability or Bayes factor threshold rather than frequentist power, which aligns with Bayesian analytical frameworks
- **Sequential analysis planning** -- Design studies with planned interim analyses that allow early stopping for efficacy or futility, adjusting the overall sample size to maintain error rates using alpha-spending functions
- **Assurance (Bayesian power)** -- Instead of assuming a single effect size, place a prior distribution over plausible effect sizes and calculate the unconditional probability of a significant result, which provides a more honest assessment of study prospects
- **Multivariate power analysis** -- For studies with multiple correlated outcomes, use MANOVA-based or SEM-based power calculations that account for the correlation structure among outcomes

## Common Mistakes
- Determining sample size by budget alone without any power analysis, then rationalizing the number post-hoc
- Using Cohen's conventions without domain-specific justification when the conventions may be wildly inappropriate
- Forgetting to adjust for clustering in hierarchical designs, which can double or triple the required sample size
- Calculating power for the simplest analysis when the actual analysis is more complex and requires more power
- Treating the power analysis as a formality to satisfy reviewers rather than a genuine planning tool
` },
  { id: 'data-collection', name: 'Data Collection Planning', category: 'research', description: 'Plan systematic data collection with quality controls, training protocols, and management procedures.', tags: ['data-collection', 'quality-control', 'procedures', 'training'], downloads: 3920, badge: '', date: '2026-02-25', content: `---
name: Data Collection Planning
trigger: When asked to plan data collection procedures for research
version: 1.0.0
---

# Data Collection Planning

## Purpose
Design systematic, replicable data collection procedures that minimize error, ensure data quality, and protect participants while creating protocols that any trained collector can follow consistently. Data collection is where research design meets reality -- the best-designed study produces worthless results if data collection is sloppy, inconsistent, or poorly supervised. Planning data collection with the same rigor applied to study design prevents the devastating discovery of data quality problems after it is too late to fix them.

## When to Trigger
- When transitioning from study design to implementation and needing collection protocols
- When training research assistants or field workers to collect data for a study
- When scaling up from a pilot to full data collection and needing standardized procedures
- When data quality problems in an ongoing study require protocol revision

## Context Gathering
Before starting, check:
- What types of data are being collected (surveys, observations, biospecimens, interviews, administrative records)?
- How many data collectors will be involved, and what is their experience level?
- What technology or platforms will be used for data capture (REDCap, Qualtrics, paper forms, mobile devices)?
- What is the data collection timeline, and are there critical milestones or seasonal considerations?

## Core Rules

1. **Create detailed procedure manuals.** Document every step from initial contact to data storage, including scripts for participant interaction, decision trees for edge cases, and troubleshooting guides. Leave nothing to individual judgment because inconsistency in procedures introduces measurement error that cannot be removed during analysis.
2. **Train data collectors rigorously.** Conduct standardized training covering procedures, instrument administration, and ethical protocols. Achieve inter-rater reliability (kappa > 0.80) through calibration exercises before live data collection begins. Schedule regular retraining to prevent drift over time.
3. **Implement quality assurance checks.** Double-enter 10-20% of data and compare for discrepancies. Conduct range checks and logic checks on incoming data. Monitor completion rates, missing data patterns, and inter-rater drift weekly. Address issues immediately rather than deferring them to the analysis phase.
4. **Pilot test the full procedure.** Run a complete dress rehearsal with 5-10 participants from the target population. Time each step, identify bottlenecks and confusing instructions, test technology, and note participant reactions. Revise the protocol based on pilot findings before launching.
5. **Track provenance and versioning.** Log when each data point was collected, by whom, using which instrument version, under what conditions, and any deviations from protocol. This metadata is essential for quality assessment, troubleshooting, and defending data integrity during review.
6. **Design data entry for error prevention.** Use electronic data capture with built-in validation rules (range checks, required fields, skip logic). If paper forms are necessary, design them for unambiguous recording with clear response spaces and coding instructions.
7. **Establish a deviation reporting system.** Create a standardized form for reporting protocol deviations as they occur, including what happened, why, how it was resolved, and potential impact on data quality. Regularly review deviations to identify systemic problems.
8. **Plan the data flow pipeline.** Map the journey from raw data to analysis-ready dataset: collection, entry, verification, cleaning, transformation, storage. Define who is responsible for each step, what quality checks occur, and where decision documentation is stored.
9. **Protect data during collection.** Ensure physical data are secured (locked transport cases, secure rooms), digital data are encrypted and backed up, and personally identifiable information is separated from research data as soon as possible. A data breach during collection can end a study.
10. **Schedule regular team check-ins.** Hold weekly meetings during active data collection to review progress against targets, discuss emerging issues, share lessons learned, and maintain team morale. Isolated data collectors are more likely to develop ad hoc practices that compromise standardization.

## Output Format
Comprehensive data collection manual with step-by-step procedures for each data type, training plan with competency assessment criteria, quality assurance checklist with monitoring schedule, pilot test report with findings and revisions, data tracking log template, deviation reporting form, and data flow pipeline diagram.

## Examples

### Example 1: Multi-site clinical data collection
**Prompt:** "Plan data collection for a 12-month multi-site study of physical therapy outcomes"
Create site-specific procedure manuals adapted from a master protocol. Train site coordinators in a 2-day centralized workshop with standardized patient role-plays. Establish REDCap database with built-in branching logic, range validation, and automated reminders for missed assessments. Monthly quality reports compare inter-site completion rates and data quality metrics. Quarterly site visits by the coordinating center verify protocol adherence. Pilot test with 3 patients per site before full enrollment. Track all protocol deviations in a centralized log with monthly review by the data safety monitoring board.

## Advanced Techniques
- **Real-time dashboards** -- Build automated monitoring dashboards that display recruitment progress, data completeness, and quality metrics in real time, enabling immediate identification and correction of problems
- **Audio-recorded standardization checks** -- Periodically audio-record data collection sessions (with consent) and review against the protocol to detect interviewer drift or procedural shortcuts
- **Ecological momentary assessment** -- Use smartphone-based prompts for real-time data collection in participants' natural environments, capturing experiences as they occur rather than relying on retrospective recall
- **Tiered quality control** -- Implement escalating quality checks: automated validation at entry, random audit of 10% of records, and intensive review of flagged cases, balancing thoroughness with efficiency

## Common Mistakes
- Starting full collection without piloting the complete procedure, leading to avoidable problems at scale
- Allowing untrained or inadequately trained staff to collect data, introducing systematic measurement error
- Deferring data quality checks until the analysis phase, when it is too late to correct errors or re-collect
- Relying on informal training without documented competency verification
- Failing to plan for staff turnover during long studies, leaving replacement collectors without proper onboarding
` },
  { id: 'codebook-creation', name: 'Codebook Creation', category: 'research', description: 'Create comprehensive qualitative codebooks with clear definitions, examples, and decision rules.', tags: ['codebook', 'coding', 'qualitative', 'definitions'], downloads: 2980, badge: '', date: '2026-03-18', content: `---
name: Codebook Creation
trigger: When asked to create a qualitative coding codebook
version: 1.0.0
---

# Codebook Creation

## Purpose
Develop a systematic codebook that enables consistent, reliable qualitative coding across coders and time by translating analytical concepts into operational definitions that minimize subjective interpretation. The codebook is to qualitative analysis what the measurement instrument is to quantitative research -- it defines what counts as an instance of each concept and ensures different analysts reach the same conclusions when examining the same data. Without a well-developed codebook, qualitative coding is essentially a subjective exercise that cannot be replicated or audited.

## When to Trigger
- When beginning qualitative data analysis with a coding approach (content analysis, thematic analysis, framework analysis)
- When multiple coders will be analyzing the same dataset and need standardized definitions
- When an existing codebook needs revision based on new data or calibration results
- When documenting the analytical process for an audit trail or methods section

## Context Gathering
Before starting, check:
- Is the coding approach deductive (codes from theory/literature), inductive (codes from data), or hybrid?
- How many coders will use this codebook, and what is their level of qualitative experience?
- What is the unit of analysis (word, sentence, paragraph, speaking turn, entire document)?
- What software will be used for coding (NVivo, Atlas.ti, Dedoose, MAXQDA, or manual)?

## Core Rules

1. **Define each code precisely.** Every code needs: name, brief definition (1 sentence), full definition (when to use it), inclusion criteria, exclusion criteria, and 2-3 typical examples from actual data. Vague definitions produce unreliable coding because each coder fills in the ambiguity differently.
2. **Include boundary cases.** For each code, provide at least one example that is close but should NOT be coded, explaining why. These "near misses" are where coder disagreement typically occurs, and addressing them proactively prevents the most common reliability failures.
3. **Organize hierarchically.** Use parent codes for broad categories and child codes for specific subtypes. Limit hierarchy to 3 levels maximum to keep the system manageable. Define whether codes are mutually exclusive or can co-occur, documenting the rationale.
4. **Establish decision rules.** When two codes could apply, state which takes priority and why. Create a decision tree for common ambiguous scenarios. Document the unit of analysis clearly because coding a sentence produces different results than coding a paragraph.
5. **Iterate through calibration.** Have 2+ coders independently code the same subset (10-15% of the dataset). Calculate inter-rater reliability using Cohen's kappa or Krippendorff's alpha. Discuss disagreements, refine definitions, recode the calibration set, and repeat until kappa exceeds 0.70.
6. **Version the codebook.** Date each version and document what changed and why. As analysis progresses, codes will be added, merged, split, or retired. A version history is essential for the audit trail and for understanding how the analytical framework evolved.
7. **Include coding instructions for special cases.** Address how to handle ambiguous passages, contradictory statements, sarcasm or irony, implicit vs. explicit content, and segments where the coder is genuinely uncertain. Provide a protocol for flagging uncertain codes for team discussion.
8. **Create a visual code map.** Diagram the hierarchical structure and relationships between codes. Visual representations help coders see the overall framework, understand where each code fits, and identify potential overlaps that need resolution.
9. **Pilot the codebook before full deployment.** Apply the codebook to a subset of data that was not used to develop it. If reliability drops below threshold on new data, the definitions need refinement. Codebooks that only work on the development data are overfit.
10. **Document the development process.** Record how codes were generated (from theory, from data, from discussion), what codes were tried and abandoned, and the reasoning behind structural decisions. This transparency strengthens the analytical claims.

## Output Format
Codebook document with code list table (name, brief definition, full definition, inclusion criteria, exclusion criteria, typical examples, boundary cases), hierarchical code map visualization, decision rules for ambiguous cases and overlapping codes, calibration log with reliability scores per code, version history, and coding instructions for special cases.

## Examples

### Example 1: Patient interview codebook
**Prompt:** "Create a codebook for analyzing interviews about medication adherence barriers"
Develop deductive codes from the Health Belief Model (perceived susceptibility, severity, benefits, barriers, self-efficacy) plus inductive codes from initial reading (e.g., "medication complexity," "financial strain," "provider communication gaps"). For each code: define with inclusion/exclusion criteria and provide 3 examples from the data. Include boundary cases: "I sometimes forget" codes as "unintentional non-adherence" NOT "medication complexity." Decision rule: when barriers overlap (financial AND complexity), code both. Calibrate with 2 coders on 5 transcripts (15% of dataset), targeting kappa > 0.75 per code. Revise after round 1; re-calibrate on fresh transcripts.

## Advanced Techniques
- **Consensus coding workshops** -- Instead of independent coding followed by reliability calculation, bring coders together to discuss every disagreement in real time, building shared understanding of code meanings through dialogue
- **Code annotation layers** -- Add secondary annotations to codes (emotional valence, certainty level, speaker role) to enable richer analysis without proliferating the primary code list
- **Automated code suggestion** -- Use NLP tools or AI classifiers trained on the codebook to suggest codes for uncoded passages, with human review, to accelerate large-scale coding while maintaining quality
- **Living codebook approach** -- For longitudinal or iterative studies, maintain the codebook as an evolving document with clear rules for when and how new codes can be introduced versus when the framework should remain stable

## Common Mistakes
- Vague definitions that leave too much to individual interpretation, producing unreliable coding
- Codes that overlap substantially without decision rules, creating systematic double-coding or random assignment
- Finalizing the codebook before calibration with multiple coders, missing definition problems that only emerge in practice
- Creating too many fine-grained codes too early, which overwhelms coders and reduces reliability
- Treating the codebook as a static document rather than iterating based on emerging data and calibration results
` },
  { id: 'thematic-analysis', name: 'Thematic Analysis', category: 'research', description: 'Conduct rigorous thematic analysis using Braun and Clarke six-phase framework with reflexive practice.', tags: ['thematic', 'qualitative', 'themes', 'patterns'], downloads: 5640, badge: 'popular', date: '2026-01-14', content: `---
name: Thematic Analysis
trigger: When asked to conduct or plan thematic analysis
version: 1.0.0
---

# Thematic Analysis

## Purpose
Identify, analyze, and report patterns of meaning across qualitative data using a systematic and transparent process that generates themes capturing something important about the data in relation to the research question. Thematic analysis is one of the most widely used qualitative methods because of its flexibility across epistemologies and data types. However, its apparent simplicity masks significant analytical demands -- poorly conducted thematic analysis produces superficial categories rather than insightful themes, making rigor and reflexivity essential throughout.

## When to Trigger
- When analyzing qualitative data (interviews, focus groups, open-ended survey responses, documents) for patterns of meaning
- When the analytical goal is to identify themes across participants rather than analyze individual narratives or build theory
- When a flexible method is needed that can work within positivist, interpretivist, or critical frameworks
- When the research question asks about experiences, perceptions, or meaning-making across a group

## Context Gathering
Before starting, check:
- Is this reflexive thematic analysis (Braun and Clarke), codebook thematic analysis, or coding reliability thematic analysis? Each has different procedures and quality criteria.
- Is the approach inductive (data-driven) or deductive (theory-driven), and at what level (semantic or latent)?
- How many transcripts or data sources are included, and have they all been read before coding begins?
- What software will support the analysis (NVivo, Atlas.ti, Dedoose, or manual coding)?

## Core Rules

1. **Follow the six phases.** Familiarization (immerse in data through repeated reading), generating initial codes (systematic coding across the dataset), searching for themes (collating codes into candidate themes), reviewing themes (checking against coded data and full dataset), defining themes (naming and scoping each theme), and producing the report. These phases are recursive, not linear.
2. **Distinguish codes from themes.** Codes are descriptive or interpretive labels for data segments. Themes are patterns of shared meaning across codes that tell a story about the data. A theme is not a domain, a topic, or a summary of responses to a question -- it captures an analytic insight.
3. **Review themes at two levels.** Level 1: Do the coded extracts within each theme form a coherent pattern? If not, the theme needs splitting, merging, or redefining. Level 2: Do the themes accurately and completely represent the entire dataset in relation to the research question? Create a thematic map showing relationships.
4. **Define themes with scope and boundaries.** Each theme needs a name (concise and evocative), a definition (2-3 sentences describing what it captures and does not), subthemes if applicable, and a clear sense of what story it tells within the broader analysis.
5. **Select extracts strategically.** Choose vivid, compelling quotes that illustrate each theme. Include both typical examples and edge cases. Provide enough context for the reader to evaluate your interpretation, and weave analytical commentary around each extract.
6. **Code the entire dataset.** Do not selectively code only passages that seem interesting. Systematic coding of all relevant data segments ensures that themes represent the full dataset, not just the most memorable or convenient excerpts.
7. **Maintain an audit trail.** Document coding decisions, theme development iterations, and analytical choices throughout. This trail supports trustworthiness and enables others to understand how the final themes were derived from the raw data.
8. **Distinguish between semantic and latent analysis.** Semantic analysis stays close to participant language and identifies surface-level patterns. Latent analysis interprets underlying assumptions, ideologies, and conceptualizations. State which level you are working at and maintain consistency.
9. **Engage with data that does not fit.** Actively seek data that contradicts or complicates emerging themes. Negative cases and outliers often reveal the boundaries and nuances of themes more clearly than confirming cases.
10. **Write the analysis as an argument.** The final report should construct an analytical narrative, not a list of themes with quotes. Each theme should build on the previous one, and together they should tell a coherent story that answers the research question.

## Output Format
Thematic analysis report with thematic map visualization showing relationships between themes and subthemes, theme definitions with analytical scope, data extracts embedded in analytical commentary, cross-theme relationships and overall narrative, reflexivity statement addressing researcher positionality, and methodological appendix documenting the coding and theme development process.

## Examples

### Example 1: Teacher experience study
**Prompt:** "Conduct thematic analysis of 20 interviews with teachers about burnout during remote teaching"
Familiarize by reading all 20 transcripts twice, noting initial impressions. Generate initial codes across the full dataset (e.g., "blurred boundaries," "screen fatigue," "invisible labor," "loss of connection," "adapting pedagogy"). Search for themes by clustering codes: candidate themes include "The Disappearing Divide" (work-life boundary dissolution), "Teaching into the Void" (loss of student feedback and connection), and "Unrecognized Reinvention" (the invisible effort of adapting pedagogy without support). Review themes against all coded data and the full transcripts. Define each theme with scope and boundaries. Present with thematic map, selected extracts with commentary, and a narrative that builds toward a holistic understanding of remote teaching burnout.

## Advanced Techniques
- **Template analysis** -- Start with a priori codes from theory while allowing new codes to emerge from the data, providing a structured but flexible alternative to purely inductive thematic analysis
- **Thematic decomposition analysis** -- Focus specifically on how participants construct particular objects, subjects, or events in their talk, combining thematic analysis with discourse-sensitive interpretation
- **Longitudinal thematic analysis** -- Analyze data collected at multiple time points, tracking how themes emerge, evolve, and dissolve over time to capture process and change
- **Collaborative thematic analysis** -- Involve multiple researchers in independent coding and theme development, then systematically compare and negotiate interpretations to produce richer, multi-perspectival themes

## Common Mistakes
- Treating themes as summaries of interview questions rather than analytical patterns that cut across the data
- Using prevalence alone to determine theme importance when a theme mentioned by few participants may be analytically crucial
- Generating themes without a clear relationship to the research question, producing interesting but unfocused analysis
- Presenting themes as a flat list without showing how they relate to each other and build an overall narrative
- Confusing reflexive thematic analysis with coding reliability approaches, applying inappropriate quality criteria
` },
  { id: 'content-analysis', name: 'Content Analysis', category: 'research', description: 'Perform systematic content analysis with coding schemes, reliability testing, and frequency reporting.', tags: ['content-analysis', 'coding', 'frequency', 'systematic'], downloads: 3150, badge: '', date: '2026-03-05', content: `---
name: Content Analysis
trigger: When asked to conduct content analysis of texts or media
version: 1.0.0
---

# Content Analysis

## Purpose
Systematically categorize and quantify manifest or latent content in communication materials to produce reliable, replicable findings about patterns in textual, visual, or audio data. Content analysis occupies a unique position bridging qualitative and quantitative approaches -- it uses qualitative judgment to develop categories but quantifies the results to identify patterns across large bodies of material. Its strength lies in its replicability: two trained coders applying the same scheme to the same material should reach the same conclusions.

## When to Trigger
- When analyzing media coverage, organizational documents, social media posts, or any large text corpus for patterns
- When the research question requires quantifying how often specific themes, frames, or representations appear
- When comparing content across sources, time periods, or contexts using standardized categories
- When a systematic, replicable method is needed for analyzing communication materials

## Context Gathering
Before starting, check:
- What is the population of texts, and what sampling strategy will ensure representativeness?
- Is the analysis focused on manifest content (what is explicitly stated), latent content (underlying meaning), or both?
- Will the coding be deductive (categories from theory) or inductive (categories from data)?
- How many coders are available, and what training will they need?

## Core Rules

1. **Define the universe and sampling.** Specify the population of texts (all tweets from account X, all articles in journal Y for 2020-2025). Use probability sampling for large corpora. Document the timeframe, selection criteria, and any exclusions because the population definition determines what conclusions can be drawn.
2. **Develop the coding scheme deductively or inductively.** Deductive: derive categories from theory or prior research. Inductive: develop categories from a subsample of data. Define each category with clear inclusion criteria, exclusion criteria, examples, and decision rules. Hybrid approaches can combine both.
3. **Establish the unit of analysis and recording unit.** Distinguish the sampling unit (what you select for analysis), recording unit (what you code -- word, sentence, paragraph, article), and context unit (what you consider when assigning a code). Define all three explicitly because different unit choices produce different results.
4. **Test and report inter-coder reliability.** Train coders using practice materials, then independently code 10-20% overlap. Calculate Krippendorff's alpha (preferred over simple percent agreement because it corrects for chance). Alpha > 0.80 is good; 0.67-0.80 is acceptable with caveats; below 0.67 requires codebook revision.
5. **Analyze both frequencies and relationships.** Report code frequencies and percentages, but also examine co-occurrences, trends over time, and differences between subgroups. Context matters as much as counts, so complement quantitative patterns with illustrative examples.
6. **Distinguish manifest from latent content.** Manifest content is what is explicitly present in the text (specific words, phrases, images). Latent content is the underlying meaning or implications. Analyze and report both, but keep them clearly separated because they require different coding approaches and have different reliability profiles.
7. **Use computer-assisted coding where appropriate.** For very large corpora, dictionary-based methods (LIWC, VADER) or machine learning classifiers can code at scale. Validate automated codes against human coding on a substantial subsample to ensure accuracy.
8. **Report raw counts alongside percentages.** Percentages without denominators are uninterpretable. Always report both the count and the base (e.g., "42 of 200 articles, 21%") so readers can assess the magnitude and statistical power.
9. **Account for the sampling structure in analysis.** If you used stratified or cluster sampling, use appropriate statistical methods (weighted analyses, design-adjusted tests). Ignoring the sampling design leads to incorrect standard errors and misleading significance tests.
10. **Contextualize the findings.** Content analysis tells you what is in the texts but not why or with what effect. Situate findings within the production and reception context -- who created these texts, for whom, and what cultural or institutional factors shaped their content.

## Output Format
Content analysis report with population definition and sampling procedure, coding scheme with all categories fully defined, inter-coder reliability results by category, frequency tables with raw counts and percentages, cross-tabulations and trend analyses, representative examples for major findings, and interpretation of patterns within their production and reception context.

## Examples

### Example 1: Media framing analysis
**Prompt:** "Analyze how major newspapers frame climate change policy debates"
Define population: all climate-change-related articles in 5 major US newspapers from 2020-2025. Sample using constructed weeks (random dates yielding proportional coverage). Develop a framing codebook: economic consequence frame, scientific uncertainty frame, human impact frame, moral/ethical frame, conflict frame. Code at article level. Train 3 coders on 30 practice articles. Reliability coding on 15% of sample (Krippendorff's alpha per frame). Analyze frame frequency by newspaper, year, and article trigger (policy event, scientific report, disaster). Visualize trends over time and compare framing across outlets.

## Advanced Techniques
- **Automated content analysis with validation** -- Train machine learning classifiers on human-coded training data, validate on holdout set, then apply to the full corpus, enabling analysis of millions of texts while maintaining coding quality
- **Network content analysis** -- Map co-occurrence patterns between codes to reveal how concepts cluster together, identifying thematic structures that simple frequency counts miss
- **Multimodal content analysis** -- Extend coding schemes to visual elements (images, video frames, infographics) alongside text, capturing how visual and textual content reinforce or contradict each other
- **Comparative content analysis** -- Design coding schemes that enable systematic comparison across cultures, languages, or media systems, using equivalence procedures to ensure codes mean the same thing in different contexts

## Common Mistakes
- Reporting percentages without raw counts, making it impossible to assess the actual volume of content
- Using only one coder without reliability assessment, producing results that may reflect individual bias rather than actual content patterns
- Conflating manifest and latent content without explicitly analyzing both, which muddies the analytical claims
- Developing categories that are not mutually exclusive or not exhaustive, leading to coding confusion and data loss
- Treating content analysis as purely mechanical counting without interpreting what the patterns mean in context
` },
  { id: 'discourse-analysis', name: 'Discourse Analysis', category: 'research', description: 'Analyze language use in social context examining power, identity, and meaning construction in texts.', tags: ['discourse', 'language', 'power', 'critical'], downloads: 2340, badge: '', date: '2026-04-02', content: `---
name: Discourse Analysis
trigger: When asked to conduct or plan discourse analysis
version: 1.0.0
---

# Discourse Analysis

## Purpose
Examine how language constructs social reality, power relations, and identities by analyzing texts beyond surface meaning to reveal ideological frameworks, subject positions, and discursive strategies. Discourse analysis is fundamentally concerned with the constitutive role of language -- not what language describes about the world, but how language actively creates the social world. It answers questions that content analysis and thematic analysis cannot: not just what is said, but how the saying of it produces particular effects, enables certain actions, and marginalizes others.

## When to Trigger
- When the research question concerns how language constructs, maintains, or challenges social realities and power relations
- When analyzing policy documents, media texts, institutional communications, or political rhetoric for their ideological work
- When interested in how identities, categories, or subject positions are produced through language
- When examining how particular versions of reality become dominant or taken for granted

## Context Gathering
Before starting, check:
- Which tradition of discourse analysis best fits the research question and epistemological stance?
- What is the corpus of texts, and how were they selected?
- What is the social, institutional, and historical context in which these texts were produced and circulated?
- What is the researcher's own positioning in relation to the discourses being analyzed?

## Core Rules

1. **Specify your analytical tradition.** Foucauldian discourse analysis examines power/knowledge formations. Critical discourse analysis (Fairclough) analyzes textual, discursive, and social practice levels. Discursive psychology (Potter, Wetherell) focuses on action orientation in talk. Conversation analysis examines sequential organization. Each has distinct procedures, and mixing them without justification produces incoherent analysis.
2. **Analyze at multiple levels.** Textual level: vocabulary choices, grammar, modality, transitivity, cohesion. Discursive practice level: how the text was produced, distributed, and consumed. Social practice level: ideology, power, and hegemony. Rigorous discourse analysis examines all three levels and their interactions.
3. **Examine what is present AND absent.** Analyze word choices, metaphors, and framing, but also silences, exclusions, and naturalized assumptions. What is taken for granted, what goes unsaid, and whose perspectives are absent often reveal the most about dominant discourses and power relations.
4. **Situate texts in context.** Ask who produced this text, for whom, in what institutional setting, with what purpose, and how it relates to other texts (intertextuality) and broader discursive formations. Decontextualized discourse analysis produces shallow readings.
5. **Maintain analytical reflexivity.** Acknowledge your own discursive positioning and how it shapes your reading. Your analysis is one possible interpretation -- ground it in textual evidence while recognizing its partiality and the political implications of your own interpretive choices.
6. **Attend to linguistic detail systematically.** Examine specific features: nominalization (turning processes into things), passive voice (obscuring agency), modality (degrees of certainty), pronoun use (inclusion/exclusion), and metaphor (conceptual framing). These features do ideological work that general reading misses.
7. **Identify subject positions.** Analyze how texts construct roles and identities for different actors -- who is positioned as expert, victim, threat, or authority? How do these positions enable or constrain action? Subject positioning reveals how discourse distributes agency and responsibility.
8. **Trace intertextual chains.** Examine how texts draw on, transform, and respond to other texts. Intertextuality reveals how discourses circulate, gain authority, and become naturalized across institutional and public contexts.
9. **Distinguish description from interpretation from explanation.** In Fairclough's framework, description identifies textual features, interpretation connects them to discursive processes, and explanation relates them to social structures. Keep these analytical moments distinct while showing their connections.
10. **Ground claims in textual evidence.** Every analytical claim must be supported by specific textual features or patterns. Discourse analysis is not free-form political commentary -- it is rigorous interpretation anchored in the material properties of the text.

## Output Format
Discourse analysis with corpus description and selection rationale, analytical framework specification, detailed textual analysis with excerpts and linguistic feature annotation, identification of discourses and subject positions with supporting evidence, discussion of power implications and social effects, intertextual connections, reflexivity statement, and methodological appendix.

## Examples

### Example 1: Policy document analysis
**Prompt:** "Analyze how immigration policy documents construct the figure of the immigrant"
Using Fairclough's CDA, analyze 15 policy documents from three government administrations. Textual level: examine lexical choices ("migrant" vs. "immigrant" vs. "alien"), metaphorical constructions (flow, flood, wave), and agency patterns (immigrants as subjects vs. objects of verbs). Discursive practice: trace how policy texts draw on media discourse and academic research. Social practice: connect linguistic patterns to broader ideological frameworks of nationalism, security, and economic rationality. Identify subject positions constructed for immigrants (threat, victim, contributor, burden) and how these shift across political contexts.

## Advanced Techniques
- **Corpus-assisted discourse analysis** -- Combine quantitative corpus linguistics methods (keyword analysis, collocations, concordances) with qualitative discourse analysis to identify patterns across large text collections that close reading alone would miss
- **Multimodal discourse analysis** -- Extend analysis to visual, spatial, and embodied modes of communication, examining how images, layout, and design work alongside text to produce meaning
- **Historical discourse analysis** -- Trace the genealogy of discourses across extended time periods to show how current taken-for-granted categories and assumptions were historically constructed and contested
- **Mediated discourse analysis** -- Focus on the nexus of practice where discourse intersects with material action, examining how texts mediate social action in specific moments and settings

## Common Mistakes
- Treating language as a transparent window onto reality rather than as constitutive of social reality
- Analyzing texts without their social and institutional context, producing decontextualized readings
- Making political claims without grounding them in specific textual evidence and linguistic features
- Applying discourse analysis labels superficially without engaging with the theoretical framework that gives them meaning
- Confusing discourse analysis with content analysis or thematic analysis, which have different epistemological foundations and procedures
` },
  { id: 'statistical-analysis-plan', name: 'Statistical Analysis Plan', category: 'research', description: 'Write pre-registered statistical analysis plans specifying tests, assumptions, and decision criteria.', tags: ['statistics', 'analysis-plan', 'pre-registration', 'methods'], downloads: 4870, badge: '', date: '2026-02-02', content: `---
name: Statistical Analysis Plan
trigger: When asked to write a statistical analysis plan
version: 1.0.0
---

# Statistical Analysis Plan

## Purpose
Pre-specify all analytical decisions before data collection to prevent p-hacking, HARKing (Hypothesizing After Results are Known), and other questionable research practices that inflate false positive rates. The SAP creates a binding roadmap that distinguishes confirmatory from exploratory analyses and commits the researcher to specific decisions before the data can influence those decisions. A well-written SAP is the single most effective tool for ensuring analytical integrity and is increasingly required by journals, funders, and regulatory bodies.

## When to Trigger
- When designing a study that will involve hypothesis testing and the analysis plan needs to be pre-registered
- When a clinical trial or funded study requires a formal statistical analysis plan document
- When preparing a registered report where the analysis plan is peer-reviewed before data collection
- When multiple analysts will work on the same dataset and need a shared analytical roadmap

## Context Gathering
Before starting, check:
- What are the primary and secondary hypotheses, and what statistical tests are appropriate for each?
- What is the data structure (independent observations, clustered, repeated measures, time series)?
- What is the expected rate of missing data, and what are the likely missing data mechanisms?
- Will the analysis be conducted by a blinded statistician, and does the SAP need to accommodate blinding procedures?

## Core Rules

1. **Map hypotheses to specific tests.** For each hypothesis, state the exact statistical test, dependent variable, independent variable(s), covariates, the decision criterion (alpha level, effect size threshold), and the software to be used. Ambiguity here is the primary source of analytical flexibility.
2. **Specify data handling rules.** Define how missing data will be handled (listwise deletion, multiple imputation, FIML, pattern mixture models). State transformation rules (when to log-transform, winsorize, or use robust methods). Define outlier criteria and handling procedures before seeing data.
3. **Detail assumption checks.** For each test, list required assumptions (normality, homoscedasticity, independence, linearity, absence of multicollinearity) and the specific diagnostic used (Shapiro-Wilk, Levene's, residual plots, VIF). State the alternative analysis that will be used if assumptions fail.
4. **Address multiplicity.** If testing multiple hypotheses, specify the correction method (Bonferroni, Holm, Benjamini-Hochberg) and the family-wise error rate or false discovery rate target. Distinguish primary endpoints from secondary and exploratory to determine which corrections apply.
5. **Separate confirmatory from exploratory analyses.** Clearly label which analyses test pre-specified hypotheses and which are post-hoc explorations. Exploratory analyses should be reported as hypothesis-generating only, with appropriate caveats about inflated Type I error.
6. **Define the analysis population(s).** Specify intention-to-treat (ITT), modified ITT, and per-protocol populations. State which population is primary for each analysis and what criteria define membership in each.
7. **Pre-specify sensitivity analyses.** Plan analyses that test the robustness of primary results under different assumptions: alternative missing data methods, inclusion/exclusion of outliers, different covariate sets, and alternative model specifications.
8. **Include a detailed statistical model specification.** Write out the model equations or model specifications in formal notation. This eliminates ambiguity about which effects are fixed vs. random, which interactions are included, and how covariates enter the model.
9. **Document the analysis software and version.** Different software implementations can produce different results for the same analysis (e.g., different default options for mixed models). Specifying software and version ensures reproducibility.
10. **Plan for protocol deviations.** Describe how deviations from the SAP will be handled: what triggers a deviation, who approves it, and how it will be documented and reported. Unplanned changes should be transparently flagged in the final report.

## Output Format
Formal SAP document with study overview and objectives, primary and secondary outcomes with operational definitions, analysis methods per hypothesis with full model specifications, assumption checking procedures with contingency plans, missing data handling strategy, sensitivity analyses, subgroup analysis plan, multiplicity adjustment strategy, analysis population definitions, and analysis timeline with responsible personnel.

## Examples

### Example 1: Clinical trial SAP
**Prompt:** "Write a statistical analysis plan for an RCT comparing two physical therapy protocols for knee osteoarthritis"
Primary outcome: WOMAC pain subscale at 12 weeks. Primary analysis: ANCOVA with treatment group as factor, baseline WOMAC as covariate, stratification variable (severity) as factor. Alpha = 0.05, two-tailed. Secondary outcomes: function subscale, 6-minute walk test, patient global impression (multiplicity-adjusted using Holm procedure across 3 secondary outcomes). Missing data: primary analysis uses multiple imputation (50 datasets, PMM); sensitivity analyses include complete case, LOCF, and tipping point analysis. Subgroup analyses: age (<65 vs. 65+) and severity (mild vs. moderate) with formal interaction tests. All analyses in SAS 9.4, independently verified in R 4.3.

## Advanced Techniques
- **Estimands framework** -- Use the ICH E9(R1) estimands framework to precisely define what treatment effect is being estimated, addressing intercurrent events (treatment discontinuation, rescue medication, death) before specifying the statistical method
- **Adaptive analysis plans** -- Pre-specify decision rules for adaptive designs: interim analysis timing, alpha spending function, sample size re-estimation triggers, and treatment arm dropping criteria
- **Blinded sample size re-estimation** -- Plan for re-estimating sample size using blinded aggregate data (overall variance) without compromising the trial's integrity or inflating Type I error
- **DAG-guided covariate selection** -- Use directed acyclic graphs to pre-specify which covariates should be adjusted for based on causal structure rather than statistical significance, preventing inappropriate adjustment for colliders or mediators

## Common Mistakes
- Ambiguous language that allows analytical flexibility (e.g., "appropriate statistical tests" without specifying which tests)
- Failing to register the plan before data collection, which eliminates the primary benefit of pre-specification
- Omitting the plan for subgroup analyses and interactions, which are common sources of post-hoc fishing
- Writing the SAP so rigidly that legitimate analytical needs (unexpected data structures, unanticipated patterns) cannot be accommodated through documented amendments
- Confusing the SAP with the methods section of a paper -- the SAP should be far more detailed and specific
` },
  { id: 'qualitative-analysis', name: 'Qualitative Data Analysis', category: 'research', description: 'Analyze qualitative data systematically using coding, memoing, and iterative interpretation techniques.', tags: ['qualitative', 'analysis', 'coding', 'interpretation'], downloads: 4590, badge: '', date: '2026-02-12', content: `---
name: Qualitative Data Analysis
trigger: When asked to analyze qualitative data
version: 1.0.0
---

# Qualitative Data Analysis

## Purpose
Transform raw qualitative data into meaningful findings through systematic coding, categorization, and interpretation while maintaining rigor and honoring the richness and complexity of human experience. Qualitative analysis is fundamentally an interpretive act -- the researcher is the analytical instrument, and the quality of the findings depends on the depth of engagement with the data, the systematic nature of the process, and the transparency of the analytical decisions. Done well, it reveals patterns, processes, and meanings that quantitative approaches simply cannot access.

## When to Trigger
- When analyzing any form of qualitative data (interviews, focus groups, observations, documents, visual materials)
- When the analytical goal is to identify patterns, build understanding, or develop theory from non-numerical data
- When deciding which specific qualitative analytical approach to use for a dataset
- When evaluating the quality or trustworthiness of a qualitative analysis

## Context Gathering
Before starting, check:
- What type of qualitative data has been collected (interviews, field notes, documents, visual data)?
- What analytical approach best fits the research question and epistemological stance?
- What is the volume of data, and what resources (time, software, team members) are available for analysis?
- What quality criteria will be used to evaluate the analysis (trustworthiness criteria, quality markers)?

## Core Rules

1. **Choose an analytic approach that matches your epistemology.** Thematic analysis for identifying patterns, grounded theory for process and theory building, IPA for lived experience, narrative analysis for stories and identity, framework analysis for applied policy research, and discourse analysis for language and power. The approach shapes every analytical decision from coding to reporting.
2. **Immerse before coding.** Read all data at least twice before writing a single code. Write initial impressions, questions, and hunches in a research journal. Premature coding produces superficial results because the analyst has not yet grasped the whole before attending to parts.
3. **Code with discipline.** Whether using software (NVivo, Atlas.ti, Dedoose, MAXQDA) or manual methods, code systematically across the entire dataset. Apply codes to every relevant segment. Regularly review all segments within each code for coherence and revise codes that are too broad or too narrow.
4. **Use memoing as the analytical engine.** Write analytical memos throughout coding. Memos capture emerging insights, relationships between codes, contradictions, and theoretical connections. They bridge raw data and final interpretation. Researchers who skip memoing produce thin analysis.
5. **Establish trustworthiness.** Use member checking (participant validation), peer debriefing (colleague review), negative case analysis (actively seeking disconfirming evidence), thick description (providing enough context for readers to assess transferability), and audit trails (documenting all analytical decisions).
6. **Move between data and interpretation iteratively.** Qualitative analysis is not a linear process. Constantly move between individual data segments and the emerging analytical framework, refining interpretations as new data challenge or deepen understanding.
7. **Attend to context when coding.** Code segments in their full context (what came before and after, who said it, in response to what). Decontextualized coding strips meaning and produces superficial categories rather than genuine analytical insights.
8. **Manage large datasets strategically.** For large qualitative datasets (50+ interviews), consider phased analysis: analyze a subset intensively first to develop the analytical framework, then apply and refine across the full dataset. This prevents being overwhelmed while maintaining systematic coverage.
9. **Document analytical decisions transparently.** Record every significant analytical decision: why codes were merged or split, why themes were included or excluded, how disagreements between analysts were resolved. This audit trail is essential for credibility and enables independent evaluation.
10. **Write analysis as interpretive narrative.** The final report should weave together data excerpts and analytical commentary into a coherent narrative. Avoid the "quote dump" approach of listing quotes without interpretation, and avoid the "author monologue" of interpretation without evidence.

## Output Format
Analysis report with methodology description including analytical approach justification, code-to-theme development narrative showing how interpretation evolved, findings organized by themes with supporting quotes embedded in analytical commentary, negative cases and contradictions addressed, trustworthiness procedures documented, reflexivity statement, and audit trail summary.

## Examples

### Example 1: Healthcare experience study
**Prompt:** "Analyze 30 interviews with chronic pain patients about their treatment journeys"
Choose IPA (Interpretive Phenomenological Analysis) given the focus on lived experience. Immerse in all transcripts, journaling initial impressions. Analyze 5 transcripts in depth first (case-by-case IPA process), developing emergent themes for each. Cross-case analysis identifies superordinate themes: "The Credibility Battle" (being believed), "Chemical Tightrope" (managing medication), "Grief for the Former Self" (identity loss). Negative case: 3 participants who navigated the system successfully -- analyze what differed. Member check summaries with 8 participants. Peer debriefing with a colleague experienced in chronic illness research. Present findings as an interpretive narrative with extensive participant quotes.

## Advanced Techniques
- **Qualitative longitudinal analysis** -- Track changes within participants across multiple time points, using techniques like trajectory analysis and turning point identification to capture process and change
- **Computer-assisted qualitative data analysis (CAQDAS) optimization** -- Leverage advanced software features like auto-coding suggestions, text mining, and visualization tools to manage large datasets without sacrificing interpretive depth
- **Participatory analysis** -- Involve participants or community members as co-analysts who bring insider perspectives to the interpretation, democratizing the analytical process
- **Cross-language qualitative analysis** -- Develop procedures for analyzing data collected in multiple languages, deciding when to translate versus analyze in the original language, and managing meaning loss in translation

## Common Mistakes
- Reporting only confirming evidence while ignoring contradictions that would complicate the narrative
- Using frequency as the sole indicator of importance in qualitative data when rare but analytically rich cases may be most illuminating
- Analyzing without reflexive consideration of how the researcher's background, assumptions, and presence shaped the data and interpretation
- Treating qualitative analysis as a mechanical coding exercise rather than an interpretive, meaning-making process
- Producing a descriptive summary of what participants said rather than an analytical interpretation of what it means
` },
  { id: 'mixed-methods', name: 'Mixed Methods Research', category: 'research', description: 'Design mixed methods studies that meaningfully integrate qualitative and quantitative approaches.', tags: ['mixed-methods', 'integration', 'convergent', 'sequential'], downloads: 4020, badge: '', date: '2026-02-22', content: `---
name: Mixed Methods Research
trigger: When asked to design or plan mixed methods research
version: 1.0.0
---

# Mixed Methods Research

## Purpose
Combine qualitative and quantitative methods in a single study to answer questions that neither approach alone can address, achieving genuine integration rather than parallel studies stapled together. Mixed methods research harnesses the complementary strengths of both traditions: the generalizability and precision of quantitative methods and the depth and contextual richness of qualitative methods. The value of mixed methods lies entirely in the integration -- without it, you simply have two separate studies sharing a cover page.

## When to Trigger
- When the research question has both quantitative dimensions (how much, how many, what effect) and qualitative dimensions (how, why, what meaning)
- When quantitative results need qualitative explanation or qualitative findings need quantitative generalization
- When developing a new instrument requires qualitative exploration followed by quantitative validation
- When a complex intervention or phenomenon requires multiple forms of evidence to understand

## Context Gathering
Before starting, check:
- What is the relationship between the quantitative and qualitative research questions -- does one inform the other, or are they parallel?
- What is the priority and sequence of methods -- which strand is dominant, and which comes first?
- Where and how will integration occur (design, methods, interpretation, reporting)?
- Does the research team have expertise in both qualitative and quantitative methods?

## Core Rules

1. **Select a design that matches your purpose.** Convergent parallel (simultaneous collection, compare results), explanatory sequential (QUAN first, then qual to explain results), exploratory sequential (qual first, then QUAN to generalize), or embedded (one nested within the other). Capitalize the dominant strand (QUAN/qual or QUAL/quan) to signal priority.
2. **Justify mixing at the paradigm level.** Articulate your philosophical stance -- typically pragmatism, which prioritizes the research question over paradigm purity. Explain why mixing is necessary for answering the question, not just convenient or fashionable.
3. **Plan the integration point explicitly.** Integration can occur at the design level (one strand informs the other), the methods level (qualitative data informs instrument development), the interpretation level (comparing and synthesizing findings), or the reporting level (narrative weaving). State exactly where and how integration happens.
4. **Use a joint display for integration.** Create a matrix, diagram, or table that brings quantitative results and qualitative findings together side by side. Show where they converge, diverge, or expand each other. The joint display is the heart of mixed methods -- it is where the added value becomes visible.
5. **Address validity for both strands and their integration.** The quantitative strand needs internal and external validity. The qualitative strand needs trustworthiness criteria. Mixed methods additionally need integration legitimation -- evidence that the mixed inferences are justified, coherent, and not forced.
6. **Maintain methodological rigor in both strands.** Each strand must meet the quality standards of its own tradition. A rigorous survey with superficial interviews is not good mixed methods -- both components must be well-designed, well-executed, and well-analyzed.
7. **Handle divergent findings productively.** When qualitative and quantitative findings contradict, this is not a failure but an analytical opportunity. Investigate why the contradiction exists: different aspects of the phenomenon, methodological artifacts, or genuine complexity that neither method alone could reveal.
8. **Write integrated meta-inferences.** The conclusions should go beyond what either strand produced alone. Meta-inferences synthesize across strands to produce new understanding that justifies the additional complexity and cost of mixed methods.
9. **Use a design notation system.** Adopt Creswell and Plano Clark's notation: QUAN/QUAL for emphasis, + for concurrent, arrow for sequential, parentheses for embedded. This shorthand communicates the design structure clearly and concisely.
10. **Budget and plan for the full scope.** Mixed methods studies take significantly more time, expertise, and resources than single-method studies. Ensure the timeline, budget, and team composition can support rigorous execution of both strands and the integration work.

## Output Format
Mixed methods report with design diagram using standard notation, strand-specific methods and findings sections, joint display showing point-by-point integration of quantitative results and qualitative findings, meta-inferences that synthesize across strands, design quality assessment addressing both strand-specific and integration quality, and a discussion of how integration produced understanding beyond either strand alone.

## Examples

### Example 1: Explanatory sequential design
**Prompt:** "Design a mixed methods study on why a diabetes education program works for some patients but not others"
Phase 1 (QUAN): RCT of diabetes education program with 400 participants, measuring HbA1c, self-efficacy, and behavioral outcomes at 3, 6, and 12 months. Identify responders and non-responders using clinically meaningful thresholds. Phase 2 (qual): Purposively sample 15 responders and 15 non-responders for in-depth interviews exploring their experience, barriers, facilitators, and context. Integration: joint display comparing quantitative outcome profiles with qualitative experience patterns. Meta-inference: identify the contextual and experiential factors that explain differential response, informing program adaptation.

## Advanced Techniques
- **Quantitizing qualitative data** -- Convert qualitative codes into numerical variables (frequency counts, binary indicators) to include in quantitative models, enabling statistical testing of patterns identified qualitatively
- **Qualitizing quantitative data** -- Transform quantitative results into narratives, profiles, or case descriptions to enable qualitative comparison and interpretation, particularly useful for identifying outliers and extreme cases
- **Mixed methods case studies** -- Embed both quantitative and qualitative data within individual cases, creating rich multi-source profiles that can be compared across cases using both traditions
- **Transformative mixed methods** -- Ground the design in a social justice or critical framework, using the integration of methods to center marginalized perspectives and produce actionable evidence for equity

## Common Mistakes
- Conducting parallel studies without genuine integration, producing two separate reports rather than an integrated whole
- Privileging one method as "real research" and the other as supplementary decoration
- Claiming mixed methods when only one strand has been rigorously conducted and the other is cursory
- Failing to create a joint display or other integration artifact that makes the added value visible
- Underestimating the time and expertise required for rigorous mixed methods, leading to one or both strands being superficial
` },
  { id: 'triangulation', name: 'Triangulation', category: 'research', description: 'Apply methodological, data, investigator, and theoretical triangulation to strengthen research findings.', tags: ['triangulation', 'validity', 'multi-method', 'rigor'], downloads: 2760, badge: '', date: '2026-03-25', content: `---
name: Triangulation
trigger: When asked about triangulation in research methodology
version: 1.0.0
---

# Triangulation

## Purpose
Strengthen research credibility by using multiple sources, methods, investigators, or theories to examine the same phenomenon from different angles, identifying both convergence and divergence to produce more comprehensive understanding. Triangulation is not a method but a strategy for enhancing the richness and robustness of research findings. Its power lies not in confirming a single truth but in revealing the complexity of phenomena that look different depending on the lens through which they are examined.

## When to Trigger
- When designing a study that needs enhanced credibility through multiple evidence sources
- When interpreting findings and assessing how robust they are across different data types or analytical approaches
- When qualitative findings need corroboration or when quantitative results need contextual explanation
- When a phenomenon is complex enough that a single source or method would provide only a partial picture

## Context Gathering
Before starting, check:
- What type(s) of triangulation are most appropriate for the research question and design?
- Are the different sources or methods sufficiently independent to provide genuine cross-validation?
- Is the study design structured so that different sources address the same research questions?
- What will be done when findings from different sources diverge rather than converge?

## Core Rules

1. **Use the appropriate type.** Data triangulation: multiple data sources varying by time, space, or persons. Methodological triangulation: multiple methods (surveys + interviews, observation + documents). Investigator triangulation: multiple researchers analyzing the same data. Theory triangulation: multiple theoretical lenses applied to the same findings. Select the type that addresses the specific credibility concern.
2. **Plan triangulation into the design.** Do not add triangulation post-hoc. Design the study so that different sources or methods address the same research questions from different angles. Document the triangulation protocol at the design stage to ensure it is executed systematically.
3. **Analyze convergence and divergence systematically.** Create a convergence matrix that maps findings from each source or method onto themes or research questions. Agreement strengthens findings; disagreement is equally valuable because it demands explanation and reveals complexity.
4. **Report all findings, not just convergent ones.** Divergent findings often reveal contextual variation, measurement artifacts, or genuine complexity in the phenomenon. Discuss why sources disagree and what this reveals, rather than dismissing discrepancies.
5. **Avoid the naive assumption of automatic validity.** Triangulation does not guarantee truth. If all sources share the same bias (e.g., all self-report), convergence may reflect shared error rather than accuracy. Evaluate the independence and complementarity of your sources critically.
6. **Specify the criteria for convergence.** Define in advance what counts as agreement across sources. Must findings be identical, directionally consistent, or thematically related? Without explicit criteria, convergence judgments become subjective and unreliable.
7. **Use triangulation for completeness, not just confirmation.** Beyond corroboration, triangulation can produce a more complete picture by combining what different sources reveal. Interviews may explain survey patterns, observations may reveal discrepancies with self-report, and documents may provide historical context for current experiences.
8. **Weight sources according to their credibility.** Not all sources are equally trustworthy for all questions. Direct observation may be more credible than self-report for behavior, while interviews may be more credible than observation for subjective experience. Consider source credibility when interpreting convergence and divergence.
9. **Document the triangulation process transparently.** Report which sources were compared, how convergence and divergence were assessed, what criteria were used, and how discrepancies were resolved or explained. Transparency enables readers to evaluate the credibility claims.
10. **Consider the practical burden.** Triangulation adds complexity, time, and cost to research. Ensure the benefits justify the investment, and select the minimum triangulation strategy that adequately addresses the credibility concerns for the specific study.

## Output Format
Triangulation matrix showing findings by source or method aligned to research questions or themes, convergence and divergence analysis with explicit criteria, detailed explanation of discrepancies and what they reveal, assessment of source independence and complementarity, and overall credibility assessment with justified confidence ratings.

## Examples

### Example 1: Program evaluation triangulation
**Prompt:** "Triangulate findings from a school nutrition program evaluation"
Data sources: student surveys (self-reported eating behavior), cafeteria observation (actual food selection), meal records (administrative data on tray waste), and teacher interviews (perceived student changes). Convergence matrix compares findings across all four sources for key outcomes: fruit/vegetable consumption, junk food reduction, and knowledge gains. Student surveys and observation converge on increased fruit selection but diverge on vegetable consumption (students over-report vegetable eating). Teacher interviews provide explanatory context: students select vegetables but discard them. Administrative waste data confirms high vegetable waste. The divergence reveals a behavioral nuance (selection vs. consumption) that no single source captured.

## Advanced Techniques
- **Multi-trait multi-method (MTMM) matrices** -- For quantitative triangulation, construct MTMM matrices to formally assess convergent and discriminant validity across measurement methods, providing statistical evidence for triangulation
- **Crystallization** -- Go beyond triangulation's geometric metaphor to crystallization, which acknowledges that different methods produce different facets of a complex, multi-dimensional phenomenon rather than converging on a single fixed point
- **Collaborative triangulation** -- Have multiple researchers independently analyze the same data using different methods, then systematically compare interpretations to identify robust findings and method-specific artifacts
- **Temporal triangulation** -- Collect data using the same method at different time points to assess whether findings are stable or time-dependent, distinguishing enduring patterns from situational responses

## Common Mistakes
- Treating convergence as proof of truth and divergence as error to be explained away
- Using multiple biased sources that share the same limitations, creating an illusion of corroboration
- Claiming triangulation without systematically comparing across sources with explicit criteria
- Assuming more sources automatically means better triangulation, when poorly chosen sources add noise without insight
- Ignoring the epistemological differences between quantitative and qualitative sources when comparing their findings
` },
  { id: 'research-ethics', name: 'Research Ethics', category: 'research', description: 'Apply ethical principles of beneficence, respect, and justice throughout the research process.', tags: ['ethics', 'Belmont', 'integrity', 'responsible'], downloads: 4350, badge: '', date: '2026-01-28', content: `---
name: Research Ethics
trigger: When asked about research ethics or ethical considerations
version: 1.0.0
---

# Research Ethics

## Purpose
Ensure research respects participants' rights, minimizes harm, distributes benefits fairly, and maintains scientific integrity by applying the Belmont principles throughout every phase of the research process. Research ethics is not a bureaucratic hurdle to clear before the real work begins -- it is a fundamental dimension of research quality. Unethical research is bad research regardless of its scientific merits, and the history of research is marked by catastrophic failures (Tuskegee, Willowbrook, Milgram) that demonstrate what happens when ethical considerations are treated as secondary.

## When to Trigger
- When designing any study involving human participants, their data, or their biological materials
- When facing an ethical dilemma during research that existing protocols do not address
- When conducting research with vulnerable populations requiring additional protections
- When evaluating the ethical dimensions of a completed or proposed study

## Context Gathering
Before starting, check:
- What populations are involved, and are any considered vulnerable under federal regulations?
- What are the specific risks (physical, psychological, social, economic, legal, dignitary) of this research?
- What regulatory frameworks apply (Common Rule, HIPAA, GDPR, Declaration of Helsinki)?
- Are there community-level considerations beyond individual participant protections?

## Core Rules

1. **Apply the three Belmont principles.** Respect for persons: ensure informed consent and protect autonomy. Beneficence: maximize benefits and minimize risks through careful design. Justice: distribute research burdens and benefits fairly across populations. These principles are not suggestions -- they are the ethical foundation of all human subjects research.
2. **Conduct ongoing risk-benefit assessment.** Evaluate risks before, during, and after research. Risks include physical, psychological, social, economic, legal, and dignitary harms. Benefits must outweigh risks, and risks must be minimized by design rather than accepted as inevitable.
3. **Protect vulnerable populations.** Children, prisoners, pregnant women, cognitively impaired individuals, economically disadvantaged populations, and people in power-imbalanced relationships (students, employees, patients) require additional protections and higher levels of scrutiny. Vulnerability is contextual, not categorical.
4. **Maintain data integrity.** No fabrication (making up data), falsification (manipulating data or results), or plagiarism. Report negative results honestly. Share data per FAIR principles (Findable, Accessible, Interoperable, Reusable). Disclose conflicts of interest and funding sources transparently.
5. **Address power dynamics.** Acknowledge and mitigate power imbalances between researchers and participants, within research teams, and between institutions and communities. Consider whether community-based participatory research principles should guide the collaboration.
6. **Obtain culturally appropriate consent.** Standard Western consent processes may not be appropriate for all communities. Some cultures require community-level consent before individual consent. Others may find written signatures threatening. Adapt consent processes to cultural norms while maintaining the ethical requirements.
7. **Plan for incidental findings.** Determine in advance what will be done if the research reveals information about participants' health, safety, or illegal activity. Document the plan in the protocol and consent form, including whether and how participants will be informed.
8. **Consider dual-use concerns.** Evaluate whether research findings could be misused to cause harm. This is particularly relevant in genetics, biosecurity, cybersecurity, and surveillance research. Document the assessment and any mitigation measures.
9. **Ensure equitable access to benefits.** If the research produces beneficial interventions or knowledge, plan for how participants and their communities will access those benefits. Research that extracts knowledge from communities without returning value perpetuates exploitation.
10. **Maintain ethical vigilance throughout.** Ethics is not a one-time review but an ongoing responsibility. Monitor for unanticipated risks during data collection. Report adverse events promptly. Update the IRB on any protocol changes. Ethical research requires ethical researchers at every stage.

## Output Format
Ethics assessment with comprehensive risk identification and mitigation strategies organized by risk type, vulnerable population considerations with specific protection measures, consent process description adapted to the population, data protection and privacy plan, conflict of interest disclosure, plan for incidental findings and adverse events, community benefit considerations, and documentation of ethical oversight and approval.

## Examples

### Example 1: Social media research ethics
**Prompt:** "Assess the ethical considerations for a study analyzing public social media posts about mental health"
Address key tensions: posts may be public but users may not expect research use. Risks include re-identification through quoted text (even "anonymized" tweets can be traced), psychological harm from having distress analyzed without consent, and surveillance concerns for vulnerable populations. Consider waiver of consent (impracticable for millions of posts) but implement protections: paraphrase rather than quote verbatim, aggregate rather than profile individuals, exclude posts from clearly vulnerable users (minors, actively suicidal), and store data on encrypted servers with access controls. Address community-level ethics: how does this research serve the mental health community it studies?

## Advanced Techniques
- **Ethics of emerging technologies** -- Apply the Collingridge dilemma framework to evaluate ethical implications of research using AI, gene editing, neurotechnology, or other emerging tools where consequences are uncertain but decisions cannot be deferred
- **Community advisory boards** -- Establish a board of community representatives who advise on study design, consent processes, data interpretation, and dissemination to ensure the research serves community interests
- **Ethical impact assessments** -- Conduct a structured assessment of potential downstream consequences of the research, including unintended uses, policy implications, and effects on different stakeholder groups
- **Restorative research practices** -- For research involving historically exploited communities, explicitly design the study to redistribute power, build community capacity, and address historical harms as part of the research process

## Common Mistakes
- Treating ethics review as a one-time checkbox rather than an ongoing responsibility throughout the research lifecycle
- Assuming that benefits to scientific knowledge automatically justify risks to individual participants
- Ignoring community-level impacts in favor of individual consent only, especially in research with marginalized groups
- Applying a universal ethics framework without considering cultural context and community norms
- Confusing legal compliance with ethical conduct -- something can be legal but still ethically problematic
` },
  { id: 'informed-consent', name: 'Informed Consent Documents', category: 'research', description: 'Draft clear informed consent forms that ensure genuine understanding and voluntary participation.', tags: ['consent', 'ethics', 'participant-rights', 'documentation'], downloads: 3560, badge: '', date: '2026-03-12', content: `---
name: Informed Consent Documents
trigger: When asked to create informed consent forms for research
version: 1.0.0
---

# Informed Consent Documents

## Purpose
Create consent documents that enable prospective participants to make truly informed, voluntary decisions about research participation by communicating clearly without sacrificing completeness. Informed consent is not just a form to be signed -- it is a process of communication that respects participants' autonomy and right to self-determination. The document serves as the tangible record of that process, and its quality directly reflects the researcher's commitment to treating participants as partners rather than subjects.

## When to Trigger
- When preparing consent materials for any study involving human participants
- When adapting consent documents for a new population, language, or cultural context
- When an IRB requests revisions to consent language for clarity or completeness
- When designing consent processes for special populations or non-standard research contexts

## Context Gathering
Before starting, check:
- What is the literacy level, language, and cultural background of the target participant population?
- What review category does the study fall under, and are there any waiver conditions that apply?
- Are there vulnerable populations requiring additional consent protections (assent for minors, LAR consent)?
- What regulatory requirements apply (45 CFR 46, HIPAA authorization, GDPR consent, state-specific laws)?

## Core Rules

1. **Write at an 8th-grade reading level.** Use short sentences, common words, and active voice. Avoid jargon entirely. Test readability with Flesch-Kincaid or SMOG index. If participants have lower literacy, simplify further and supplement with verbal explanations, visual aids, or multimedia.
2. **Include all required elements.** Purpose, procedures, duration, risks, benefits (to participant and society), alternatives to participation, confidentiality protections, compensation, voluntary nature, right to withdraw without penalty, and contact information. Follow 45 CFR 46.116 requirements and any additional institutional requirements.
3. **Explain risks concretely.** Instead of "psychological risk," say "some questions may make you feel uncomfortable as they ask about stressful experiences." Specify what will be done if harm occurs, including referral resources and who pays for any necessary treatment.
4. **Address data specifically.** Explain who sees the data, how it is stored and protected, how long it is kept, whether it could be re-identified, and whether it will be shared or used in future studies. Include GDPR-compliant language for EU participants and HIPAA authorization for health data as applicable.
5. **Ensure voluntariness is real.** Explain that declining or withdrawing has no consequences. For populations in dependent relationships (students, patients, employees), explicitly describe protections against coercion. Physically and procedurally separate research from care, grades, or employment.
6. **Separate consent for different components.** If the study includes optional elements (future contact, biobanking, data sharing, audio/video recording), provide separate consent lines for each. Participants should be able to consent to the main study while declining optional components.
7. **Provide a copy to the participant.** Always give participants a copy of the signed consent form. For online studies, provide a downloadable version or email confirmation. Participants need to be able to refer back to what they agreed to.
8. **Design the document visually for readability.** Use clear section headers, adequate white space, bullet points for lists, and consistent formatting. A wall of text is not readable regardless of the grade level. Consider using a two-column format with questions on one side and answers on the other.
9. **Include a comprehension check.** For complex studies or vulnerable populations, add a brief quiz or discussion to verify that participants understand key elements (risks, voluntary nature, right to withdraw) before proceeding. Signing a form does not guarantee understanding.
10. **Plan for ongoing consent in longitudinal studies.** For studies spanning months or years, build in re-consent procedures at key milestones. Remind participants of their rights, update them on any new findings that might affect their willingness to continue, and document continued consent.

## Output Format
Consent form with clear section headers, all required elements in plain language at the appropriate reading level, separate consent lines for optional components, signature and date lines for both participant and person obtaining consent, researcher contact information, IRB contact information with protocol number, and a readability score verification.

## Examples

### Example 1: Online survey consent
**Prompt:** "Create an informed consent page for an online survey about workplace discrimination experiences"
Open with a clear statement of purpose in plain language. Explain the procedure: 25-minute online survey with questions about workplace experiences, some of which may be sensitive. Risks: emotional discomfort from recalling negative experiences; provide a crisis resources box on every page. Benefits: contributing to understanding of workplace discrimination. Confidentiality: no names collected, IP addresses not logged, data stored on encrypted university servers, deleted after 5 years. Compensation: $10 gift card. Voluntary: skip any question, close the browser at any time. Comprehension check: three true/false questions about key elements before proceeding to the survey. Include downloadable PDF of the full consent.

## Advanced Techniques
- **Multimedia consent** -- Supplement written documents with video explanations, interactive graphics, or audio recordings, particularly for populations with low literacy or visual learners
- **Dynamic consent platforms** -- Use digital platforms that allow participants to manage their consent preferences over time, adjusting what data can be used for and receiving updates about the research
- **Teach-back method** -- Have participants explain back in their own words what they understood about the study, using their responses to identify and correct misunderstandings before they consent
- **Community consent processes** -- For community-based research, develop a two-stage process where community leaders provide community-level consent before individual recruitment begins, respecting collective decision-making norms

## Common Mistakes
- Legal language that participants cannot understand, turning consent into a liability shield rather than an informational document
- Burying important risks in dense paragraphs where participants are unlikely to read them carefully
- Conflating consent for treatment with consent for research, especially in clinical settings
- Assuming that a signed form equals genuine informed consent, when comprehension and voluntariness may be lacking
- Failing to update consent documents when the research protocol changes, leaving participants uninformed about modified risks or procedures
` },
  { id: 'data-management-plan', name: 'Data Management Plan', category: 'research', description: 'Create comprehensive data management plans covering collection, storage, sharing, and preservation.', tags: ['data-management', 'DMP', 'storage', 'sharing'], downloads: 3840, badge: '', date: '2026-02-15', content: `---
name: Data Management Plan
trigger: When asked to create a data management plan
version: 1.0.0
---

# Data Management Plan

## Purpose
Plan the entire lifecycle of research data from collection through long-term preservation, meeting funder requirements (NIH, NSF, UKRI) while ensuring data quality, security, and reusability. A data management plan is not paperwork -- it is the infrastructure that ensures research data remain findable, accessible, interpretable, and reusable long after the project ends. Poor data management leads to lost data, irreproducible findings, and wasted investment, while good data management multiplies the value of research by enabling secondary use, verification, and meta-analysis.

## When to Trigger
- When preparing a grant application that requires a data management plan (most federal funders now mandate this)
- When starting a new research project and needing to establish data infrastructure before collection begins
- When an institutional policy requires a DMP for all research involving human subjects or significant datasets
- When planning data sharing for publication or open science compliance

## Context Gathering
Before starting, check:
- What types of data will be generated (quantitative, qualitative, imaging, genomic, geospatial, code)?
- What funder-specific DMP requirements apply, and is there a required template?
- What institutional data storage, backup, and security infrastructure is available?
- Are there privacy, consent, or regulatory constraints on data sharing (HIPAA, FERPA, GDPR, tribal data sovereignty)?

## Core Rules

1. **Describe data types and formats comprehensively.** List every data type: surveys, interviews, images, sensor readings, code, field notes. Specify formats and prefer open, non-proprietary ones (CSV over Excel, TIFF over PSD, JSON over proprietary formats). Estimate total data volume to inform storage planning.
2. **Define the organizational structure before collection.** Establish folder hierarchies, file naming conventions (project_instrument_date_version), and version control procedures. Document in a README file within each dataset. Consistent organization prevents the chaos that makes data unusable within months.
3. **Specify security and access controls.** Classify data by sensitivity level (public, restricted, confidential). Store identified data on encrypted, access-controlled institutional servers. Define who has access to what and under what conditions. Plan de-identification procedures for sharing.
4. **Plan for sharing and reuse.** Select a repository (domain-specific preferred: ICPSR for social science, GenBank for genomics, Dryad for general, Zenodo for interdisciplinary). Choose a license (CC-BY for data, CC0 for metadata). Create rich metadata using standard schemas (Dublin Core, DDI, DataCite). Assign a DOI.
5. **Address retention and destruction.** Follow funder mandates (typically 10+ years after publication). Specify what is preserved, where, and for how long. Plan secure destruction of sensitive data after the retention period, documenting the destruction process.
6. **Apply FAIR principles.** Ensure data are Findable (persistent identifier, rich metadata), Accessible (standardized retrieval protocol, clear access conditions), Interoperable (common vocabularies, standard formats), and Reusable (clear license, provenance documentation, community standards).
7. **Budget for data management.** Include data management costs in the grant budget: storage fees, curation time, repository deposit fees, personnel for data cleaning and documentation. Unfunded DMPs rarely get implemented because the work falls outside existing responsibilities.
8. **Plan quality control at each stage.** Define validation procedures during data entry, verification procedures during processing, and audit procedures for the final dataset. Document the cleaning steps taken so secondary users understand what was modified and why.
9. **Create codebooks and data dictionaries.** For every quantitative dataset, produce a data dictionary defining each variable: name, label, type, allowed values, missing data codes, and derivation formula if computed. For qualitative data, include the codebook, sampling framework, and interview guide.
10. **Address consent for data sharing.** Ensure consent forms explicitly address whether data can be shared, with whom, in what form (identifiable, de-identified, anonymized), and for what purposes. Consent that does not address sharing may legally prevent depositing data in repositories.

## Output Format
DMP following the funder's required template (NIH, NSF, UKRI, or institutional) with sections on data description and formats, standards and metadata, access policies and security, sharing plan with repository and license, archiving strategy with retention schedule, quality control procedures, estimated costs for data management activities, and timeline for implementation.

## Examples

### Example 1: Mixed methods study DMP
**Prompt:** "Create a data management plan for an NIH-funded mixed methods study on caregiver burden"
Quantitative data: survey responses (N=500) in REDCap exported as CSV, with SPSS syntax files for scoring. Qualitative data: 40 interview recordings (WAV format, ~60 min each, ~100GB total) and transcripts (Word/plain text). Organizational structure: root folder by data type, subfolders by collection wave, standardized naming. Security: REDCap hosted on institutional servers, audio files on encrypted NAS with PI and 2 RA access only, de-identified transcripts on secure shared drive. Sharing: de-identified quantitative dataset deposited in ICPSR within 1 year of publication, qualitative excerpts available by request after IRB approval. Metadata: DDI for quantitative, Dublin Core for qualitative. Budget: $5,000/year for storage, $8,000 for data curation specialist time, $1,500 for ICPSR deposit.

## Advanced Techniques
- **Automated data validation pipelines** -- Build scripted validation checks (R, Python) that run automatically when new data arrive, flagging range violations, logical inconsistencies, and unusual patterns before they propagate through the dataset
- **Persistent identifier ecosystem** -- Link datasets (DOI) to publications (DOI), researchers (ORCID), grants (award number), and institutions (ROR ID) to create a fully traceable research record
- **Data versioning with Git** -- Use Git or DVC (Data Version Control) for tracking changes to datasets and analysis code, enabling reproducibility at any point in the project timeline
- **Tiered access models** -- Design multi-level access: public summary data freely available, de-identified microdata available via data use agreement, and identifiable data available only via approved proposals with IRB oversight

## Common Mistakes
- Writing the DMP as a formality without actually implementing the procedures described
- Storing data only on personal devices without institutional backup, risking catastrophic data loss
- Forgetting to budget for data management costs in the grant proposal, leaving the DMP unfunded
- Failing to address data sharing in consent forms, creating legal barriers to open science compliance
- Assuming data management can be done after the project ends, when it must be ongoing throughout
` },
  { id: 'academic-paper-imrad', name: 'Academic Paper (IMRaD)', category: 'research', description: 'Structure academic papers in Introduction, Methods, Results, and Discussion format for journal submission.', tags: ['academic', 'IMRaD', 'journal', 'paper'], downloads: 8340, badge: 'popular', date: '2026-01-03', content: `---
name: Academic Paper (IMRaD)
trigger: When asked to write or structure an academic research paper
version: 1.0.0
---

# Academic Paper (IMRaD)

## Purpose
Write a clear, compelling academic paper following the Introduction, Methods, Results, and Discussion structure that communicates research findings effectively, guiding the reader from problem to evidence to interpretation with logical flow. The IMRaD structure is the universal architecture of empirical research communication, used across virtually all scientific disciplines. Mastering it means understanding not just where information goes, but why each section exists and how they work together to build a persuasive argument from evidence.

## When to Trigger
- When writing an original research article for peer-reviewed journal submission
- When structuring a thesis or dissertation chapter reporting empirical findings
- When converting a conference presentation or preliminary report into a full manuscript
- When revising a drafted paper to improve its structure and coherence

## Context Gathering
Before starting, check:
- What is the target journal, and what are its specific formatting, word count, and style requirements?
- Which reporting guideline applies to this study design (CONSORT, STROBE, COREQ, PRISMA, etc.)?
- What is the primary audience, and how much background knowledge can be assumed?
- Are there supplementary materials that can hold detailed methods, additional analyses, or raw data?

## Core Rules

1. **Introduction: funnel from broad to specific.** Start with the broad problem and its importance. Review key literature to establish what is known. Identify the specific gap. State your research question and objectives in the final paragraph. The reader should arrive at your question feeling it is the natural next step.
2. **Methods: enable replication.** Describe design, participants, materials, procedures, and analysis in enough detail that another researcher could replicate your study. Follow the relevant reporting guideline (CONSORT for RCTs, STROBE for observational, COREQ for qualitative) as a checklist for completeness.
3. **Results: present without interpreting.** Report findings in a logical order matching your research questions. Use tables and figures for complex data. Report effect sizes and confidence intervals alongside p-values. Describe what you found objectively, saving interpretation for the Discussion.
4. **Discussion: interpret with nuance.** Open by summarizing key findings in plain language. Interpret each finding in context of prior literature, explaining how results confirm, contradict, or extend previous work. Discuss limitations honestly with specific directional impact. End with actionable implications and focused future directions.
5. **Craft the abstract last.** Write the abstract after the paper is complete. Structured abstracts include background, objective, methods, results (with key numbers), and conclusions. Stay within the word limit (typically 250 words). Every sentence must convey essential information because this is what 90% of readers will see.
6. **Create informative titles.** The title should communicate the main finding or focus, not just the topic. "Mindfulness reduces anxiety in college students: A randomized trial" is more informative than "A study of mindfulness and anxiety." Include the study design when space permits.
7. **Use figures and tables as standalone communication.** Each figure and table should be interpretable without reading the text. Include descriptive titles, clear labels, statistical notation, sample sizes, and explanatory notes. Design them for the journal's column width.
8. **Maintain logical flow between sections.** Each section should set up the next. The Introduction should make the Methods feel inevitable. The Methods should make the Results predictable. The Results should make the Discussion meaningful. Gaps in this chain confuse readers.
9. **Follow the target journal's style precisely.** Match citation format, heading style, figure requirements, word limits, and reference format exactly. Formatting errors signal carelessness and can trigger desk rejection at competitive journals.
10. **Write for the reader, not for the record.** Every sentence should serve the reader's understanding. Cut redundancy, eliminate throat-clearing, and ensure that each paragraph advances the argument. Academic writing should be clear and direct, not dense and obscure.

## Output Format
Complete manuscript with informative title, structured abstract with keywords, Introduction with funneled literature review and clear research question, Methods with all subsections per the reporting guideline, Results with tables and figures, Discussion with interpretation, limitations, implications, and future directions, acknowledgments, conflict of interest statement, data availability statement, references in journal format, and tables/figures with captions.

## Examples

### Example 1: Psychology RCT paper
**Prompt:** "Write an IMRaD paper reporting an RCT of a brief gratitude intervention on wellbeing"
Title: "A brief gratitude journaling intervention improves subjective wellbeing: A randomized controlled trial." Introduction funnels from positive psychology's growth, through gratitude research and its gaps (few brief interventions tested, limited follow-up), to the specific aim. Methods follow CONSORT: 120 participants randomized to 2-week gratitude journaling vs. neutral events journaling, measuring SWLS and PANAS at pre, post, and 4-week follow-up. Results present ANCOVA results with effect sizes for each outcome. Discussion interprets the moderate effect (d = 0.52) in context of prior gratitude interventions, addresses limitations (self-report, student sample, short follow-up), and suggests next steps.

## Advanced Techniques
- **Registered report format** -- Submit the Introduction and Methods for peer review before data collection, receiving in-principle acceptance that guarantees publication regardless of results, eliminating publication bias
- **Transparent reporting practices** -- Include a 21-word statement confirming all measures, conditions, and exclusions are reported, share data and analysis code, and link to the pre-registration
- **Visual abstracts** -- Create a graphical summary of the paper for social media dissemination, increasing visibility and citation impact
- **Lay summaries** -- Write a plain-language summary accessible to non-specialists, increasingly required by journals and funders, that distills the paper's significance for public audiences

## Common Mistakes
- Introducing new results in the Discussion that were not presented in the Results section
- Over-claiming causal language ("X causes Y") for correlational or cross-sectional findings
- Burying the research question in the middle of the Introduction instead of stating it clearly by the end
- Writing a Discussion that simply restates results without interpreting them in context of prior work
- Ignoring the target journal's formatting requirements, signaling lack of attention to detail
` },
  { id: 'abstract-writing', name: 'Abstract Writing', category: 'research', description: 'Write concise, informative abstracts that accurately summarize research and attract reader attention.', tags: ['abstract', 'summary', 'writing', 'academic'], downloads: 6950, badge: 'official', date: '2026-01-07', content: `---
name: Abstract Writing
trigger: When asked to write a research abstract
version: 1.0.0
---

# Abstract Writing

## Purpose
Craft a complete miniature version of the paper that enables readers to quickly assess relevance and quality, making every word count because the abstract is the most-read part of any academic paper. For most readers, the abstract IS the paper -- it determines whether they read further, cite the work, or move on. A strong abstract accurately represents the study, highlights its significance, and provides enough detail for readers to evaluate the findings independently, while a weak abstract buries good research in obscurity.

## When to Trigger
- When completing a research paper and needing to write or revise its abstract
- When submitting a conference abstract for presentation consideration
- When writing a dissertation or thesis abstract that serves as the primary discovery tool
- When adapting an abstract for a different journal with different format or word limit requirements

## Context Gathering
Before starting, check:
- Does the target journal require a structured or unstructured abstract format?
- What is the word limit (typically 150-350 words, varies by journal)?
- Are there required headings (Background, Methods, Results, Conclusions) or specific elements the journal mandates?
- What are the most important search terms for discoverability in the relevant databases?

## Core Rules

1. **Follow the structured format when required.** Background (1-2 sentences establishing context and gap), Objective (1 sentence stating the specific aim), Methods (2-3 sentences covering design, sample, and analysis), Results (2-3 sentences with key numbers), Conclusions (1-2 sentences with implications). Check journal requirements for exact structure.
2. **Include quantitative results.** Report primary outcome with effect size, confidence interval, and p-value. Readers should be able to evaluate findings from the abstract alone. An abstract without results is a teaser, not a summary.
3. **Match the paper exactly.** Never include results not reported in the paper. Never overstate findings beyond what the data support. The abstract is a promise -- the paper must deliver everything it claims.
4. **Write in appropriate tense.** Past tense for methods and results (what was done and found). Present tense for established knowledge (background) and generalizable implications (conclusions). Active voice is clearer than passive in most cases.
5. **Optimize for searchability.** Include key terms that researchers in your field would use in database searches. Front-load important concepts in the title and first sentences. These terms often become your keywords and determine whether the paper appears in search results.
6. **Lead with the most important information.** The first sentence should establish why this research matters, not provide general background. Readers scanning dozens of abstracts make relevance judgments in seconds based on the opening.
7. **Quantify the study scope.** Include sample size, study duration, and geographic or organizational setting. These details let readers quickly assess the scale and context of the findings.
8. **State the specific contribution.** The conclusion should identify what this study adds to the literature, not just what was found. "These findings suggest that X is an effective approach for Y in Z settings" is more useful than a bare recitation of results.
9. **Self-contain the abstract.** Define any abbreviations used within the abstract. Do not reference figures, tables, or citations by number. The abstract must stand alone because it is often displayed separately from the full paper.
10. **Write the abstract after the paper is complete.** Attempting to write the abstract first forces premature commitment to framing. Writing it last ensures it accurately reflects the paper's actual content, emphasis, and conclusions.

## Output Format
Structured or unstructured abstract of 150-300 words (per journal guidelines), containing all key elements: context and significance, specific objective, methods summary with design and sample, primary results with quantitative findings, and conclusion with specific implications. Include 4-6 keywords optimized for database discovery.

## Examples

### Example 1: Clinical trial abstract
**Prompt:** "Write a structured abstract for an RCT of telehealth CBT for adolescent depression"
Background: Adolescent depression affects 13% of teens, but access to evidence-based therapy is limited in rural areas. Objective: To evaluate the effectiveness of telehealth-delivered CBT compared to in-person CBT for reducing depressive symptoms in rural adolescents. Methods: Randomized non-inferiority trial with 180 adolescents (ages 13-17) from 12 rural clinics, allocated to 12-session telehealth CBT (n=90) or in-person CBT (n=90). Primary outcome: PHQ-A score change at 16 weeks. Non-inferiority margin: 2 points. Results: Telehealth CBT was non-inferior to in-person CBT (mean difference = 0.8 points, 95% CI [-0.6, 2.2]). Both groups showed clinically significant improvement (telehealth: -8.3 points, in-person: -9.1 points, both p < .001). Conclusions: Telehealth CBT is non-inferior to in-person delivery for adolescent depression, offering a scalable solution for rural access gaps.

## Advanced Techniques
- **Graphical abstracts** -- Create a visual summary figure that communicates the study design, main finding, and implication in a single image, increasingly requested by journals and effective for social media dissemination
- **Video abstracts** -- Record a 2-3 minute video summarizing the paper for journal websites and social media, humanizing the research and reaching audiences who prefer visual content
- **Structured abstract with trial registration** -- Include the trial registration number and data sharing statement within the abstract, meeting ICMJE requirements and signaling transparency
- **Multi-audience abstracts** -- Draft both a technical abstract for the journal and a plain-language summary for press releases, patient organizations, or policy audiences, maximizing the paper's reach

## Common Mistakes
- Vague conclusions like "further research is needed" without specifying what research and why
- Abbreviations not defined within the abstract itself, confusing readers who encounter it in isolation
- Exceeding the word limit, which causes automatic rejection at many journals
- Including citations or figure references in the abstract, which cannot be resolved in standalone displays
- Writing the abstract before the paper is finished, leading to mismatches between the abstract's promises and the paper's content
` },
  { id: 'introduction-writing', name: 'Introduction Section Writing', category: 'research', description: 'Write compelling introductions that establish context, identify gaps, and state research objectives.', tags: ['introduction', 'literature', 'gap', 'rationale'], downloads: 5470, badge: '', date: '2026-01-19', content: `---
name: Introduction Section Writing
trigger: When asked to write a research paper introduction
version: 1.0.0
---

# Introduction Section Writing

## Purpose
Build a compelling argument for why this research matters and what it contributes, guiding the reader from the broad field to the specific gap your study addresses. The Introduction is the paper's argument for its own existence -- it must convince readers (and reviewers) that there is an important problem, that existing knowledge is incomplete, and that this specific study addresses the gap in a meaningful way. A weak Introduction signals a weak study, even when the research itself is sound.

## When to Trigger
- When writing the Introduction section of an IMRaD research paper or thesis chapter
- When restructuring a drafted Introduction that lacks clear argumentation or flow
- When a reviewer has requested a more compelling framing or clearer gap statement
- When adapting an Introduction for a different journal with a different audience or scope

## Context Gathering
Before starting, check:
- What is the target audience, and how much background knowledge can be assumed?
- What are the 10-15 most relevant and recent publications that establish the state of knowledge?
- What is the specific gap in the literature, and has anyone else identified it?
- What is the study's primary contribution -- is it methodological, theoretical, empirical, or applied?

## Core Rules

1. **Open with a hook.** Start with a striking statistic, a real-world problem, or a provocative question that demonstrates the topic's importance. Avoid generic openings ("Since the dawn of time..."). The first sentence should make the reader care about what comes next.
2. **Structure as an inverted triangle.** Broad context (paragraph 1), narrowing review of relevant literature (paragraphs 2-4), identification of the specific gap (paragraph 5), and your study's purpose and contribution (final paragraph). This structure is conventional because it works -- it builds understanding progressively.
3. **Review literature critically, not comprehensively.** Cite the most relevant and recent work. Synthesize across studies rather than summarizing one at a time. Show debates, inconsistencies, and methodological limitations that create the gap your study addresses.
4. **State the gap explicitly.** Use clear language: "However, no study has examined..." "This relationship remains unclear because..." "Previous research is limited by..." The gap sentence is the pivot of the entire introduction -- everything before it builds toward it, and everything after follows from it.
5. **End with clear objectives or hypotheses.** The final paragraph should state what this study does, how it does it, and what it contributes. The reader should know exactly what to expect in the rest of the paper. Specific hypotheses are stronger than vague aims.
6. **Create a logical chain of citations.** Each paragraph should build on the previous one, with citations supporting the argument rather than decorating it. The reader should feel that the literature inevitably leads to your research question.
7. **Distinguish your contribution from prior work.** Explicitly state what is new about your study: new population, new method, new context, new theoretical integration, or new combination of variables. If you cannot articulate the novelty in one sentence, the contribution is unclear.
8. **Match the Introduction's scope to the paper's scope.** Do not review literature on topics not addressed in the study. Every concept introduced in the Introduction should reappear in the Methods, Results, or Discussion. Scope creep in the Introduction misleads readers.
9. **Define key terms when first used.** If a term has multiple definitions in the literature, state which definition you adopt and why. Undefined terms lead to misinterpretation, especially when concepts span disciplines.
10. **Calibrate length to the journal and study.** Brief communications need 1-2 paragraph Introductions. Full articles need 3-6 paragraphs. Longer is not better -- every paragraph must earn its place by advancing the argument toward the gap and research question.

## Output Format
3-6 paragraph Introduction with engaging opening hook, contextualized literature review synthesized into a coherent argument, explicit gap statement that makes the research question feel inevitable, and a closing paragraph stating specific objectives or hypotheses with a brief preview of the study's approach and expected contribution.

## Examples

### Example 1: Public health intervention paper
**Prompt:** "Write an Introduction for a study on food insecurity interventions in university students"
Open with the statistic: 36% of university students experience food insecurity, with documented effects on academic performance and mental health. Paragraph 2 reviews existing interventions (food banks, meal vouchers, emergency funds) and their documented effectiveness. Paragraph 3 narrows to campus-specific barriers: stigma, logistics, awareness. Paragraph 4 identifies the gap: while interventions exist, no study has tested stigma-reduction strategies alongside food provision. Final paragraph states the purpose: a quasi-experimental study testing a combined intervention (food access + destigmatization messaging) on food security, academic outcomes, and help-seeking behavior among first-generation students.

## Advanced Techniques
- **The CARS model** -- Use Swales' Create A Research Space model (establishing territory, establishing a niche, occupying the niche) as a structural framework for Introductions across disciplines
- **Tension and resolution structure** -- Build intellectual tension by highlighting contradictions in the literature, then position your study as the resolution, creating a narrative arc that engages readers
- **Theoretical framing paragraphs** -- For theory-driven research, include a paragraph explicitly describing the theoretical framework and how it generates the specific predictions being tested
- **Reverse outlining** -- After drafting, create a one-sentence summary of each paragraph to verify the logical progression, identifying gaps in the argument chain

## Common Mistakes
- Reviewing too broadly instead of focusing on directly relevant work, diluting the argument's focus
- Failing to clearly state what is new about this study, leaving readers wondering why it was conducted
- Including methods or results in the Introduction, which breaks the IMRaD structure and confuses expectations
- Writing a gap statement that is so narrow it seems trivial or so broad it cannot be addressed in one study
- Treating the Introduction as an obligation rather than an opportunity to build a compelling case for the research
` },
  { id: 'methods-section', name: 'Methods Section Writing', category: 'research', description: 'Write detailed, reproducible methods sections with design, participants, measures, and analysis details.', tags: ['methods', 'procedures', 'instruments', 'reproducibility'], downloads: 4680, badge: '', date: '2026-02-06', content: `---
name: Methods Section Writing
trigger: When asked to write a research methods section
version: 1.0.0
---

# Methods Section Writing

## Purpose
Document research procedures with sufficient detail for replication, demonstrating methodological rigor so readers trust your findings and other researchers can build on your work. The Methods section is the most technically demanding part of a paper to write well because it must be simultaneously comprehensive (nothing important omitted) and concise (no unnecessary detail). It is where reviewers look most carefully for weaknesses, and it is the section that determines whether your findings are credible and your study is reproducible.

## When to Trigger
- When writing the Methods section of a research paper, thesis, or report
- When a reviewer has requested more methodological detail or clarity
- When converting a protocol or pre-registration document into a manuscript Methods section
- When documenting procedures for a multi-site study that requires standardization

## Context Gathering
Before starting, check:
- What reporting guideline applies to this study design (CONSORT, STROBE, COREQ, PRISMA, ARRIVE)?
- What level of detail does the target journal expect (some have strict word limits for Methods)?
- Are supplementary materials allowed for detailed protocols, instruments, or analysis code?
- What was the pre-registered analysis plan, and were there any deviations that need transparent reporting?

## Core Rules

1. **Organize with standard subsections.** Design, Participants/Sample, Materials/Measures, Procedure, Data Analysis. Use the order that makes the study logic clearest. Follow the relevant reporting guideline (CONSORT, STROBE, COREQ) as a completeness checklist.
2. **Describe participants completely.** Report sample size with power justification, demographics, inclusion and exclusion criteria, recruitment method and timeline, attrition rates by condition, and compensation. For experiments, describe randomization procedures with enough detail to verify their adequacy.
3. **Detail instruments with psychometric properties.** For each measure, provide the name, author/year, number of items, response scale, example item, scoring method, and reliability in YOUR sample (not just published reliability). Note any modifications to the original instrument and report their impact.
4. **Write procedures chronologically.** Describe what happened step-by-step from recruitment through debriefing. Include timing, settings, instructions given, counterbalancing, blinding procedures, and any calibration or standardization activities. A reader should be able to recreate the experience.
5. **Pre-specify the analysis approach.** State the statistical test for each hypothesis, the software and version used, alpha level, assumptions checked and their results, and how missing data were handled. Distinguish confirmatory from exploratory analyses explicitly.
6. **Include ethical approval details.** State the IRB or ethics committee that approved the study, the protocol number, and the date of approval. For clinical trials, include the trial registration number and registry name.
7. **Describe data quality procedures.** Report data screening steps (outlier identification, normality checks), data cleaning decisions (how outliers were handled, what constituted missing data), and any transformations applied. These decisions affect results and must be transparent.
8. **Report what was actually done, not what was planned.** If the implemented procedure deviated from the protocol, describe what actually happened. Note deviations and their potential impact. Transparency about implementation strengthens rather than weakens credibility.
9. **Use supplementary materials strategically.** Detailed interview guides, complete survey instruments, analysis code, extended demographic tables, and sensitivity analysis specifications can go in supplements. The main text should contain enough for understanding; supplements provide enough for replication.
10. **Write in sufficient detail for someone outside your lab.** The Methods section should enable replication by a competent researcher unfamiliar with your specific procedures. If you need to say "standard procedures were followed," describe what those procedures are.

## Output Format
Methods section with clearly labeled subsections for design overview, participants (with demographics table), measures (with psychometric properties), procedure (chronological with timing), and data analysis plan. Include a procedure flowchart for complex designs, a CONSORT flow diagram for trials, or a participant flow figure for longitudinal studies.

## Examples

### Example 1: Mixed methods study Methods
**Prompt:** "Write a Methods section for a sequential explanatory mixed methods study of nurse burnout"
Design subsection: describe the sequential explanatory design with QUAN priority. Participants: Phase 1 survey (N = 350 nurses from 8 hospitals, stratified by unit type), Phase 2 interviews (N = 24 purposively sampled based on burnout profiles: high, moderate, low). Measures: Maslach Burnout Inventory (22 items, 3 subscales, Cronbach's alpha in this sample), Perceived Organizational Support scale, demographic questionnaire. Procedure: timeline from recruitment through survey administration through interview scheduling. Data analysis: Phase 1 (latent profile analysis to identify burnout profiles, logistic regression for predictors), Phase 2 (thematic analysis per Braun and Clarke), Integration (joint display comparing quantitative profiles with qualitative themes).

## Advanced Techniques
- **Computational reproducibility appendix** -- Share analysis code (R/Python scripts), computational environment specifications (Docker container), and raw data (or synthetic data if privacy-restricted) to enable complete computational reproduction
- **EQUATOR Network checklist integration** -- Use the appropriate reporting guideline checklist as a drafting template, filling in each item to ensure no required element is missing
- **Methods visualization** -- Include a visual timeline, design diagram, or measurement framework figure that communicates complex methodological structures more efficiently than text alone
- **Open materials and pre-registration linking** -- Include persistent links to pre-registered protocols, shared materials, and open data repositories directly in the Methods text, enabling reviewers and readers to verify all claims

## Common Mistakes
- Omitting details necessary for replication while including unnecessary detail about standard procedures
- Reporting only the published reliability of measures instead of reliability in the current sample
- Describing analysis as if it was pre-planned when it was actually exploratory, or vice versa
- Failing to report exclusions, attrition, or missing data, leaving the final sample composition unclear
- Writing Methods so telegraphically that a researcher outside the immediate field cannot follow the procedures
` },
  { id: 'results-presentation', name: 'Results Presentation', category: 'research', description: 'Present research findings clearly with appropriate statistics, tables, figures, and effect sizes.', tags: ['results', 'statistics', 'tables', 'figures'], downloads: 5180, badge: '', date: '2026-01-24', content: `---
name: Results Presentation
trigger: When asked to write or present research results
version: 1.0.0
---

# Results Presentation

## Purpose
Present findings objectively and completely so readers can evaluate the evidence and draw their own conclusions, reporting what was found while saving interpretation for the Discussion. The Results section is the evidentiary core of the paper -- its credibility depends on completeness, accuracy, and transparency. Selective reporting of favorable results is a primary driver of the replication crisis, making comprehensive and honest Results presentation an ethical obligation as well as a scientific one.

## When to Trigger
- When writing the Results section of a research paper, thesis, or report
- When organizing complex analytical output into a coherent narrative
- When designing tables and figures to communicate quantitative or qualitative findings
- When a reviewer requests additional results, sensitivity analyses, or clearer presentation

## Context Gathering
Before starting, check:
- What are the research questions or hypotheses, and in what order should results be presented?
- What reporting guideline applies (APA, journal-specific, discipline-specific conventions)?
- What results require tables or figures versus in-text presentation?
- Were any pre-registered analyses modified, and do deviations need to be reported?

## Core Rules

1. **Open with preliminary analyses.** Report data screening (missing data rates and patterns, outlier identification and handling), assumption checks (normality, homogeneity, linearity), and descriptive statistics before main analyses. This establishes data quality and gives readers the information needed to evaluate subsequent tests.
2. **Organize by research question.** Present results in the same order as your research questions or hypotheses. For each analysis, state the test used, report the results including exact p-values, effect sizes, and confidence intervals, and state whether the hypothesis was supported. Consistent organization helps readers track findings.
3. **Use APA statistical reporting standards.** Report F, t, chi-square with degrees of freedom: t(48) = 2.35, p = .023, d = 0.67, 95% CI [0.08, 1.25]. Always include effect sizes (d, eta-squared, r, OR) alongside significance tests because p-values alone do not communicate the practical magnitude of findings.
4. **Design tables and figures for independence.** Each table or figure should be interpretable without reading the text. Include descriptive titles, clear column and row labels, notes explaining abbreviations and symbols, sample sizes, and statistical notation. A reader should understand the finding from the table alone.
5. **Report non-significant findings fully.** Non-significant results are results, not failures. Report them with the same detail as significant findings. Consider including Bayesian analyses (Bayes factors) or equivalence tests (TOST) to help readers distinguish "no effect" from "underpowered study."
6. **Describe what the data show, not what they mean.** Stick to factual descriptions: "Group A scored higher than Group B, t(98) = 3.12, p = .002, d = 0.62." Save causal language, theoretical explanations, and comparisons with prior studies for the Discussion.
7. **Present sensitivity analyses.** Report how results change under different analytical assumptions (e.g., with vs. without outliers, different missing data treatments, alternative model specifications). Consistent results across approaches strengthen confidence.
8. **Use figures for patterns, tables for precision.** Figures are superior for showing trends, distributions, interactions, and relationships. Tables are superior for conveying exact values, multiple variables, and complex statistical output. Choose the format that best serves communication.
9. **Report all pre-registered analyses.** If an analysis was pre-registered, it must be reported regardless of the result. Unreported pre-registered analyses are a red flag for selective reporting. If you deviated from the plan, explain what changed and why.
10. **Layer complexity appropriately.** Present the simplest, most important results first. Build to more complex analyses (moderation, mediation, sensitivity). Use supplementary materials for exploratory analyses that support but are not central to the main findings.

## Output Format
Results section opening with preliminary analyses (descriptives, assumption checks), followed by main analyses organized by research question with APA-formatted statistics, tables for complex numerical results, figures for visual patterns and relationships, sensitivity analysis results, and supplementary materials for additional or exploratory analyses.

## Examples

### Example 1: Intervention study results
**Prompt:** "Present results from a 2x2 factorial experiment on study strategies and test performance"
Open with descriptive statistics table (means, SDs by condition). Report assumption checks: Levene's test for homogeneity, Shapiro-Wilk for normality. Main analysis: 2 (retrieval practice vs. re-reading) x 2 (spaced vs. massed) ANOVA. Report main effects with F-statistics, exact p-values, and partial eta-squared. Report interaction with the same detail. Follow up significant interaction with simple effects analyses. Present a clustered bar graph showing cell means with error bars. Report non-significant main effect fully. Sensitivity analysis: results with and without 3 identified outliers. All pre-registered analyses reported; one exploratory mediation analysis clearly labeled.

## Advanced Techniques
- **Estimation plots** -- Replace traditional bar charts with estimation plots (Gardner-Altman or Cumming plots) that show raw data, effect sizes, and confidence intervals simultaneously, providing richer visual evidence
- **Bayesian results reporting** -- Supplement frequentist tests with Bayes factors to quantify evidence for both the alternative and null hypotheses, particularly valuable when results are non-significant
- **Interactive results** -- For online supplements, create interactive figures (Shiny apps, Plotly) that let readers explore the data, filter by subgroups, and examine individual observations
- **Results-blind writing** -- Draft the Results section structure and table shells before seeing the actual results, preventing unconscious bias in how results are organized and framed

## Common Mistakes
- Cherry-picking significant results while omitting non-significant ones, which constitutes selective reporting
- Interpreting results in the Results section instead of saving interpretation for the Discussion
- Reporting p < .05 instead of exact p-values, which hides important information about the strength of evidence
- Creating tables and figures that require reading the text to understand, defeating their purpose
- Failing to report all pre-registered analyses, which undermines the credibility that pre-registration provides
` },
  { id: 'discussion-writing', name: 'Discussion Section Writing', category: 'research', description: 'Write nuanced discussions that interpret findings in context of existing literature and limitations.', tags: ['discussion', 'interpretation', 'implications', 'limitations'], downloads: 5320, badge: '', date: '2026-01-26', content: `---
name: Discussion Section Writing
trigger: When asked to write a research paper discussion section
version: 1.0.0
---

# Discussion Section Writing

## Purpose
Interpret research findings in the context of existing knowledge, acknowledge limitations honestly, and articulate meaningful implications, transforming data into understanding. The Discussion is where the paper's intellectual contribution is made explicit -- it is where findings become knowledge. A strong Discussion does not merely restate results but explains what they mean, why they matter, and what should happen next. It is also where scientific humility is most important, as honest engagement with limitations builds more credibility than defensive dismissal.

## When to Trigger
- When writing the Discussion section of a research paper, thesis, or report
- When interpreting complex or unexpected results that need contextualization
- When a reviewer requests deeper interpretation, stronger implications, or more honest limitations
- When revising a Discussion that is too long, too superficial, or too disconnected from the results

## Context Gathering
Before starting, check:
- What are the key findings that require interpretation, including non-significant results?
- What prior studies are most relevant for contextualizing each finding?
- What are the genuine limitations, and how do they specifically affect the conclusions?
- Who is the audience, and what theoretical versus practical implications are most important to them?

## Core Rules

1. **Open with a summary of key findings.** The first paragraph restates the main results in plain language without statistics, orienting the reader before deep interpretation begins. This summary should directly address the research questions or hypotheses stated in the Introduction.
2. **Interpret findings in context of prior work.** For each key finding, discuss how it relates to existing literature. Does it confirm, contradict, or extend prior results? Offer mechanistic or theoretical explanations for discrepancies. This contextualization is the intellectual core of the Discussion.
3. **Address limitations proactively and specifically.** Name the specific threat (e.g., "social desirability bias in self-report measures" not just "self-report bias"). For each limitation, explain its likely direction and magnitude of impact on findings, helping readers calibrate their confidence.
4. **Provide actionable implications.** Distinguish theoretical implications (how findings advance understanding) from practical implications (how findings inform practice, policy, or intervention). Be specific: "Clinicians should screen for X at Y intervals" is more useful than "These findings have clinical implications."
5. **End with focused future directions.** Suggest 2-3 specific next studies that would address limitations or extend findings. These should be actionable, not aspirational: "A longitudinal study following participants from diagnosis through treatment would clarify the causal direction" rather than "more research is needed."
6. **Match the tone to the evidence.** Use appropriately hedged language for correlational findings ("suggests," "is consistent with") and stronger language only when the design supports it. Overclaiming erodes credibility with knowledgeable readers and reviewers.
7. **Address unexpected findings thoughtfully.** Surprising or null results deserve dedicated discussion. Explore possible explanations: was the theory wrong, the measurement inadequate, the sample unusual, or the effect genuinely absent? Unexpected findings often contain the most interesting insights.
8. **Connect back to the Introduction.** The Discussion should complete the narrative arc begun in the Introduction. Return to the gap identified there and explain how your findings address it. The paper should feel like a coherent argument from beginning to end.
9. **Avoid redundancy with the Results section.** Do not re-report statistical tests in the Discussion. Reference findings by description ("the significant difference between groups") not by re-stating numbers. If readers need the numbers, they can find them in the Results.
10. **Calibrate the length.** The Discussion should typically be comparable in length to the Introduction. An overly long Discussion suggests unfocused interpretation; an overly short one suggests superficial engagement with the findings' meaning.

## Output Format
Discussion section opening with a plain-language summary of key findings, followed by interpretation paragraphs organized by finding (each connecting to prior literature with explanatory reasoning), a dedicated limitations section with specific threats and their directional impact, implications subsection separating theoretical from practical contributions, and future directions identifying 2-3 specific next studies.

## Examples

### Example 1: Education intervention discussion
**Prompt:** "Write a Discussion for a study finding that peer tutoring improved math scores but not reading scores"
Open with plain-language summary: peer tutoring significantly improved math performance but had no effect on reading comprehension. Interpret math finding: consistent with prior peer learning meta-analyses (effect sizes comparable to Rohrbeck et al.), likely explained by math's procedural nature making it well-suited to peer explanation. Interpret null reading finding: contradicts some studies but aligns with others; reading comprehension may require more scaffolded, expert-guided instruction than peers can provide. Address limitations: non-random assignment (propensity-matched but unmeasured confounders possible), self-selected tutors (motivation confound), 8-week duration (may be insufficient for reading transfer). Implications: schools should implement peer tutoring for math but seek alternative approaches for reading. Future directions: RCT with longer duration, mediational analysis of tutoring quality, and comparison of peer vs. cross-age tutoring for reading.

## Advanced Techniques
- **Theoretical contribution paragraphs** -- Dedicate a paragraph to explicitly articulating how the findings extend, challenge, or refine the theoretical framework, making the conceptual contribution visible to reviewers
- **Competing explanations analysis** -- Systematically consider alternative explanations for the findings and use the available evidence to evaluate each one, demonstrating analytical rigor and strengthening the preferred interpretation
- **Implications cascade** -- Structure implications from most proximal (direct research implications) through practice implications to most distal (policy or societal implications), making the breadth of impact clear
- **Quantified limitations** -- Where possible, estimate the direction and magnitude of bias from each limitation (e.g., "social desirability likely inflated self-reported adherence by approximately 10-15% based on prior validation studies"), rather than just naming them

## Common Mistakes
- Overstating findings beyond what the data support, using causal language for correlational results
- Introducing new results not presented in the Results section, which breaks the paper's logical structure
- Generic limitations and future directions that could apply to any study ("a larger sample would improve generalizability")
- Simply restating results with different words instead of interpreting what they mean
- Ignoring non-significant findings rather than thoughtfully discussing what the absence of an expected effect reveals
` },
  { id: 'peer-review-response', name: 'Peer Review Response', category: 'research', description: 'Craft professional, thorough responses to peer reviewer comments with clear revisions and rebuttals.', tags: ['peer-review', 'response', 'revision', 'rebuttal'], downloads: 4730, badge: 'popular', date: '2026-01-16', content: `---
name: Peer Review Response
trigger: When asked to respond to peer reviewer comments
version: 1.0.0
---

# Peer Review Response

## Purpose
Write response letters that address every reviewer comment thoroughly, demonstrate responsiveness, and persuade editors that the manuscript has been meaningfully improved through the review process. The response letter is a persuasion document -- it must convince the editor that the authors have taken the review seriously, improved the paper substantively, and either incorporated suggestions or provided compelling reasons for not doing so. A professional, thorough response letter is often the difference between acceptance and another round of revision.

## When to Trigger
- When a journal returns a manuscript with reviewer comments requiring a response letter
- When preparing a revision for resubmission to the same or a different journal
- When responding to editorial queries or requests for minor revisions
- When crafting a rebuttal for a rejected manuscript that will be appealed or resubmitted elsewhere

## Context Gathering
Before starting, check:
- How many reviewers provided comments, and what is the overall tone of the decision letter?
- Are there contradictory recommendations across reviewers that the editor needs to adjudicate?
- Which comments require changes to the manuscript and which can be addressed in the response only?
- What is the journal's format for response letters (some have specific templates or word limits)?

## Core Rules

1. **Address every single comment.** Number your responses to match reviewer numbering exactly. Never skip a comment, even if it seems minor. Group similar comments across reviewers but respond individually to each reviewer's version.
2. **Use a consistent response structure.** Quote the reviewer comment (in italics or indented), provide your response, then describe the changes made with page and line numbers. For text changes, show the old and new text clearly so the editor can verify without hunting.
3. **Agree graciously when they are right.** "We thank the reviewer for this excellent suggestion" is not obsequious -- it is professional and sets a collaborative tone. When you make changes, explain how they specifically improve the paper.
4. **Disagree respectfully with evidence.** When you cannot or should not make a change, explain why with citations, data, or methodological reasoning. Never dismiss a concern. Offer a compromise when possible, such as adding a limitation discussion instead of re-running analyses.
5. **Improve beyond what is asked.** Proactive improvements show genuine engagement with the review process. If Reviewer 1's comment reveals a weakness, check if it applies elsewhere in the paper and fix all instances. Mention these additional improvements to demonstrate thoroughness.
6. **Open with a summary letter to the editor.** Before reviewer-specific responses, write a brief letter to the editor summarizing the major changes, acknowledging the reviewers' contributions, and highlighting how the paper has been strengthened. This framing shapes the editor's reading of the detailed responses.
7. **Handle contradictory reviewer comments diplomatically.** When reviewers disagree, acknowledge both perspectives, explain your reasoning for the choice you made, and ask the editor to adjudicate if necessary. Do not play reviewers against each other.
8. **Quantify your changes.** State the number of changes made (e.g., "We made 23 substantive changes across all sections"). This demonstrates the scale of revision effort and signals responsiveness.
9. **Verify every claimed change exists in the manuscript.** Before submitting, cross-check every change mentioned in the response letter against the actual manuscript. Claiming to have made a change that does not exist in the paper is a serious credibility problem.
10. **Maintain a tracked-changes version.** Submit both a clean version and a tracked-changes version of the manuscript. Color-code changes by reviewer if possible. This makes the editor's job easier and demonstrates transparency.

## Output Format
Response letter beginning with a summary letter to the editor, followed by reviewer-by-reviewer responses using the quote/response/change format with page and line references, concluding with a summary table of all major changes, accompanied by both a clean and tracked-changes manuscript.

## Examples

### Example 1: Major revision response
**Prompt:** "Respond to reviewers requesting additional analysis and theoretical reframing"
Editor summary: thank for the opportunity, highlight the three major improvements (added mediation analysis, revised theoretical framing, expanded sample description). Reviewer 1 Comment 3: "The theoretical framework is underdeveloped." Response: "We agree that the original framing was insufficient. We have substantially revised the Introduction (pages 3-5) to ground the study in Self-Determination Theory, explicitly linking autonomy, competence, and relatedness to the study variables. We also added a theoretical contribution paragraph in the Discussion (page 18, lines 12-25)." Reviewer 2 Comment 1: "Sample size is too small for the number of predictors." Response: "We acknowledge this concern. While the sample (N=85) exceeds the minimum for our primary analysis (G*Power: required N=68 for f2=0.15, alpha=.05, power=.80, 3 predictors), we have added a sensitivity analysis and discussion of this limitation (page 15, lines 8-16)."

## Advanced Techniques
- **Response matrix** -- Create a spreadsheet mapping each comment to its category (methodological, theoretical, presentation), required action (revision, rebuttal, clarification), status (completed, in progress), and manuscript location, ensuring comprehensive tracking
- **Pre-emptive responses** -- Anticipate follow-up questions that your changes might provoke and address them proactively in the response, reducing the likelihood of additional revision rounds
- **Reviewer perspective analysis** -- Identify each reviewer's likely expertise and concerns based on their comment patterns, and tailor the level of technical detail in your responses accordingly
- **Strategic ordering** -- When possible, address the easiest and most clearly improved points first to build momentum and goodwill before tackling comments where you disagree

## Common Mistakes
- Defensive or dismissive tone toward any reviewer, which alienates editors who depend on reviewer goodwill
- Making changes in the manuscript without documenting them in the response letter, leading to invisible improvements
- Claiming changes were made that were not actually implemented, which destroys credibility if discovered
- Writing vague responses ("We have revised this section") without specifying what was changed and where
- Treating minor revisions as requiring less effort, when they often determine the final acceptance decision
` },
  { id: 'journal-selection', name: 'Journal Selection', category: 'research', description: 'Select appropriate journals for manuscript submission by matching scope, impact, audience, and fit.', tags: ['journal', 'publication', 'impact-factor', 'submission'], downloads: 3680, badge: '', date: '2026-03-01', content: `---
name: Journal Selection
trigger: When asked to select a journal for manuscript submission
version: 1.0.0
---

# Journal Selection

## Purpose
Match manuscripts to journals where they have the highest chance of acceptance and the greatest impact on the intended audience, avoiding rejection based on scope mismatch. Journal selection is a strategic decision that affects when and how widely your research reaches its audience. The best journal is not always the most prestigious one -- it is the one where your specific paper fits best, reaches the readers who need it most, and has a realistic chance of acceptance within a timeframe that keeps the findings relevant.

## When to Trigger
- When a manuscript is nearing completion and a target journal needs to be identified
- When a manuscript has been rejected and needs to be redirected to an alternative journal
- When planning a publication strategy for multiple papers from a single project
- When advising a student or colleague on where to submit their work

## Context Gathering
Before starting, check:
- What is the manuscript's main contribution (empirical finding, new method, theoretical advance, replication)?
- Who is the primary audience (clinical researchers, methodologists, practitioners, policymakers)?
- What is the timeline pressure (career milestone, grant reporting, priority claim)?
- Are there funding requirements for open access, and what budget is available for article processing charges?

## Core Rules

1. **Assess scope alignment first.** Read the journal's aims and scope carefully. Check recent issues (last 2 years) for similar topics, methods, and article types. If your paper does not resemble anything recently published, move on regardless of prestige.
2. **Consider audience over impact factor.** Who needs to read this work? Clinical researchers read different journals than methodologists. A well-placed paper in a mid-tier specialty journal may have more real-world impact than a buried paper in a top general journal, because the right readers are more likely to find and use it.
3. **Evaluate acceptance probability realistically.** Check the journal's acceptance rate, review timeline, and article volume. Top journals (Nature, Science, Lancet) accept 5-8%. Specialty journals accept 15-30%. Consider whether your study design, sample size, and novelty are competitive for the target journal.
4. **Rank at least 3 target journals.** Create a prioritized list with first-choice, backup, and third option. Tailor the manuscript to the first choice but have alternatives ready. Never submit to multiple journals simultaneously, as this violates publishing ethics.
5. **Check practical factors.** Evaluate open access fees (APCs can range from $0 to $11,000+), review timeline (median time from submission to first decision), page limits, supplementary material policies, and whether the journal is indexed in key databases (PubMed, Scopus, Web of Science).
6. **Verify the journal is legitimate.** Check DOAJ listing, publisher membership in COPE, presence in major indexes, and editorial board composition. Apply Beall's list criteria to unfamiliar journals. Publishing in a predatory journal damages your reputation and wastes your work.
7. **Check recent editorial board and review patterns.** Look at who is on the editorial board, what they publish, and whether there are editors who specialize in your area. Some journals have a new editor-in-chief who may be shifting scope. Recent special issues may signal emerging interest in your topic.
8. **Consider the review process.** Some journals offer expedited review, others have notoriously slow processes. Some use single-blind review, others double-blind, and a growing number use open review. Match the review process to your needs and comfort level.
9. **Evaluate citation practices in the target journal.** Check whether recent articles in the journal cite the kind of literature your paper engages with. If the citation networks do not overlap, the journal's readers may not be your paper's natural audience.
10. **Plan the cascade strategy in advance.** If rejected from your first-choice journal, know exactly where you will submit next and what reformatting is needed. Having a pre-planned cascade saves weeks of demoralization and delay after rejection.

## Output Format
Journal comparison table with scope match assessment, impact factor and CiteScore, acceptance rate, median review timeline, open access costs and policies, audience alignment, indexing databases, legitimacy verification, and final recommendation ranking with justification for each option.

## Examples

### Example 1: Interdisciplinary study placement
**Prompt:** "Select journals for a paper on AI-assisted diagnosis in dermatology"
The paper could target dermatology journals (JAMA Dermatology, British Journal of Dermatology), AI/health informatics journals (Journal of Biomedical Informatics, npj Digital Medicine), or general medical journals (BMJ, PLOS Medicine). Evaluate each: JAMA Dermatology has the right clinical audience but accepts 10% and may not prioritize AI methods. npj Digital Medicine is open access (APC ~$2,500), growing rapidly, indexed in PubMed, and specializes in digital health. PLOS Medicine has broader reach but extremely competitive. Recommendation: npj Digital Medicine as first choice (scope alignment + accessible audience + reasonable APC), JAMA Dermatology as second (clinical impact), Journal of the American Medical Informatics Association as third (methods audience).

## Advanced Techniques
- **Bibliometric journal matching** -- Analyze your reference list to identify which journals appear most frequently, as these are likely journals whose readers work on related topics
- **Author network analysis** -- Check where the authors you cite most frequently publish and which journals cite the papers most similar to yours, using tools like Web of Science or Scopus citation analysis
- **Pre-submission inquiry** -- Send a brief abstract to the editor-in-chief asking whether the paper falls within scope, saving weeks of unnecessary formatting and review time for out-of-scope submissions
- **Plan S and funder compliance checking** -- For funded research, verify that the target journal complies with the funder's open access mandate (Plan S, NIH Public Access Policy) before investing in formatting

## Common Mistakes
- Selecting journals solely by impact factor without considering scope alignment or audience match
- Submitting to predatory journals that charge fees without providing legitimate peer review or indexing
- Ignoring the journal's recent publication patterns and submitting a paper type or topic they do not currently publish
- Spending months reformatting for different journals by not having a cascade strategy ready
- Not checking open access policies and costs until after acceptance, when budget surprises cause problems
` },
  { id: 'cover-letter-submission', name: 'Cover Letter for Submission', category: 'research', description: 'Write compelling journal submission cover letters that highlight significance and fit for the journal.', tags: ['cover-letter', 'submission', 'journal', 'correspondence'], downloads: 4100, badge: '', date: '2026-02-10', content: `---
name: Cover Letter for Submission
trigger: When asked to write a journal submission cover letter
version: 1.0.0
---

# Cover Letter for Submission

## Purpose
Persuade the editor that your manuscript deserves peer review by highlighting its significance, novelty, and fit with the journal. The cover letter is your first impression and often determines whether the paper is sent for review or desk-rejected. At competitive journals where 30-50% of submissions are rejected without review, the cover letter is the editor's primary tool for triaging submissions. A well-crafted letter that demonstrates genuine fit and clear significance can make the difference.

## When to Trigger
- When submitting a manuscript to a peer-reviewed journal
- When resubmitting a revised manuscript with a cover letter update
- When transferring a manuscript to a different journal after rejection
- When submitting a special issue contribution that needs to demonstrate fit with the issue theme

## Context Gathering
Before starting, check:
- Who is the appropriate handling editor for this topic area at the target journal?
- What has the journal recently published that relates to your paper's topic or methods?
- What specific disclosures does the journal require (ethics approval, data sharing, COI, preprint posting)?
- Does the journal require or allow suggested and excluded reviewers?

## Core Rules

1. **Address the correct editor by name.** Research who handles your topic area using the journal's editorial board page. Use "Dear Dr./Prof. [Name]" not "Dear Editor." This signals you have done your homework and chosen this journal deliberately.
2. **State the essentials in paragraph one.** Include the title, article type (original research, review, brief communication), and a one-sentence statement of the main finding. Editors scan hundreds of submissions -- be direct and make the contribution clear immediately.
3. **Highlight significance and novelty in paragraph two.** Articulate the key advance, why it matters to the field, and how it fits this journal specifically. Reference 1-2 recent journal articles to show awareness of the journal's current interests and demonstrate alignment.
4. **Address required disclosures.** Confirm the work is original, not under review elsewhere, and all authors have approved the submission. Disclose conflicts of interest, ethical approvals with protocol numbers, data availability commitments, and funding sources as the journal requires.
5. **Suggest (and exclude) reviewers strategically.** Suggest 3-5 qualified reviewers who are experts in your area but not collaborators, co-authors, or close colleagues. You may exclude 1-2 reviewers with documented conflicts. Provide full names, affiliations, and emails for each.
6. **Keep it to one page.** Editors are busy. A concise, focused cover letter demonstrates respect for their time and confidence in your work. Every sentence should serve a clear purpose.
7. **Mention pre-registration or open science practices.** If the study was pre-registered, data are openly available, or materials are shared, mention this in the cover letter. These practices signal rigor and are increasingly valued by editors.
8. **Connect to the journal's strategic priorities.** Many journals publish editorial commentaries about directions they want to explore. If your paper aligns with a stated editorial priority, mention it. This alignment can tip the desk-review decision in your favor.
9. **For revised manuscripts, summarize key changes.** When resubmitting after revision, briefly highlight the major improvements in the cover letter before the editor reads the detailed response letter. Frame the revision as substantive improvement, not mere compliance.
10. **Proofread meticulously.** Errors in the cover letter suggest errors in the manuscript. Have a colleague review the letter for clarity, tone, and accuracy before submission. First impressions matter.

## Output Format
One-page cover letter with correct editor addressee, manuscript title and article type, one-paragraph significance statement, one-paragraph journal fit argument, required declarations paragraph, suggested and excluded reviewers with affiliations and contact information, and professional closing with corresponding author contact details.

## Examples

### Example 1: Original research submission
**Prompt:** "Write a cover letter submitting a study on vaccine hesitancy to a public health journal"
Address the editor-in-chief by name. Paragraph 1: "We submit for your consideration an original research article entitled 'Social media exposure and COVID-19 vaccine hesitancy: A longitudinal study of 2,400 US adults.' This study demonstrates that specific types of social media exposure, rather than overall social media use, predict vaccine hesitancy trajectories over 12 months." Paragraph 2: significance -- fills the gap between cross-sectional surveys and mechanistic understanding, aligns with the journal's recent special section on health misinformation (cite two recent articles). Paragraph 3: disclosures, pre-registration on OSF, no conflicts of interest. Paragraph 4: suggest 4 reviewers who published relevant work in different journals.

## Advanced Techniques
- **Editor research** -- Read recent editorials, interviews, and social media posts by the handling editor to understand their priorities and pet peeves, tailoring the letter accordingly
- **Dual-audience framing** -- Write the cover letter knowing it may be shared with reviewers in some journals' processes, making it both a pitch to the editor and a framing document for reviewers
- **Cascading cover letters** -- When planning a journal cascade, draft cover letters for the top 3 target journals simultaneously, tailoring the fit argument for each
- **Post-rejection recovery letters** -- When transferring a rejected manuscript, reference the prior review constructively: "Following helpful review at [Journal X], we have substantially revised the manuscript and believe it is now well-suited to [Journal Y]"

## Common Mistakes
- Generic letters not tailored to the specific journal, signaling that the paper was submitted indiscriminately
- Overstating the significance of findings, which damages credibility with experienced editors
- Suggesting reviewers who are collaborators, co-authors, or from the same institution, which is ethically problematic
- Omitting required disclosures that the journal mandates, causing administrative delays
- Failing to check for a more specific handling editor when the journal has section editors for different topics
` },
  { id: 'conference-papers', name: 'Conference Paper Writing', category: 'research', description: 'Write conference papers and proceedings that communicate key findings within strict page limits.', tags: ['conference', 'proceedings', 'presentation', 'abstract'], downloads: 3440, badge: '', date: '2026-03-20', content: `---
name: Conference Paper Writing
trigger: When asked to write a conference paper or extended abstract
version: 1.0.0
---

# Conference Paper Writing

## Purpose
Communicate research findings concisely for conference proceedings while meeting strict formatting and page limit requirements, balancing brevity with enough detail for evaluation and reproducibility. Conference papers differ fundamentally from journal articles -- they are shorter, more focused, and need to communicate the key contribution quickly to reviewers who are evaluating dozens of submissions under time pressure. The best conference papers read as tight, compelling arguments for a single contribution rather than condensed versions of full journal articles.

## When to Trigger
- When preparing a submission for a peer-reviewed conference with proceedings
- When writing an extended abstract for a conference that publishes short papers
- When adapting preliminary findings for rapid dissemination through conference channels
- When restructuring a journal manuscript to fit conference format and page limits

## Context Gathering
Before starting, check:
- What is the conference's page limit, and does it include or exclude references?
- What template (LaTeX, Word) is required, and where can it be downloaded?
- What are the review criteria for this conference (novelty, significance, clarity, reproducibility)?
- Is this a full paper, short paper, or extended abstract submission?

## Core Rules

1. **Prioritize ruthlessly.** Conference papers are typically 4-10 pages. You cannot include everything. Focus on the most novel contribution and move supplementary details to appendices or companion preprints. Ask: "What is the one thing the reader must take away?"
2. **Front-load the contribution.** State your key contribution in the abstract, repeat it in the introduction, prove it in the results, and restate it in the conclusion. Reviewers skim multiple papers in a review session -- make your contribution impossible to miss.
3. **Follow the template exactly.** Use the conference's LaTeX or Word template without modification. Margin changes, font substitutions, and spacing alterations can cause desk rejection. Verify whether the page limit includes or excludes references.
4. **Visualize for quick comprehension.** Conference papers must communicate fast. Use clear figures, comparison tables, and algorithm boxes. One excellent figure that tells the story is worth a page of text, and reviewers remember visual evidence longer.
5. **Position within the field concisely.** Write a compact related work section (0.5-1 page) that clearly differentiates your approach from prior work. A comparison table showing your contribution versus prior approaches on key dimensions is highly effective.
6. **Write for the review process.** Understand that conference reviewers evaluate papers in batches under time pressure. Make the paper easy to evaluate: clear structure, explicit contribution statement, well-labeled figures, and obvious connections between claims and evidence.
7. **Include a contributions list.** Add an explicit bullet-point list of contributions at the end of the introduction. This forces clarity in your own thinking and gives reviewers an easy checklist for evaluation.
8. **Keep the introduction tight.** Conference introductions should be 1-1.5 pages maximum: motivation, gap, contribution, and brief overview. Save the detailed background for the related work section.
9. **Emphasize reproducibility.** Include code and data availability statements, link to repositories, and provide enough detail in the methods for someone to replicate your key results. Reproducibility is increasingly weighted in conference reviews.
10. **Write the conclusion to motivate future work.** Conference conclusions should not just summarize findings -- they should excite the reader about where this research leads. A compelling future directions discussion can compensate for limitations in current results.

## Output Format
Conference paper following the venue's exact template with title, abstract (within word limit), introduction with explicit contribution statement, related work with differentiation, methodology, experimental setup and results, conclusion with future directions, and references, all within the specified page limits.

## Examples

### Example 1: Computer science conference paper
**Prompt:** "Write a conference paper for ACL presenting a new NLP method for detecting sarcasm"
Title: informative with method and task. Abstract: 150 words stating the problem, approach, key result, and improvement over baseline. Introduction (1.5 pages): motivation (sarcasm detection is hard), gap (existing methods ignore contextual cues), contributions (3 bullet points: new architecture, new dataset, SOTA results). Related work (1 page): comparison table vs. 5 prior methods on 4 dimensions. Method (2 pages): architecture diagram, formal problem definition, model description. Experiments (2 pages): datasets, baselines, main results table, ablation study, qualitative examples. Conclusion (0.5 page): summary and two future directions. References (1 page). Total: 8 pages + references, within ACL limits.

## Advanced Techniques
- **Rebuttal preparation** -- For conferences with rebuttal phases, draft the paper anticipating the three most likely reviewer objections and include preemptive evidence, or prepare a rebuttal template during submission
- **Supplementary materials strategy** -- Use appendices or supplementary PDFs for detailed proofs, extended tables, additional experiments, and implementation details that do not fit in the page limit but strengthen the paper
- **Dual submission planning** -- Understand each conference's dual submission policy and plan the publication pipeline so that workshop papers, preprints, and full papers do not conflict
- **Camera-ready optimization** -- After acceptance, use the additional page (if granted for camera-ready) to address the most important reviewer concerns, add acknowledgments, and polish figures

## Common Mistakes
- Exceeding page limits, which causes automatic desk rejection at most venues
- Submitting a shortened journal paper instead of writing specifically for the conference format
- Omitting code or data availability statements when reproducibility is a review criterion
- Spending too much space on background and not enough on the novel contribution
- Ignoring the conference's specific review criteria when structuring the paper
` },
  { id: 'poster-design', name: 'Research Poster Design', category: 'research', description: 'Design effective research posters with clear visual hierarchy, minimal text, and compelling graphics.', tags: ['poster', 'visual', 'conference', 'presentation'], downloads: 3920, badge: '', date: '2026-02-27', content: `---
name: Research Poster Design
trigger: When asked to design or improve a research poster
version: 1.0.0
---

# Research Poster Design

## Purpose
Create a visually compelling research poster that communicates key findings in under 5 minutes, optimized for the conference hallway where posters must work both with and without presenter narration. A research poster is not a paper reformatted to a larger size -- it is a visual communication medium with its own design principles. The most effective posters are essentially large infographics that tell a clear story through visuals, with text serving as a guide rather than the primary content carrier.

## When to Trigger
- When presenting research at a conference in poster format
- When creating a visual summary of research for departmental events or open houses
- When designing a poster for a graduate student competition or research showcase
- When converting a paper or presentation into poster format for visual display

## Context Gathering
Before starting, check:
- What are the conference's poster size requirements (typically 48"x36" or A0)?
- Is this a traditional poster or a "billboard" style (one main figure with minimal text)?
- Will the presenter always be available to narrate, or must the poster stand alone?
- What software will be used (PowerPoint, Illustrator, LaTeX, Canva)?

## Core Rules

1. **Follow the billboard test.** Someone walking by should grasp the main finding in 10 seconds. Use a large, clear title that states the finding as a sentence, not just the topic. The title should be readable from 6 feet away (minimum 72-point font).
2. **Minimize text, maximize visuals.** Aim for 800 words maximum (excluding references). Replace paragraphs with bullet points, data with graphs, methods descriptions with flowcharts. Every text block should be under 75 words because conference attendees will not read more.
3. **Create clear visual hierarchy.** Use a Z-pattern or column layout with numbered sections. Guide the viewer's eye: title (largest), section headers, key findings (highlighted), supporting details (smallest). Use no more than 2 fonts consistently throughout.
4. **Design figures for poster scale.** Figures must be readable from 4 feet away. Use large axis labels, thick lines, high-contrast colors, and minimal clutter. Every figure needs a self-explanatory caption. Export at 300 DPI for print quality.
5. **Include a take-home message.** Add a prominently placed "Key Finding" or "Take-Away" box that distills the poster into 1-2 sentences. Place it where viewers' eyes naturally end (bottom right in Z-pattern). This is what people photograph and remember.
6. **Use color purposefully.** Choose 3-4 colors maximum from a cohesive palette. Use color to create visual grouping and hierarchy, not decoration. Ensure sufficient contrast between text and background (WCAG AA standard). Test with a colorblind simulator.
7. **Include a QR code.** Link to the full paper, data repository, supplementary materials, or your professional website. QR codes allow interested viewers to access more detail without cluttering the poster itself.
8. **Design the methods section visually.** Replace text descriptions with a study design diagram, data collection flowchart, or visual timeline. A well-designed methods figure communicates more clearly and in less space than prose.
9. **Place author information and affiliations clearly.** Include names, institutions, contact email, and funding acknowledgments. These should be visible but not compete with the research content. Consider including a small professional photo for recognition during the session.
10. **Print a test section first.** Before printing the full poster, print one section at actual size to verify font readability, color accuracy, and figure quality. Fix problems before committing to the full print.

## Output Format
Poster layout specification with overall dimensions and section grid, text content for each section (title with finding statement, background in bullets, methods as visual diagram, results with figure descriptions, conclusions as take-home message), color palette with hex codes, font specifications with sizes for each level, figure placement guide, and print preparation checklist.

## Examples

### Example 1: Clinical research poster
**Prompt:** "Design a poster presenting results of a physical therapy RCT"
Title: "Home-based exercise program reduces fall risk by 35% in older adults: A randomized controlled trial." Layout: 3 columns on 48"x36". Column 1: Background (3 bullets on fall statistics, 1 gap statement) and Methods (CONSORT flow diagram showing 200 participants, visual timeline of 12-week intervention). Column 2: Results (primary outcome bar chart with error bars and p-value callout, secondary outcomes table, participant satisfaction pie chart). Column 3: Conclusions (3-bullet interpretation), Clinical Implications (highlighted box), and QR code to full paper. Take-home box between columns 2-3: "12 weeks of home exercise reduces fall risk by 35% with 90% adherence." Color palette: institutional blue, white, and accent orange.

## Advanced Techniques
- **Better poster format** -- Use Mike Morrison's billboard-style layout with a single large main finding panel, minimal supporting text, and a sidebar for details, radically simplifying poster communication
- **Interactive poster elements** -- Include scannable links to video demonstrations, interactive data visualizations, or supplementary materials that extend the poster into digital space
- **Poster pitch preparation** -- Write and practice a 2-minute elevator pitch that complements the poster content, structured as: problem (15 sec), approach (30 sec), key finding (45 sec), significance (30 sec)
- **Digital poster optimization** -- For virtual conferences, design with landscape orientation, larger text, and embedded links, recognizing that digital posters are viewed on screens rather than printed at scale

## Common Mistakes
- Walls of text that nobody at a conference will stop to read
- Figures copied directly from papers without enlarging labels and simplifying for poster scale
- Color schemes that are inaccessible to the 8% of males and 0.5% of females with color vision deficiency
- Including too many sections or too much detail, overwhelming the viewer rather than guiding them
- Failing to test the print at actual size, discovering readability problems only when the poster is on the wall
` },
  { id: 'research-presentation', name: 'Research Presentation', category: 'research', description: 'Structure engaging research presentations with clear narrative, effective slides, and audience engagement.', tags: ['presentation', 'slides', 'talk', 'communication'], downloads: 5740, badge: 'popular', date: '2026-01-11', content: `---
name: Research Presentation
trigger: When asked to prepare a research presentation
version: 1.0.0
---

# Research Presentation

## Purpose
Deliver a compelling oral presentation of research that engages the audience, communicates findings clearly, and withstands Q&A scrutiny by adapting academic content for live delivery. An effective research presentation is fundamentally different from a written paper -- it is a performance that uses visual, verbal, and narrative tools to make complex findings memorable and persuasive. The audience cannot go back and re-read a talk, so every minute must count, every slide must serve the story, and the speaker must guide attention deliberately.

## When to Trigger
- When preparing a conference talk, seminar, or invited lecture on research findings
- When presenting a thesis or dissertation defense
- When giving a departmental colloquium or lab meeting presentation
- When adapting a paper for a non-specialist audience or public engagement event

## Context Gathering
Before starting, check:
- How long is the presentation slot, and how much time is allocated for Q&A?
- What is the audience's expertise level and what background can be assumed?
- What is the presentation format (in-person, virtual, hybrid) and what technology is available?
- Is this a competitive talk (job talk, conference) or an informational presentation (lab meeting, class)?

## Core Rules

1. **Structure as a story, not a paper.** Hook (why should they care?), setup (what we knew and what we did not), approach (what we did), findings (what we found), meaning (what it means and what is next). Narrative structure beats IMRaD for talks because audiences remember stories, not section headings.
2. **One idea per slide.** Each slide should communicate exactly one point. Use the slide title as a declarative sentence stating the point ("Treatment reduced symptoms by 40%") not a topic label ("Results"). This forces clarity in your own thinking.
3. **Design for the back row.** Minimum 24pt font for body text, 32pt for titles. Maximum 6 lines of text per slide. High contrast colors on all projector types. No full sentences -- use keywords and visuals that you narrate verbally.
4. **Time to 80% of your slot.** A 15-minute slot means 12 minutes of content, leaving 3 minutes for Q&A and transitions. Plan approximately 1 slide per minute. Practice with a timer at least 3 times, adjusting content until the timing works naturally.
5. **Prepare for Q&A strategically.** Anticipate the 5 most likely questions and prepare concise answers. Create backup slides with technical details, additional analyses, and limitations. When you do not know an answer, say "I don't know, but I'd approach it by..." rather than guessing.
6. **Open with a hook that creates investment.** Within the first 30 seconds, give the audience a reason to care. A patient story, a surprising statistic, a visible problem, or a provocative question creates emotional investment that sustains attention.
7. **Use progressive disclosure for complex information.** Build complex figures incrementally using animation, revealing one element at a time. This prevents cognitive overload and allows you to narrate each component as it appears.
8. **Close with a memorable takeaway, not a summary.** End with a strong final statement, a call to action, or a thought-provoking question -- not a "Questions?" slide. The last thing you say is what the audience remembers longest.
9. **Rehearse transitions, not just slides.** The flow between slides matters as much as the slides themselves. Script key transition phrases ("So now that we know X, the question becomes...") to maintain narrative coherence.
10. **Adapt to the audience in real time.** Watch for signs of confusion, boredom, or engagement. Be prepared to skip technical slides if the audience is non-specialist, or to dive deeper if they are experts. Flexibility signals confidence and respect for the audience.

## Output Format
Presentation outline with slide-by-slide content (declarative title, visual or content description, speaker notes with key phrases), timing plan with cumulative time targets, anticipated Q&A questions with prepared responses, backup slide list with triggering scenarios, and rehearsal schedule.

## Examples

### Example 1: 15-minute conference talk
**Prompt:** "Prepare a conference presentation on findings about sleep quality and academic performance"
Slide 1 (0:00): Hook -- "What if the biggest predictor of your GPA is something you do with your eyes closed?" Slide 2 (0:30): Setup -- sleep deprivation rates in college students (infographic). Slide 3 (1:30): Gap -- prior research focused on quantity, not quality; no longitudinal studies. Slide 4 (2:30): Research question and hypotheses. Slides 5-6 (3:00): Methods -- study design diagram and sample description. Slides 7-9 (5:00): Results -- main finding figure (progressive build), moderation analysis, supplementary finding. Slide 10 (9:00): Interpretation -- how this extends prior work. Slide 11 (10:30): Limitations and future directions. Slide 12 (11:30): Closing statement -- "Sleep quality is the hidden curriculum of academic success." Backup slides: additional demographics, sensitivity analyses, measurement details.

## Advanced Techniques
- **Assertion-evidence slide design** -- Replace topic-phrase titles with full-sentence assertions, supported by visual evidence rather than bullet points, which research shows improves audience recall by 20%
- **Audience response systems** -- Incorporate live polling (Mentimeter, Slido) to create interaction points that re-engage attention and provide real-time data on audience understanding
- **Dual-screen presenting** -- Use presenter view strategically, with notes showing key statistics, transition phrases, and timing checkpoints while the audience sees only the polished slides
- **Video practice review** -- Record yourself presenting and review the video with sound off (to check body language and slide clarity) and with slides off (to check verbal delivery and narrative flow)

## Common Mistakes
- Reading slides verbatim to the audience, which is both boring and signals lack of preparation
- Cramming a full paper into a 15-minute talk instead of selecting the most compelling findings
- Ending with a "Questions?" slide instead of a memorable closing statement that reinforces the main message
- Spending too much time on methods and not enough on findings and their significance
- Failing to practice with a timer, leading to rushed endings or incomplete presentations
` },
  { id: 'grant-proposal-nih-nsf', name: 'Grant Proposal (NIH/NSF)', category: 'research', description: 'Write competitive NIH and NSF grant proposals with specific aims, significance, innovation, and approach.', tags: ['grant', 'NIH', 'NSF', 'funding'], downloads: 6480, badge: 'official', date: '2026-01-06', content: `---
name: Grant Proposal (NIH/NSF)
trigger: When asked to write a grant proposal for NIH or NSF
version: 1.0.0
---

# Grant Proposal (NIH/NSF)

## Purpose
Write a fundable grant proposal that clearly articulates the significance, innovation, and feasibility of the proposed research while meeting all agency-specific requirements and persuading reviewers of the project's merit. Grant writing is a distinct skill from research -- it requires combining scientific vision with persuasive writing, strategic presentation of preliminary data, and meticulous compliance with agency formatting requirements. Success rates for major grants hover around 20-25%, meaning your proposal must be among the best in a competitive pool.

## When to Trigger
- When preparing an R01, R21, K-award, or other NIH grant application
- When writing an NSF research grant, CAREER award, or other NSF mechanism
- When adapting a proposal between NIH and NSF or between mechanism types
- When revising a grant proposal based on summary statement feedback for resubmission

## Context Gathering
Before starting, check:
- What is the specific funding mechanism (R01, R21, R03, NSF standard grant, CAREER), and what are its requirements?
- What is the relevant study section or panel, and what expertise do reviewers likely have?
- What preliminary data are available to demonstrate feasibility?
- Has a previous version been reviewed, and if so, what were the critiques?

## Core Rules

1. **Nail the Specific Aims page.** This single page determines whether reviewers are excited or not. Open with the problem and its urgency. State the long-term goal and specific objective. Present 2-3 specific aims that are related but independently achievable. Close with expected outcomes and impact. Spend 25% of your writing effort on this one page.
2. **Score well on all review criteria.** NIH reviews on Significance, Investigator(s), Innovation, Approach, and Environment. NSF reviews on Intellectual Merit and Broader Impacts. Address each criterion explicitly and label sections to make scoring easy for reviewers who are writing critiques.
3. **Demonstrate feasibility without killing novelty.** Include preliminary data that proves you can execute this work, but not so much that the project seems already done. Show feasibility of methods, access to samples and data, and team capability. The sweet spot is "we know how to do this, but the question is still open."
4. **Design a realistic approach with alternatives.** For each aim, describe methods, expected results, potential problems, and alternative strategies. Reviewers want to see that you have anticipated what happens when plans A fails, because experienced researchers know it often does.
5. **Follow formatting rules obsessively.** NIH: 12-page Research Strategy, 11pt Arial, 0.5-inch margins. NSF: 15-page Project Description, specific required sections. One formatting violation can trigger administrative rejection before scientific review even occurs.
6. **Write for tired reviewers.** Grant reviewers read 8-12 proposals per review cycle alongside their regular duties. Use clear headings, bold key phrases, white space, and topic sentences that state the main point. Make it easy for a fatigued reviewer to find your strengths.
7. **Budget realistically and consistently.** The budget should reflect the actual work proposed. Under-budgeting suggests naivety; over-budgeting suggests waste. Personnel effort should be consistent with task descriptions. Equipment requests should be justified by specific aims.
8. **Integrate broader impacts genuinely.** NSF broader impacts should be woven into the research plan, not tacked on as an afterthought. Connect outreach, training, and public engagement activities to the specific research objectives so they feel organic rather than obligatory.
9. **Use the resubmission strategically.** For NIH resubmissions, the introduction page (1 page) must address every critique from the summary statement. Use this page to demonstrate that you listened, improved, and produced a substantially stronger proposal. Do not be defensive.
10. **Seek internal review before submission.** Have the proposal reviewed by at least 2-3 colleagues: one in your field (for scientific evaluation), one outside your field (for clarity), and one with grant review experience (for strategic advice). Internal review is the most effective intervention for improving success rates.

## Output Format
Complete proposal package with Specific Aims page, Research Strategy (NIH: Significance, Innovation, Approach) or Project Description (NSF: with required sections), references cited, budget with detailed justification, facilities and other resources, biosketches for all senior personnel, letters of support, data management plan, and all required supplementary documents per the funding announcement.

## Examples

### Example 1: NIH R01 Specific Aims page
**Prompt:** "Write a Specific Aims page for an R01 studying gut microbiome effects on cognitive aging"
Opening paragraph: establish urgency (Alzheimer's affects 6.7M Americans, current treatments target late-stage pathology, emerging evidence suggests gut-brain axis involvement in early cognitive decline). Gap: human longitudinal studies linking microbiome composition to cognitive trajectories are absent. Long-term goal: identify microbiome-based biomarkers for early cognitive decline. Objective: characterize the temporal relationship between microbiome composition and cognitive change. Aim 1: Define microbiome profiles associated with cognitive decline trajectories (longitudinal cohort, n=500). Aim 2: Test causal pathways using gnotobiotic mouse models with human microbiome transplants. Aim 3: Develop a microbiome-based risk prediction model. Payoff: early identification of at-risk individuals for targeted prevention.

## Advanced Techniques
- **Study section stalking** -- Read the roster and recent grants funded by your target study section to understand reviewer expertise and calibrate the level of technical detail and jargon appropriately
- **Specific Aims A/B testing** -- Write 2-3 versions of the Specific Aims page with different hooks and framings, and test them with colleagues to identify which version generates the most excitement
- **One-page summary for each aim** -- Create a visual one-page summary (flowchart, timeline, key figures) for each aim that the reviewer can use as a reference while writing their critique
- **Mock study section** -- Organize a practice review session where colleagues score the proposal using the actual NIH or NSF review criteria and provide written critiques, simulating the real review process

## Common Mistakes
- Weak Specific Aims page that fails to convey significance and excitement in a single page
- Proposing too much for the budget and timeline, signaling unrealistic planning
- Generic broader impacts (NSF) that are not integrated into the research plan
- Failing to address all review criteria explicitly, making the reviewer search for relevant content
- Ignoring summary statement feedback in a resubmission, which frustrates reviewers who took time to provide constructive criticism
` },
  { id: 'budget-justification', name: 'Budget Justification', category: 'research', description: 'Write clear grant budget justifications linking every expense to specific research activities.', tags: ['budget', 'grant', 'justification', 'funding'], downloads: 3250, badge: '', date: '2026-03-08', content: `---
name: Budget Justification
trigger: When asked to write a budget justification for a grant
version: 1.0.0
---

# Budget Justification

## Purpose
Justify every budget item by linking it directly to research activities described in the proposal, demonstrating that the budget is necessary, reasonable, and allocable to the project. The budget justification reveals the operational plan behind the scientific narrative -- it shows reviewers that you have thought through what the research actually requires in concrete terms. A well-justified budget builds confidence in feasibility, while a poorly justified one raises red flags about the PI's planning ability and institutional oversight.

## When to Trigger
- When preparing a budget and justification narrative for a grant proposal
- When revising a budget in response to reviewer or program officer feedback
- When preparing a budget for a subcontract or collaborative agreement
- When justifying a budget modification or no-cost extension request

## Context Gathering
Before starting, check:
- What is the funding mechanism and its budget cap (NIH modular vs. detailed, NSF budget limits)?
- What are the institution's current negotiated indirect cost rates and fringe benefit rates?
- What specific sponsor restrictions apply (e.g., NSF restrictions on administrative staff, equipment thresholds)?
- What is the multi-year timeline, and which activities occur in which years?

## Core Rules

1. **Justify personnel with specific roles.** For each person, provide name or TBN (to be named), role title, percent effort, and 2-3 sentences describing their specific contributions linked to aims. PIs typically commit 15-30% effort minimum for credibility. Reviewers flag proposals where the PI seems too hands-off.
2. **Follow sponsor guidelines precisely.** NIH uses modular budgets for requests under $250K/year and detailed budgets above. NSF does not allow administrative staff on budgets. Indirect cost rates must use your institution's federally negotiated rate. Know the rules before building the budget.
3. **Make equipment and supplies specific.** Instead of "laboratory supplies: $10,000," write "DNA extraction kits (Qiagen DNeasy, 250 samples x $5 = $1,250), sequencing reagents (Illumina MiSeq v3, 4 runs x $1,800 = $7,200)." Specificity shows thorough planning and enables reviewers to assess reasonableness.
4. **Justify travel with purpose.** Name the conference or fieldwork location, explain why attendance or travel is necessary for the research (presenting results, data collection, collaboration), specify number of travelers, and calculate costs using GSA or institutional per diem rates.
5. **Align multi-year budgets with the timeline.** Costs should match when activities occur. Heavy recruitment in Year 1 means higher participant costs and personnel time. Equipment purchases should be front-loaded. Show year-by-year progression that mirrors the research plan.
6. **Include and justify participant costs.** If the study involves human subjects, detail compensation amounts, justify the rate as non-coercive but fair, and calculate the total based on expected enrollment and visit schedule.
7. **Budget for data management and dissemination.** Include costs for data storage, curation, repository deposits, and open access publication fees if applicable. These are increasingly expected by funders and demonstrate awareness of data sharing requirements.
8. **Explain consultant and subaward arrangements.** For each consultant or subcontract, explain why the expertise is not available in-house, what the person or organization will contribute, and how the costs were determined. Include letters of support confirming rates and availability.
9. **Show calculations transparently.** Present the math: number of units times cost per unit equals total. Transparent calculations allow reviewers to assess whether costs are reasonable and catch arithmetic errors that undermine credibility.
10. **Coordinate with your grants office.** Institutional research administration offices calculate fringe benefits, indirect costs, and salary caps. Coordinate early and verify all rates are current. Using outdated rates or incorrect calculations can delay or jeopardize the submission.

## Output Format
Budget table organized by category (senior personnel, other personnel, fringe benefits, equipment, travel, participant support, other direct costs, indirect costs) with year-by-year breakdown, followed by a narrative justification section explaining each line item with specific calculations, role descriptions, and links to research activities.

## Examples

### Example 1: NIH R01 detailed budget
**Prompt:** "Write a budget justification for a 5-year R01 studying exercise interventions in older adults"
Personnel: PI (Dr. Smith, 25% effort, $45,000/yr) -- leads study design, supervises staff, conducts primary analyses for all aims. Co-I (Dr. Jones, 10% effort, $15,000/yr) -- provides expertise in exercise physiology for Aim 2, oversees intervention fidelity. Project Coordinator (TBN, 100% effort, $52,000/yr) -- manages recruitment, scheduling, data collection, and IRB compliance. Graduate RA (TBN, 50% effort, $28,000/yr) -- conducts assessments, enters data, assists with analysis. Equipment: accelerometers (50 x $250 = $12,500, Year 1) for activity monitoring. Travel: $3,500/yr for 2 national conferences (ACSM, GSA). Participant costs: $50/visit x 6 visits x 200 participants = $60,000 over Years 2-4. Supplies: assessment materials ($2,500/yr), software licenses ($1,800/yr).

## Advanced Techniques
- **Budget narrative cross-referencing** -- Reference specific aim numbers and timeline milestones in the justification to create explicit links between costs and activities that reviewers can verify
- **Cost comparison documentation** -- For expensive items, include quotes or vendor documentation showing the cost is competitive, strengthening the "reasonable" criterion
- **Consortium/subcontract budgeting** -- For multi-site studies, create parallel budget structures at each site with a coordination mechanism, ensuring consistency while allowing for site-specific cost variations
- **No-cost extension planning** -- Build a small buffer into later years for anticipated delays, documented as contingency funding for specific risk scenarios identified in the research plan

## Common Mistakes
- Round numbers that suggest guesswork ($10,000 instead of calculated $9,750) undermining budget credibility
- Personnel effort that does not add up to reasonable workloads or conflicts with other known commitments
- Omitting indirect costs or using the wrong institutional rate, which causes administrative delays or rejection
- Failing to adjust for annual salary increases and inflation across multi-year budgets
- Budget that does not match the scope of work -- too much money for a small study or too little for an ambitious one
` },
  { id: 'progress-reports', name: 'Research Progress Reports', category: 'research', description: 'Write informative progress reports that demonstrate productivity, address challenges, and justify continued funding.', tags: ['progress', 'reporting', 'milestones', 'annual'], downloads: 2870, badge: '', date: '2026-04-05', content: `---
name: Research Progress Reports
trigger: When asked to write a research progress report
version: 1.0.0
---

# Research Progress Reports

## Purpose
Document research progress against planned milestones, justify continued funding, and demonstrate responsible stewardship of resources while addressing setbacks honestly and maintaining funder confidence. Progress reports serve dual purposes: they are accountability documents that funders use to evaluate whether the investment is paying off, and they are planning documents that help the research team assess where the project stands and what adjustments are needed. Well-written progress reports build funder trust that sustains not just the current project but future funding relationships.

## When to Trigger
- When a funder requires an annual or interim progress report (NIH RPPR, NSF annual report)
- When preparing a no-cost extension request that requires demonstrating remaining work
- When reporting to an institutional review committee on project milestones
- When a program officer requests an update on project status

## Context Gathering
Before starting, check:
- What is the funder's reporting template and deadline?
- What were the specific aims and milestones in the original proposal or the most recent approved work plan?
- What publications, presentations, patents, and training outcomes have been produced?
- What is the current budget expenditure relative to the award amount and timeline?

## Core Rules

1. **Organize by specific aims.** For each aim, report: planned activities for this period, completed activities, key findings, deviations from plan with explanation, and next steps. This mirrors the proposal structure and makes progress easy to evaluate against the original plan.
2. **Quantify accomplishments.** Report concrete numbers: participants recruited (N = 147 of 200 target, 74%), papers published (3 peer-reviewed, 1 under review), presentations given (2 national conferences, 1 invited talk), students trained (2 PhD, 3 undergraduates). Numbers speak louder than vague narratives about "progress."
3. **Address delays proactively.** Explain what went wrong, what you did about it, and the revised timeline. Frame it constructively: "IRB amendment delayed recruitment by 3 months; we extended the recruitment period and added a second site to compensate. Current trajectory projects full enrollment by Month 18."
4. **Highlight significant findings.** Include preliminary results that demonstrate the project is producing valuable knowledge. Even unexpected findings that redirect the research should be reported as intellectual progress that may strengthen the project's ultimate contribution.
5. **Connect spending to progress.** The budget summary should align with activities completed. Large unexpended balances need explanation (delays, hiring difficulties). Carryover requests should be justified with specific planned uses that advance the project goals.
6. **Report training and mentoring outcomes.** Document students supervised, postdocs trained, courses developed, and professional development activities. Funders increasingly value human capital development alongside scientific output.
7. **Include a products list.** Compile all outputs: publications (with DOIs and PMCIDs), datasets deposited, software released, patents filed, protocols shared, and media coverage. This comprehensive list demonstrates the project's reach beyond the immediate research questions.
8. **Describe changes to the research plan.** If the approach has been modified, explain what changed, why, and how the revised plan still addresses the original aims. Reasonable adaptations are expected; undocumented changes are problematic.
9. **Acknowledge collaborator contributions.** For multi-site projects, describe each collaborator's contributions and any coordination challenges. This maintains good relationships and demonstrates that the collaboration is functioning.
10. **Provide a clear plan for the next period.** End with specific activities planned for the upcoming year, including milestones and expected deliverables. This forward-looking section demonstrates continued momentum and justifies continued funding.

## Output Format
Progress report following the funder's template with project summary, aim-by-aim progress narrative with milestones achieved, publications and presentations list with full citations, training and mentoring activities, challenges encountered and mitigation strategies, budget expenditure summary with explanation of variances, changes to the approved plan, and specific plans for the next reporting period.

## Examples

### Example 1: NIH RPPR Year 2 report
**Prompt:** "Write a Year 2 progress report for an NIH R01 studying gene-environment interactions in depression"
Aim 1 (Genetic profiling): completed genotyping for 420 of 500 participants (84%). Two SNPs of interest identified with preliminary associations. One paper published in Molecular Psychiatry. Aim 2 (Environmental assessment): all 500 participants completed baseline environmental interviews. Follow-up data collection at 60% (on track). Aim 3 (Interaction modeling): preliminary GxE models tested on Phase 1 data, refining analytical approach based on initial results. Deviation: 3-month delay in genotyping due to sequencing facility renovation; compensated by processing samples in larger batches at partner institution. Budget: 88% of Year 2 funds expended (personnel fully spent, supplies under due to delayed genotyping -- carryover of $15,000 requested for additional sequencing in Year 3). Next period: complete enrollment, begin longitudinal follow-up for all participants, submit interaction analysis paper.

## Advanced Techniques
- **Visual progress dashboards** -- Include a one-page visual summary showing milestone completion status (green/yellow/red), enrollment trajectories, and publication timelines at a glance
- **Impact storytelling** -- Include 1-2 brief narratives showing how the research has already made a difference (patient story, policy citation, practitioner adoption) to demonstrate real-world value
- **Integrated scholar tracking** -- For training grants, include individual development plans, career milestones, and subsequent funding obtained by trainees to demonstrate the training program's effectiveness
- **Strategic framing for renewal** -- In the final year's progress report, frame accomplishments and remaining questions to set up a compelling case for a competitive renewal or follow-on proposal

## Common Mistakes
- Hiding problems until they become crises, which erodes trust when the funder eventually learns about them
- Reporting activities without outcomes, listing what you did without explaining what you learned or produced
- Submitting reports late, which signals poor project management and can trigger funding holds
- Writing progress reports that are too brief and lack the detail needed for the funder to assess progress
- Failing to connect budget expenditures to activities, leaving unexplained variances that concern program officers
` },
  { id: 'white-paper-research', name: 'White Paper from Research', category: 'research', description: 'Transform academic research into accessible white papers for industry, policy, or public audiences.', tags: ['white-paper', 'translation', 'practitioner', 'accessible'], downloads: 3580, badge: '', date: '2026-02-19', content: `---
name: White Paper from Research
trigger: When asked to create a white paper from research findings
version: 1.0.0
---

# White Paper from Research

## Purpose
Translate complex research findings into clear, actionable documents for non-academic audiences, bridging the gap between academic knowledge and practical application. White papers serve audiences who need evidence to make decisions but do not have the time or training to read academic papers. The translation challenge is significant: you must simplify without distorting, persuade without overselling, and recommend without overstepping what the evidence actually supports. A good research-based white paper makes science useful to the people who can act on it.

## When to Trigger
- When research findings have practical implications that need to reach industry, policy, or public audiences
- When a stakeholder or funder requests a non-academic summary of research outcomes
- When translating academic research into business strategy, clinical guidelines, or policy recommendations
- When creating content for organizational decision-makers who need evidence-based guidance

## Context Gathering
Before starting, check:
- Who is the primary audience (industry leaders, policymakers, clinicians, general public)?
- What decisions does this audience need to make, and how does the research inform those decisions?
- What level of technical detail is appropriate for this audience?
- What format and length does the commissioning organization expect?

## Core Rules

1. **Lead with the problem, not the research.** Your audience cares about their problem, not your methodology. Open with the challenge they face in their professional context, then position research as the evidence base for solutions they can implement.
2. **Replace academic structure with practitioner structure.** Use: Executive summary, Problem statement, Evidence (what research shows), Solutions/Recommendations, Implementation considerations, and Conclusion. This is not IMRaD -- it is decision-support structure.
3. **Translate statistics into plain language.** Write "Patients who received the intervention were 3 times more likely to recover" not "OR = 3.2, 95% CI [2.1-4.8], p < .001." Include the technical numbers in a footnote or sidebar for technically minded readers.
4. **Use visual evidence.** Convert data tables into infographics, bar charts, or comparison diagrams. Use callout boxes for key statistics and pull quotes for memorable findings. Every page should have a visual element that reinforces the message.
5. **Provide actionable recommendations.** Each recommendation should specify who should do what and the expected outcome: "Hospital administrators should implement standardized handoff protocols, which reduce communication errors by 30%." Vague recommendations are not useful.
6. **Write an executive summary that stands alone.** Many readers will only read the executive summary. It must contain the problem statement, key evidence, and recommendations in 1-2 pages. If someone reads nothing else, they should still understand the core message.
7. **Acknowledge limitations without undermining confidence.** Briefly note where evidence is strong versus emerging, but frame limitations constructively: "While long-term studies are ongoing, current evidence from 5 randomized trials supports this approach."
8. **Include implementation guidance.** Do not stop at what should be done -- address how to do it. Include timelines, resource requirements, potential barriers, and strategies for overcoming resistance to change.
9. **Design for skimming.** Use clear headings, bullet points, numbered lists, highlighted key findings, and visual breaks. Decision-makers rarely read linearly -- they scan for relevant information and stop where something catches their attention.
10. **Cite sources accessibly.** Use endnotes or a brief references section rather than in-text citations. Include links to open-access versions of cited studies where available. The goal is to make verification easy without cluttering the text.

## Output Format
White paper (6-12 pages) with branded cover page, executive summary (1-2 pages), problem context with scope and impact, evidence synthesis with infographics and data visualizations, numbered and prioritized recommendations with implementation guidance, cost-benefit considerations, references in accessible format, and author credentials establishing expertise.

## Examples

### Example 1: Healthcare quality improvement
**Prompt:** "Create a white paper on reducing hospital readmissions based on 3 years of research"
Executive summary: 30-day readmissions cost US hospitals $26B annually; research identifies 3 evidence-based strategies that reduce rates by 20-35%. Problem: describe the readmission challenge for hospital administrators with financial and patient impact data. Evidence section: synthesize research on transitional care programs, discharge planning interventions, and post-discharge follow-up models, with comparison infographic showing effectiveness ranges. Recommendations: (1) Implement nurse-led transitional care (30% reduction, 6-month ROI), (2) Standardize discharge education using teach-back method (22% reduction, immediate implementation), (3) Establish 48-hour post-discharge phone follow-up (18% reduction, minimal cost). Each recommendation includes implementation steps, resource requirements, and expected timeline to impact.

## Advanced Techniques
- **Audience-specific versions** -- Create multiple versions of the same research translation for different audiences (C-suite summary, clinical implementation guide, patient-facing FAQ), maximizing reach from a single evidence base
- **Evidence quality indicators** -- Use a simple visual system (e.g., traffic light, star ratings) to indicate the strength of evidence behind each recommendation, helping readers calibrate confidence
- **Case study integration** -- Include 1-2 real-world implementation examples showing how organizations applied the research with measurable results, making the evidence tangible and credible
- **Interactive digital format** -- Create a web-based version with expandable sections, linked citations, and interactive data visualizations that allow readers to explore the evidence at their preferred depth

## Common Mistakes
- Academic jargon without translation, alienating the target audience
- Presenting research methods in excessive detail instead of summarizing them in one paragraph
- Recommendations without evidence linking them to outcomes, which reduces credibility and actionability
- Oversimplifying findings to the point of distortion, which damages trust when readers discover the nuances
- Failing to consider the audience's constraints (budget, authority, timeline) when making recommendations
` },
  { id: 'policy-brief', name: 'Policy Brief', category: 'research', description: 'Write concise policy briefs that translate research evidence into specific policy recommendations.', tags: ['policy', 'brief', 'recommendations', 'evidence-based'], downloads: 3130, badge: '', date: '2026-03-14', content: `---
name: Policy Brief
trigger: When asked to write a policy brief from research
version: 1.0.0
---

# Policy Brief

## Purpose
Distill research evidence into a concise document that informs policy decisions by communicating what the evidence says, what it means for policy, and what specific actions policymakers should take. Policy briefs are the primary vehicle through which research influences real-world decisions. They must navigate the tension between scientific nuance and political clarity -- policymakers need definitive guidance, but researchers are trained to hedge. The best policy briefs find the right balance: confident where the evidence is strong, transparent where it is limited, and always action-oriented.

## When to Trigger
- When research findings have direct implications for government policy, regulation, or legislation
- When a policymaker, legislative body, or government agency requests an evidence summary
- When advocacy organizations need evidence-based arguments for or against a policy proposal
- When translating a systematic review or evidence synthesis into actionable policy recommendations

## Context Gathering
Before starting, check:
- Who is the target policymaker or decision-making body, and what is their current position on the issue?
- What is the policy window -- is there pending legislation, an upcoming review, or a recent crisis that creates urgency?
- What are the main counterarguments or political obstacles to the recommended policy?
- What is the evidence quality -- is it strong enough to support definitive policy recommendations?

## Core Rules

1. **Keep it to 2-4 pages maximum.** Policymakers are time-constrained and receive enormous volumes of information. Every sentence must earn its place. Use key messages boxes, bullet points, and clear headers. The entire document should be readable in 5 minutes.
2. **Structure for decision-making.** Issue/context (what is the problem and why it matters now), key findings (what the evidence shows), policy implications (what this means for current and proposed policies), recommendations (what to do specifically), and implementation considerations (how to do it, including costs and timeline).
3. **Separate evidence from opinion.** Clearly distinguish research findings ("Studies show that X reduces Y by 25%") from policy recommendations ("We recommend implementing X in schools"). This transparency builds trust and allows readers to evaluate the logical chain from evidence to recommendation.
4. **Anticipate counterarguments.** Address the most likely objections to your recommendations: cost, feasibility, political opposition, unintended consequences, and alternative approaches. Demonstrating awareness of objections strengthens rather than weakens the brief.
5. **Include a cost-benefit framing.** Policymakers need to justify expenditures to constituents. Frame recommendations in terms of costs of action versus costs of inaction. Use economic evidence when available: "Every $1 invested in prevention saves $7 in treatment costs."
6. **Lead with a key messages box.** Place 3-5 bullet points at the top summarizing the most important findings and recommendations. Many readers will read only this box, so it must convey the essential message independently.
7. **Use concrete, local examples.** Whenever possible, translate national or international evidence into local context: "In this state, this would mean 2,300 fewer hospitalizations per year." Localized evidence is more persuasive to policymakers with specific jurisdictions.
8. **Write with appropriate confidence.** Avoid academic hedging ("it might possibly suggest") that undermines clarity, but also avoid overstating ("this proves conclusively"). Match confidence to evidence strength: "Strong evidence indicates..." versus "Emerging research suggests..."
9. **Limit recommendations to 3-5 prioritized actions.** More than 5 recommendations create decision fatigue. Prioritize by impact, feasibility, and political viability. Indicate which are immediate actions and which are longer-term goals.
10. **Include a "Further Reading" section.** Provide 3-5 accessible references (preferably with links to open-access sources) for policymakers who want to explore the evidence further or share it with their staff.

## Output Format
Policy brief (2-4 pages) with descriptive title, key messages box (3-5 bullets), context section with problem definition and urgency, evidence summary with visual elements, prioritized recommendations (3-5) with supporting evidence for each, implementation notes including costs, timeline, and responsible parties, and further reading section with accessible sources.

## Examples

### Example 1: Education policy brief
**Prompt:** "Write a policy brief on universal pre-K based on research evidence"
Title: "Investing in Universal Pre-K: What the Evidence Says." Key messages: (1) High-quality pre-K programs produce $4-$9 return per dollar invested, (2) Low-income children show the largest gains in school readiness, (3) Quality standards are more important than access alone. Context: 40% of children in this state enter kindergarten below readiness benchmarks. Evidence: synthesize findings from Perry Preschool, Abecedarian, Head Start Impact Study, and recent state-level evaluations. Recommendations: (1) Fund universal access for all 4-year-olds (estimated cost: $180M/year), (2) Establish quality standards with teacher credential requirements, (3) Target additional resources to high-poverty districts. Counterarguments addressed: cost is offset by reduced special education and criminal justice spending within 15 years.

## Advanced Techniques
- **Policy landscape mapping** -- Before writing, map the current policy environment: existing legislation, pending proposals, key stakeholders, and political dynamics that affect how the brief will be received
- **Evidence-to-decision frameworks** -- Use structured frameworks like GRADE-DECIDE to systematically link evidence quality to recommendation strength, making the reasoning transparent
- **Infographic policy briefs** -- For maximum impact with busy policymakers, create a visual one-page infographic version alongside the full brief, designed for quick comprehension and sharing
- **Stakeholder-specific versions** -- Adapt the same evidence base for different policy audiences (legislators vs. agency administrators vs. advocacy organizations), emphasizing different implications for each

## Common Mistakes
- Academic hedging that undermines clarity and makes the brief useless for decision-making
- More than 5 recommendations, which overwhelms rather than guides policymakers
- Ignoring implementation feasibility, which makes recommendations impractical
- Failing to connect evidence to the specific policy context, producing a generic document that feels disconnected from real decisions
- Writing in academic style rather than practitioner style, losing the target audience in the first paragraph
` },
  { id: 'research-impact', name: 'Research Impact Assessment', category: 'research', description: 'Measure and communicate research impact across academic, societal, economic, and policy dimensions.', tags: ['impact', 'metrics', 'altmetrics', 'assessment'], downloads: 2680, badge: '', date: '2026-04-01', content: `---
name: Research Impact Assessment
trigger: When asked to assess or communicate research impact
version: 1.0.0
---

# Research Impact Assessment

## Purpose
Evaluate and articulate the reach and significance of research beyond citation counts by documenting academic, societal, economic, and policy impacts using multiple evidence sources. Research impact assessment is increasingly required by funders (REF in the UK, broader impacts for NSF, public health significance for NIH) and institutions for promotion and tenure decisions. It demands moving beyond traditional bibliometrics to capture the full range of ways research creates value -- from changing clinical practice to informing legislation to shaping public understanding.

## When to Trigger
- When preparing a research impact case study for institutional assessment (REF, accreditation)
- When documenting impact for a grant renewal, promotion dossier, or annual review
- When a funder requires an impact evaluation as part of a final project report
- When developing a prospective impact strategy for a new research program

## Context Gathering
Before starting, check:
- What type of impact is most relevant for this audience (academic, societal, economic, policy)?
- What timeframe is being assessed, and is it sufficient for impacts to have materialized?
- What evidence sources are available (citation data, altmetrics, policy documents, media coverage)?
- Is this a retrospective assessment of past impact or a prospective plan for future impact?

## Core Rules

1. **Use multiple impact dimensions.** Academic impact (citations, h-index, field-weighted citation impact). Societal impact (media coverage, public engagement, behavior change). Economic impact (patents, licensing, cost savings, industry adoption). Policy impact (citations in policy documents, guideline inclusion, legislative testimony).
2. **Collect diverse evidence.** Citation metrics (Scopus, Web of Science), altmetrics (Altmetric.com, PlumX), media mentions, policy document searches, practitioner surveys, case studies, testimonials, patents, and knowledge exchange records. No single evidence source captures the full picture.
3. **Build impact narratives.** Numbers alone do not tell the story. Construct impact case studies that trace the pathway from research to change: Research Output leads to Reach leads to Engagement leads to Influence leads to Impact. Document each link in the chain with specific evidence.
4. **Attribute impact honestly.** Research impact is rarely caused by a single study. Acknowledge the contribution of your work within the broader evidence base. Avoid overclaiming and focus on demonstrable contribution, as auditors and reviewers will scrutinize attribution claims.
5. **Plan for impact from the start.** Impact is not retrospective accounting -- it is a proactive strategy. Design knowledge exchange activities into the research plan: stakeholder engagement, media strategy, practitioner partnerships, open access publication, and policy engagement.
6. **Distinguish outputs, outcomes, and impacts.** Outputs are what you produce (papers, tools, datasets). Outcomes are changes in knowledge, behavior, or practice. Impacts are the measurable differences those changes make in the real world. Many researchers conflate these levels, weakening their impact case.
7. **Use the theory of change framework.** Map the logic connecting your research activities to intended impacts, identifying the assumptions, external factors, and intermediaries involved. This framework reveals gaps in the impact pathway and guides evidence collection.
8. **Capture unintended and negative impacts.** Not all research impact is positive or anticipated. Document unexpected applications, unintended consequences, and dual-use concerns transparently. This honesty strengthens rather than weakens the assessment's credibility.
9. **Collect impact evidence in real time.** Do not wait until an impact assessment is due to start gathering evidence. Maintain a running log of media mentions, policy citations, practitioner testimonials, and other impact indicators as they occur. Evidence is much harder to reconstruct retroactively.
10. **Contextualize metrics.** Raw numbers without context are misleading. Compare citation counts to field averages, altmetric scores to disciplinary norms, and policy citations to the base rate for your research area. Contextualized metrics tell a much more compelling story.

## Output Format
Impact assessment with evidence tables organized by dimension (academic, societal, economic, policy), impact narratives with pathway diagrams tracing research-to-change chains, contextualized comparative metrics, testimonials and case examples, and a prospective impact plan for ongoing or future work.

## Examples

### Example 1: Clinical research impact case study
**Prompt:** "Assess the impact of a 10-year research program on sepsis early detection"
Academic impact: 28 publications, total citations 1,840, h-index contribution of 12, 3 papers in top-10 percentile for the field. Societal impact: media coverage in 15 outlets reaching estimated 2M readers, Altmetric score of 156 for the flagship paper, patient advocacy group adoption. Economic impact: early detection algorithm licensed to 3 health systems, estimated $4.2M savings in reduced ICU stays across pilot sites. Policy impact: cited in 2 clinical practice guidelines (Surviving Sepsis Campaign 2024), informed CMS quality reporting requirements, referenced in Congressional hearing testimony. Impact pathway: laboratory research on biomarkers led to algorithm development, validated in 3-site clinical trial, adopted by guidelines, implemented in EHR systems, reducing mortality by 8% in implementing hospitals.

## Advanced Techniques
- **Contribution analysis** -- Use Mayne's contribution analysis framework to systematically build the case that your research contributed to observed changes, addressing alternative explanations
- **Societal return on investment (SROI)** -- Calculate the social and economic value created per dollar invested in the research, using established SROI methodology to produce a ratio that resonates with funders
- **Impact tracking systems** -- Implement tools like Researchfish, ORCID works, or custom databases that automatically capture and link impact evidence to specific research outputs
- **Participatory impact assessment** -- Involve stakeholders (practitioners, patients, policymakers) in assessing the impact of research, capturing perspectives that researcher-centered assessment misses

## Common Mistakes
- Equating journal impact factor with research impact, which conflates the prestige of the venue with the significance of the work
- Ignoring non-academic impacts in assessments, missing the most compelling evidence of real-world value
- Claiming impact without documented evidence of actual change, which undermines credibility under scrutiny
- Waiting until an assessment is due to start collecting evidence, losing documentation of early impacts
- Confusing research outputs (publications) with research impact (changes in the world), which is the most common error in impact case writing
` },
  { id: 'systematic-mapping', name: 'Systematic Mapping', category: 'research', description: 'Conduct systematic mapping studies to categorize and visualize the research landscape on a topic.', tags: ['mapping', 'systematic', 'landscape', 'scoping'], downloads: 2450, badge: 'new', date: '2026-04-08', content: `---
name: Systematic Mapping
trigger: When asked to conduct a systematic mapping study
version: 1.0.0
---

# Systematic Mapping

## Purpose
Map the breadth and distribution of research on a topic to identify clusters, gaps, and trends, providing a high-level overview of the evidence landscape before diving into detailed synthesis. Systematic mapping studies answer the question "What research exists on this topic?" rather than "What does the research say?" This distinction is crucial: mapping characterizes the evidence base by its volume, distribution, and characteristics, enabling researchers to identify where evidence is concentrated, where gaps exist, and where a systematic review or primary research would be most valuable.

## When to Trigger
- When exploring a new or broad research area and needing to understand the scope and distribution of existing evidence
- When a research team needs to identify specific gaps that justify new primary research
- When commissioning a systematic review and needing to assess whether sufficient evidence exists to warrant one
- When funders or stakeholders need a visual overview of research activity in a field

## Context Gathering
Before starting, check:
- What is the specific topic boundary, and how broad should the mapping be?
- Is this a standalone mapping study or a precursor to a systematic review?
- What classification dimensions are most relevant for the intended audience (methodology, geography, population, outcome)?
- What visualization tools and software are available for creating the maps?

## Core Rules

1. **Distinguish from systematic reviews.** Mapping studies characterize the evidence base (what exists, where, and how much) rather than synthesizing findings (what the evidence says). The output is a map showing the landscape, not a synthesis evaluating the evidence. Conflating these purposes weakens both.
2. **Use broad, inclusive search strategies.** Cast a wide net because the goal is coverage, not precision. Search multiple databases, use broad terms, and include grey literature. Err on the side of inclusion during screening because missing studies means missing parts of the map.
3. **Classify studies using a coding framework.** Develop categories for publication type, research design, population, setting, intervention type, outcome measured, and geographic location. Pilot the framework on 10-15% of included studies and refine before full coding.
4. **Visualize the landscape.** Create bubble charts showing research density by topic and year, heat maps for geographic distribution, and cross-tabulations of study characteristics. The visualizations should reveal where evidence clusters and where gaps exist at a glance.
5. **Report following mapping study guidelines.** Use the PRISMA extension for scoping reviews (PRISMA-ScR) or specific mapping study reporting guidelines. Include the complete search strategy, PRISMA flow diagram, and classification scheme with definitions.
6. **Quantify the evidence base.** Report the total number of studies, distribution across categories, temporal trends, and geographic coverage. These descriptive statistics provide the foundation for identifying patterns and gaps.
7. **Identify research gaps explicitly.** The primary analytical contribution of a mapping study is gap identification. State clearly which populations, interventions, outcomes, or designs are underrepresented and what this means for the field's knowledge base.
8. **Assess methodological characteristics without quality appraisal.** Note what study designs are used (RCTs, observational, qualitative) and their distribution, but do not formally assess risk of bias as in a systematic review. Report the methodological landscape descriptively.
9. **Involve stakeholders in framework development.** Engage researchers, practitioners, and policymakers in developing the classification framework to ensure the categories capture dimensions that matter to those who will use the map.
10. **Update the map periodically.** Research landscapes change. Plan for periodic updates, especially in rapidly evolving fields, and establish a protocol for how new studies will be integrated into the existing map.

## Output Format
Mapping study report with search strategy for all databases, PRISMA-ScR flow diagram, classification scheme with definitions and examples, descriptive statistics tables showing study distribution across categories, visual maps (bubble charts, heat maps, cross-tabulations), temporal trend analysis, explicit gap analysis narrative with recommendations for future research, and methodological characteristics summary.

## Examples

### Example 1: Digital mental health mapping
**Prompt:** "Conduct a systematic mapping of digital mental health interventions for adolescents"
Search 6 databases plus grey literature sources using broad terms. Screen 4,200 records, include 380 studies. Classify by: intervention type (app, web-based, chatbot, VR, text-based), mental health condition targeted, study design, age range, geographic region, and delivery setting (clinical, school, self-directed). Visualize: bubble chart showing intervention types by year (apps and chatbots increasing rapidly since 2020), heat map showing geographic concentration (85% North America and Europe), cross-tabulation of condition by design (anxiety well-studied with RCTs, but eating disorders have only pilot studies). Gap analysis: VR interventions lack RCTs, low- and middle-income countries are severely underrepresented, and no studies address co-occurring conditions.

## Advanced Techniques
- **Evidence gap maps (EGMs)** -- Use the Campbell Collaboration's evidence gap map format to create interactive, web-based visualizations that allow users to click on cells to see underlying studies
- **Living evidence maps** -- Establish automated search alerts and periodic screening updates to maintain the map as new studies are published, providing an always-current evidence landscape
- **Stakeholder priority overlay** -- Map stakeholder priorities (from surveys or workshops) onto the evidence map to identify where research gaps align with practice needs, creating a prioritized research agenda
- **Machine learning-assisted screening** -- Use text mining and machine learning tools (e.g., ASReview, Eppi-Reviewer) to accelerate the screening of large numbers of records typical in broad mapping searches

## Common Mistakes
- Synthesizing study findings when the purpose is mapping, not synthesis
- Using restrictive inclusion criteria that defeat the mapping purpose of comprehensive coverage
- Creating maps without clear labeling and interpretation, leaving readers to draw their own uncertain conclusions
- Failing to distinguish the mapping study from a scoping review or systematic review in the manuscript
- Not involving the intended users of the map in developing the classification framework
` },
  { id: 'bibliometric-analysis', name: 'Bibliometric Analysis', category: 'research', description: 'Perform bibliometric analyses mapping publication patterns, citation networks, and research trends.', tags: ['bibliometrics', 'citation', 'network', 'scientometrics'], downloads: 2190, badge: 'new', date: '2026-04-12', content: `---
name: Bibliometric Analysis
trigger: When asked to perform bibliometric or scientometric analysis
version: 1.0.0
---

# Bibliometric Analysis

## Purpose
Quantitatively analyze scholarly publication patterns, citation networks, and research collaboration structures to reveal the intellectual structure, key contributors, and emerging trends within a field. Bibliometric analysis provides an objective, data-driven map of how knowledge is organized, who is producing it, and how ideas flow between researchers and institutions. It complements traditional literature reviews by offering a bird's-eye view that human reading cannot achieve at scale, while requiring domain expertise to interpret the patterns meaningfully.

## When to Trigger
- When mapping the intellectual structure of a research field to identify major schools of thought
- When identifying key contributors, influential publications, and core journals in a domain
- When tracking how research themes have evolved over time and detecting emerging topics
- When analyzing collaboration patterns, geographic distribution, or institutional productivity in a field

## Context Gathering
Before starting, check:
- Which database provides the best coverage for this field (Scopus for breadth, Web of Science for quality, PubMed for biomedical)?
- What is the appropriate search query to capture the relevant body of literature without excessive noise?
- What bibliometric methods are most appropriate for the research question (performance analysis, science mapping, or both)?
- What software tools are available and what is the team's familiarity with them?

## Core Rules

1. **Define the dataset rigorously.** Specify the database (Scopus preferred for coverage, Web of Science for citation quality), search query with Boolean operators, timeframe, document types, and any filters applied. Report the exact date of data extraction because the database content changes daily.
2. **Use appropriate bibliometric methods.** Performance analysis measures productivity, citation counts, and h-index. Science mapping includes co-citation analysis (intellectual structure), bibliographic coupling (research fronts), co-word analysis (thematic evolution), and co-authorship analysis (collaboration networks). Select methods that answer your specific questions.
3. **Apply validated tools consistently.** VOSviewer for network visualization, Bibliometrix/biblioshiny (R) for comprehensive analysis, CiteSpace for temporal analysis, and Gephi for advanced network metrics. Report tool versions, parameter settings (minimum thresholds, normalization methods), and clustering algorithms used.
4. **Interpret clusters meaningfully.** Network clusters are mathematical groupings that require human interpretation. Assign meaningful labels by examining the constituent articles, validated with domain knowledge. Report both cluster statistics (size, internal density) and qualitative interpretation of what each cluster represents.
5. **Assess temporal dynamics.** Analyze how themes evolve over time using strategic diagrams (centrality vs. density), alluvial diagrams for thematic evolution, or burst detection for emerging topics. Static snapshots miss the most interesting patterns -- the field's trajectory matters more than its current state.
6. **Report sensitivity to parameter choices.** Bibliometric results can change with different thresholds, normalization methods, and clustering algorithms. Test key parameters at multiple values and report whether the main findings are robust to these choices.
7. **Acknowledge database limitations.** No database covers all fields equally. Scopus has better coverage of engineering and social sciences, Web of Science prioritizes high-impact journals, and PubMed is comprehensive only for biomedical research. Discuss how coverage limitations affect your findings.
8. **Combine quantitative and qualitative interpretation.** Raw bibliometric data reveals patterns; domain expertise explains what they mean. Always supplement computational results with substantive interpretation that draws on knowledge of the field's history, debates, and methodological traditions.
9. **Validate with field experts.** Share preliminary results with domain experts to check whether the identified clusters, influential authors, and emerging trends align with expert understanding. Discrepancies may indicate analytical problems or, more interestingly, patterns that experts have not recognized.
10. **Present visualizations clearly.** Network visualizations must be readable: use appropriate node sizes, distinct cluster colors, labeled key nodes, and legends explaining visual encodings. A cluttered visualization communicates nothing. Consider interactive versions for supplementary materials.

## Output Format
Bibliometric analysis report with dataset description and extraction parameters, performance metrics tables (most productive authors, institutions, countries, journals), network visualizations with labeled clusters for each analysis type, temporal analysis showing thematic evolution, interpretation of the field's intellectual structure, identification of emerging trends and declining topics, and methodological appendix detailing tool settings and sensitivity analyses.

## Examples

### Example 1: Field mapping for a new researcher
**Prompt:** "Conduct a bibliometric analysis of artificial intelligence in education research"
Extract 3,200 documents from Scopus (2015-2025) using query: "artificial intelligence" AND "education." Performance analysis: top contributing countries (China, US, UK), most productive institutions, and leading journals. Co-citation analysis reveals 4 intellectual foundations: (1) intelligent tutoring systems cluster anchored by VanLehn (2011), (2) learning analytics cluster around Siemens and Baker, (3) NLP and automated assessment cluster, (4) adaptive learning cluster. Bibliographic coupling shows current research fronts: generative AI in assessment, AI ethics in education, personalized learning pathways. Thematic evolution analysis: shift from rule-based tutoring systems (2015-2018) to machine learning approaches (2018-2022) to large language models (2023-2025). Burst detection identifies "ChatGPT" and "academic integrity" as emergent keywords.

## Advanced Techniques
- **Historiographic analysis** -- Create citation chronology maps showing the temporal sequence of key publications and how ideas flowed between them, revealing the genealogy of major research contributions
- **Overlay mapping** -- Project your field's publication data onto a global map of science to show which disciplines contribute to and are influenced by the field, revealing interdisciplinary connections
- **Altmetric integration** -- Supplement traditional citation analysis with altmetric data to capture societal attention, social media discussion, and policy citations that bibliometrics alone miss
- **Predictive bibliometrics** -- Use time-series analysis of keyword trends and citation acceleration to forecast which emerging topics are likely to become major research areas, informing strategic research planning

## Common Mistakes
- Treating bibliometric clusters as ground truth without validating them against expert knowledge of the field
- Ignoring database coverage limitations and presenting results as if they capture the entire field
- Over-interpreting small network differences that may reflect parameter sensitivity rather than meaningful patterns
- Producing visualizations that are too cluttered to read or lack labels that enable interpretation
- Conducting bibliometric analysis without sufficient domain knowledge to interpret what the patterns mean substantively
` },
  { id: 'research-collaboration', name: 'Research Collaboration', category: 'research', description: 'Structure effective research collaborations with clear roles, agreements, and communication protocols.', tags: ['collaboration', 'teamwork', 'agreements', 'multi-site'], downloads: 3070, badge: '', date: '2026-03-28', content: `---
name: Research Collaboration
trigger: When asked to set up or manage a research collaboration
version: 1.0.0
---

# Research Collaboration

## Purpose
Establish productive multi-investigator and multi-site research collaborations with clear governance, authorship expectations, data sharing agreements, and communication structures, preventing conflicts through proactive planning. Research collaboration is increasingly essential as scientific questions grow in complexity and funders prioritize team science. However, collaborations fail at alarming rates, usually not because of scientific disagreements but because of unclear expectations, communication breakdowns, and unresolved conflicts about credit, data, and direction. The time invested in formal collaboration infrastructure pays dividends in prevented crises.

## When to Trigger
- When forming a new multi-investigator or multi-site research team
- When scaling up a collaboration that has outgrown informal agreements
- When conflicts arise in an existing collaboration and formalization is needed
- When preparing a multi-PI grant application that requires a collaboration plan

## Context Gathering
Before starting, check:
- How many investigators, sites, and institutions are involved?
- What are the disciplinary norms for authorship, data ownership, and intellectual property in each collaborator's field?
- What institutional policies govern data sharing, intellectual property, and indirect cost distribution?
- What is the funding mechanism, and does it require a formal collaboration or consortium agreement?

## Core Rules

1. **Formalize roles and governance.** Define PI, co-PIs, and site leads with specific responsibilities. Establish a steering committee with a meeting schedule and decision-making process (consensus vs. majority vs. PI authority). Document everything in a collaboration agreement before work begins.
2. **Set authorship expectations early.** Agree on authorship criteria (ICMJE recommended for biomedical, CRediT taxonomy for detailed contribution tracking), author order conventions (alphabetical, contribution-based, rotating first author), and the process for resolving disputes. Create a living authorship document updated as contributions evolve.
3. **Establish data sharing protocols.** Define who owns data (usually the institution that collected it), who can access what and when, data transfer mechanisms and security requirements, and terms for secondary use. Execute formal Data Use Agreements (DUA) or Material Transfer Agreements (MTA) as required by institutional policies.
4. **Create communication infrastructure.** Schedule regular meetings (weekly during active phases, monthly for maintenance), use a shared project management tool (Asana, Monday, Trello), maintain a shared document repository (SharePoint, Google Drive, OSF), and define a conflict resolution escalation path.
5. **Plan for common failure points.** Address what happens if a collaborator leaves the project, misses deadlines, or disagrees on research direction. Include exit procedures, minimum contribution thresholds, remediation processes, and data access rights for departing members in the collaboration agreement.
6. **Negotiate intellectual property before generating it.** Determine who owns inventions, software, and other IP produced by the collaboration. Define how licensing revenue will be shared. IP disputes after the fact are costly, slow, and relationship-destroying.
7. **Align on publication strategy.** Agree in advance on the planned publications, target journals, and timeline for each paper. Define the process for proposing new papers, assigning lead authors, and reviewing manuscripts before submission. Uncoordinated publications from the same dataset cause confusion and conflict.
8. **Establish a shared project timeline with accountability.** Create a Gantt chart or milestone tracker visible to all collaborators. Assign responsibility for each deliverable with clear deadlines. Regular progress reporting prevents small delays from cascading into major problems.
9. **Address cultural and disciplinary differences.** Different fields have different norms for authorship order, data sharing, analysis approaches, and publication venues. Surface these differences early and negotiate shared norms rather than assuming everyone operates the same way.
10. **Invest in relationship maintenance.** Schedule occasional in-person meetings or retreats, celebrate shared successes, acknowledge contributions publicly, and address interpersonal tensions before they fester. Productive collaborations require social capital that must be deliberately cultivated.

## Output Format
Collaboration framework document with governance structure and decision-making process, role definitions with specific responsibilities for each team member, authorship policy with criteria and dispute resolution mechanism, data sharing agreement template with ownership and access provisions, communication plan with meeting schedule and tools, project timeline with milestones and accountability assignments, IP and publication agreements, and risk mitigation procedures for common failure scenarios.

## Examples

### Example 1: Multi-site clinical trial collaboration
**Prompt:** "Establish a collaboration framework for a 5-site clinical trial"
Governance: PI leads the coordinating center, site PIs have autonomy over local implementation within protocol bounds. Steering committee meets monthly with PI having final authority on protocol decisions. Data: all data flow to coordinating center REDCap instance; sites receive their own data plus de-identified aggregate for local reporting. DUA executed between all institutions. Authorship: trial results paper uses contribution-based ICMJE criteria with steering committee as author group; secondary analyses follow a proposal process with rotating first authorship to junior investigators. Communication: weekly site coordinator calls, monthly PI calls, annual in-person meeting, Slack workspace for daily coordination. Publication: 3-year embargo on site-specific secondary analyses until main trial results are published. Failure planning: if a site falls below 50% of recruitment target for two consecutive quarters, remediation plan is implemented; if unresolved, site funding is reallocated.

## Advanced Techniques
- **Team science training** -- Invest in formal team science or Science of Team Science (SciTS) training for the collaboration, covering communication, conflict resolution, and collaborative decision-making skills
- **Collaboration health assessments** -- Conduct periodic anonymous surveys of team members to assess collaboration functioning, identify emerging tensions, and address problems before they escalate
- **Digital collaboration platforms** -- Use integrated platforms (OSF, GitHub, LabArchives) that combine version control, data management, and communication to create a single source of truth for the collaboration
- **Cross-institutional mentoring** -- Build mentoring relationships across sites where senior investigators mentor junior investigators from other institutions, strengthening both the science and the collaboration's social fabric

## Common Mistakes
- Informal agreements that rely on trust alone, which fail when personnel change or conflicts arise
- Assuming authorship norms are universal across disciplines, leading to mismatched expectations
- Neglecting to plan for team member turnover, leaving projects vulnerable when key personnel depart
- Skipping the collaboration agreement because "we all get along" -- current goodwill does not prevent future conflicts
- Failing to address power imbalances between senior and junior collaborators, leading to exploitation or disengagement
` },
];
