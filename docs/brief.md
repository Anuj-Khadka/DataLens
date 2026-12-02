# DataLens — Interactive Data Literacy Lab

**Tagline:** See beyond the numbers.

**Document purpose:** Project proposal, product brief, educational design specification, and implementation roadmap.

**Status:** Proposed DataJam final project; working title and scope subject to approval.

## 1. Executive summary

DataLens is a free, browser-based educational platform that helps people understand, interpret, question, and communicate data through interactive investigations, statistical simulations, and causal reasoning exercises. It combines three complementary environments: **Data Detective**, **StatPlay**, and **Causation Lab**. Rather than starting with formulas or programming, the platform starts with realistic claims, invites learners to experiment with the underlying evidence, and teaches them how to reach defensible conclusions.

The initial goal is to support DataJam students and mentors throughout the research process. The broader vision is to make statistical reasoning accessible to educators, researchers, professionals, and anyone encountering statistics in everyday life. The platform should be open-source, mobile-friendly, usable without an account, and inexpensive to maintain.

## 2. Problem and motivation

People encounter numerical claims in news, social media, advertisements, healthcare, finance, academic research, and AI-generated content. A mathematically correct statistic can still produce a misleading impression if the sample is biased, the denominator is missing, the graph exaggerates differences, or the conclusion goes beyond the evidence. Knowing how to calculate a statistic is not the same as knowing how to interpret it.

DataLens addresses the gap between statistical computation and statistical reasoning. It complements existing DataJam guides on research questions, data discovery, cleaning, analysis, and visualization rather than replacing them. Its proposed distinguishing feature is the integration of investigative storytelling, hands-on experimentation, and causal reasoning into a single learning experience. A full competitive review and inventory of existing DataJam resources are still needed before claiming novelty.

## 3. Goals and non-goals

### Goals

- Build intuition for foundational statistical concepts through active experimentation.
- Help learners identify misleading graphs, biased samples, missing context, and unsupported claims.
- Teach the distinction between association and causation, including the role of assumptions and study design.
- Help DataJam teams make better methodological decisions and communicate limitations responsibly.
- Provide reusable, shareable classroom resources for mentors and educators.
- Make learning accessible without prior coding experience or advanced mathematics.
- Deliver a maintainable, publicly accessible initial release.

### Non-goals for the initial release

- Replace a full statistics curriculum, statistical software, or a data analysis notebook.
- Automatically determine whether arbitrary real-world claims are true.
- Establish causation from observational data without defensible assumptions.
- Build a general-purpose AI tutor, account system, social network, or instructor analytics dashboard.
- Collect personal information or research participant data by default.

## 4. Audience

| Audience | Primary value |
|---|---|
| DataJam students | Avoid research design, analysis, visualization, and interpretation mistakes. |
| DataJam mentors | Share targeted exercises when students encounter a conceptual difficulty. |
| Teachers and professors | Use live demonstrations, discussion prompts, and classroom activities. |
| General public | Evaluate numerical claims in everyday information. |
| Researchers and analysts | Practice reasoning about uncertainty, bias, and causal assumptions. |
| Journalists and professionals | Communicate evidence and limitations more responsibly. |

Design for beginners first, with optional intermediate and advanced explanations. Avoid assuming that users know statistical notation or programming.

## 5. Educational framework

The three environments should be interconnected rather than isolated collections of tutorials.

1. **Investigate:** Encounter a realistic claim and make an initial judgment.
2. **Predict:** State what should happen if an assumption or variable changes.
3. **Experiment:** Manipulate data, parameters, or the study design.
4. **Observe:** Compare results with the prediction and examine the evidence.
5. **Understand:** Identify mechanisms, limitations, alternative explanations, and causal assumptions.
6. **Apply:** Evaluate a new scenario and defend a conclusion in plain language.

Each module should take approximately 3–10 minutes as a design target, provide immediate explanatory feedback, and end with a transferable takeaway. Incorrect answers should trigger constructive hints rather than simply displaying a score.

