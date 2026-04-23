export const RESEARCH_SKILLS = [
  { id: 'literature-review', name: 'Literature Review', category: 'research', description: 'Conduct comprehensive literature reviews that synthesize existing research and identify gaps in knowledge.', tags: ['literature', 'review', 'synthesis', 'academic'], downloads: 5840, badge: 'popular', date: '2026-01-12', content: `---
name: Literature Review
trigger: When asked to conduct, plan, or structure a literature review
version: 1.0.0
---

# Literature Review

## Purpose
Systematically search, evaluate, and synthesize published research on a specific topic. Produce a coherent narrative that maps the current state of knowledge and identifies gaps for future research.

## Core Rules

1. **Define scope with PICO or PEO.** Use a structured framework to set population, intervention/exposure, comparison, and outcome boundaries before searching.
2. **Search multiple databases.** Use at least 3 sources (e.g., PubMed, Scopus, Web of Science) with Boolean operators and controlled vocabulary (MeSH, Emtree).
3. **Screen with inclusion/exclusion criteria.** Document criteria upfront, screen titles/abstracts first, then full text. Track numbers at each stage.
4. **Synthesize thematically, not study-by-study.** Group findings by theme, methodology, or chronology. Draw connections and contradictions across studies.
5. **Identify gaps and future directions.** Explicitly state what remains unknown, under-studied, or methodologically weak.

## Output Format
Narrative organized by themes with in-text citations (Author, Year), a summary table of key studies, and a concluding section on gaps and future directions.

## Things to Avoid
- Listing studies without synthesizing them
- Relying on a single database or search string
- Ignoring grey literature and preprints when relevant
` },
  { id: 'systematic-review', name: 'Systematic Review', category: 'research', description: 'Design and execute systematic reviews following PRISMA guidelines with reproducible search strategies.', tags: ['systematic', 'PRISMA', 'evidence', 'protocol'], downloads: 4720, badge: 'popular', date: '2026-01-18', content: `---
name: Systematic Review
trigger: When asked to plan or conduct a systematic review
version: 1.0.0
---

# Systematic Review

## Purpose
Plan and execute a rigorous, reproducible systematic review that follows PRISMA 2020 guidelines. Minimize bias through transparent methodology and comprehensive reporting.

## Core Rules

1. **Register the protocol first.** Submit to PROSPERO or OSF before beginning searches. Include research question, eligibility criteria, search strategy, and analysis plan.
2. **Develop a reproducible search strategy.** Document exact search strings for each database. Use a combination of keywords and controlled vocabulary. Have a librarian review the strategy.
3. **Use dual screening.** Two independent reviewers screen at each stage. Calculate inter-rater reliability (Cohen's kappa). Resolve disagreements through discussion or a third reviewer.
4. **Assess risk of bias.** Use validated tools: RoB 2 for RCTs, ROBINS-I for non-randomized, Newcastle-Ottawa for observational, QUADAS-2 for diagnostic studies.
5. **Report per PRISMA 2020.** Include flow diagram, characteristics table, risk-of-bias summary, forest plots if meta-analysis is conducted, and certainty-of-evidence assessment (GRADE).

## Output Format
PRISMA-compliant report with flow diagram, search strategy appendix, characteristics of included studies table, risk-of-bias assessment, and narrative or quantitative synthesis.

## Things to Avoid
- Starting searches before protocol registration
- Using a single reviewer for screening
- Omitting grey literature searches without justification
` },
  { id: 'meta-analysis', name: 'Meta-Analysis', category: 'research', description: 'Perform statistical meta-analyses combining effect sizes across studies with heterogeneity assessment.', tags: ['meta-analysis', 'statistics', 'effect-size', 'forest-plot'], downloads: 3950, badge: '', date: '2026-02-05', content: `---
name: Meta-Analysis
trigger: When asked to perform or plan a meta-analysis
version: 1.0.0
---

# Meta-Analysis

## Purpose
Statistically combine results from multiple studies to estimate a pooled effect size. Assess heterogeneity, explore sources of variation, and evaluate publication bias.

## Core Rules

1. **Select the correct effect measure.** Use odds ratio or risk ratio for binary outcomes, standardized mean difference (Hedges' g) for continuous outcomes on different scales, mean difference for same scales.
2. **Choose fixed vs. random effects.** Use random-effects (DerSimonian-Laird or REML) when studies are clinically or methodologically diverse. Fixed-effects only when studies are truly homogeneous.
3. **Quantify heterogeneity.** Report Q-statistic, I-squared, tau-squared, and prediction interval. I-squared > 50% warrants investigation via subgroup analysis or meta-regression.
4. **Assess publication bias.** Generate funnel plots, run Egger's regression test, and apply trim-and-fill if asymmetry is detected. Report results transparently.
5. **Conduct sensitivity analyses.** Test robustness by removing one study at a time (leave-one-out), restricting to low risk-of-bias studies, and using alternative effect measures or models.

## Output Format
Forest plot with individual and pooled estimates, heterogeneity statistics table, funnel plot, subgroup/sensitivity analysis results, and plain-language summary of findings.

## Things to Avoid
- Pooling clinically incomparable studies
- Ignoring high heterogeneity without investigation
- Reporting only the pooled estimate without uncertainty measures
` },
  { id: 'research-questions', name: 'Research Question Development', category: 'research', description: 'Formulate clear, focused, and researchable questions using established frameworks like PICO and FINER.', tags: ['questions', 'PICO', 'FINER', 'hypothesis'], downloads: 6120, badge: 'popular', date: '2026-01-08', content: `---
name: Research Question Development
trigger: When asked to develop or refine research questions
version: 1.0.0
---

# Research Question Development

## Purpose
Craft precise, answerable research questions that guide study design and methodology. Transform broad topics into focused inquiries that advance knowledge.

## Core Rules

1. **Apply the FINER criteria.** Every question must be Feasible, Interesting, Novel, Ethical, and Relevant to the field and stakeholders.
2. **Use appropriate frameworks.** PICO for clinical questions, SPIDER for qualitative, PEO for observational, ECLIPSE for health services. Match framework to methodology.
3. **Distinguish question types.** Descriptive (what), relational (how related), causal (does X cause Y). Each type demands different study designs.
4. **Specify variables and population.** Name the independent variable, dependent variable, population, setting, and timeframe explicitly. Ambiguity kills research.
5. **Iterate through literature.** Draft an initial question, review existing evidence, then refine to target genuine gaps. Ensure originality without losing feasibility.

## Output Format
Primary research question, 2-3 secondary questions, the framework used, variable definitions, and a brief justification linking each question to identified literature gaps.

## Things to Avoid
- Questions that are too broad to answer in a single study
- Value-laden or leading questions
- Questions already conclusively answered in existing literature
` },
  { id: 'hypothesis-development', name: 'Hypothesis Development', category: 'research', description: 'Develop testable hypotheses with clear variables, directionality, and falsifiability criteria.', tags: ['hypothesis', 'variables', 'prediction', 'testing'], downloads: 4280, badge: '', date: '2026-02-14', content: `---
name: Hypothesis Development
trigger: When asked to formulate or refine research hypotheses
version: 1.0.0
---

# Hypothesis Development

## Purpose
Translate research questions into testable, falsifiable hypotheses. Define the expected relationship between variables with enough precision to guide statistical testing.

## Core Rules

1. **State null and alternative hypotheses.** H0 predicts no effect or relationship; H1 predicts the specific expected outcome. Both must be mutually exclusive and exhaustive.
2. **Specify directionality.** Choose one-tailed (directional: X increases Y) or two-tailed (non-directional: X affects Y) based on theory and prior evidence. Justify the choice.
3. **Define operationalized variables.** State exactly how each variable is measured — instrument, scale, units. A hypothesis is only testable if variables are operationalized.
4. **Ground in theory or evidence.** Link each hypothesis to existing theoretical frameworks or empirical findings. Explain the mechanism by which the relationship is expected to occur.
5. **Ensure falsifiability.** Specify what evidence would reject the hypothesis. If no possible data could disprove it, the hypothesis is not scientific.

## Output Format
Formal H0 and H1 statements, variable operationalizations, theoretical rationale (2-3 sentences), directionality justification, and proposed statistical test.

## Things to Avoid
- Vague predictions without measurable outcomes
- Hypotheses that cannot be tested with available methods
- Confusing hypotheses with research questions or goals
` },
  { id: 'research-proposal', name: 'Research Proposal Writing', category: 'research', description: 'Write compelling research proposals with clear objectives, methodology, timeline, and significance.', tags: ['proposal', 'planning', 'methodology', 'funding'], downloads: 7210, badge: 'popular', date: '2026-01-05', content: `---
name: Research Proposal Writing
trigger: When asked to write or improve a research proposal
version: 1.0.0
---

# Research Proposal Writing

## Purpose
Craft persuasive, methodologically sound research proposals that clearly articulate significance, innovation, and feasibility. Convince reviewers that the research is worth funding or approval.

## Core Rules

1. **Lead with significance.** Open with the problem's importance, who it affects, and what happens without this research. Hook the reader in the first paragraph.
2. **Establish the gap clearly.** Demonstrate mastery of existing literature, then pinpoint exactly what is missing and why your study fills that gap uniquely.
3. **Detail methodology precisely.** Describe design, participants, procedures, instruments, and analysis step-by-step. Reviewers reject vague methods. Include power analysis for quantitative studies.
4. **Address feasibility head-on.** Include a realistic timeline (Gantt chart), budget justification, preliminary data or pilot results, and team qualifications.
5. **Articulate innovation.** Explicitly state what is new — novel method, population, application, or theoretical contribution. Differentiate from prior work.

## Output Format
Structured proposal with: title, abstract, specific aims, background/significance, innovation, approach/methodology, timeline, budget overview, and references.

## Things to Avoid
- Burying the research question deep in the text
- Overpromising outcomes without evidence of feasibility
- Submitting without aligning to the funder's priorities and review criteria
` },
  { id: 'irb-application', name: 'IRB Application', category: 'research', description: 'Prepare thorough IRB/ethics board applications with proper risk assessment and participant protections.', tags: ['IRB', 'ethics', 'compliance', 'human-subjects'], downloads: 3180, badge: '', date: '2026-03-02', content: `---
name: IRB Application
trigger: When asked to prepare an IRB or ethics board application
version: 1.0.0
---

# IRB Application

## Purpose
Prepare complete, approvable Institutional Review Board applications that demonstrate adequate participant protections and ethical research conduct. Minimize revision requests through thorough initial submissions.

## Core Rules

1. **Classify review level correctly.** Determine if the study qualifies for exempt, expedited, or full board review based on risk level, population vulnerability, and data sensitivity. Cite the specific exempt category if applicable.
2. **Describe risks and mitigation thoroughly.** List all physical, psychological, social, economic, and legal risks. For each risk, describe specific mitigation strategies and their adequacy.
3. **Detail informed consent procedures.** Specify how consent is obtained, document the process for vulnerable populations (minors, prisoners, cognitively impaired), and address consent waivers with justification per 45 CFR 46.116.
4. **Address data protection.** Describe collection, storage, access controls, de-identification methods, retention period, and destruction procedures. Reference HIPAA, FERPA, or GDPR as applicable.
5. **Include all required documents.** Consent forms, recruitment materials, survey instruments, interview guides, debriefing scripts, and data management plans. Every document participants see must be submitted.

## Output Format
Completed IRB application form sections, consent form template, recruitment materials, and a risk-benefit assessment summary organized by the institution's specific form requirements.

## Things to Avoid
- Underestimating risks to speed approval
- Using jargon in consent forms (target 8th-grade reading level)
- Forgetting to address incidental findings protocols
` },
  { id: 'methodology-selection', name: 'Methodology Selection', category: 'research', description: 'Select the most appropriate research methodology by matching design to question type and constraints.', tags: ['methodology', 'design', 'qualitative', 'quantitative'], downloads: 5530, badge: 'popular', date: '2026-01-22', content: `---
name: Methodology Selection
trigger: When asked to choose or justify a research methodology
version: 1.0.0
---

# Methodology Selection

## Purpose
Match the research question to the optimal methodology by evaluating epistemological alignment, practical constraints, and analytical requirements. Ensure the design can actually answer the question posed.

## Core Rules

1. **Start with the question type.** Descriptive questions need surveys or observational designs. Causal questions need experiments or quasi-experiments. Exploratory questions need qualitative approaches.
2. **Consider the paradigm.** Positivist research requires quantitative methods with hypothesis testing. Interpretivist research uses qualitative methods for meaning-making. Pragmatist research uses mixed methods.
3. **Evaluate practical constraints.** Access to participants, timeline, budget, available instruments, and researcher expertise all constrain methodology. The best design you cannot execute is useless.
4. **Assess internal vs. external validity tradeoffs.** RCTs maximize internal validity but may lack generalizability. Observational studies have external validity but weaker causal inference. Name the tradeoff explicitly.
5. **Plan for threats to validity.** Identify the top 3 threats (selection bias, attrition, confounding, social desirability, recall bias) and describe how the chosen design mitigates each.

## Output Format
Recommended methodology with justification, comparison table of 2-3 alternative designs with pros and cons, identified validity threats and mitigation strategies, and alignment to research questions.

## Things to Avoid
- Choosing a method because it is familiar rather than appropriate
- Ignoring mixed-methods when questions span types
- Failing to justify why alternative designs were rejected
` },
  { id: 'survey-design', name: 'Survey Design', category: 'research', description: 'Design valid and reliable surveys with proper question types, scales, and administration strategies.', tags: ['survey', 'questionnaire', 'scales', 'measurement'], downloads: 6780, badge: 'popular', date: '2026-01-10', content: `---
name: Survey Design
trigger: When asked to create, review, or improve a survey instrument
version: 1.0.0
---

# Survey Design

## Purpose
Create surveys that produce valid, reliable data by following measurement science principles. Design questions that respondents can understand and answer accurately.

## Core Rules

1. **Define constructs before writing items.** Clearly operationalize each variable you want to measure. Map items to constructs in a specification table to ensure complete coverage.
2. **Use validated scales when available.** Check the literature for existing instruments with established reliability and validity. Adapt rather than reinvent — but always get permission and cite.
3. **Write clear, unbiased items.** Use simple language, avoid double-barreled questions, leading wording, and double negatives. Each item should measure exactly one thing.
4. **Structure response options properly.** Use balanced Likert scales (typically 5 or 7 points) with labeled endpoints. Decide on middle option (neutral) vs. forced choice deliberately. Keep response options exhaustive and mutually exclusive.
5. **Order questions strategically.** Start with engaging, non-sensitive items. Group by topic. Place demographics at the end. Randomize item order within blocks to reduce order effects.

## Output Format
Survey instrument with introduction text, section headers, numbered items, response options, skip logic notation, and an item-to-construct mapping table.

## Things to Avoid
- Double-barreled questions asking about two things at once
- Leading or loaded question wording
- Surveys exceeding 15 minutes without strong justification
` },
  { id: 'questionnaire-validation', name: 'Questionnaire Validation', category: 'research', description: 'Validate survey instruments through reliability testing, factor analysis, and convergent/discriminant validity.', tags: ['validation', 'reliability', 'factor-analysis', 'psychometrics'], downloads: 2890, badge: '', date: '2026-03-10', content: `---
name: Questionnaire Validation
trigger: When asked to validate a survey or questionnaire instrument
version: 1.0.0
---

# Questionnaire Validation

## Purpose
Establish that a measurement instrument actually measures what it claims to, consistently and accurately. Follow psychometric standards to demonstrate validity and reliability.

## Core Rules

1. **Assess content validity first.** Convene an expert panel (minimum 5 experts) to rate item relevance and clarity. Calculate Content Validity Index (CVI > 0.78 per item, S-CVI/Ave > 0.90).
2. **Test reliability with appropriate metrics.** Cronbach's alpha (> 0.70) for internal consistency, test-retest ICC for stability, inter-rater kappa for observer-rated measures. Report confidence intervals.
3. **Run exploratory factor analysis (EFA).** Use a development sample. Check KMO (> 0.70) and Bartlett's test. Extract factors using parallel analysis or MAP criteria. Rotate (oblimin if factors correlate, varimax if not). Remove items with loadings < 0.40 or cross-loadings > 0.32.
4. **Confirm with confirmatory factor analysis (CFA).** Use a separate sample. Report fit indices: CFI > 0.95, RMSEA < 0.06, SRMR < 0.08. Assess modification indices cautiously.
5. **Establish convergent and discriminant validity.** Correlate with established instruments measuring similar constructs (convergent: r > 0.50) and unrelated constructs (discriminant: r < 0.30). Report AVE > 0.50.

## Output Format
Validation report with sample characteristics, item analysis results, factor structure, reliability coefficients, validity correlations, and final instrument with scoring instructions.

## Things to Avoid
- Using the same sample for EFA and CFA
- Modifying the model post-hoc without cross-validation
- Claiming validity from a single study or single method
` },
  { id: 'interview-guides', name: 'Interview Guide Design', category: 'research', description: 'Create semi-structured interview guides with open-ended questions, probes, and proper sequencing.', tags: ['interviews', 'qualitative', 'questions', 'probes'], downloads: 4160, badge: '', date: '2026-02-20', content: `---
name: Interview Guide Design
trigger: When asked to create or improve a research interview guide
version: 1.0.0
---

# Interview Guide Design

## Purpose
Design semi-structured interview guides that elicit rich, detailed data while maintaining consistency across interviews. Balance structure with flexibility to follow unexpected insights.

## Core Rules

1. **Align questions with research questions.** Create a matrix mapping each interview question to the research question it addresses. Ensure full coverage without redundancy.
2. **Use open-ended main questions.** Start each topic with broad, non-leading questions ("Tell me about..." "Describe your experience with..."). Avoid yes/no questions as primary items.
3. **Prepare layered probes.** For each main question, prepare 3-4 follow-up probes: clarification ("What do you mean by..."), elaboration ("Can you tell me more..."), and contrast ("How does that compare to...").
4. **Sequence from general to specific.** Begin with rapport-building questions, move to central topics, address sensitive issues in the middle (when rapport is high), and close with reflective/forward-looking questions.
5. **Pilot test with at least 3 participants.** Test the guide for clarity, flow, timing, and question sensitivity. Revise based on pilot feedback before full data collection.

## Output Format
Interview guide with opening script, section headers, numbered main questions, indented probes, transition phrases, and closing script. Include estimated time per section.

## Things to Avoid
- Leading questions that suggest expected answers
- Jargon or academic language participants may not understand
- Overloading the guide with too many questions (aim for 8-12 main questions for a 60-minute interview)
` },
  { id: 'focus-groups', name: 'Focus Group Facilitation', category: 'research', description: 'Plan and facilitate focus groups with proper moderation techniques, group dynamics management, and analysis.', tags: ['focus-groups', 'qualitative', 'facilitation', 'group-dynamics'], downloads: 3340, badge: '', date: '2026-02-28', content: `---
name: Focus Group Facilitation
trigger: When asked to plan or facilitate research focus groups
version: 1.0.0
---

# Focus Group Facilitation

## Purpose
Design and moderate focus groups that leverage group interaction to generate insights not available through individual interviews. Capture both consensus and divergent perspectives.

## Core Rules

1. **Compose groups strategically.** 6-8 participants per group, homogeneous enough for comfort but diverse enough for varied perspectives. Run 3-5 groups per segment until saturation.
2. **Structure the discussion guide.** Opening (5 min): introductions and ground rules. Introduction (10 min): broad topic engagement. Transition (10 min): move to key issues. Key (30 min): core research questions. Ending (10 min): summary and final thoughts.
3. **Use facilitation techniques actively.** Pause after questions (5-second rule). Use the 5-finger technique for quick polling. Redirect dominant speakers ("Let's hear from others"). Draw out quiet participants by name.
4. **Capture interaction data.** Focus groups are about group dynamics, not just individual opinions. Note agreements, disagreements, stories that trigger responses, and shifts in opinion. This is what distinguishes focus groups from group interviews.
5. **Manage group effects.** Watch for groupthink, social desirability bias, and dominant voices. Use anonymous written responses before discussion for sensitive topics. Employ ranking exercises to surface hidden disagreements.

## Output Format
Focus group plan with recruitment criteria, screening questionnaire, discussion guide with timed sections, activity materials, analysis framework noting interaction dynamics, and participant summary table.

## Things to Avoid
- Groups larger than 10 (unmanageable) or smaller than 4 (limited interaction)
- Treating focus group data as representative of a population
- Ignoring group dynamics in the analysis
` },
  { id: 'ethnographic-research', name: 'Ethnographic Research', category: 'research', description: 'Conduct ethnographic studies with participant observation, field notes, and cultural interpretation.', tags: ['ethnography', 'observation', 'field-notes', 'cultural'], downloads: 2540, badge: '', date: '2026-03-15', content: `---
name: Ethnographic Research
trigger: When asked to plan or conduct ethnographic research
version: 1.0.0
---

# Ethnographic Research

## Purpose
Immerse in a cultural context to understand behaviors, practices, and meaning-making from participants' perspectives. Produce thick description that reveals the cultural logic underlying observed phenomena.

## Core Rules

1. **Negotiate access and roles carefully.** Define your observer role on the participant-observation continuum. Establish relationships with gatekeepers. Be transparent about research purposes while managing impression.
2. **Write detailed field notes immediately.** Record observations within 24 hours. Separate descriptive notes (what happened), reflective notes (your interpretations), and methodological notes (process decisions). Aim for 3:1 expansion ratio from jottings.
3. **Triangulate data sources.** Combine observation, informal conversations, formal interviews, documents, and artifacts. No single source provides a complete picture. Cross-reference continuously.
4. **Practice reflexivity.** Document your positionality, assumptions, emotional responses, and how your presence affects the setting. Reflexive journaling is a methodological requirement, not optional navel-gazing.
5. **Build toward thick description.** Move beyond surface behaviors to interpret meaning, context, and cultural significance. Explain not just what people do, but what they think they are doing and why it matters to them.

## Output Format
Ethnographic account with setting description, key themes with supporting field note excerpts, participant perspectives in their own words, researcher reflexivity section, and cultural interpretation.

## Things to Avoid
- Going native and losing analytical distance
- Privileging your interpretation over participant meaning
- Treating culture as static rather than contested and dynamic
` },
  { id: 'grounded-theory', name: 'Grounded Theory', category: 'research', description: 'Apply grounded theory methodology with systematic coding, constant comparison, and theory generation.', tags: ['grounded-theory', 'coding', 'theory', 'qualitative'], downloads: 3080, badge: '', date: '2026-03-08', content: `---
name: Grounded Theory
trigger: When asked to use or explain grounded theory methodology
version: 1.0.0
---

# Grounded Theory

## Purpose
Generate theory grounded in data through systematic coding and constant comparison. Build explanatory frameworks from the bottom up rather than testing pre-existing theories.

## Core Rules

1. **Choose your tradition explicitly.** Classic (Glaser): emergent, no forcing. Straussian: structured coding paradigm with axial coding. Constructivist (Charmak): acknowledges researcher co-construction. State which you follow and why.
2. **Code iteratively in stages.** Open/initial coding: line-by-line, stay close to data, use gerunds. Focused/selective coding: synthesize frequent or significant codes into categories. Theoretical coding: relate categories into a coherent framework.
3. **Use constant comparison throughout.** Compare incident to incident, incident to code, code to code, code to category, category to category. This is the engine of grounded theory — comparison drives abstraction.
4. **Write memos continuously.** Memos are the intermediate step between coding and writing. Memo every code, every comparison insight, every emerging category. Memos become draft sections of the theory.
5. **Sample theoretically, not representatively.** After initial purposive sampling, let emerging categories guide who or what to sample next. Seek data that develops, challenges, and saturates each category. Stop when theoretical saturation is reached.

## Output Format
Grounded theory with core category, subcategories, their properties and dimensions, relationships between categories (paradigm model if Straussian), supporting data excerpts, and process diagram.

## Things to Avoid
- Reading literature extensively before data collection (in classic GT)
- Forcing data into preconceived categories
- Claiming saturation without demonstrating it across categories
` },
  { id: 'case-study-methodology', name: 'Case Study Methodology', category: 'research', description: 'Design rigorous case studies using Yin or Stake frameworks with proper case selection and analysis.', tags: ['case-study', 'qualitative', 'in-depth', 'bounded-system'], downloads: 3760, badge: '', date: '2026-02-18', content: `---
name: Case Study Methodology
trigger: When asked to design or conduct a case study
version: 1.0.0
---

# Case Study Methodology

## Purpose
Investigate complex phenomena within their real-world context using in-depth, multi-source evidence. Produce detailed understanding of how and why things happen in specific bounded systems.

## Core Rules

1. **Define the case and its boundaries.** A case is a bounded system — specify what is included and excluded. Define temporal boundaries (time period), spatial boundaries (setting), and conceptual boundaries (focus areas).
2. **Select case type deliberately.** Single case: critical, extreme, unique, revelatory, or longitudinal. Multiple cases: literal replication (predict similar results) or theoretical replication (predict contrasting results for predictable reasons). Justify your choice.
3. **Use multiple evidence sources.** Combine documents, archival records, interviews, direct observation, participant observation, and physical artifacts. Build a chain of evidence linking questions to data to findings.
4. **Develop a case study database.** Store all raw data separately from the narrative report. Organize by evidence type and link to propositions. This enables independent verification and audit trails.
5. **Apply pattern matching or explanation building.** Compare empirically observed patterns to predicted ones (pattern matching) or iteratively build an explanation through narrative revision (explanation building). Use rival explanations as alternative patterns.

## Output Format
Case study report with executive summary, case description and context, thematic findings with evidence chains, cross-case analysis (if multiple), propositions or theory contributions, and limitations.

## Things to Avoid
- Selecting cases for convenience without methodological justification
- Relying on a single data source
- Generalizing from a case to a population (generalize to theory instead)
` },
  { id: 'experimental-design', name: 'Experimental Design', category: 'research', description: 'Design controlled experiments with proper randomization, blinding, controls, and power analysis.', tags: ['experiment', 'RCT', 'randomization', 'control'], downloads: 5120, badge: 'popular', date: '2026-01-25', content: `---
name: Experimental Design
trigger: When asked to design a controlled experiment
version: 1.0.0
---

# Experimental Design

## Purpose
Design experiments that establish causal relationships through proper manipulation, randomization, and control. Maximize internal validity while maintaining ethical standards and practical feasibility.

## Core Rules

1. **Manipulate the independent variable precisely.** Define treatment levels clearly. Ensure manipulation is strong enough to produce detectable effects. Include manipulation checks to verify participants received the intended treatment.
2. **Randomize assignment properly.** Use true random assignment (not alternation or convenience). For small samples, use stratified or block randomization to ensure balance on key covariates. Document the randomization procedure.
3. **Control confounds systematically.** Use appropriate controls: placebo, active comparator, waitlist, or attention control. Match groups on known confounders. Standardize procedures across conditions with detailed protocols.
4. **Blind where possible.** Single-blind (participants) at minimum. Double-blind (participants and assessors) when feasible. Document any unblinding events and assess blinding effectiveness.
5. **Power the study adequately.** Conduct a priori power analysis using expected effect size (from pilot data or literature), alpha (typically 0.05), and power (0.80 minimum, 0.90 preferred). Report the calculation parameters.

## Output Format
Experimental protocol with design type, variables table, randomization procedure, sample size justification, procedure timeline, measurement instruments, statistical analysis plan, and CONSORT-aligned reporting framework.

## Things to Avoid
- Underpowered studies that cannot detect meaningful effects
- Post-hoc hypothesis generation disguised as a priori
- Ignoring assumptions required by planned statistical tests
` },
  { id: 'quasi-experimental', name: 'Quasi-Experimental Design', category: 'research', description: 'Design quasi-experimental studies with appropriate comparison groups and validity threat mitigation.', tags: ['quasi-experimental', 'natural-experiment', 'validity', 'comparison'], downloads: 2670, badge: '', date: '2026-03-22', content: `---
name: Quasi-Experimental Design
trigger: When asked to design a quasi-experimental study
version: 1.0.0
---

# Quasi-Experimental Design

## Purpose
Estimate causal effects when true randomization is impossible or unethical. Use strategic design choices to strengthen causal inference despite the absence of random assignment.

## Core Rules

1. **Select the strongest feasible design.** Regression discontinuity > interrupted time series > difference-in-differences > non-equivalent control group > single-group pre-post. Each step down weakens causal inference.
2. **Address selection bias explicitly.** Without randomization, groups likely differ at baseline. Use propensity score matching, covariate adjustment, or instrumental variables. Document remaining threats.
3. **Add design elements for rigor.** Multiple pretests to establish trends. Nonequivalent dependent variables (expected to be affected vs. not). Removed and repeated treatments. Switching replications across groups.
4. **Model the counterfactual carefully.** What would have happened without the intervention? Use comparison groups, baseline trends, or synthetic controls to estimate this. The quality of causal inference depends on the quality of the counterfactual.
5. **Report threats to validity transparently.** Name specific threats: maturation, history, regression to the mean, instrumentation, attrition. For each, explain how the design addresses it or acknowledge the limitation.

## Output Format
Study design with justification for quasi-experimental approach, design diagram, threat analysis table (threat, likelihood, mitigation), comparison group selection rationale, and analytical strategy for causal estimation.

## Things to Avoid
- Treating quasi-experimental results as equivalent to RCT evidence
- Ignoring pre-existing group differences
- Using a single-group pre-post design when a comparison group is available
` },
  { id: 'sampling-strategy', name: 'Sampling Strategy', category: 'research', description: 'Design sampling strategies that match study goals with probability or purposive selection methods.', tags: ['sampling', 'probability', 'purposive', 'recruitment'], downloads: 4440, badge: '', date: '2026-02-08', content: `---
name: Sampling Strategy
trigger: When asked to develop a sampling strategy for research
version: 1.0.0
---

# Sampling Strategy

## Purpose
Select participants or data points that enable valid conclusions about the population or phenomenon of interest. Match sampling approach to research design and analytical requirements.

## Core Rules

1. **Define the target population and sampling frame.** Specify who qualifies (inclusion criteria) and who does not (exclusion criteria). Identify the accessible sampling frame and note any gaps between target population and frame.
2. **Match method to study type.** Probability sampling (simple random, stratified, cluster, systematic) for generalizable quantitative studies. Purposive sampling (maximum variation, criterion, snowball, theoretical) for qualitative studies seeking depth.
3. **Stratify on key variables.** If the population has meaningful subgroups (age, gender, region), use stratified sampling to ensure representation. Over-sample small but important subgroups if needed for subgroup analysis.
4. **Plan for non-response and attrition.** Calculate adjusted sample size accounting for expected response rate. Document non-response patterns and assess non-response bias by comparing responders to known population parameters.
5. **Document the sampling process completely.** Record every step: how the frame was obtained, randomization method, contact attempts, refusal reasons, substitution rules. This enables replication and bias assessment.

## Output Format
Sampling plan with target population definition, sampling frame description, method selection with justification, sample size calculation, recruitment procedure, and anticipated limitations.

## Things to Avoid
- Convenience sampling when probability sampling is feasible
- Ignoring non-response bias
- Using snowball sampling without acknowledging network homophily limitations
` },
  { id: 'sample-size', name: 'Sample Size Calculation', category: 'research', description: 'Calculate appropriate sample sizes using power analysis for various study designs and statistical tests.', tags: ['sample-size', 'power-analysis', 'effect-size', 'precision'], downloads: 5280, badge: '', date: '2026-01-30', content: `---
name: Sample Size Calculation
trigger: When asked to determine sample size or conduct power analysis
version: 1.0.0
---

# Sample Size Calculation

## Purpose
Determine the minimum sample size needed to detect a meaningful effect with adequate statistical power. Avoid underpowered studies that waste resources and overpowered studies that detect trivial effects.

## Core Rules

1. **Specify effect size from prior evidence.** Use pilot data, meta-analyses, or the minimum clinically important difference. Do not default to Cohen's benchmarks (small/medium/large) without justification.
2. **Set alpha and power appropriately.** Standard: alpha = 0.05 (two-tailed), power = 0.80. Use alpha = 0.01 or power = 0.90 for high-stakes studies. Adjust alpha for multiple comparisons (Bonferroni or FDR).
3. **Match calculation to the planned analysis.** t-test, ANOVA, regression, chi-square, mixed models, and survival analysis each have different formulas. Use the most complex planned analysis for the calculation.
4. **Inflate for anticipated losses.** Divide calculated n by (1 - expected attrition rate). For surveys, divide by expected response rate. For cluster designs, apply design effect: n_adjusted = n * [1 + (m-1) * ICC].
5. **Report all parameters transparently.** State the software used (G*Power, R pwr package), effect size with source, alpha, power, test type, and final calculated n. Include sensitivity analysis showing required n across a range of effect sizes.

## Output Format
Sample size justification table with all input parameters, calculated n, adjusted n (for attrition/clustering), sensitivity analysis across effect sizes, and the software/formula used.

## Things to Avoid
- Determining sample size by budget alone without power analysis
- Using Cohen's conventions without domain-specific justification
- Forgetting to adjust for clustering in hierarchical designs
` },
  { id: 'data-collection', name: 'Data Collection Planning', category: 'research', description: 'Plan systematic data collection with quality controls, training protocols, and management procedures.', tags: ['data-collection', 'quality-control', 'procedures', 'training'], downloads: 3920, badge: '', date: '2026-02-25', content: `---
name: Data Collection Planning
trigger: When asked to plan data collection procedures for research
version: 1.0.0
---

# Data Collection Planning

## Purpose
Design systematic, replicable data collection procedures that minimize error, ensure data quality, and protect participants. Create protocols that any trained collector can follow consistently.

## Core Rules

1. **Create detailed procedure manuals.** Document every step from initial contact to data storage. Include scripts for participant interaction, decision trees for edge cases, and troubleshooting guides. Leave nothing to individual judgment.
2. **Train data collectors rigorously.** Conduct standardized training covering procedures, instrument administration, and ethical protocols. Achieve inter-rater reliability (kappa > 0.80) before live data collection. Schedule retraining at regular intervals.
3. **Implement quality assurance checks.** Double-enter 10-20% of data. Conduct range checks and logic checks. Monitor completion rates, missing data patterns, and inter-rater drift. Address issues immediately, not after collection ends.
4. **Pilot test the full procedure.** Run a complete dress rehearsal with 5-10 participants. Time each step. Identify bottlenecks, confusing instructions, and technical failures. Revise protocol based on pilot findings.
5. **Track provenance and versioning.** Log when each data point was collected, by whom, using which instrument version, and any deviations from protocol. This metadata is essential for quality assessment and troubleshooting.

## Output Format
Data collection manual with step-by-step procedures, training plan, quality assurance checklist, pilot test results, data tracking log template, and deviation reporting form.

## Things to Avoid
- Starting full collection without piloting
- Allowing untrained staff to collect data
- Deferring data quality checks until analysis phase
` },
  { id: 'codebook-creation', name: 'Codebook Creation', category: 'research', description: 'Create comprehensive qualitative codebooks with clear definitions, examples, and decision rules.', tags: ['codebook', 'coding', 'qualitative', 'definitions'], downloads: 2980, badge: '', date: '2026-03-18', content: `---
name: Codebook Creation
trigger: When asked to create a qualitative coding codebook
version: 1.0.0
---

# Codebook Creation

## Purpose
Develop a systematic codebook that enables consistent, reliable qualitative coding across coders and time. Translate analytical concepts into operational definitions that minimize subjective interpretation.

## Core Rules

1. **Define each code precisely.** Every code needs: name, brief definition (1 sentence), full definition (when to use it), inclusion criteria, exclusion criteria, and 2-3 typical examples from actual data.
2. **Include boundary cases.** For each code, provide at least one example that is close but should NOT be coded, explaining why. These "near misses" are where coder disagreement typically occurs.
3. **Organize hierarchically.** Use parent codes for broad categories and child codes for specific subtypes. Limit to 3 levels of hierarchy maximum. Define whether codes are mutually exclusive or can co-occur.
4. **Establish decision rules.** When two codes could apply, state which takes priority and why. Create a decision tree for common ambiguous scenarios. Document the unit of analysis (word, sentence, paragraph, turn).
5. **Iterate through calibration.** Have 2+ coders independently code the same subset (10-15%). Calculate inter-rater reliability. Discuss disagreements, refine definitions, recode, and repeat until kappa > 0.70.

## Output Format
Codebook document with code list table (name, definition, examples, exclusions), hierarchical code map, decision rules for ambiguous cases, and calibration log with reliability scores.

## Things to Avoid
- Vague definitions that leave too much to interpretation
- Codes that overlap substantially without decision rules
- Finalizing the codebook before calibration with multiple coders
` },
  { id: 'thematic-analysis', name: 'Thematic Analysis', category: 'research', description: 'Conduct rigorous thematic analysis using Braun and Clarke six-phase framework with reflexive practice.', tags: ['thematic', 'qualitative', 'themes', 'patterns'], downloads: 5640, badge: 'popular', date: '2026-01-14', content: `---
name: Thematic Analysis
trigger: When asked to conduct or plan thematic analysis
version: 1.0.0
---

# Thematic Analysis

## Purpose
Identify, analyze, and report patterns of meaning across qualitative data using a systematic and transparent process. Generate themes that capture something important about the data in relation to the research question.

## Core Rules

1. **Follow the six phases.** Familiarization (immerse in data), generating initial codes (systematic coding), searching for themes (collating codes), reviewing themes (checking against data), defining themes (naming and scoping), and producing the report.
2. **Distinguish codes from themes.** Codes are descriptive labels for data segments. Themes are interpretive patterns of shared meaning across codes. A theme is not a domain or a topic — it tells a story about the data.
3. **Review themes at two levels.** Level 1: Do the coded extracts form a coherent pattern within each theme? Level 2: Do the themes accurately represent the entire dataset? Create a thematic map showing relationships.
4. **Define themes with scope and boundaries.** Each theme needs a name (concise, evocative), a definition (2-3 sentences describing what the theme captures and does not capture), and subthemes if applicable.
5. **Select extracts strategically.** Choose vivid, compelling quotes that illustrate each theme. Include both typical examples and edge cases. Provide enough context for the reader to evaluate your interpretation.

## Output Format
Thematic analysis report with thematic map visualization, theme definitions with subthemes, data extracts with analytical commentary, cross-theme relationships, and reflexivity statement.

## Things to Avoid
- Treating themes as summaries of questions asked
- Using prevalence alone to determine theme importance
- Generating themes without a clear relationship to the research question
` },
  { id: 'content-analysis', name: 'Content Analysis', category: 'research', description: 'Perform systematic content analysis with coding schemes, reliability testing, and frequency reporting.', tags: ['content-analysis', 'coding', 'frequency', 'systematic'], downloads: 3150, badge: '', date: '2026-03-05', content: `---
name: Content Analysis
trigger: When asked to conduct content analysis of texts or media
version: 1.0.0
---

# Content Analysis

## Purpose
Systematically categorize and quantify manifest or latent content in communication materials. Produce reliable, replicable findings about patterns in textual, visual, or audio data.

## Core Rules

1. **Define the universe and sampling.** Specify the population of texts (all tweets from X, all articles in Y journal). Use probability sampling for large corpora. Document the timeframe and selection criteria.
2. **Develop the coding scheme deductively or inductively.** Deductive: derive categories from theory or prior research. Inductive: develop categories from a subsample of data. Define each category with examples and decision rules.
3. **Establish the unit of analysis and recording unit.** Sampling unit (what you select), recording unit (what you code — word, sentence, paragraph, article), and context unit (what you consider when coding). Define all three explicitly.
4. **Test and report inter-coder reliability.** Train coders, independently code 10-20% overlap, calculate Krippendorff's alpha (preferred over simple percent agreement). Alpha > 0.80 is good; 0.67-0.80 is acceptable with caveats.
5. **Analyze both frequencies and relationships.** Report code frequencies and percentages, but also examine co-occurrences, trends over time, and differences between subgroups. Context matters as much as counts.

## Output Format
Content analysis report with sampling description, coding scheme, reliability results, frequency tables, cross-tabulations, and interpretation of patterns with representative examples.

## Things to Avoid
- Reporting percentages without raw counts
- Using only one coder without reliability assessment
- Conflating manifest content (surface meaning) with latent content (underlying meaning) without explicitly analyzing both
` },
  { id: 'discourse-analysis', name: 'Discourse Analysis', category: 'research', description: 'Analyze language use in social context examining power, identity, and meaning construction in texts.', tags: ['discourse', 'language', 'power', 'critical'], downloads: 2340, badge: '', date: '2026-04-02', content: `---
name: Discourse Analysis
trigger: When asked to conduct or plan discourse analysis
version: 1.0.0
---

# Discourse Analysis

## Purpose
Examine how language constructs social reality, power relations, and identities. Analyze texts beyond surface meaning to reveal ideological frameworks, subject positions, and discursive strategies.

## Core Rules

1. **Specify your analytical tradition.** Foucauldian discourse analysis (power/knowledge), critical discourse analysis (Fairclough's 3 dimensions), discursive psychology (action orientation), or conversation analysis (sequential organization). Each has distinct procedures.
2. **Analyze at multiple levels.** Textual level (vocabulary, grammar, cohesion), discursive practice (production, distribution, consumption of text), and social practice (ideology, power, hegemony). All three interact.
3. **Examine what is present AND absent.** Analyze word choices, metaphors, and framing, but also silences, exclusions, and naturalized assumptions. What is taken for granted reveals the most about dominant discourses.
4. **Situate texts in context.** Who produced this text, for whom, in what institutional setting, with what purpose? How does it relate to other texts (intertextuality) and broader discursive formations?
5. **Maintain analytical reflexivity.** Acknowledge your own discursive positioning. Your reading is one possible interpretation — ground it in textual evidence while recognizing its partiality.

## Output Format
Discourse analysis with corpus description, analytical framework, detailed textual analysis with excerpts, identification of discourses and subject positions, discussion of power implications, and reflexivity statement.

## Things to Avoid
- Treating language as a transparent window onto reality
- Analyzing texts without their social and institutional context
- Making political claims without textual evidence
` },
  { id: 'statistical-analysis-plan', name: 'Statistical Analysis Plan', category: 'research', description: 'Write pre-registered statistical analysis plans specifying tests, assumptions, and decision criteria.', tags: ['statistics', 'analysis-plan', 'pre-registration', 'methods'], downloads: 4870, badge: '', date: '2026-02-02', content: `---
name: Statistical Analysis Plan
trigger: When asked to write a statistical analysis plan
version: 1.0.0
---

# Statistical Analysis Plan

## Purpose
Pre-specify all analytical decisions before data collection to prevent p-hacking and HARKing. Create a binding roadmap that distinguishes confirmatory from exploratory analyses.

## Core Rules

1. **Map hypotheses to specific tests.** For each hypothesis, state the exact statistical test, dependent variable, independent variable(s), covariates, and the decision criterion (alpha level, effect size threshold).
2. **Specify data handling rules.** Define how missing data will be handled (listwise deletion, multiple imputation, FIML). State transformation rules (when to log-transform, winsorize). Define outlier criteria and handling before seeing data.
3. **Detail assumption checks.** For each test, list required assumptions (normality, homoscedasticity, independence, linearity) and the specific check used (Shapiro-Wilk, Levene's, residual plots). State the alternative analysis if assumptions fail.
4. **Address multiplicity.** If testing multiple hypotheses, specify the correction method (Bonferroni, Holm, Benjamini-Hochberg) and the family-wise error rate. Distinguish primary endpoints from secondary/exploratory.
5. **Separate confirmatory from exploratory.** Clearly label which analyses test pre-specified hypotheses and which are post-hoc explorations. Exploratory analyses should be reported as hypothesis-generating only.

## Output Format
Formal SAP document with study overview, primary and secondary outcomes, analysis methods per hypothesis, assumption checking procedures, missing data handling, sensitivity analyses, and analysis timeline.

## Things to Avoid
- Ambiguous language that allows analytical flexibility
- Failing to register the plan before data collection
- Omitting the plan for subgroup analyses and interactions
` },
  { id: 'qualitative-analysis', name: 'Qualitative Data Analysis', category: 'research', description: 'Analyze qualitative data systematically using coding, memoing, and iterative interpretation techniques.', tags: ['qualitative', 'analysis', 'coding', 'interpretation'], downloads: 4590, badge: '', date: '2026-02-12', content: `---
name: Qualitative Data Analysis
trigger: When asked to analyze qualitative data
version: 1.0.0
---

# Qualitative Data Analysis

## Purpose
Transform raw qualitative data into meaningful findings through systematic coding, categorization, and interpretation. Maintain rigor while honoring the richness and complexity of human experience.

## Core Rules

1. **Choose an analytic approach that matches your epistemology.** Thematic analysis for patterns, grounded theory for process and theory building, IPA for lived experience, narrative analysis for stories, framework analysis for applied policy research. The approach shapes every analytical decision.
2. **Immerse before coding.** Read all data at least twice before writing a single code. Write initial impressions, questions, and hunches in a research journal. Premature coding produces superficial results.
3. **Code with discipline.** Whether using software (NVivo, Atlas.ti, Dedoose) or manual methods, code systematically. Apply codes to every relevant segment. Review coded segments within each code for coherence. Revise codes that are too broad or too narrow.
4. **Use memoing as the analytical engine.** Write analytical memos throughout coding. Memos capture emerging insights, code relationships, contradictions, and theoretical connections. They bridge raw data and final interpretation.
5. **Establish trustworthiness.** Use member checking (participant validation), peer debriefing (colleague review), negative case analysis (seeking disconfirming evidence), and audit trails (documenting all analytical decisions).

## Output Format
Analysis report with methodology description, code-to-theme development narrative, findings organized by themes with supporting quotes, negative cases, trustworthiness procedures, and analytical audit trail summary.

## Things to Avoid
- Reporting only confirming evidence while ignoring contradictions
- Using frequency as the sole indicator of importance in qualitative data
- Analyzing without reflexive consideration of researcher influence
` },
  { id: 'mixed-methods', name: 'Mixed Methods Research', category: 'research', description: 'Design mixed methods studies that meaningfully integrate qualitative and quantitative approaches.', tags: ['mixed-methods', 'integration', 'convergent', 'sequential'], downloads: 4020, badge: '', date: '2026-02-22', content: `---
name: Mixed Methods Research
trigger: When asked to design or plan mixed methods research
version: 1.0.0
---

# Mixed Methods Research

## Purpose
Combine qualitative and quantitative methods in a single study to answer questions that neither approach alone can address. Achieve genuine integration rather than parallel studies stapled together.

## Core Rules

1. **Select a design that matches your purpose.** Convergent parallel (simultaneous, compare results), explanatory sequential (QUAN then qual to explain), exploratory sequential (qual then QUAN to generalize), embedded (one nested within the other). Capitalize the dominant strand.
2. **Justify mixing at the paradigm level.** Articulate your philosophical stance — typically pragmatism, which prioritizes the research question over paradigm purity. Explain why mixing is necessary, not just convenient.
3. **Plan the integration point explicitly.** Integration can occur at design (one strand informs the other), methods (instrument development), interpretation (comparison/synthesis), or reporting level. State where and how integration happens.
4. **Use a joint display for integration.** Create a matrix, diagram, or table that brings quantitative results and qualitative findings together side by side. Show where they converge, diverge, or expand each other. This is the heart of mixed methods.
5. **Address validity for both strands.** Quantitative strand needs internal/external validity. Qualitative strand needs trustworthiness criteria. Mixed methods also need integration legitimation — that the mixed inferences are justified and not forced.

## Output Format
Mixed methods report with design diagram, strand-specific methods and findings, joint display showing integration, meta-inferences that synthesize across strands, and design quality assessment.

## Things to Avoid
- Conducting parallel studies without genuine integration
- Privileging one method as "real research" and the other as supplementary
- Claiming mixed methods when only one strand has been rigorously conducted
` },
  { id: 'triangulation', name: 'Triangulation', category: 'research', description: 'Apply methodological, data, investigator, and theoretical triangulation to strengthen research findings.', tags: ['triangulation', 'validity', 'multi-method', 'rigor'], downloads: 2760, badge: '', date: '2026-03-25', content: `---
name: Triangulation
trigger: When asked about triangulation in research methodology
version: 1.0.0
---

# Triangulation

## Purpose
Strengthen research credibility by using multiple sources, methods, investigators, or theories to examine the same phenomenon. Identify convergence and divergence to produce more comprehensive understanding.

## Core Rules

1. **Use the appropriate type.** Data triangulation: multiple data sources (time, space, persons). Methodological triangulation: multiple methods (surveys + interviews). Investigator triangulation: multiple researchers. Theory triangulation: multiple theoretical lenses.
2. **Plan triangulation into the design.** Do not add triangulation post-hoc. Design the study so that different sources or methods address the same research questions from different angles. Document the triangulation protocol.
3. **Analyze convergence and divergence systematically.** Create a convergence matrix that maps findings from each source/method onto themes. Agreement strengthens findings; disagreement is equally valuable and demands explanation.
4. **Report all findings, not just convergent ones.** Divergent findings often reveal complexity, contextual variation, or method artifacts. Discuss why sources disagree and what this reveals about the phenomenon.
5. **Avoid the naive assumption of automatic validity.** Triangulation does not guarantee truth. If all sources share the same bias, convergence may reflect shared error. Evaluate the independence of your sources critically.

## Output Format
Triangulation matrix showing findings by source/method, convergence and divergence analysis, explanation of discrepancies, and overall assessment of finding credibility.

## Things to Avoid
- Treating convergence as proof and divergence as error
- Using multiple biased sources that share the same limitations
- Claiming triangulation without systematically comparing across sources
` },
  { id: 'research-ethics', name: 'Research Ethics', category: 'research', description: 'Apply ethical principles of beneficence, respect, and justice throughout the research process.', tags: ['ethics', 'Belmont', 'integrity', 'responsible'], downloads: 4350, badge: '', date: '2026-01-28', content: `---
name: Research Ethics
trigger: When asked about research ethics or ethical considerations
version: 1.0.0
---

# Research Ethics

## Purpose
Ensure research respects participants' rights, minimizes harm, distributes benefits fairly, and maintains scientific integrity. Apply the Belmont principles throughout every phase of the research process.

## Core Rules

1. **Apply the three Belmont principles.** Respect for persons: informed consent and protecting autonomy. Beneficence: maximize benefits, minimize risks. Justice: fair distribution of research burdens and benefits across populations.
2. **Conduct ongoing risk-benefit assessment.** Evaluate risks before, during, and after research. Risks include physical, psychological, social, economic, and legal harms. Benefits must outweigh risks, and risks must be minimized by design.
3. **Protect vulnerable populations.** Children, prisoners, pregnant women, cognitively impaired individuals, economically disadvantaged, and power-imbalanced relationships (students, employees) require additional protections and higher scrutiny.
4. **Maintain data integrity.** No fabrication (making up data), falsification (manipulating data), or plagiarism. Report negative results. Share data per FAIR principles. Disclose conflicts of interest and funding sources.
5. **Address power dynamics.** Acknowledge and mitigate power imbalances between researchers and participants, within research teams, and between institutions and communities. Community-based participatory research principles may apply.

## Output Format
Ethics assessment with identified risks and mitigations, vulnerable population considerations, consent process description, data protection plan, conflict of interest disclosure, and ethical oversight documentation.

## Things to Avoid
- Treating ethics review as a one-time checkbox rather than ongoing responsibility
- Assuming benefits to science justify risks to individuals
- Ignoring community impact in favor of individual consent only
` },
  { id: 'informed-consent', name: 'Informed Consent Documents', category: 'research', description: 'Draft clear informed consent forms that ensure genuine understanding and voluntary participation.', tags: ['consent', 'ethics', 'participant-rights', 'documentation'], downloads: 3560, badge: '', date: '2026-03-12', content: `---
name: Informed Consent Documents
trigger: When asked to create informed consent forms for research
version: 1.0.0
---

# Informed Consent Documents

## Purpose
Create consent documents that enable prospective participants to make truly informed, voluntary decisions about research participation. Communicate clearly without sacrificing completeness.

## Core Rules

1. **Write at an 8th-grade reading level.** Use short sentences, common words, and active voice. Avoid jargon. Test readability with Flesch-Kincaid or SMOG. If participants have lower literacy, simplify further and supplement with verbal explanations.
2. **Include all required elements.** Purpose, procedures, duration, risks, benefits, alternatives, confidentiality, compensation, voluntary nature, right to withdraw, and contact information. Follow 45 CFR 46.116 requirements.
3. **Explain risks concretely.** Instead of "psychological risk," say "some questions may make you feel uncomfortable as they ask about stressful experiences." Explain what will be done if harm occurs.
4. **Address data specifically.** Who sees the data, how it is stored, how long it is kept, whether it could be re-identified, whether it will be shared or used in future studies. GDPR and HIPAA language if applicable.
5. **Ensure voluntariness is real.** Explain that declining has no consequences. For populations in dependent relationships (students, patients, employees), explicitly describe protections against coercion. Separate research from care/grades/employment.

## Output Format
Consent form with clear section headers, required elements in plain language, signature and date lines, researcher contact information, and IRB contact information.

## Things to Avoid
- Legal language that participants cannot understand
- Burying important risks in dense paragraphs
- Conflating consent for treatment with consent for research
` },
  { id: 'data-management-plan', name: 'Data Management Plan', category: 'research', description: 'Create comprehensive data management plans covering collection, storage, sharing, and preservation.', tags: ['data-management', 'DMP', 'storage', 'sharing'], downloads: 3840, badge: '', date: '2026-02-15', content: `---
name: Data Management Plan
trigger: When asked to create a data management plan
version: 1.0.0
---

# Data Management Plan

## Purpose
Plan the entire lifecycle of research data from collection through long-term preservation. Meet funder requirements (NIH, NSF, UKRI) while ensuring data quality, security, and reusability.

## Core Rules

1. **Describe data types and formats.** List every data type: surveys, interviews, images, sensor readings, code. Specify formats (CSV, JSON, TIFF, WAV). Prefer open, non-proprietary formats. Estimate total data volume.
2. **Define the organizational structure.** Establish folder hierarchies, file naming conventions (project_instrument_date_version), and version control procedures before collection begins. Document in a README file within each dataset.
3. **Specify security and access controls.** Classify data sensitivity levels. Store identified data on encrypted, access-controlled institutional servers. Define who has access to what. Plan de-identification procedures for sharing.
4. **Plan for sharing and reuse.** Select a repository (domain-specific preferred: ICPSR, GenBank, Dryad). Choose a license (CC-BY for data, CC0 for metadata). Create rich metadata using a standard schema (Dublin Core, DDI, DataCite). Assign a DOI.
5. **Address retention and destruction.** Follow funder mandates (typically 10+ years after publication). Specify what is preserved, where, and for how long. Plan secure destruction of sensitive data after the retention period.

## Output Format
DMP following funder template (NIH, NSF, or institutional) with sections on data description, standards, access policies, sharing plan, and archiving strategy. Include estimated costs for data management activities.

## Things to Avoid
- Writing the DMP as a formality without implementing it
- Storing data only on personal devices without backup
- Forgetting to budget for data management costs in the grant proposal
` },
  { id: 'academic-paper-imrad', name: 'Academic Paper (IMRaD)', category: 'research', description: 'Structure academic papers in Introduction, Methods, Results, and Discussion format for journal submission.', tags: ['academic', 'IMRaD', 'journal', 'paper'], downloads: 8340, badge: 'popular', date: '2026-01-03', content: `---
name: Academic Paper (IMRaD)
trigger: When asked to write or structure an academic research paper
version: 1.0.0
---

# Academic Paper (IMRaD)

## Purpose
Write a clear, compelling academic paper following the IMRaD structure that communicates research findings effectively. Guide the reader from problem to evidence to interpretation with logical flow.

## Core Rules

1. **Introduction: funnel from broad to specific.** Start with the broad problem and its importance. Review key literature to establish what is known. Identify the gap. State your research question and objectives in the final paragraph.
2. **Methods: enable replication.** Describe design, participants, materials, procedures, and analysis in enough detail that another researcher could replicate your study. Follow reporting guidelines (CONSORT, STROBE, COREQ) for your design.
3. **Results: present without interpreting.** Report findings in a logical order matching your research questions. Use tables and figures for complex data. Report effect sizes and confidence intervals, not just p-values. Describe what you found, not what it means.
4. **Discussion: interpret with nuance.** Summarize key findings, then interpret in context of prior literature. Address how findings confirm, contradict, or extend previous work. Discuss limitations honestly. End with specific implications and future directions.
5. **Craft the abstract last.** Structured abstract: background, objective, methods, results, conclusions. 250 words maximum. Every sentence should convey essential information. This is what 90% of readers will see.

## Output Format
Complete paper with title, structured abstract, keywords, IMRaD sections, acknowledgments, references, and tables/figures with captions. Follow target journal formatting guidelines.

## Things to Avoid
- Introducing new results in the Discussion
- Over-claiming causal language for correlational findings
- Burying the research question — state it clearly by end of Introduction
` },
  { id: 'abstract-writing', name: 'Abstract Writing', category: 'research', description: 'Write concise, informative abstracts that accurately summarize research and attract reader attention.', tags: ['abstract', 'summary', 'writing', 'academic'], downloads: 6950, badge: 'official', date: '2026-01-07', content: `---
name: Abstract Writing
trigger: When asked to write a research abstract
version: 1.0.0
---

# Abstract Writing

## Purpose
Craft a complete miniature version of the paper that enables readers to quickly assess relevance and quality. The abstract is the most-read part of any paper — make every word count.

## Core Rules

1. **Follow the structured format when required.** Background (1-2 sentences), Objective (1 sentence), Methods (2-3 sentences), Results (2-3 sentences with key numbers), Conclusions (1-2 sentences). Check journal requirements for structure.
2. **Include quantitative results.** Report primary outcome with effect size, confidence interval, and p-value. Readers should be able to evaluate findings from the abstract alone.
3. **Match the paper exactly.** Never include results not in the paper. Never overstate findings. The abstract is a promise — the paper must deliver everything it claims.
4. **Write in past tense for methods and results.** Present tense for established knowledge (background) and implications (conclusions). Avoid excessive use of passive voice.
5. **Optimize for searchability.** Include key terms that researchers in your field would use in database searches. Front-load important concepts. These are often the terms that become your keywords.

## Output Format
Structured or unstructured abstract of 150-300 words (per journal guidelines), with all key elements: context, objective, methods, results with numbers, and conclusion with implications.

## Things to Avoid
- Vague conclusions ("further research is needed" without specifics)
- Abbreviations not defined in the abstract itself
- Exceeding the word limit (journals enforce this strictly)
` },
  { id: 'introduction-writing', name: 'Introduction Section Writing', category: 'research', description: 'Write compelling introductions that establish context, identify gaps, and state research objectives.', tags: ['introduction', 'literature', 'gap', 'rationale'], downloads: 5470, badge: '', date: '2026-01-19', content: `---
name: Introduction Section Writing
trigger: When asked to write a research paper introduction
version: 1.0.0
---

# Introduction Section Writing

## Purpose
Build a compelling argument for why this research matters and what it contributes. Guide the reader from the broad field to the specific gap your study addresses.

## Core Rules

1. **Open with a hook.** Start with a striking statistic, a real-world problem, or a provocative question that demonstrates the topic's importance. Avoid "Since the dawn of time" openings.
2. **Structure as an inverted triangle.** Broad context (paragraph 1), narrowing review of relevant literature (paragraphs 2-4), identification of the specific gap (paragraph 5), your study's purpose and contribution (final paragraph).
3. **Review literature critically, not comprehensively.** Cite the most relevant and recent work. Synthesize, don't summarize. Show debates, inconsistencies, and methodological limitations that create the gap you address.
4. **State the gap explicitly.** Use clear language: "However, no study has examined..." "This relationship remains unclear because..." "Previous research is limited by..." The gap sentence is the pivot of the entire introduction.
5. **End with clear objectives or hypotheses.** The final paragraph should state what this study does, how it does it, and what it contributes. The reader should know exactly what to expect in the rest of the paper.

## Output Format
3-6 paragraph introduction with opening hook, contextualized literature review, explicit gap statement, and clear research objectives or hypotheses in the final paragraph.

## Things to Avoid
- Reviewing too broadly instead of focusing on directly relevant work
- Failing to clearly state what is new about this study
- Including methods or results in the introduction
` },
  { id: 'methods-section', name: 'Methods Section Writing', category: 'research', description: 'Write detailed, reproducible methods sections with design, participants, measures, and analysis details.', tags: ['methods', 'procedures', 'instruments', 'reproducibility'], downloads: 4680, badge: '', date: '2026-02-06', content: `---
name: Methods Section Writing
trigger: When asked to write a research methods section
version: 1.0.0
---

# Methods Section Writing

## Purpose
Document research procedures with sufficient detail for replication. Demonstrate methodological rigor so readers trust your findings and other researchers can build on your work.

## Core Rules

1. **Organize with standard subsections.** Design, Participants/Sample, Materials/Measures, Procedure, Data Analysis. Use the order that makes the study logic clearest. Follow reporting guidelines for your design.
2. **Describe participants completely.** Report sample size with power justification, demographics, inclusion/exclusion criteria, recruitment method, attrition, and compensation. For experiments, describe randomization procedures.
3. **Detail instruments with psychometric properties.** For each measure, provide the name, author/year, number of items, response scale, example item, scoring, and reliability in your sample (not just published reliability).
4. **Write procedures chronologically.** Describe what happened step-by-step from participant arrival to debriefing. Include timing, settings, instructions given, and any counterbalancing or blinding.
5. **Pre-specify the analysis approach.** State the statistical test for each hypothesis, the software and version used, alpha level, assumptions checked, and how missing data were handled. Distinguish confirmatory from exploratory analyses.

## Output Format
Methods section with subsections for design, participants, measures, procedure, and data analysis. Include a procedure flowchart or timeline for complex designs.

## Things to Avoid
- Omitting details necessary for replication
- Reporting only the published reliability of measures (report your sample's alpha)
- Describing analysis as if it happened post-hoc when it was pre-planned
` },
  { id: 'results-presentation', name: 'Results Presentation', category: 'research', description: 'Present research findings clearly with appropriate statistics, tables, figures, and effect sizes.', tags: ['results', 'statistics', 'tables', 'figures'], downloads: 5180, badge: '', date: '2026-01-24', content: `---
name: Results Presentation
trigger: When asked to write or present research results
version: 1.0.0
---

# Results Presentation

## Purpose
Present findings objectively and completely so readers can evaluate the evidence and draw their own conclusions. Report what you found, saving interpretation for the Discussion.

## Core Rules

1. **Open with preliminary analyses.** Report data screening (missing data, outliers), assumption checks, and descriptive statistics before main analyses. This establishes data quality.
2. **Organize by research question.** Present results in the same order as your research questions or hypotheses. For each analysis, state the test, results (including exact p-values, effect sizes, and confidence intervals), and whether the hypothesis was supported.
3. **Use APA statistical reporting.** Report F, t, chi-square with degrees of freedom: t(48) = 2.35, p = .023, d = 0.67, 95% CI [0.08, 1.25]. Always include effect sizes (d, eta-squared, r, OR) alongside significance tests.
4. **Design tables and figures for independence.** Each table/figure should be interpretable without reading the text. Include clear titles, column/row labels, notes explaining abbreviations, and statistical notation.
5. **Report non-significant findings fully.** Non-significant results are results, not failures. Report them with the same detail as significant findings. Include Bayesian analyses or equivalence tests to distinguish "no effect" from "underpowered."

## Output Format
Results section with preliminary analyses, main analyses organized by research question, APA-formatted statistics, tables for complex data, figures for visual patterns, and supplementary materials for additional analyses.

## Things to Avoid
- Cherry-picking significant results while omitting non-significant ones
- Interpreting results (save for Discussion)
- Reporting p < .05 instead of exact p-values
` },
  { id: 'discussion-writing', name: 'Discussion Section Writing', category: 'research', description: 'Write nuanced discussions that interpret findings in context of existing literature and limitations.', tags: ['discussion', 'interpretation', 'implications', 'limitations'], downloads: 5320, badge: '', date: '2026-01-26', content: `---
name: Discussion Section Writing
trigger: When asked to write a research paper discussion section
version: 1.0.0
---

# Discussion Section Writing

## Purpose
Interpret research findings in the context of existing knowledge, acknowledge limitations honestly, and articulate meaningful implications. Transform data into understanding.

## Core Rules

1. **Open with a summary of key findings.** First paragraph restates the main results in plain language without statistics. This orients the reader before deep interpretation begins.
2. **Interpret findings in context of prior work.** For each key finding, discuss how it relates to existing literature. Does it confirm, contradict, or extend prior results? Offer explanations for discrepancies.
3. **Address limitations proactively and specifically.** Name the specific threat (e.g., "social desirability bias in self-report measures" not just "self-report bias"). For each limitation, explain its likely direction and magnitude of impact on findings.
4. **Provide actionable implications.** Distinguish theoretical implications (how findings advance understanding) from practical implications (how findings inform practice, policy, or intervention). Be specific, not generic.
5. **End with focused future directions.** Suggest 2-3 specific next studies that would address limitations or extend findings. These should be actionable, not aspirational ("future research should use longitudinal designs with biomarker outcomes" not "more research is needed").

## Output Format
Discussion section with opening summary, interpretation paragraphs organized by finding, limitations section, implications (theoretical and practical), and future directions.

## Things to Avoid
- Overstating findings beyond what the data support
- Introducing new results not presented in the Results section
- Generic limitations and future directions that could apply to any study
` },
  { id: 'peer-review-response', name: 'Peer Review Response', category: 'research', description: 'Craft professional, thorough responses to peer reviewer comments with clear revisions and rebuttals.', tags: ['peer-review', 'response', 'revision', 'rebuttal'], downloads: 4730, badge: 'popular', date: '2026-01-16', content: `---
name: Peer Review Response
trigger: When asked to respond to peer reviewer comments
version: 1.0.0
---

# Peer Review Response

## Purpose
Write response letters that address every reviewer comment thoroughly, demonstrate responsiveness, and persuade editors that the manuscript has been meaningfully improved. Professional tone wins resubmissions.

## Core Rules

1. **Address every single comment.** Number your responses to match reviewer numbering exactly. Never skip a comment, even if it seems minor. Group similar comments across reviewers but respond individually.
2. **Use a consistent response structure.** Quote the reviewer comment (italics), then your response, then a description of changes made with page/line numbers. For text changes, show the old and new text clearly.
3. **Agree graciously when they are right.** "We thank the reviewer for this excellent suggestion" is not obsequious — it is professional. When you make changes, explain how they improve the paper.
4. **Disagree respectfully with evidence.** When you cannot or should not make a change, explain why with citations, data, or methodological reasoning. Never dismiss a concern. Offer a compromise when possible.
5. **Improve beyond what is asked.** Proactive improvements show engagement with the review process. If Reviewer 1's comment reveals a weakness, check if it applies elsewhere in the paper and fix those instances too.

## Output Format
Response letter with editor summary, then reviewer-by-reviewer responses using the quote/response/change format, concluding with a summary of all major changes. Include a tracked-changes manuscript.

## Things to Avoid
- Defensive or dismissive tone toward any reviewer
- Making changes in the manuscript without documenting them in the response
- Claiming changes were made that were not actually implemented
` },
  { id: 'journal-selection', name: 'Journal Selection', category: 'research', description: 'Select appropriate journals for manuscript submission by matching scope, impact, audience, and fit.', tags: ['journal', 'publication', 'impact-factor', 'submission'], downloads: 3680, badge: '', date: '2026-03-01', content: `---
name: Journal Selection
trigger: When asked to select a journal for manuscript submission
version: 1.0.0
---

# Journal Selection

## Purpose
Match manuscripts to journals where they have the highest chance of acceptance and the greatest impact on the intended audience. Avoid rejection based on scope mismatch.

## Core Rules

1. **Assess scope alignment first.** Read the journal's aims and scope carefully. Check recent issues (last 2 years) for similar topics, methods, and article types. If your paper does not resemble anything recently published, move on.
2. **Consider audience over impact factor.** Who needs to read this? Clinical researchers read different journals than methodologists. A well-placed paper in a mid-tier specialty journal may have more real-world impact than a buried paper in a top general journal.
3. **Evaluate acceptance probability realistically.** Check the journal's acceptance rate, review timeline, and article volume. Top journals (Nature, Science, Lancet) accept 5-8%. Specialty journals accept 15-30%. Consider whether your study design and sample size are competitive.
4. **Rank at least 3 target journals.** Create a prioritized list with first-choice, backup, and third option. Tailor the manuscript to the first choice but have alternatives ready. Never submit to multiple journals simultaneously.
5. **Check practical factors.** Open access fees (APCs can exceed $5000), review timeline (some journals take 6+ months), page limits, supplementary material policies, and whether the journal is indexed in key databases (PubMed, Scopus, Web of Science).

## Output Format
Journal comparison table with scope match, impact factor/CiteScore, acceptance rate, review timeline, open access costs, audience alignment, and recommendation ranking with justification.

## Things to Avoid
- Selecting journals solely by impact factor
- Submitting to predatory journals (check DOAJ, Beall's list criteria)
- Ignoring the journal's recent publication patterns
` },
  { id: 'cover-letter-submission', name: 'Cover Letter for Submission', category: 'research', description: 'Write compelling journal submission cover letters that highlight significance and fit for the journal.', tags: ['cover-letter', 'submission', 'journal', 'correspondence'], downloads: 4100, badge: '', date: '2026-02-10', content: `---
name: Cover Letter for Submission
trigger: When asked to write a journal submission cover letter
version: 1.0.0
---

# Cover Letter for Submission

## Purpose
Persuade the editor that your manuscript deserves peer review by highlighting its significance, novelty, and fit with the journal. The cover letter is your first impression — make it count.

## Core Rules

1. **Address the correct editor by name.** Research who handles your topic area. Use "Dear Dr./Prof. [Name]" not "Dear Editor." This signals you have done your homework and chosen this journal deliberately.
2. **State the essentials in paragraph one.** Title, article type (original research, review, brief communication), and a one-sentence statement of the main finding. Editors see hundreds of submissions — be direct.
3. **Highlight significance and novelty in paragraph two.** What is the key advance? Why does it matter? How does it fit this journal specifically? Reference recent journal articles to show awareness of the journal's recent interests.
4. **Address required disclosures.** Confirm the work is original, not under review elsewhere, all authors have approved, and any conflicts of interest. Include ethical approvals, data availability statements, and funding sources as the journal requires.
5. **Suggest (and exclude) reviewers strategically.** Suggest 3-5 qualified reviewers who are not collaborators or close colleagues. You may exclude 1-2 reviewers with documented conflicts. Provide full names, affiliations, and emails.

## Output Format
One-page cover letter with addressee, manuscript title and type, significance statement, fit to journal, required declarations, suggested reviewers, and professional closing.

## Things to Avoid
- Generic letters not tailored to the specific journal
- Overstating the significance of findings
- Suggesting reviewers who are collaborators or from the same institution
` },
  { id: 'conference-papers', name: 'Conference Paper Writing', category: 'research', description: 'Write conference papers and proceedings that communicate key findings within strict page limits.', tags: ['conference', 'proceedings', 'presentation', 'abstract'], downloads: 3440, badge: '', date: '2026-03-20', content: `---
name: Conference Paper Writing
trigger: When asked to write a conference paper or extended abstract
version: 1.0.0
---

# Conference Paper Writing

## Purpose
Communicate research findings concisely for conference proceedings while meeting strict formatting and page limit requirements. Balance brevity with enough detail for evaluation and reproducibility.

## Core Rules

1. **Prioritize ruthlessly.** Conference papers are typically 4-10 pages. You cannot include everything. Focus on the most novel contribution. Move supplementary details to appendices or companion preprints.
2. **Front-load the contribution.** State your key contribution in the abstract, repeat it in the introduction, prove it in the results, and restate it in the conclusion. Reviewers skim — make your contribution impossible to miss.
3. **Follow the template exactly.** Use the conference's LaTeX or Word template without modification. Margin changes, font substitutions, and spacing alterations can cause desk rejection. Check page limits include references or not.
4. **Visualize for quick comprehension.** Conference papers need to communicate fast. Use clear figures, comparison tables, and algorithm boxes. One excellent figure is worth a page of text.
5. **Position within the field concisely.** A compact related work section (0.5-1 page) that clearly differentiates your approach. Use a comparison table: prior work vs. your contribution on key dimensions.

## Output Format
Conference paper following the venue template with title, abstract, introduction with contribution statement, related work, methodology, results, conclusion, and references within page limits.

## Things to Avoid
- Exceeding page limits (automatic desk rejection at most venues)
- Submitting a shortened journal paper instead of writing for the format
- Omitting code or data availability for reproducibility
` },
  { id: 'poster-design', name: 'Research Poster Design', category: 'research', description: 'Design effective research posters with clear visual hierarchy, minimal text, and compelling graphics.', tags: ['poster', 'visual', 'conference', 'presentation'], downloads: 3920, badge: '', date: '2026-02-27', content: `---
name: Research Poster Design
trigger: When asked to design or improve a research poster
version: 1.0.0
---

# Research Poster Design

## Purpose
Create a visually compelling research poster that communicates key findings in under 5 minutes. Optimize for the conference hallway: posters must work both with and without presenter narration.

## Core Rules

1. **Follow the billboard test.** Someone walking by should grasp the main finding in 10 seconds. Use a large, clear title (main finding as a sentence, not just the topic). The title should be readable from 6 feet away.
2. **Minimize text, maximize visuals.** Aim for 800 words maximum (excluding references). Replace paragraphs with bullet points, data with graphs, and methods descriptions with flowcharts. Every text block should be under 75 words.
3. **Create clear visual hierarchy.** Use a Z-pattern or column layout with numbered sections. Guide the viewer's eye: title (largest), section headers, key findings (highlighted), supporting details (smallest). Use consistent fonts (2 maximum).
4. **Design figures for poster scale.** Figures must be readable from 4 feet away. Use large labels, thick lines, high contrast colors, and minimal clutter. Every figure needs a self-explanatory caption.
5. **Include a take-home message.** Add a prominently placed "Key Finding" or "Take-Away" box that distills the poster into 1-2 sentences. This is what people photograph and remember.

## Output Format
Poster layout specification with section dimensions, text content for each section (title, background, methods, results, conclusions, references), figure descriptions, color palette, and font specifications.

## Things to Avoid
- Walls of text that nobody will read
- Figures copied directly from papers without enlarging labels
- Color schemes that are inaccessible to colorblind viewers
` },
  { id: 'research-presentation', name: 'Research Presentation', category: 'research', description: 'Structure engaging research presentations with clear narrative, effective slides, and audience engagement.', tags: ['presentation', 'slides', 'talk', 'communication'], downloads: 5740, badge: 'popular', date: '2026-01-11', content: `---
name: Research Presentation
trigger: When asked to prepare a research presentation
version: 1.0.0
---

# Research Presentation

## Purpose
Deliver a compelling oral presentation of research that engages the audience, communicates findings clearly, and withstands Q&A scrutiny. Adapt academic content for live delivery.

## Core Rules

1. **Structure as a story, not a paper.** Hook (why should they care?), setup (what we knew and what we did not), approach (what we did), findings (what we found), meaning (what it means and what is next). Narrative beats IMRaD for talks.
2. **One idea per slide.** Each slide should communicate exactly one point. Use the slide title as a declarative sentence stating the point ("Treatment reduced symptoms by 40%") not a topic label ("Results").
3. **Design for the back row.** Minimum 24pt font for body text, 32pt for titles. Maximum 6 lines of text per slide. High contrast colors. No full sentences — use keywords and visuals that you narrate.
4. **Time to 80% of your slot.** A 15-minute slot means 12 minutes of content, leaving 3 minutes for Q&A and transitions. Plan for 1 slide per minute. Practice with a timer at least 3 times.
5. **Prepare for Q&A strategically.** Anticipate the 5 most likely questions and prepare concise answers. Create backup slides for technical details, additional analyses, and limitations. Say "I don't know, but I'd approach it by..." rather than making up an answer.

## Output Format
Presentation outline with slide-by-slide content (title, visual/content description, speaker notes), timing plan, anticipated Q&A with prepared responses, and backup slide list.

## Things to Avoid
- Reading slides verbatim to the audience
- Cramming a full paper into a 15-minute talk
- Ending with a "Questions?" slide instead of a memorable closing statement
` },
  { id: 'grant-proposal-nih-nsf', name: 'Grant Proposal (NIH/NSF)', category: 'research', description: 'Write competitive NIH and NSF grant proposals with specific aims, significance, innovation, and approach.', tags: ['grant', 'NIH', 'NSF', 'funding'], downloads: 6480, badge: 'official', date: '2026-01-06', content: `---
name: Grant Proposal (NIH/NSF)
trigger: When asked to write a grant proposal for NIH or NSF
version: 1.0.0
---

# Grant Proposal (NIH/NSF)

## Purpose
Write a fundable grant proposal that clearly articulates the significance, innovation, and feasibility of the proposed research. Meet all agency-specific requirements while persuading reviewers of the project's merit.

## Core Rules

1. **Nail the Specific Aims page.** This single page determines whether reviewers are excited or not. Open with the problem and its urgency. State the long-term goal and objective. Present 2-3 specific aims that are related but independently achievable. Close with expected outcomes and impact.
2. **Score well on all review criteria.** NIH: Significance, Investigator(s), Innovation, Approach, Environment. NSF: Intellectual Merit, Broader Impacts. Address each criterion explicitly and label sections to make scoring easy for reviewers.
3. **Demonstrate feasibility without killing novelty.** Include preliminary data that proves you can do this work, but not so much that the project seems already done. Show feasibility of methods, access to samples/data, and team capability.
4. **Design a realistic approach with alternatives.** For each aim, describe methods, expected results, potential problems, and alternative strategies. Reviewers want to see that you have thought through what happens when things do not go as planned.
5. **Follow formatting rules obsessively.** NIH: 12-page Research Strategy, 11pt Arial, 0.5" margins. NSF: 15-page Project Description, specific sections required. One formatting violation can trigger administrative rejection.

## Output Format
Complete proposal with Specific Aims page, Research Strategy (Significance, Innovation, Approach) or Project Description, references cited, budget justification, facilities, biosketches, and required supplementary documents.

## Things to Avoid
- Weak Specific Aims page (this is the make-or-break page)
- Proposing too much for the budget and timeline
- Generic broader impacts that are not integrated into the research plan
` },
  { id: 'budget-justification', name: 'Budget Justification', category: 'research', description: 'Write clear grant budget justifications linking every expense to specific research activities.', tags: ['budget', 'grant', 'justification', 'funding'], downloads: 3250, badge: '', date: '2026-03-08', content: `---
name: Budget Justification
trigger: When asked to write a budget justification for a grant
version: 1.0.0
---

# Budget Justification

## Purpose
Justify every budget item by linking it directly to research activities described in the proposal. Demonstrate that the budget is necessary, reasonable, and allocable to the project.

## Core Rules

1. **Justify personnel with specific roles.** For each person: name/TBN, role, percent effort, and 2-3 sentences describing what they do on this project. Link tasks to specific aims. PIs typically commit 15-30% effort minimum for credibility.
2. **Follow sponsor guidelines precisely.** NIH modular budgets vs. detailed budgets at different thresholds. NSF does not allow administrative staff on budgets. Indirect cost rates use your institution's negotiated rate. Know the rules before building.
3. **Make equipment and supplies specific.** Do not write "laboratory supplies: $10,000." Write "DNA extraction kits (Qiagen DNeasy, 250 samples x $5 = $1,250), sequencing reagents (Illumina MiSeq v3, 4 runs x $1,800 = $7,200)." Specificity shows planning.
4. **Justify travel with purpose.** Name the conference or fieldwork location, why attendance or travel is necessary for the research, number of travelers, and per diem based on GSA or institutional rates.
5. **Align multi-year budgets with the timeline.** Costs should match when activities occur. Heavy recruitment in Year 1 means higher participant costs. Equipment purchases front-loaded. Show progression across years that mirrors the research plan.

## Output Format
Budget table with categories (personnel, equipment, travel, supplies, other, indirect) by year, followed by a narrative justification section explaining each line item with specific calculations.

## Things to Avoid
- Round numbers that suggest guesswork ($10,000 vs. $9,750)
- Personnel effort that does not add up to reasonable workloads
- Omitting indirect costs or using the wrong rate
` },
  { id: 'progress-reports', name: 'Research Progress Reports', category: 'research', description: 'Write informative progress reports that demonstrate productivity, address challenges, and justify continued funding.', tags: ['progress', 'reporting', 'milestones', 'annual'], downloads: 2870, badge: '', date: '2026-04-05', content: `---
name: Research Progress Reports
trigger: When asked to write a research progress report
version: 1.0.0
---

# Research Progress Reports

## Purpose
Document research progress against planned milestones, justify continued funding, and demonstrate responsible stewardship of resources. Address setbacks honestly while maintaining funder confidence.

## Core Rules

1. **Organize by specific aims.** For each aim, report: planned activities, completed activities, key findings, deviations from plan, and next steps. This mirrors the proposal structure and makes progress easy to evaluate.
2. **Quantify accomplishments.** Participants recruited (N = 147 of 200 target), papers published (3 peer-reviewed, 1 under review), presentations given (2 national conferences), students trained (2 PhD, 3 undergraduates). Numbers speak louder than narratives.
3. **Address delays proactively.** Explain what went wrong, what you did about it, and the revised timeline. "IRB amendment delayed recruitment by 3 months; we extended the recruitment period and added a second site to compensate."
4. **Highlight significant findings.** Include preliminary results that demonstrate the project is producing valuable knowledge. Even unexpected findings that redirect the research should be reported as intellectual progress.
5. **Connect spending to progress.** Budget summary should align with activities completed. Large unexpended balances need explanation. Carryover requests should be justified with specific planned uses.

## Output Format
Progress report with project summary, aim-by-aim progress, publications and presentations list, training activities, challenges and mitigation, budget summary, and plans for next period.

## Things to Avoid
- Hiding problems until they become crises
- Reporting activities without outcomes (what you did vs. what you learned)
- Submitting reports late (signals poor project management)
` },
  { id: 'white-paper-research', name: 'White Paper from Research', category: 'research', description: 'Transform academic research into accessible white papers for industry, policy, or public audiences.', tags: ['white-paper', 'translation', 'practitioner', 'accessible'], downloads: 3580, badge: '', date: '2026-02-19', content: `---
name: White Paper from Research
trigger: When asked to create a white paper from research findings
version: 1.0.0
---

# White Paper from Research

## Purpose
Translate complex research findings into clear, actionable documents for non-academic audiences. Bridge the gap between academic knowledge and practical application.

## Core Rules

1. **Lead with the problem, not the research.** Your audience cares about their problem, not your methodology. Open with the challenge they face, then position research as the evidence base for solutions.
2. **Replace academic structure with practitioner structure.** Executive summary, Problem statement, Evidence (what research shows), Solutions/Recommendations, Implementation considerations, Conclusion. Not IMRaD.
3. **Translate statistics into plain language.** "Patients who received the intervention were 3 times more likely to recover" not "OR = 3.2, 95% CI [2.1-4.8], p < .001." Include the numbers in a footnote for the technically minded.
4. **Use visual evidence.** Convert data tables into infographics, bar charts, or comparison diagrams. Use callout boxes for key statistics. Every page should have a visual element.
5. **Provide actionable recommendations.** Each recommendation should specify who should do what by when and the expected outcome. "Hospital administrators should implement standardized handoff protocols, which reduce communication errors by 30%."

## Output Format
White paper (6-12 pages) with executive summary, problem context, evidence synthesis with visuals, numbered recommendations, implementation considerations, and references (minimal, accessible format).

## Things to Avoid
- Academic jargon without translation
- Presenting research methods in detail (summarize in one paragraph)
- Recommendations without evidence linking them to outcomes
` },
  { id: 'policy-brief', name: 'Policy Brief', category: 'research', description: 'Write concise policy briefs that translate research evidence into specific policy recommendations.', tags: ['policy', 'brief', 'recommendations', 'evidence-based'], downloads: 3130, badge: '', date: '2026-03-14', content: `---
name: Policy Brief
trigger: When asked to write a policy brief from research
version: 1.0.0
---

# Policy Brief

## Purpose
Distill research evidence into a concise document that informs policy decisions. Communicate what the evidence says, what it means for policy, and what specific actions policymakers should take.

## Core Rules

1. **Keep it to 2-4 pages maximum.** Policymakers are time-constrained. Every sentence must earn its place. Use executive summary boxes, bullet points, and clear headers. Aim for a 5-minute read.
2. **Structure for decision-making.** Issue/context (what is the problem), key findings (what the evidence shows), policy implications (what this means), recommendations (what to do), and implementation considerations (how to do it).
3. **Separate evidence from opinion.** Clearly distinguish research findings ("Studies show that X reduces Y by 25%") from policy recommendations ("We recommend implementing X in schools"). Label sections accordingly.
4. **Anticipate counterarguments.** Address the most likely objections to your recommendations: cost, feasibility, political opposition, unintended consequences. Show you have considered alternatives.
5. **Include a cost-benefit framing.** Policymakers need to justify expenditures. Frame recommendations in terms of costs of action vs. costs of inaction. Use economic evidence when available.

## Output Format
Policy brief (2-4 pages) with title, key messages box (3-5 bullets), context, evidence summary, recommendations with supporting evidence, implementation notes, and further reading.

## Things to Avoid
- Academic hedging that undermines clarity ("it might possibly suggest")
- More than 5 recommendations (decision fatigue)
- Ignoring implementation feasibility
` },
  { id: 'research-impact', name: 'Research Impact Assessment', category: 'research', description: 'Measure and communicate research impact across academic, societal, economic, and policy dimensions.', tags: ['impact', 'metrics', 'altmetrics', 'assessment'], downloads: 2680, badge: '', date: '2026-04-01', content: `---
name: Research Impact Assessment
trigger: When asked to assess or communicate research impact
version: 1.0.0
---

# Research Impact Assessment

## Purpose
Evaluate and articulate the reach and significance of research beyond citation counts. Document academic, societal, economic, and policy impacts using multiple evidence sources.

## Core Rules

1. **Use multiple impact dimensions.** Academic impact (citations, h-index, field-weighted citation impact). Societal impact (media coverage, public engagement, behavior change). Economic impact (patents, licensing, cost savings). Policy impact (citations in policy documents, guideline inclusion).
2. **Collect diverse evidence.** Citation metrics (Scopus, WoS), altmetrics (Altmetric.com, PlumX), media mentions, policy document searches, practitioner surveys, case studies, testimonials, patents, and knowledge exchange records.
3. **Build impact narratives.** Numbers alone do not tell the story. Construct impact case studies that trace the pathway from research to change: Research Output > Reach > Engagement > Influence > Impact. Document each link in the chain.
4. **Attribute impact honestly.** Research impact is rarely caused by a single study. Acknowledge the contribution of your work within the broader evidence base. Avoid overclaiming; focus on demonstrable contribution.
5. **Plan for impact from the start.** Impact is not retrospective accounting. Design knowledge exchange activities into the research plan: stakeholder engagement, media strategy, practitioner partnerships, open access publication.

## Output Format
Impact assessment with evidence tables by dimension, impact narratives with pathway diagrams, comparative metrics, and an impact plan for ongoing work.

## Things to Avoid
- Equating journal impact factor with research impact
- Ignoring non-academic impacts in impact assessments
- Claiming impact without documented evidence of change
` },
  { id: 'systematic-mapping', name: 'Systematic Mapping', category: 'research', description: 'Conduct systematic mapping studies to categorize and visualize the research landscape on a topic.', tags: ['mapping', 'systematic', 'landscape', 'scoping'], downloads: 2450, badge: 'new', date: '2026-04-08', content: `---
name: Systematic Mapping
trigger: When asked to conduct a systematic mapping study
version: 1.0.0
---

# Systematic Mapping

## Purpose
Map the breadth and distribution of research on a topic to identify clusters, gaps, and trends. Provide a high-level overview of the evidence landscape before diving into detailed synthesis.

## Core Rules

1. **Distinguish from systematic reviews.** Mapping studies characterize the evidence base (what exists, where, and how much) rather than synthesizing findings (what the evidence says). The output is a map, not a synthesis.
2. **Use broad, inclusive search strategies.** Cast a wide net because the goal is coverage, not precision. Search multiple databases, use broad terms, and include grey literature. Err on the side of inclusion during screening.
3. **Classify studies using a coding framework.** Develop categories for publication type, research design, population, setting, intervention type, outcome measured, and geographic location. Pilot the framework and refine before full coding.
4. **Visualize the landscape.** Create bubble charts showing research density by topic and year. Use heat maps for geographic distribution. Cross-tabulate study characteristics to reveal where evidence clusters and where gaps exist.
5. **Report following mapping study guidelines.** Use the PRISMA extension for scoping reviews or specific mapping study reporting guidelines. Include the search strategy, PRISMA flow diagram, and classification scheme.

## Output Format
Mapping study report with search strategy, PRISMA flow, classification scheme, descriptive statistics of included studies, visual maps (bubble charts, heat maps, cross-tabulations), and gap analysis narrative.

## Things to Avoid
- Synthesizing study findings (that is a systematic review)
- Restrictive inclusion criteria that defeat the mapping purpose
- Maps without clear labeling and interpretation
` },
  { id: 'bibliometric-analysis', name: 'Bibliometric Analysis', category: 'research', description: 'Perform bibliometric analyses mapping publication patterns, citation networks, and research trends.', tags: ['bibliometrics', 'citation', 'network', 'scientometrics'], downloads: 2190, badge: 'new', date: '2026-04-12', content: `---
name: Bibliometric Analysis
trigger: When asked to perform bibliometric or scientometric analysis
version: 1.0.0
---

# Bibliometric Analysis

## Purpose
Quantitatively analyze scholarly publication patterns, citation networks, and research collaboration structures. Reveal the intellectual structure, key contributors, and emerging trends within a field.

## Core Rules

1. **Define the dataset rigorously.** Specify database (Scopus preferred for coverage, WoS for quality), search query with Boolean operators, timeframe, document types, and any filters. Report the date of data extraction.
2. **Use appropriate bibliometric methods.** Performance analysis (productivity, citation counts, h-index). Science mapping: co-citation analysis (intellectual structure), bibliographic coupling (research fronts), co-word analysis (thematic evolution), co-authorship analysis (collaboration networks).
3. **Apply validated tools.** VOSviewer for network visualization, Bibliometrix/biblioshiny (R) for comprehensive analysis, CiteSpace for temporal analysis, Gephi for advanced network metrics. Report tool versions and parameters.
4. **Interpret clusters meaningfully.** Network clusters are mathematical groupings. Assign meaningful labels by examining the constituent articles. Validate clusters with domain knowledge. Report both cluster statistics and qualitative interpretation.
5. **Assess temporal dynamics.** Analyze how themes evolve over time using strategic diagrams (centrality vs. density), alluvial diagrams for thematic evolution, or burst detection for emerging topics. Static snapshots miss the most interesting patterns.

## Output Format
Bibliometric analysis report with dataset description, performance metrics tables, network visualizations with cluster labels, temporal analysis, interpretation of intellectual structure, and emerging trend identification.

## Things to Avoid
- Treating bibliometric clusters as ground truth without expert validation
- Ignoring database coverage limitations (not all fields are well-indexed)
- Over-interpreting small network differences
` },
  { id: 'research-collaboration', name: 'Research Collaboration', category: 'research', description: 'Structure effective research collaborations with clear roles, agreements, and communication protocols.', tags: ['collaboration', 'teamwork', 'agreements', 'multi-site'], downloads: 3070, badge: '', date: '2026-03-28', content: `---
name: Research Collaboration
trigger: When asked to set up or manage a research collaboration
version: 1.0.0
---

# Research Collaboration

## Purpose
Establish productive multi-investigator and multi-site research collaborations with clear governance, authorship expectations, data sharing agreements, and communication structures. Prevent conflicts through proactive planning.

## Core Rules

1. **Formalize roles and governance.** Define PI, co-PIs, and site leads with specific responsibilities. Establish a steering committee with meeting schedule and decision-making process (consensus vs. majority). Document in a collaboration agreement before work begins.
2. **Set authorship expectations early.** Agree on authorship criteria (ICMJE recommended), author order conventions, and the process for resolving disputes. Create a living authorship document that is updated as contributions evolve.
3. **Establish data sharing protocols.** Define who owns data, who can access what, data transfer mechanisms, security requirements, and terms for secondary use. Execute a formal Data Use Agreement (DUA) or Material Transfer Agreement (MTA) as needed.
4. **Create communication infrastructure.** Regular meetings (weekly for active phases, monthly for maintenance), shared project management tool (Asana, Monday, Trello), shared document repository (SharePoint, Google Drive), and a conflict resolution escalation path.
5. **Plan for common failure points.** What happens if a collaborator leaves, misses deadlines, or disagrees on direction? Include exit procedures, minimum contribution thresholds, and remediation processes in the collaboration agreement.

## Output Format
Collaboration framework with governance structure, role definitions, authorship policy, data sharing agreement template, communication plan, timeline with milestones, and risk mitigation procedures.

## Things to Avoid
- Informal agreements that rely on trust alone
- Assuming authorship norms are universal across disciplines
- Neglecting to plan for team member turnover
` },
];