## 6. Core learning environments

### 6.1 Data Detective — Investigate the evidence

Users act as investigators examining claims presented in fictional advertisements, news articles, social posts, research summaries, or appropriately sourced real-world examples. They inspect the supporting evidence and decide whether a claim is supported, misleading, or insufficiently substantiated.

**Standard experience:** claim → initial judgment → evidence inspection → interactive manipulation → revised judgment → explanation → related modules.

| Module | Concepts | Interaction |
|---|---|---|
| Misleading Graphs | Truncated axes, scale, visual distortion | Toggle chart scales and compare the visual impression. |
| The Average Trap | Mean, median, skew, outliers | Modify extreme values and compare summary statistics. |
| The Biased Survey | Sampling frames, selection and nonresponse bias | Change who receives or answers a survey. |
| The Discount Trick | Relative versus absolute change, denominators | Switch between counts, percentages, and percentage points. |
| The Successful Investment | Survivorship bias | Include failed investments in a simulated comparison. |
| The Viral Statistic | Context and source verification | Inspect population, dates, definitions, and evidence provenance. |
| The Miracle Medicine | Confounding and research design | Compare observational evidence with randomized evidence. |
| The Cherry Picker | Selective reporting | Expand the date range or include excluded observations. |
| The AI-Generated Report | Unsupported claims and fabricated citations | Inspect whether provided sources support a claim. |
| The Perfect Prediction | Overfitting, uncertainty | Compare training and held-out performance. |

**Example: The Average Trap.** A fictional university advertises an average graduate salary of $100,000. Ten illustrative salaries are $42k, $45k, $48k, $50k, $52k, $55k, $58k, $60k, $65k, and $525k. The mean is $100,000; the median is $53,500. Users move the highest salary with a slider and see how the mean changes while the median remains unchanged as long as that value stays at the top. The lesson is not that the mean is inherently wrong, but that it may not describe the typical graduate well.

### 6.2 StatPlay — Experiment with statistics

StatPlay is an interactive sandbox where users generate data, change parameters, make predictions, and observe statistical behavior. The emphasis is on intuition before formulas, with optional mathematical details for curious learners.

**Standard experience:** question → prediction → parameter controls → live visualization → repeated trials → explanation → application.

| Module | Controls | Learning outcome |
|---|---|---|
| Probability Lab | True probability, trial count, reset | Distinguish probability from observed frequency. |
| Sampling Lab | Population, sample size, repetitions | Understand sampling variability and representativeness. |
| Distribution Builder | Center, spread, distribution type | Recognize shape, variability, and skew. |
| Outlier Playground | Individual values, extreme observations | Compare robust and non-robust summaries. |
| Correlation Explorer | Relationship strength, direction, noise, outliers | Understand positive, negative, and weak associations. |
| Regression Sandbox | Data points and fitted model | Interpret slope, residuals, and prediction limits. |
| Confidence Lab | Sample size, confidence level, repetitions | Understand long-run interval coverage. |
| Bias Simulator | Selection mechanism and group proportions | Distinguish systematic bias from random variation. |
| Prediction Lab | Model complexity, training and test data | Recognize overfitting. |
| Hypothesis Lab | Effect size, sample size, significance level | Understand false positives, power, and uncertainty. |

**Example: The Coin Experiment.** A person flips a coin ten times and observes eight heads. Users select a true probability of heads and run batches of 10, 100, or 1,000 flips. Show counts, observed frequency, and deviation from the true probability. Allow reset and repeated independent experiments. Larger samples generally yield more stable proportions under independent, identically distributed trials, but any individual sequence can still deviate. Eight heads in ten flips is possible with a fair coin; it is not proof of bias.

### 6.3 Causation Lab — Explore why things happen

Causation Lab teaches learners to distinguish observed relationships from causal explanations. Users explore simplified causal models, introduce hidden variables, compare study designs, and test assumptions. Visual explanations come first; formal causal terminology is optional.

**Standard experience:** observed association → competing explanations → causal diagram → manipulation or simulated intervention → comparison → qualified conclusion.

| Module | Learning outcome |
|---|---|
| The Hidden Variable | Recognize common causes and confounding. |
| Reverse Causality | Consider whether the direction of influence could be reversed. |
| Simpson's Paradox | Compare aggregate and subgroup relationships. |
| Selection Bias | Understand how conditioning on selected groups can distort associations. |
| Randomized Experiments | Understand why random assignment helps balance confounders in expectation. |
| Treatment and Control | Compare outcomes under alternative interventions. |
| Counterfactual Thinking | Reason about outcomes under different hypothetical choices. |
| A/B Testing | Design and interpret controlled comparisons. |
| Mediation | Distinguish direct and indirect pathways conceptually. |
| Causal Diagrams | Represent assumptions with directed graphs and identify potential confounders. |

**Example: Ice Cream and Drowning.** A synthetic model shows ice cream sales and drowning incidents increasing with warmer weather. Users adjust temperature, inspect the resulting data, reveal the common cause, and optionally compare an intervention on ice cream sales while holding temperature constant. In this constructed model, temperature influences demand and swimming exposure; ice cream sales have no causal effect on drowning. Clearly label the model as illustrative, not empirical drowning statistics. In actual observational studies, a plausible diagram alone does not establish causation.

## 7. Connected learning journeys

A learning journey combines modules around one question, allowing users to transfer knowledge across environments.

### Example journey: Does studying longer improve grades?

- **Data Detective:** Examine a fictional school's claim based on a positive correlation between hours studied and grades. Identify the evidence and the strength of the conclusion.
- **StatPlay:** Manipulate a scatterplot, sample size, noise, and outliers; inspect the resulting correlation and fitted line.
- **Causation Lab:** Introduce prior preparation, motivation, sleep, and tutoring as possible alternative explanations. Compare observational analysis with a simulated randomized study of a study-support intervention.
- **Final challenge:** Propose a defensible research design and write a qualified conclusion, including limitations.

Other possible journeys include health claims, personal finance statistics, polling, consumer reviews, educational interventions, and AI-generated reports.

## 8. DataJam Research Companion

Provide a dedicated landing page mapping modules to the stages of a DataJam project.

| Research stage | Relevant skills and resources |
|---|---|
| Develop a question | Distinguish descriptive, correlational, and causal questions. |
| Find and understand data | Inspect definitions, coverage, missing values, sampling, and potential bias. |
| Analyze data | Explore distributions, summary statistics, correlation, regression, and uncertainty. |
| Visualize findings | Choose appropriate charts, scales, labels, and comparisons. |
| Draw conclusions | Avoid unsupported causation, overgeneralization, and cherry-picking. |
| Present findings | Communicate the evidence, uncertainty, assumptions, and limitations. |

Each stage should link directly to relevant modules and, where appropriate, existing DataJam resources. Include a short research-quality checklist that students can revisit before submitting their project. Mentors should be able to share a direct URL to any module without requiring students to log in.

## 9. Product and user experience requirements

### Information architecture

- `/` — Homepage and featured learning journeys.
- `/detective` — Investigation library.
- `/statplay` — Simulation library.
- `/causation` — Causal reasoning library.
- `/modules/:slug` — Individual shareable learning module.
- `/journeys/:slug` — Guided cross-environment sequence.
- `/datajam` — Research companion.
- `/glossary` — Plain-language definitions and module links.
- `/about` — Mission, methodology, sources, limitations, and project credits.

Routes are illustrative; static hosting must support direct navigation through an appropriate routing strategy.

### Homepage

Use the headline “See beyond the numbers.” Provide a prominent starting point, three environment cards, featured investigations, and a clearly visible DataJam pathway. Avoid a crowded dashboard or mandatory registration. A visitor should be able to start a module within two clicks.

### Module layout

Each module should contain a title, estimated duration, difficulty, learning objective, scenario, interactive workspace, controls with meaningful labels, feedback, key takeaway, source/model notes, reset option, and links to related learning activities. Keep the explanation close to the visualization and display meaningful results immediately after a control changes.

### Core functionality

- Guided journeys and standalone module exploration.
- Live interactive charts and simulations.
- Prediction and investigation questions with explanatory feedback.
- Resettable, repeatable experiments; seeded randomness where reproducibility is useful.
- Direct links to modules and a glossary.
- Optional local progress tracking and a clear-progress control.
- Responsive layouts for phones, tablets, laptops, and Chromebooks.
- No mandatory login, payment, installation, or personal data submission.

### Accessibility and visual direction

Aim for WCAG 2.2 AA conformance, subject to testing. Support keyboard operation, visible focus indicators, meaningful labels, readable contrast, reduced-motion preferences, and screen-reader-accessible summaries or tables for charts. Do not communicate meaning by color alone. Provide numerical inputs or equivalent controls when sliders or drag interactions are difficult to use.

Use a clean science-museum-inspired interface, generous spacing, clear typography, and restrained color coding: amber for Detective, blue for StatPlay, and green for Causation Lab. Preserve a consistent interaction pattern across all modules. Branding and the name DataLens are provisional and have not been cleared for trademark or domain availability.

## 10. Technical architecture

### Recommended stack (proposed, not mandatory)

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS or CSS modules |
| Visualization | Recharts, D3, or Plotly; choose the smallest practical combination |
| Causal diagrams | React Flow or accessible SVG components |
| Statistical engine | Tested TypeScript utilities; a vetted library when appropriate |
| Content | Typed JSON/Markdown and CSV fixtures |
| Local progress | Browser localStorage with graceful fallback |
| Testing | Vitest, React Testing Library, Playwright |
| Hosting | GitHub Pages, Cloudflare Pages, or equivalent static host |
| Version control | Git and GitHub |

### Architecture principles

```mermaid
flowchart TD
    A[Browser] --> B[React interface and routing]
    B --> C[Data Detective]
    B --> D[StatPlay]
    B --> E[Causation Lab]
    B --> F[DataJam companion]
    C --> G[Shared module and simulation engine]
    D --> G
    E --> G
    G --> H[Statistics and chart utilities]
    G --> I[Versioned content and datasets]
    B --> J[Optional local progress storage]
```

Run calculations and simulations client-side for the MVP. Avoid backend services, paid AI APIs, and external trackers. Use Web Workers only when computation would otherwise block the interface. Keep rendering separate from statistical logic, and distinguish simulation assumptions from empirical evidence.

### Suggested repository structure

```text
datalens/
  public/
  src/
    app/                 # Routing, layout, global providers
    components/          # Shared controls, chart wrappers, feedback
    content/             # Module metadata, questions, explanations
    data/                # Synthetic fixtures and licensed datasets
    features/
      detective/
      statplay/
      causation/
      datajam/
    journeys/            # Cross-module learning paths
    lib/
      statistics/        # Pure, tested statistical functions
      simulations/       # Models and random-number utilities
      storage/           # Local progress and preferences
    styles/
    tests/
  docs/                  # Content authoring and deployment instructions
  README.md
  LICENSE
```

### Module content contract

Use a common typed schema so new investigations can be added without rebuilding navigation or feedback systems. Interactive behavior may require a dedicated component.

```ts
interface LearningModule {
  id: string;
  slug: string;
  environment: 'detective' | 'statplay' | 'causation';
  title: string;
  summary: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedMinutes: number;
  objectives: string[];
  scenario: string;
  interactionId: string;
  questions: Array<{
    id: string;
    prompt: string;
    options: Array<{ id: string; text: string }>;
    correctOptionIds: string[];
    explanation: string;
  }>;
  takeaway: string;
  dataOrigin: 'synthetic' | 'public' | 'licensed';
  sources: Array<{ title: string; url?: string; license?: string }>;
  assumptions: string[];
  limitations: string[];
  relatedModuleIds: string[];
  dataJamStages: string[];
}
```

### Statistical correctness and content integrity

- Unit-test mean, median, correlation, probability, and other calculations against hand-computed fixtures and edge cases.
- Handle empty samples, constant variables, zero denominators, missing values, and undefined statistics explicitly.
- Label axes, units, denominators, sample sizes, and percentage-point changes accurately.
- Label synthetic data clearly. Cite and date real datasets and preserve licensing/provenance information.
- Document data-generation assumptions; do not portray simulated causal relationships as discovered real-world facts.
- Provide qualified explanations, particularly for confidence intervals, significance, causality, and model predictions.
- Avoid presenting every truncated axis, outlier, or subgroup difference as inherently deceptive; teach context-dependent judgment.
- Review educational content with a knowledgeable mentor or instructor before publication.

## 11. Minimum viable product and priorities

The final class project should prioritize a coherent and polished experience over a large module count. Nine modules are proposed for the initial release; six constitute a reasonable fallback if the deadline is tight.

| ID | Environment | Module | Priority |
|---|---|---|---|
| D1 | Detective | Misleading Graphs | Core |
| D2 | Detective | The Average Trap | Core |
| D3 | Detective | The Biased Survey | Expanded MVP |
| S1 | StatPlay | Probability and Sample Size | Core |
| S2 | StatPlay | Correlation Playground | Core |
| S3 | StatPlay | Distribution and Outliers | Expanded MVP |
| C1 | Causation | The Hidden Variable | Core |
| C2 | Causation | Simpson's Paradox | Expanded MVP |
| C3 | Causation | Design Your Own Experiment | Core |

### MVP acceptance criteria

- All core modules have meaningful, functional interactions and statistically reviewed feedback.
- At least one guided journey links all three environments.
- The DataJam companion maps research stages to usable modules.
- Direct links work on the public deployment.
- The application is usable on mobile and desktop and supports keyboard navigation.
- Reset controls restore the intended initial state; simulations behave consistently with documented assumptions.
- Synthetic data is labeled; real data sources are credited.
- No account or paid API is required.
- The repository includes clear setup, deployment, content-authoring, and maintenance instructions.
- A final presentation and short report demonstrate the actual working release and acknowledge incomplete features.

### Deferred features

Daily challenges, richer progress dashboards, teacher mode, advanced causal graph editing, optional user accounts, adaptive learning, multilingual content, downloadable classroom worksheets, and analytics are future enhancements. They should not delay the core release.

## 12. Implementation roadmap

Actual dates depend on the class deadline and available development time; these phases are ordered, not promised schedules.

| Phase | Work | Deliverable |
|---|---|---|
| 1. Scope | Confirm instructor approval; audit existing resources; choose six core modules | Approved scope and content outline |
| 2. Foundation | Set up repository, app shell, routing, shared module layout, theme | Navigable application |
| 3. Vertical slice | Build The Average Trap or Misleading Graphs end to end | One polished working module |
| 4. Core development | Implement remaining core simulations, explanations, and questions | Six functional modules |
| 5. Integration | Add cross-environment journey and DataJam companion | Connected learning experience |
| 6. Validation | Statistical tests, accessibility checks, usability feedback, bug fixes | Tested release candidate |
| 7. Deployment | Publish static site, documentation, and final presentation materials | Public MVP and handoff |
| 8. Expansion | Add remaining three MVP modules if time permits | Expanded release |

## 13. Evaluation and potential research extension

For the class project, assess functionality, conceptual accuracy, accessibility, usability, and relevance to DataJam. Ask mentors or instructors to review the content. Informal feedback should focus on unclear controls, confusing explanations, and practical classroom usefulness.

A separate future research study could ask: **Does interactive simulation-based learning improve people's ability to identify misleading statistical claims compared with traditional text-based instruction?**

A possible design is a baseline assessment followed by random assignment to an interactive or matched text-based learning condition, a post-learning assessment, and an optional delayed assessment. Keep learning objectives, content, and time exposure comparable. Measure accuracy, quality of reasoning, confidence calibration, transfer to unfamiliar scenarios, and retention. Define outcomes, analysis plans, and sample-size requirements before data collection. Avoid causal claims based on informal feedback or uncontrolled pre/post comparisons.

Any formal human-participant research should receive the appropriate institutional determination or approval before recruitment or data collection. If minors are involved, additional safeguards and permissions may apply. The MVP should not silently collect participant responses or identifying information.

## 14. Risks and mitigation

| Risk | Mitigation |
|---|---|
| Scope exceeds class deadline | Deliver six core modules first; defer optional features. |
| Statistical misconception introduced by a simulation | Test calculations and have explanations reviewed. |
| Existing resource overlap | Audit DataJam's library and comparable learning tools before claiming uniqueness. |
| Accessibility barriers in interactive charts | Provide keyboard controls, text summaries, and data tables. |
| Maintenance burden after graduation | Static architecture, reusable content schema, clear documentation. |
| Unlicensed datasets or misleading real-world examples | Use synthetic examples or documented, properly licensed sources. |
| Low learning transfer | Include new application questions and cross-module journeys. |
| Naming or hosting conflicts | Treat branding and hosting as provisional until verified. |

## 15. Final presentation and report

### Suggested presentation structure

1. **Problem:** Why knowing how to calculate statistics is not enough.
2. **Vision:** Introduce DataLens and the three connected environments.
3. **Live investigation:** Invite the audience to judge a misleading claim.
4. **Live experiment:** Manipulate data in StatPlay and discuss the result.
5. **Causal reasoning:** Reveal an alternative explanation in Causation Lab.
6. **DataJam use case:** Show how a mentor could share a module during a project.
7. **Technical design:** Briefly explain the client-side architecture and maintainability.
8. **Outcomes and limitations:** Show what actually works, what was tested, and what remains to be built.
9. **Closing:** Share the website and repository links once deployed.

The report should document motivation, existing-resource review, design decisions, implementation, educational examples, testing, limitations, and future work. Include screenshots of the actual application and a reproducible setup guide. Do not describe planned capabilities as completed.

### Final deliverables

- Working public web application, subject to instructor approval.
- Source code repository with setup and maintenance documentation.
- Six core interactive modules, with up to nine if feasible.
- DataJam research companion and at least one integrated learning journey.
- In-class presentation and final project report.
- Optional educator handout linking to relevant modules.

## 16. Instructor-facing project proposal

For my final project, I propose developing DataLens, an interactive web-based educational platform that helps students understand, interpret, and critically evaluate data through real-world scenarios, simulations, and investigative challenges.

While many educational resources focus on how to collect, analyze, and visualize data, I want to explore how we can help students understand what their data actually means, recognize potential biases, question their assumptions, and draw conclusions supported by evidence.

The platform will consist of three interconnected environments: Data Detective, where students investigate misleading graphs, biased surveys, and questionable claims; StatPlay, where students manipulate data and explore statistical concepts through simulations; and Causation Lab, where students examine correlation, confounding variables, and experimental design. A dedicated DataJam section will connect these resources to different stages of student research projects.

Although the initial motivation is to support DataJam students and mentors, I want the platform to be accessible to educators, researchers, and the general public. My goal is to create a free, reusable educational resource that encourages people not only to work with data but also to think critically about it.

## 17. Open decisions and references

- Confirm whether an interactive web application satisfies the final project requirements and how much class presentation time is available.
- Confirm the submission deadline and whether the six- or nine-module scope is feasible.
- Review the existing DataJam resources, including TrySQL, and comparable statistics education platforms for overlap and opportunities.
- Verify the working name, preferred hosting, licensing terms, and whether DataJam wants to link to or host the resource.
- Choose the final charting library and implementation stack after a small prototype.
- DataJam resource library: <https://thedatajam.org/resources> (provided project reference; full resource inventory not independently verified in this brief).

---

**Guiding philosophy:** Do not tell people what to think about data. Give them the tools to discover how to think about it themselves.
