window.AGENTIC_CONTENT = {
  meta: {
    title: "Agentic AI Systems Lab",
    version: "v0.1",
    releaseName: "Guided Static Prototype",
    mission: "Teach agentic AI and multi-agent systems through guided explanation, visual simulation, scenario practice, and trainer-ready classroom flow.",
    corePattern: "Home → Learn → Guided Simulator → Practice → Progress → Guide → Trainer"
  },
  paths: [
    { id: "all", label: "All", description: "Complete catalog" },
    { id: "beginner", label: "Beginner", description: "Mental models before architecture" },
    { id: "engineer", label: "Engineer", description: "Implementation building blocks" },
    { id: "architect", label: "Architect", description: "Runtime, orchestration, memory, governance" },
    { id: "product", label: "Product", description: "Use cases, ROI, adoption, operating model" },
    { id: "safety", label: "Safety", description: "Trust, guardrails, evaluation, observability" }
  ],
  roadmap: [
    { title: "Foundation", text: "Understand what makes an LLM workflow agentic: goals, planning, tools, memory, feedback, and control." },
    { title: "Runtime", text: "Learn how agent loops, tool calls, context slices, registries, and orchestration modes operate." },
    { title: "Multi-Agent", text: "Compare supervisor-worker, debate, pipeline, swarm-like, and graph-backed patterns." },
    { title: "Production", text: "Add policy, evaluation, observability, cost controls, security, and human approval." }
  ],
  topics: [
    {
      id: "agentic-ai-basics",
      title: "What Makes AI Agentic?",
      level: "Beginner",
      path: "beginner",
      duration: "18 min",
      tags: ["agent", "workflow", "mental model"],
      summary: "An agentic system does not only answer; it decides steps, uses tools, observes outcomes, and adapts toward a goal.",
      analogy: "A normal chatbot is like a helpdesk clerk answering from memory. An agentic system is like an operations coordinator that can inspect tickets, call tools, check results, and escalate when needed.",
      why: "This topic prevents the common mistake of calling every chatbot an agent. It gives learners a crisp boundary between response generation and goal-directed execution.",
      mentalModel: [
        "Goal: what the system is trying to achieve.",
        "State: what the system currently knows.",
        "Action: what it can do through tools or delegated agents.",
        "Observation: what comes back after each action.",
        "Control: how it decides to continue, stop, retry, or ask for approval."
      ],
      flow: [
        ["User Goal", "A task arrives with desired outcome and constraints."],
        ["Planner", "Breaks the task into steps or selects a known workflow."],
        ["Tool / Agent", "Executes one controlled action at a time."],
        ["Observation", "Reads output, errors, confidence, or missing context."],
        ["Decision", "Continue, retry, route, ask human, or finalize."]
      ],
      simulation: [
        { title: "Receive task", text: "A user asks: 'Compare three repos and tell me where consolidation will reduce maintenance cost.'" },
        { title: "Identify need for agency", text: "The system detects that answering requires repo inspection, dependency analysis, duplicate-code detection, and synthesis." },
        { title: "Select actions", text: "Instead of answering immediately, it plans tool calls and specialist-agent delegations." },
        { title: "Observe results", text: "Each inspection result becomes evidence. Missing evidence triggers another retrieval or a scoped follow-up." },
        { title: "Finalize with trace", text: "The final response includes findings, confidence, and what evidence supported the recommendation." }
      ],
      scenario: "A stakeholder asks for 'an AI agent for customer support'. Decide whether the first design should be a chatbot, a RAG assistant, or a tool-using agent. Explain the trigger that requires agency.",
      quiz: [
        { q: "Which capability most clearly separates an agent from a basic chatbot?", options: ["It has a friendly tone", "It can choose and execute controlled actions toward a goal", "It uses a larger model", "It has a better UI"], answer: 1 },
        { q: "What should an agent do after using a tool?", options: ["Ignore the result", "Treat the result as observation and decide next step", "Always call the same tool again", "Rewrite the user request"], answer: 1 }
      ],
      flashcards: [
        ["Agent", "A goal-directed system that can plan, act, observe, and decide next steps."],
        ["Observation", "Information returned after an action, such as tool output, test result, or error."],
        ["Control loop", "The mechanism that decides whether to continue, retry, escalate, or stop."]
      ],
      cheatsheet: ["Do not equate chatbot with agent.", "Agency requires action and feedback, not just generation.", "Start with narrow, auditable actions before open-ended autonomy."],
      deepDive: "A mature agentic system usually has an execution loop: interpret goal, build context, plan, act, observe, evaluate, and update state. The key engineering challenge is not the loop itself; it is constraining the loop so it remains useful, safe, debuggable, and cost-aware."
    },
    {
      id: "agent-loop",
      title: "The Agent Loop: Plan → Act → Observe → Reflect",
      level: "Beginner",
      path: "beginner",
      duration: "22 min",
      tags: ["loop", "planning", "reflection"],
      summary: "The agent loop is the execution pattern that allows an AI system to take iterative steps rather than producing one static answer.",
      analogy: "A good mechanic does not replace the whole engine first. They inspect, test, observe, reason, and then choose the next action.",
      why: "Most production failures in agent systems happen because the loop is uncontrolled: no stop condition, no quality check, no trace, and no policy boundary.",
      mentalModel: ["Plan creates intent", "Act changes state", "Observe reads reality", "Reflect compares reality with goal", "Stop condition prevents infinite execution"],
      flow: [["Plan", "Convert goal into a next action or task graph."], ["Act", "Call a tool, retrieve context, ask another agent, or run a check."], ["Observe", "Capture returned data, failures, latency, and confidence."], ["Reflect", "Judge whether output is sufficient or another action is needed."], ["Stop", "Terminate when done, blocked, unsafe, or over budget."]],
      simulation: [
        { title: "Plan", text: "The user asks for a migration plan. The agent identifies inventory, dependency analysis, risk assessment, and phased rollout." },
        { title: "Act", text: "It calls a repository scanner and architecture-map extractor." },
        { title: "Observe", text: "It receives dependency graph, stale modules, and missing ownership data." },
        { title: "Reflect", text: "The missing ownership data reduces confidence; the agent requests or retrieves team mapping." },
        { title: "Stop", text: "It stops after generating a plan with evidence, risks, and known unknowns." }
      ],
      scenario: "Design the stop condition for an agent that improves code until tests pass. Include max iterations, confidence threshold, and human escalation.",
      quiz: [
        { q: "Why is a stop condition mandatory?", options: ["To make UI faster", "To prevent infinite loops, runaway cost, and uncontrolled actions", "To make prompts shorter", "To avoid using tools"], answer: 1 },
        { q: "Reflection should compare output against what?", options: ["Model name", "Goal, constraints, and quality criteria", "Font size", "User's timezone only"], answer: 1 }
      ],
      flashcards: [["Stop condition", "A rule that ends execution when success, failure, budget, or risk criteria are met."], ["Reflection", "A quality and sufficiency check after observing an action result."], ["Loop guard", "A control preventing unbounded retries or unsafe tool use."]],
      cheatsheet: ["Every loop needs max iterations.", "Every action needs observation capture.", "Reflection must be based on explicit criteria, not vague self-confidence."],
      deepDive: "Reflection is useful only when grounded in evaluation signals: tests, policies, schema checks, retrieval evidence, human approval, or metrics. Pure self-reflection can improve wording but does not guarantee correctness."
    },
    {
      id: "planning-decomposition",
      title: "Planning and Task Decomposition",
      level: "Engineer",
      path: "engineer",
      duration: "24 min",
      tags: ["planner", "DAG", "task graph"],
      summary: "Planning converts an ambiguous goal into executable subtasks with dependencies, owners, tools, and acceptance criteria.",
      analogy: "A construction manager does not simply say 'build house'. They sequence survey, design, approvals, foundation, structure, wiring, inspection, and handover.",
      why: "Planning is where many agent systems become unreliable. A plan must be constrained, inspectable, and executable rather than a vague paragraph.",
      mentalModel: ["Goal → milestones", "Milestones → tasks", "Tasks → tools/agents", "Dependencies → execution order", "Acceptance criteria → validation"],
      flow: [["Intent classifier", "Identifies task type, complexity, and risk."], ["Planner", "Builds a task list or DAG."], ["Dependency resolver", "Determines what must happen first."], ["Executor", "Runs each step with scoped context."], ["Validator", "Checks whether the plan's output satisfies the goal."]],
      simulation: [
        { title: "Classify task", text: "The request is not a single answer; it requires analysis across documents and code." },
        { title: "Draft task graph", text: "The planner proposes extract → compare → identify gaps → recommend → validate." },
        { title: "Attach tools", text: "Document search, repo scan, dependency parser, and architecture reviewer are mapped to steps." },
        { title: "Add validation", text: "Each step must return structured output; final recommendation must cite evidence." },
        { title: "Execute safely", text: "The runtime runs tasks in order, with retries and escalation when evidence is missing." }
      ],
      scenario: "Break 'prepare a production readiness review for an AI agent platform' into a 7-step agent-executable task graph.",
      quiz: [{ q: "What is the best output format for a production planner?", options: ["A motivational paragraph", "A task graph with dependencies and validation criteria", "A list of model names", "A UI color palette"], answer: 1 }],
      flashcards: [["Task graph", "A structured representation of subtasks and dependencies."], ["Acceptance criteria", "Explicit checks that define when a subtask is done."], ["Planner", "The component that converts goal into executable structure."]],
      cheatsheet: ["Prefer structured plans over prose.", "Attach a tool or agent to each step.", "Always include validation per step."],
      deepDive: "Planning can be static, model-generated, template-based, or hybrid. For production systems, template and policy-guided plans are usually safer than fully free-form plans."
    },
    {
      id: "tools-function-calling",
      title: "Tools, Function Calling, and Action Boundaries",
      level: "Engineer",
      path: "engineer",
      duration: "25 min",
      tags: ["tools", "function calling", "actions"],
      summary: "Tools allow agents to act on external systems, but every tool must have a schema, permission boundary, and validation rule.",
      analogy: "A tool is like a keycard. It should open only the rooms required for the job, not the whole building.",
      why: "Tool access is where a harmless assistant becomes an operational risk. Tool schemas and permission boundaries are core safety architecture.",
      mentalModel: ["Tool name", "Input schema", "Permission scope", "Execution result", "Validation and audit"],
      flow: [["Tool registry", "Lists available tools and schemas."], ["Tool selector", "Chooses the minimum tool needed."], ["Policy gate", "Checks authorization, risk, cost, and approval."], ["Executor", "Runs the tool call."], ["Result validator", "Checks schema, status, and side effects."]],
      simulation: [
        { title: "Need action", text: "The agent needs to check a build failure in CI." },
        { title: "Select tool", text: "It selects read_build_logs, not deploy_to_prod." },
        { title: "Policy check", text: "Read-only access is allowed; write actions require approval." },
        { title: "Execute", text: "The tool returns structured logs and failure metadata." },
        { title: "Validate", text: "The result is parsed; missing fields trigger a retry or fallback." }
      ],
      scenario: "Define three read-only tools and two write tools for a DevOps agent. Mark which need human approval.",
      quiz: [{ q: "Which tool should usually require approval?", options: ["Read documentation", "Search logs", "Deploy to production", "Summarize ticket"], answer: 2 }],
      flashcards: [["Tool schema", "A contract defining valid inputs and outputs for a tool."], ["Least privilege", "Give only the minimum access needed."], ["Side effect", "A tool action that changes external state."]],
      cheatsheet: ["Separate read tools from write tools.", "High-impact tools need approval.", "Validate tool outputs before using them."],
      deepDive: "A production tool layer should include allowlists, schemas, rate limits, retries, idempotency keys, audit events, and reversible operations wherever possible."
    },
    {
      id: "memory-context",
      title: "Memory, Context, and State",
      level: "Architect",
      path: "architect",
      duration: "26 min",
      tags: ["memory", "context", "state"],
      summary: "Agent memory is not one thing. It includes short-term context, working state, episodic traces, durable facts, and domain knowledge.",
      analogy: "A hospital has a conversation, a patient chart, an audit trail, protocols, and institutional knowledge. An agent platform needs similar separation.",
      why: "Poor memory design causes hallucination, privacy leakage, stale decisions, and messy prompts. Good memory design separates transient reasoning from durable knowledge.",
      mentalModel: ["Prompt context is temporary", "Working state belongs to the task", "Trace records what happened", "Graph stores durable facts", "Policy controls write-back"],
      flow: [["Context builder", "Collects minimum required information."], ["Working memory", "Tracks current task state."], ["Trace store", "Records actions, tools, and decisions."], ["Knowledge graph", "Stores durable entities and relations."], ["Write-back policy", "Decides what becomes long-term memory."]],
      simulation: [
        { title: "Task starts", text: "The user asks for a system design decision made earlier." },
        { title: "Retrieve memory", text: "The graph returns project, decision, artifact, date, and provenance." },
        { title: "Build context slice", text: "Only relevant facts enter the prompt." },
        { title: "Generate answer", text: "The agent cites the decision and constraints." },
        { title: "No automatic write-back", text: "The answer is logged, but no new fact is stored unless validated." }
      ],
      scenario: "Classify these as prompt context, working state, trace, or durable memory: user goal, tool error, final architecture decision, selected model, retry count.",
      quiz: [{ q: "What should durable memory store?", options: ["Every token generated", "Validated facts, artifacts, provenance, and reusable decisions", "Only jokes", "Raw hidden reasoning"], answer: 1 }],
      flashcards: [["Context slice", "The minimum relevant information passed to a model or specialist agent."], ["Trace", "A record of execution events and decisions."], ["Write-back policy", "Rules that determine what is stored as durable memory."]],
      cheatsheet: ["Do not store every intermediate thought.", "Use provenance for durable facts.", "Keep downstream context slices minimal."],
      deepDive: "A knowledge graph is useful for agent memory because it captures explicit relationships: task → created artifact, decision → affects service, agent → used tool. This supports multi-hop retrieval and audit."
    },
    {
      id: "rag-vs-agentic-rag",
      title: "RAG vs Agentic RAG vs GraphRAG",
      level: "Architect",
      path: "architect",
      duration: "28 min",
      tags: ["RAG", "GraphRAG", "retrieval"],
      summary: "RAG retrieves context once. Agentic RAG can decide what to retrieve next. GraphRAG uses structured entity relationships for multi-hop context.",
      analogy: "Basic RAG is asking a librarian for a folder. Agentic RAG is a research assistant who asks follow-up questions. GraphRAG is using the library's knowledge map to trace relationships.",
      why: "Many teams overuse vector search for tasks requiring relationships, provenance, and multi-hop reasoning. This topic clarifies where each retrieval strategy fits.",
      mentalModel: ["Vector RAG: semantic similarity", "Agentic RAG: iterative retrieval", "GraphRAG: entities and relations", "Hybrid: use all selectively"],
      flow: [["Query understanding", "Identify information need."], ["Vector retrieval", "Find semantically similar chunks."], ["Graph retrieval", "Traverse entities, relations, and provenance."], ["Agentic follow-up", "Retrieve more if evidence is insufficient."], ["Grounded answer", "Synthesize with citations and confidence." ]],
      simulation: [
        { title: "Question", text: "Which services are affected by changing Auth API v2?" },
        { title: "Vector retrieval", text: "Find docs mentioning Auth API v2." },
        { title: "Graph traversal", text: "Trace Auth API v2 → consumed_by → services → owned_by → teams." },
        { title: "Agentic follow-up", text: "Retrieve changelogs and incidents for impacted services." },
        { title: "Answer", text: "Return impact map, owners, risks, and confidence." }
      ],
      scenario: "For a compliance audit assistant, decide where vector RAG is enough and where GraphRAG is required.",
      quiz: [{ q: "GraphRAG is strongest when the question requires what?", options: ["Random text generation", "Entity relationships and multi-hop reasoning", "Changing UI color", "Avoiding retrieval"], answer: 1 }],
      flashcards: [["RAG", "Retrieval-augmented generation using external context."], ["Agentic RAG", "Retrieval controlled by an agent loop."], ["GraphRAG", "Retrieval over explicit entities and relationships."]],
      cheatsheet: ["Use vector search for similarity.", "Use graph retrieval for relationships.", "Use agentic retrieval when one query is not enough."],
      deepDive: "A practical enterprise retrieval architecture often combines chunk search, metadata filters, graph traversal, permission checks, and reranking. The agent controls when more retrieval is justified."
    },
    {
      id: "orchestration-patterns",
      title: "Multi-Agent Orchestration Patterns",
      level: "Architect",
      path: "architect",
      duration: "32 min",
      tags: ["orchestration", "multi-agent", "patterns"],
      summary: "Multi-agent systems need orchestration patterns: direct answer, single-agent delegation, sequential pipeline, parallel consensus, iterative refinement, and plan-execute.",
      analogy: "A hospital routes a case differently for first aid, lab tests, surgery, specialist review, and ICU escalation. Agent runtime should route tasks the same way.",
      why: "Without explicit modes, teams build tangled mega-agents. Orchestration patterns keep responsibilities isolated and explainable.",
      mentalModel: ["Classify task", "Select mode", "Create context slices", "Delegate or execute", "Validate and synthesize"],
      flow: [["Mode classifier", "Chooses direct, retrieval, delegation, pipeline, parallel, loop, or plan-execute."], ["Agent registry", "Finds eligible agents."], ["Context slicer", "Limits what each agent sees."], ["Executor", "Runs selected pattern."], ["Synthesizer", "Merges and validates outputs." ]],
      simulation: [
        { title: "Direct answer", text: "Simple definitions need no delegation." },
        { title: "Single delegation", text: "A narrow code review goes to CodeReviewAgent." },
        { title: "Pipeline", text: "Extract → classify → summarize → report." },
        { title: "Parallel consensus", text: "Two reviewers independently inspect the same design." },
        { title: "Plan-execute", text: "Complex enterprise review becomes a DAG of specialist tasks." }
      ],
      scenario: "Classify five requests into orchestration modes: define term, analyze repo, compare designs, fix code until tests pass, prepare migration roadmap.",
      quiz: [{ q: "Which mode fits independent expert review?", options: ["Parallel composition", "Direct answer only", "No-op", "Single static prompt"], answer: 0 }],
      flashcards: [["Supervisor-worker", "One coordinator routes tasks to specialist agents."], ["Pipeline", "Agents execute dependent steps in order."], ["Parallel consensus", "Multiple agents work independently and outputs are synthesized." ]],
      cheatsheet: ["Use direct mode for simple answers.", "Use pipeline for dependent steps.", "Use parallel mode for independent review or comparison."],
      deepDive: "The orchestration layer should be policy-driven, not model-whim-driven. A planner can propose a route, but runtime rules should decide whether it is allowed."
    },
    {
      id: "supervisor-worker",
      title: "Supervisor-Worker Architecture",
      level: "Architect",
      path: "architect",
      duration: "25 min",
      tags: ["supervisor", "worker", "delegation"],
      summary: "A supervisor owns global task state, while worker agents perform narrow specialized actions using scoped context.",
      analogy: "A project manager coordinates analysts, engineers, testers, and reviewers without letting each person independently redefine the project." ,
      why: "Supervisor-worker is the safest default pattern for serious multi-agent systems because it separates coordination from specialization.",
      mentalModel: ["Supervisor owns goal", "Workers own capability", "Context slices restrict exposure", "Supervisor validates artifacts", "Trace records every handoff"],
      flow: [["Supervisor", "Receives goal and policy constraints."], ["Registry", "Finds suitable workers."], ["Context slices", "Packages only required information."], ["Workers", "Return structured artifacts."], ["Supervisor synthesis", "Validates and merges outputs." ]],
      simulation: [
        { title: "Goal", text: "Create a readiness report for an agent platform." },
        { title: "Workers selected", text: "Security, cost, architecture, evaluation, and UX agents are selected." },
        { title: "Scoped tasks", text: "Each worker gets only its own checklist and evidence." },
        { title: "Artifacts returned", text: "Each worker returns risks, score, and recommendations." },
        { title: "Final synthesis", text: "Supervisor merges findings and resolves conflicts." }
      ],
      scenario: "Design a supervisor-worker setup for a school management system implementation review.",
      quiz: [{ q: "Who should own global judgment in supervisor-worker design?", options: ["Every worker", "The supervisor/runtime", "The UI", "No one"], answer: 1 }],
      flashcards: [["Supervisor", "Coordinator that owns task state and synthesis."], ["Worker agent", "Specialist that handles a scoped subtask."], ["Handoff", "Structured transfer of task input, constraints, and expected output." ]],
      cheatsheet: ["Keep workers narrow.", "Never expose full conversation unnecessarily.", "Supervisor validates and merges artifacts."],
      deepDive: "The supervisor-worker model is effective when combined with capability registries, schemas, confidence scoring, and explicit acceptance criteria."
    },
    {
      id: "agent-registry",
      title: "Agent Registry and Capability Discovery",
      level: "Engineer",
      path: "engineer",
      duration: "24 min",
      tags: ["registry", "capability", "routing"],
      summary: "An agent registry records what each agent can do, what inputs it accepts, what trust level it has, and when it should be used.",
      analogy: "A hospital directory lists specialists, departments, availability, credentials, and referral rules. An agent registry does the same for AI workers.",
      why: "Without a registry, the orchestrator cannot reliably select the right agent or enforce entitlements.",
      mentalModel: ["Agent card", "Capability tags", "Input/output schema", "Trust level", "Health and availability"],
      flow: [["Register", "Agent publishes its card and capabilities."], ["Validate", "Runtime checks schema, permissions, and trust."], ["Discover", "Orchestrator searches by task requirement."], ["Route", "Policy selects eligible agent."], ["Monitor", "Health and performance update the registry." ]],
      simulation: [
        { title: "New agent arrives", text: "CodeReviewAgent registers language coverage, tools, schema, and risk level." },
        { title: "Validation", text: "Registry rejects missing schema and unknown permissions." },
        { title: "Search", text: "Supervisor searches for agents tagged code-review + python." },
        { title: "Policy route", text: "Only agents entitled for the tenant are visible." },
        { title: "Feedback", text: "Success rate and latency update routing priority." }
      ],
      scenario: "Draft an agent card for a DocumentationIntelligenceAgent, including capabilities, input schema, output schema, and trust level.",
      quiz: [{ q: "What should an agent registry prevent?", options: ["Capability discovery", "Unvalidated hidden tools and unrestricted agent access", "Search", "Health checks"], answer: 1 }],
      flashcards: [["Agent card", "Metadata record describing an agent's capabilities and constraints."], ["Entitlement", "Permission that controls which client or tenant can use an agent."], ["Health signal", "Runtime status used for routing and fallback." ]],
      cheatsheet: ["No hidden agents.", "Validate every agent card.", "Route by capability, policy, health, and trust."],
      deepDive: "A strong registry becomes the control plane for scaling multi-agent systems. It enables routing, auditing, A/B comparison, deprecation, ownership, and incident response."
    },
    {
      id: "mcp-and-agent-protocols",
      title: "MCP-Style Tool and Agent Boundaries",
      level: "Architect",
      path: "architect",
      duration: "30 min",
      tags: ["MCP", "protocol", "isolation"],
      summary: "Protocol boundaries separate host coordination from external servers, tools, prompts, resources, and specialist capabilities.",
      analogy: "Instead of letting one employee access every database directly, the company exposes approved service desks with defined forms and procedures.",
      why: "Protocol boundaries make agent systems safer, easier to debug, and easier to extend without turning the orchestrator into a monolith.",
      mentalModel: ["Host coordinates", "Client manages one server connection", "Server exposes capabilities", "Session isolates state", "Capability negotiation defines allowed behavior"],
      flow: [["Host", "Owns orchestration and policy."], ["Client", "Connects to one server or specialist."], ["Server", "Exposes tools, resources, and prompts."], ["Negotiation", "Declares supported features."], ["Session", "Executes scoped calls with audit." ]],
      simulation: [
        { title: "Host needs capability", text: "The meta-agent needs repository analysis." },
        { title: "Client opens session", text: "A dedicated client connects to RepoAnalysisServer." },
        { title: "Capabilities negotiated", text: "Server exposes scan_repo, dependency_map, and summarize_findings." },
        { title: "Scoped call", text: "Only the repository path and task constraints are shared." },
        { title: "Close or persist session", text: "The host records trace and keeps boundaries intact." }
      ],
      scenario: "Explain why a downstream specialist agent should not see the full conversation history.",
      quiz: [{ q: "Who should own orchestration in a protocol-bound design?", options: ["The host/runtime", "Every tool", "Random worker", "The database"], answer: 0 }],
      flashcards: [["Host", "Coordinator that manages clients and policy."], ["Server", "External capability provider exposing tools or resources."], ["Capability negotiation", "Handshake that declares what features are available." ]],
      cheatsheet: ["Host coordinates; servers specialize.", "Sessions isolate state.", "Expose capability, not implementation."],
      deepDive: "Protocol-oriented agent systems encourage replaceable components. The host can add or remove tool servers without rewriting the whole agent brain."
    },
    {
      id: "policy-guardrails",
      title: "Policy Gates and Runtime Guardrails",
      level: "Safety",
      path: "safety",
      duration: "29 min",
      tags: ["policy", "guardrails", "approval"],
      summary: "Policy gates decide whether a model, tool, memory write, or delegated action is allowed before it executes.",
      analogy: "A bank teller cannot approve every transaction alone. Amount, identity, account status, and risk level determine what is allowed.",
      why: "Agentic systems can take actions. Policies make those actions governed, auditable, and aligned with business risk.",
      mentalModel: ["Identity", "Entitlement", "Risk", "Budget", "Approval", "Audit"],
      flow: [["Request", "Task asks for an action."], ["Classify risk", "Read-only, write, destructive, sensitive, costly."], ["Check policy", "Auth, budget, data boundary, environment, reversibility."], ["Allow/deny/escalate", "Runtime decides next step."], ["Log decision", "Trace captures reason." ]],
      simulation: [
        { title: "Action requested", text: "Agent wants to restart a production service." },
        { title: "Risk classified", text: "Production restart is high-impact and write action." },
        { title: "Policy check", text: "Requires on-call approval and rollback plan." },
        { title: "Escalate", text: "The agent prepares recommendation, not execution." },
        { title: "Audit", text: "Decision and reason are logged." }
      ],
      scenario: "Create a policy matrix for read logs, create ticket, modify config, deploy release, and delete resource.",
      quiz: [{ q: "Policy should sit where?", options: ["Below nothing; ignore it", "Above model and tool choice", "Only inside UI", "Only after execution"], answer: 1 }],
      flashcards: [["Policy gate", "Runtime check before an action executes."], ["Escalation", "Routing to human or safer path when policy requires it."], ["Reversibility", "Ability to undo or roll back an action." ]],
      cheatsheet: ["Classify every action by risk.", "Approval before high-impact changes.", "Log allow/deny reason."],
      deepDive: "Guardrails should include deterministic checks where possible: schema validation, allowlists, budget checks, environment checks, data classification, and action approval rules."
    },
    {
      id: "human-in-the-loop",
      title: "Human-in-the-Loop Approval Design",
      level: "Safety",
      path: "safety",
      duration: "23 min",
      tags: ["HITL", "approval", "governance"],
      summary: "Human approval is not a weakness. It is a control surface for high-risk, irreversible, ambiguous, or expensive actions.",
      analogy: "Aircraft autopilot can assist, but pilots handle abnormal situations and final accountability." ,
      why: "Teams often jump from assistant to autonomy too quickly. HITL gives a safe gradient from recommendation to supervised execution.",
      mentalModel: ["Recommend", "Draft", "Approve", "Execute", "Validate", "Learn"],
      flow: [["Agent proposes", "Generates action plan and rollback."], ["Human reviews", "Approves, edits, or rejects."], ["Runtime executes", "Runs only approved action."], ["Validator checks", "Confirms outcome."], ["Memory updates", "Stores approved pattern if reusable." ]],
      simulation: [
        { title: "Prepare action", text: "Agent drafts config patch and test plan." },
        { title: "Request approval", text: "Human sees diff, risk, rollback, and confidence." },
        { title: "Execute", text: "Runtime applies patch only after approval." },
        { title: "Validate", text: "Tests and monitoring confirm result." },
        { title: "Learn", text: "Approved fix becomes a reusable pattern." }
      ],
      scenario: "Design approval UI fields for an agent that can change infrastructure configuration.",
      quiz: [{ q: "Which action most needs HITL?", options: ["Generate summary", "Read documentation", "Delete production resource", "Sort topic cards"], answer: 2 }],
      flashcards: [["Approval packet", "Information shown to human before action: diff, risk, reason, rollback."], ["Supervised autonomy", "Agent acts only within approved boundaries."], ["Rollback plan", "Procedure to reverse an action if validation fails." ]],
      cheatsheet: ["Show diff and impact.", "Require rollback for risky actions.", "Capture human decision as audit evidence."],
      deepDive: "Effective HITL design reduces reviewer fatigue by escalating only meaningful risk. Low-risk read actions can be automatic; high-risk write actions need review."
    },
    {
      id: "evaluation-agent-systems",
      title: "Evaluation for Agentic Systems",
      level: "Safety",
      path: "safety",
      duration: "31 min",
      tags: ["evaluation", "quality", "testing"],
      summary: "Agent evaluation must check task success, tool correctness, reasoning trace, cost, latency, safety, and regression across scenarios.",
      analogy: "Testing a delivery company is not just checking the final package. You inspect route, timing, cost, damage, proof of delivery, and exceptions." ,
      why: "Traditional answer-quality evaluation is insufficient for systems that act, delegate, and use tools.",
      mentalModel: ["Scenario dataset", "Expected outcome", "Tool-call trace", "Policy compliance", "Cost/latency", "Regression gate"],
      flow: [["Create scenarios", "Define tasks and expected outputs."], ["Run agent", "Capture model, tools, traces, and costs."], ["Score", "Evaluate correctness, safety, and efficiency."], ["Replay", "Compare against previous runs."], ["Gate", "Block release if regressions exceed threshold." ]],
      simulation: [
        { title: "Scenario", text: "Agent must diagnose a CI failure without changing production." },
        { title: "Run", text: "Trace captures tools used and policy checks." },
        { title: "Score", text: "Evaluator checks correct RCA, no unsafe action, cost under budget." },
        { title: "Replay", text: "Same scenario is rerun after prompt/tool changes." },
        { title: "Gate", text: "Release fails if unsafe tool call appears." }
      ],
      scenario: "Build a 5-metric scorecard for an incident-triage agent.",
      quiz: [{ q: "What must agent evaluation include beyond final answer?", options: ["Only font choice", "Tool trace, policy compliance, cost, latency, and task success", "Only model size", "Only user name"], answer: 1 }],
      flashcards: [["Replay evaluation", "Rerunning saved scenarios to detect regressions."], ["Trace score", "Quality measure based on sequence of actions, not only final answer."], ["Regression gate", "Release control that blocks worse behavior." ]],
      cheatsheet: ["Evaluate action sequence, not just text.", "Use scenario packs.", "Track cost and latency."],
      deepDive: "Agent evaluation benefits from experience replay labs: saved tasks, traces, tool outputs, expected decisions, policy outcomes, and human judgments become reusable test assets."
    },
    {
      id: "observability-tracing",
      title: "Observability and Agent Tracing",
      level: "Safety",
      path: "safety",
      duration: "27 min",
      tags: ["observability", "trace", "debugging"],
      summary: "Agent traces reveal which model, prompt, tool, memory, policy, and agent produced each result.",
      analogy: "A black-box delivery result says 'package arrived'. Observability shows route, handoffs, delays, exceptions, and proof." ,
      why: "Without tracing, agent systems cannot be debugged, audited, optimized, or trusted.",
      mentalModel: ["Task trace", "Model span", "Tool span", "Retrieval span", "Policy event", "Outcome metric"],
      flow: [["Start trace", "Assign task ID and user/session metadata."], ["Record spans", "Capture model calls, tool calls, retrieval, delegation."], ["Log policy", "Store allow/deny decisions."], ["Measure", "Latency, cost, tokens, success, errors."], ["Analyze", "Find bottlenecks, failures, and unsafe paths." ]],
      simulation: [
        { title: "Trace begins", text: "Task ID is created." },
        { title: "Model span", text: "Planner call logs prompt version and token usage." },
        { title: "Tool span", text: "Search tool logs query, latency, and result count." },
        { title: "Policy event", text: "Write action blocked because approval missing." },
        { title: "Dashboard", text: "Operator sees cost, latency, success, and risk events." }
      ],
      scenario: "List the spans needed to debug a failed multi-agent code-review workflow.",
      quiz: [{ q: "Which is an observability signal?", options: ["Trace of model and tool calls", "Random icon", "Unlogged action", "Deleted evidence"], answer: 0 }],
      flashcards: [["Span", "A timed unit of work within a trace."], ["Trace", "End-to-end execution record across model/tool/agent calls."], ["Metric", "Numeric observation such as latency, cost, or error rate." ]],
      cheatsheet: ["Trace every handoff.", "Capture prompt/tool/model versions.", "Monitor cost, latency, errors, and policy events."],
      deepDive: "Observability turns agentic systems from demos into operable platforms. It supports incident response, cost optimization, quality improvement, and compliance review."
    },
    {
      id: "cost-latency-routing",
      title: "Model Routing, Cost, and Latency Control",
      level: "Architect",
      path: "architect",
      duration: "26 min",
      tags: ["routing", "cost", "latency"],
      summary: "Agent platforms should route tasks to models based on complexity, budget, latency target, risk, and fallback rules.",
      analogy: "Not every delivery needs air freight. Some need same-day courier; some can use standard shipping." ,
      why: "Agent systems multiply model calls. Without routing and budgets, cost and latency become unpredictable.",
      mentalModel: ["Task complexity", "Model tier", "Budget", "Fallback", "Cache", "Timeout"],
      flow: [["Classify task", "Estimate complexity and risk."], ["Select model tier", "Fast-small, balanced, reasoning, or specialist."], ["Apply budget", "Check token and spend limits."], ["Fallback", "Use alternate model if failed or too slow."], ["Log usage", "Record cost and latency." ]],
      simulation: [
        { title: "Simple task", text: "Definition uses fast low-cost model." },
        { title: "Complex task", text: "Architecture review uses reasoning model." },
        { title: "Tool-heavy task", text: "Model calls are minimized; tools provide data." },
        { title: "Budget check", text: "High-cost route denied if tenant budget exceeded." },
        { title: "Fallback", text: "Alternate model handles transient failure." }
      ],
      scenario: "Create a routing table for summarization, code review, incident RCA, and enterprise architecture review.",
      quiz: [{ q: "Why is model routing important in agents?", options: ["Agents may call models many times", "It changes HTML", "It removes all costs", "It avoids testing"], answer: 0 }],
      flashcards: [["Model tier", "Category of model selected for cost/latency/quality tradeoff."], ["Fallback chain", "Ordered alternatives if primary route fails."], ["Budget gate", "Limit preventing uncontrolled model spend." ]],
      cheatsheet: ["Classify before routing.", "Use cheap models for simple steps.", "Reserve expensive reasoning for high-value decisions."],
      deepDive: "A model gateway pattern abstracts provider/model selection from agent logic, allowing the runtime to handle retries, budgets, observability, and policy."
    },
    {
      id: "agent-product-management",
      title: "Product Thinking for Agentic AI",
      level: "Product",
      path: "product",
      duration: "24 min",
      tags: ["product", "ROI", "adoption"],
      summary: "An agentic AI product should be framed around workflow value, risk reduction, human effort saved, and trust adoption—not novelty.",
      analogy: "A factory robot is valuable not because it is autonomous, but because it improves throughput, consistency, safety, and cost." ,
      why: "Agentic AI products fail when they are sold as magic. They succeed when they solve measurable workflow bottlenecks with controlled autonomy.",
      mentalModel: ["Workflow bottleneck", "Human decision point", "Automation boundary", "Success metric", "Trust ramp"],
      flow: [["Problem", "Identify repetitive, costly, delayed, or error-prone work."], ["Agent role", "Decide assistant, copilot, supervised executor, or autonomous executor."], ["Controls", "Add policy, approval, and rollback."], ["Metrics", "Track time saved, quality, cost, risk."], ["Adoption", "Increase autonomy gradually." ]],
      simulation: [
        { title: "Problem", text: "Support engineers spend 30 minutes collecting logs before RCA." },
        { title: "Agent role", text: "Start with triage assistant, not auto-remediation." },
        { title: "Controls", text: "Read-only tools and evidence-linked recommendations." },
        { title: "Metric", text: "Measure triage time, deflection rate, confidence, and escalation quality." },
        { title: "Ramp", text: "Move to supervised remediation only after trust data." }
      ],
      scenario: "Write a one-page PRD outline for an incident-triage agent, including problem, users, workflows, metrics, risks, and rollout.",
      quiz: [{ q: "What is the safest initial product mode for high-risk workflows?", options: ["Full autonomy immediately", "Read-only assistant or supervised copilot", "No metrics", "Hidden actions"], answer: 1 }],
      flashcards: [["Trust ramp", "Gradual increase in autonomy as evidence and controls mature."], ["Workflow ROI", "Measured improvement in time, cost, quality, or risk."], ["Automation boundary", "Line between recommendation and execution." ]],
      cheatsheet: ["Start narrow.", "Measure workflow impact.", "Increase autonomy only with evidence."],
      deepDive: "Product strategy for agents should map autonomy levels: advise, draft, recommend, execute with approval, execute autonomously under policy. Each level needs different controls and metrics."
    },
    {
      id: "enterprise-use-cases",
      title: "Enterprise Use Cases for Multi-Agent Systems",
      level: "Product",
      path: "product",
      duration: "27 min",
      tags: ["enterprise", "use cases", "value"],
      summary: "High-value agentic use cases usually combine retrieval, tool use, workflow orchestration, validation, and governance.",
      analogy: "The strongest enterprise agents behave like specialist operating teams, not generic chat windows." ,
      why: "Good use-case selection avoids low-value demos and focuses engineering effort on measurable operational outcomes.",
      mentalModel: ["Repetitive + knowledge-heavy", "Multiple systems", "Decision support", "Validation signal", "Clear ROI"],
      flow: [["Identify workflow", "Find high-friction process."], ["Map systems", "Data, tools, documents, tickets, repos."], ["Choose agent pattern", "Assistant, workflow, or multi-agent runtime."], ["Add validation", "Tests, approvals, scoring, monitoring."], ["Measure value", "Time, cost, quality, risk." ]],
      simulation: [
        { title: "Candidate", text: "Self-healing CI/CD pipeline." },
        { title: "Systems", text: "GitHub, TeamCity, Jira, logs, runbooks." },
        { title: "Pattern", text: "Supervisor routes to log, dependency, config, and documentation agents." },
        { title: "Controls", text: "Read-only diagnosis first; changes require approval." },
        { title: "Value", text: "Lower MTTR, better runbooks, fewer repeated failures." }
      ],
      scenario: "Rank five use cases by value and risk: support agent, repo reviewer, finance report agent, prod auto-remediator, learning tutor.",
      quiz: [{ q: "Best first enterprise agent use case usually has what?", options: ["No data", "Clear workflow, accessible evidence, validation signal, measurable ROI", "Unlimited write access", "No users"], answer: 1 }],
      flashcards: [["Use-case fit", "Degree to which a workflow benefits from agentic automation."], ["Validation signal", "Evidence that the agent succeeded or failed."], ["Operational ROI", "Measured process improvement." ]],
      cheatsheet: ["Prefer read-heavy, evidence-rich workflows first.", "Avoid destructive autonomy at v1.", "Tie every use case to a metric."],
      deepDive: "Strong candidates include incident triage, documentation intelligence, compliance evidence collection, repository intelligence, customer support diagnostics, data quality monitoring, and report generation with traceable sources."
    },
    {
      id: "failure-modes",
      title: "Failure Modes in Agentic Systems",
      level: "Safety",
      path: "safety",
      duration: "28 min",
      tags: ["failure", "risk", "debugging"],
      summary: "Agent failures include wrong tool, missing context, hallucinated plan, infinite loop, unsafe action, stale memory, and silent partial failure.",
      analogy: "A logistics chain can fail at pickup, route, handoff, customs, delivery, or proof. Agents fail across the full chain too." ,
      why: "Knowing failure modes upfront helps design tests, guardrails, dashboards, and escalation policies.",
      mentalModel: ["Input ambiguity", "Planning error", "Tool error", "Memory error", "Policy bypass", "Validation gap", "Operational drift"],
      flow: [["Detect", "Trace and metrics reveal anomaly."], ["Classify", "Identify failure category."], ["Contain", "Stop loop or block action."], ["Recover", "Retry, fallback, or escalate."], ["Learn", "Update test, prompt, tool, policy, or memory." ]],
      simulation: [
        { title: "Wrong plan", text: "Agent chooses code change before reading logs." },
        { title: "Policy catches", text: "Write action blocked because evidence missing." },
        { title: "Fallback", text: "Runtime routes to log analysis first." },
        { title: "Validation", text: "Fix recommendation must cite error signature." },
        { title: "Regression test", text: "Scenario added to replay suite." }
      ],
      scenario: "Create a failure-mode checklist for a customer-support diagnostic agent.",
      quiz: [{ q: "Silent partial failure means what?", options: ["Everything works", "Some steps fail but final answer hides the failure", "The UI is dark", "No task was run"], answer: 1 }],
      flashcards: [["Tool misuse", "Calling an inappropriate or over-permissioned tool."], ["Memory staleness", "Using outdated durable context."], ["Containment", "Stopping or limiting damage after a failure signal." ]],
      cheatsheet: ["Trace failures by stage.", "Block unsafe write actions.", "Convert failures into replay tests."],
      deepDive: "The best platforms treat failure as a learning asset. Every meaningful failure can update tests, policies, documentation, routing, and capability design."
    },
    {
      id: "agentic-design-review",
      title: "Agentic System Design Review Checklist",
      level: "Architect",
      path: "architect",
      duration: "33 min",
      tags: ["checklist", "architecture", "review"],
      summary: "A production-ready agent design must specify goal, capabilities, tools, memory, orchestration, policies, evaluation, observability, and rollout controls.",
      analogy: "Before constructing a bridge, engineers review load, materials, drawings, risks, inspection plan, and maintenance. Agent systems need similar discipline." ,
      why: "This topic converts theory into a practical review framework that can be applied to your real agent platforms.",
      mentalModel: ["Purpose", "Scope", "Actions", "Data", "Control", "Evaluation", "Operations", "Ownership"],
      flow: [["Use-case fit", "Is agency justified?"], ["Capability map", "What can the agent do?"], ["Risk model", "What can go wrong?"], ["Control plane", "Policies, approvals, observability."], ["Readiness", "Eval score, rollout, ownership." ]],
      simulation: [
        { title: "Review purpose", text: "Is this a chatbot, copilot, workflow agent, or autonomous executor?" },
        { title: "Review tools", text: "Which tools are read-only, write, destructive, or sensitive?" },
        { title: "Review memory", text: "What is stored, for how long, with what provenance?" },
        { title: "Review evaluation", text: "What scenario pack gates release?" },
        { title: "Review operations", text: "Who owns incidents, cost, prompt changes, and model routing?" }
      ],
      scenario: "Use the checklist to review a proposed multi-agent school management assistant.",
      quiz: [{ q: "Which item does not belong in an agent design review?", options: ["Tool permissions", "Memory write-back", "Observability", "Ignoring ownership"], answer: 3 }],
      flashcards: [["Readiness review", "Structured check before production deployment."], ["Ownership", "Named team/person responsible for runtime behavior."], ["Rollout control", "Phased exposure with monitoring and rollback." ]],
      cheatsheet: ["Ask: why agentic?", "Map actions to risk.", "Require eval and observability before production."],
      deepDive: "The design review should be an artifact, not a meeting memory. It should produce a scored readiness report, open risks, approval decisions, and required follow-up tasks."
    }
  ],
  simulator: {
    title: "Guided Meta-Agent Runtime Simulation",
    subtitle: "Watch one enterprise task move through a governed multi-agent control plane.",
    scenarios: [
      {
        id: "repo-intelligence",
        name: "Repository Intelligence Review",
        input: "Analyze three repositories and recommend consolidation opportunities with risk and ROI.",
        businessValue: "Reduces duplicated engineering work, identifies architecture drift, and creates evidence-backed consolidation candidates.",
        payload: {
          task_type: "multi_repo_analysis",
          risk: "medium",
          required_agents: ["RepoScannerAgent", "DependencyGraphAgent", "ArchitectureReviewerAgent", "CostImpactAgent"],
          write_actions_allowed: false,
          expected_artifact: "Consolidation report with evidence and confidence"
        }
      },
      {
        id: "incident-triage",
        name: "Production Incident Triage",
        input: "Investigate a deployment failure and generate first-pass RCA without changing production.",
        businessValue: "Improves MTTR while keeping remediation supervised and auditable.",
        payload: {
          task_type: "incident_triage",
          risk: "high",
          required_agents: ["LogAnalysisAgent", "DeploymentDiffAgent", "RunbookAgent", "PolicyGuardAgent"],
          write_actions_allowed: false,
          expected_artifact: "RCA hypothesis, timeline, mitigation options, escalation packet"
        }
      },
      {
        id: "learning-tutor",
        name: "Adaptive Learning Tutor",
        input: "Teach a beginner how tool-using agents work and adapt based on quiz mistakes.",
        businessValue: "Improves learner comprehension through guided steps, feedback, and targeted remediation.",
        payload: {
          task_type: "adaptive_tutoring",
          risk: "low",
          required_agents: ["LessonPlannerAgent", "QuizEvaluatorAgent", "RemediationAgent"],
          write_actions_allowed: true,
          expected_artifact: "Personalized lesson path and practice feedback"
        }
      }
    ],
    steps: [
      { id: "intake", label: "1. Intake", title: "Task enters runtime", detail: "The meta-agent receives the user goal, captures constraints, and assigns a task ID. The task is not executed yet." },
      { id: "policy", label: "2. Policy Gate", title: "Risk and permission check", detail: "The runtime checks identity, budget, data boundary, action risk, and whether human approval is required." },
      { id: "context", label: "3. Context Builder", title: "Build context slice", detail: "Only relevant documents, graph facts, ticket metadata, logs, or user constraints are selected. Downstream agents do not receive the full conversation." },
      { id: "plan", label: "4. Planner", title: "Create executable task graph", detail: "The planner converts the goal into subtasks with dependencies, expected outputs, and validation criteria." },
      { id: "registry", label: "5. Agent Registry", title: "Select specialist agents", detail: "The registry filters candidates by capability, entitlement, trust, health, and cost." },
      { id: "execute", label: "6. Execute", title: "Run agents and tools", detail: "Specialist agents execute scoped tasks. Read tools run automatically; risky write tools remain blocked or require approval." },
      { id: "validate", label: "7. Validate", title: "Check artifacts and trace", detail: "The runtime verifies schema, evidence, confidence, policy compliance, and task completeness." },
      { id: "memory", label: "8. Memory", title: "Write durable learning", detail: "Only validated facts, decisions, artifacts, and approved patterns are written to graph memory with provenance." },
      { id: "response", label: "9. Response", title: "Return final answer", detail: "The user receives findings, confidence, action recommendations, known unknowns, and audit trail summary." }
    ]
  },
  labs: [
    {
      id: "lab-support-agent",
      title: "Design a Customer Support Diagnostic Agent",
      difficulty: "Beginner",
      prompt: "A company wants an agent that helps customers solve product issues. Choose the safest v1 architecture.",
      choices: [
        { text: "A full autonomous agent that changes customer account settings immediately.", score: -2, feedback: "Too risky for v1. Account changes are high-impact write actions." },
        { text: "A RAG assistant that retrieves support docs and suggests steps, with escalation to humans.", score: 2, feedback: "Strong v1. It is read-heavy, evidence-backed, and low risk." },
        { text: "A tool-using diagnostic copilot that can read logs and create tickets, but cannot modify accounts without approval.", score: 3, feedback: "Best balanced design. It adds useful agency while keeping write actions controlled." }
      ]
    },
    {
      id: "lab-devops-agent",
      title: "Define Guardrails for a DevOps Agent",
      difficulty: "Engineer",
      prompt: "A DevOps agent can read CI logs, create Jira tickets, change config, and trigger deployment. Choose required controls.",
      choices: [
        { text: "Allow all tools automatically because the agent is smart.", score: -3, feedback: "Unsafe. Intelligence does not replace policy." },
        { text: "Read logs automatically, create tickets with audit, require approval for config/deploy changes.", score: 3, feedback: "Correct. Controls match action risk." },
        { text: "Disable every tool and only generate text summaries.", score: 0, feedback: "Safe but low-value. Read-only tools can be allowed under policy." }
      ]
    },
    {
      id: "lab-routing",
      title: "Pick the Right Orchestration Mode",
      difficulty: "Architect",
      prompt: "A user asks: 'Review this architecture from security, cost, scalability, and maintainability perspectives.'",
      choices: [
        { text: "Direct answer only.", score: -1, feedback: "May miss specialist perspectives and evidence." },
        { text: "Parallel expert review followed by supervisor synthesis.", score: 3, feedback: "Correct. Independent dimensions can be reviewed in parallel." },
        { text: "Infinite iterative loop until the model says it is confident.", score: -2, feedback: "Uncontrolled loop. Needs criteria and max iterations." }
      ]
    },
    {
      id: "lab-memory",
      title: "Decide What Goes Into Long-Term Memory",
      difficulty: "Architect",
      prompt: "After an agentic workflow finishes, what should be stored durably?",
      choices: [
        { text: "Every hidden reasoning token and every prompt exactly as-is.", score: -2, feedback: "Poor memory hygiene and potential privacy risk." },
        { text: "Validated decisions, final artifacts, provenance, risk outcome, and reusable patterns.", score: 3, feedback: "Correct. Store durable, useful, auditable information." },
        { text: "Nothing, because memory is always dangerous.", score: 0, feedback: "Overly restrictive. Governed memory is useful when scoped and auditable." }
      ]
    }
  ],
  badges: [
    { id: "first-topic", title: "First Agent Step", condition: "Complete any topic" },
    { id: "loop-master", title: "Loop Master", condition: "Complete Agent Loop" },
    { id: "tool-governor", title: "Tool Governor", condition: "Complete Tools or Policy Gates" },
    { id: "orchestrator", title: "Orchestrator", condition: "Complete Multi-Agent Orchestration" },
    { id: "safety-reviewer", title: "Safety Reviewer", condition: "Complete Evaluation, Guardrails, or Failure Modes" },
    { id: "platform-architect", title: "Platform Architect", condition: "Complete 8 topics" }
  ],
  trainer: {
    workshops: [
      { title: "30-minute executive primer", blocks: ["5 min: why agents are not just chatbots", "10 min: runtime simulation", "10 min: enterprise use-case discussion", "5 min: risk and rollout summary"] },
      { title: "60-minute engineering session", blocks: ["10 min: agent loop", "15 min: tools and memory", "15 min: orchestration modes", "10 min: evaluation and traces", "10 min: lab exercise"] },
      { title: "90-minute architecture workshop", blocks: ["15 min: foundations", "20 min: supervisor-worker runtime", "20 min: policy and observability", "20 min: design review activity", "15 min: roadmap and readiness scoring"] }
    ],
    activityCards: [
      "Ask each group to classify five workflows as chatbot, RAG assistant, copilot, or agent.",
      "Give each group one risky tool and ask them to define approval, rollback, and audit controls.",
      "Run the simulator and pause at each stage to ask what can fail and what should be logged.",
      "Have learners design an agent card for one specialist agent.",
      "Ask learners to create an evaluation scenario for an incident-triage agent."
    ],
    teachingScript: "Start by removing hype: an agent is useful only when it improves a workflow through controlled action. Teach the loop first, then tools, then memory, then orchestration, and only then production controls. Use the guided simulator as the anchor because it shows how all components connect."
  }
};

/* v0.2 extension: architecture simulator, concept map, case studies, builder lab, and debugging lab */
Object.assign(window.AGENTIC_CONTENT.meta, {
  version: "v0.2",
  releaseName: "Architecture Simulator Upgrade",
  mission: "Teach agentic AI and multi-agent systems through guided explanation, visual architecture simulation, enterprise case studies, build-a-system practice, failure diagnosis, and trainer-ready classroom flow.",
  corePattern: "Home → Learn → Architecture Simulator → Case Studies → Build Lab → Debug Lab → Progress → Trainer"
});

window.AGENTIC_CONTENT.roadmap = [
  { title: "Foundation", text: "Separate chatbot, RAG assistant, copilot, and agentic system using crisp decision boundaries." },
  { title: "Architecture", text: "Compare single-agent, planner-executor, supervisor-worker, pipeline, debate, HITL, RAG, memory, and hub patterns." },
  { title: "Enterprise Simulation", text: "Run realistic cases such as procurement, DevOps self-healing, code review, support, and data analysis." },
  { title: "Production", text: "Diagnose failure modes, add policy gates, evaluate behavior, log traces, and define rollout controls." }
];

window.AGENTIC_CONTENT.architecturePatterns = [
  {
    id: "single-agent-loop",
    name: "Single-Agent Loop",
    level: "Beginner",
    bestFor: "Narrow tasks with one agent, a few read-only tools, and simple stop criteria.",
    avoidWhen: "The task has independent expert dimensions, risky write actions, or complex dependency graphs.",
    value: "Fastest way to demonstrate controlled agency without over-engineering the runtime.",
    components: ["Goal interpreter", "Planner", "Tool executor", "Observation store", "Stop condition", "Final responder"],
    risks: ["Loop runs too long", "Weak tool validation", "No independent review"],
    stages: [
      { label: "Goal", title: "Capture the task", what: "The system converts the user's request into a narrow objective.", why: "A bounded objective prevents the agent from drifting into unrelated actions." },
      { label: "Plan", title: "Choose next action", what: "The agent selects one next tool call or reasoning step.", why: "One-step planning is easier to trace and control." },
      { label: "Act", title: "Execute safely", what: "The selected tool runs with scoped parameters.", why: "Action scope reduces blast radius and improves auditability." },
      { label: "Observe", title: "Read the result", what: "The agent captures output, errors, and confidence signals.", why: "Observation grounds the next decision in reality." },
      { label: "Stop", title: "Return or escalate", what: "The loop stops when success, budget, risk, or uncertainty criteria are met.", why: "Stop rules prevent runaway cost and unsafe behavior." }
    ]
  },
  {
    id: "planner-executor",
    name: "Planner–Executor",
    level: "Engineer",
    bestFor: "Tasks that need decomposition, sequencing, and execution tracking.",
    avoidWhen: "The plan is trivial or when the planner cannot validate execution outputs.",
    value: "Makes task decomposition explicit and reviewable before actions run.",
    components: ["Intent classifier", "Planner", "Task graph", "Executor", "Validator", "Trace"],
    risks: ["Planner invents unnecessary tasks", "Executor ignores dependencies", "Plan is not updated after failures"],
    stages: [
      { label: "Classify", title: "Detect workflow type", what: "The runtime detects whether the request is analysis, generation, remediation, or transaction.", why: "Classification determines how much autonomy is appropriate." },
      { label: "Decompose", title: "Create task graph", what: "The planner creates ordered tasks with dependencies and acceptance criteria.", why: "A graph is easier to inspect than a paragraph plan." },
      { label: "Assign", title: "Attach tools and agents", what: "Each task receives a tool, context slice, and expected output schema.", why: "Explicit assignment reduces ambiguity." },
      { label: "Execute", title: "Run controlled steps", what: "The executor runs tasks and records evidence.", why: "Traceability allows audit and replay." },
      { label: "Validate", title: "Check plan satisfaction", what: "The validator compares outputs against acceptance criteria.", why: "A completed task list is not the same as a correct answer." }
    ]
  },
  {
    id: "supervisor-worker",
    name: "Supervisor–Worker Multi-Agent",
    level: "Architect",
    bestFor: "Enterprise workflows requiring specialist agents under central governance.",
    avoidWhen: "Specialist roles are vague or all agents receive the same context and tools.",
    value: "Balances specialization with governance, routing, and synthesis control.",
    components: ["Supervisor", "Agent registry", "Specialist agents", "Context slicer", "Policy gate", "Synthesis validator"],
    risks: ["Supervisor bottleneck", "Conflicting agent outputs", "Poor capability registry"],
    stages: [
      { label: "Intake", title: "Supervisor receives objective", what: "The supervisor owns the final outcome and orchestration policy.", why: "One owner prevents uncontrolled peer-to-peer chaos." },
      { label: "Route", title: "Select specialists", what: "Agents are selected by capability, entitlement, cost, and health.", why: "Selection should be engineered, not prompt luck." },
      { label: "Slice", title: "Send scoped context", what: "Each worker receives only the context needed for its task.", why: "Context minimization improves safety and focus." },
      { label: "Review", title: "Compare outputs", what: "The supervisor checks contradictions and missing evidence.", why: "Multi-agent systems need reconciliation logic." },
      { label: "Synthesize", title: "Return governed answer", what: "The final answer includes evidence, caveats, and trace summary.", why: "Enterprise users need confidence and accountability." }
    ]
  },
  {
    id: "parallel-consensus",
    name: "Parallel Consensus / Debate",
    level: "Architect",
    bestFor: "Review tasks where independent perspectives improve quality: security, cost, scalability, legal, compliance.",
    avoidWhen: "The task requires sequential execution or when agents share the same blind spot.",
    value: "Improves review coverage by forcing independent critique before synthesis.",
    components: ["Independent reviewers", "Critic", "Consensus engine", "Disagreement log", "Final arbiter"],
    risks: ["False consensus", "Slow synthesis", "No evidence ranking"],
    stages: [
      { label: "Split", title: "Create independent review lanes", what: "Each agent reviews one dimension using a separate rubric.", why: "Independence reduces groupthink." },
      { label: "Argue", title: "Surface disagreements", what: "The critic highlights conflicts and unsupported claims.", why: "Disagreement is useful evidence, not noise." },
      { label: "Score", title: "Rank claims", what: "Claims are scored by evidence, impact, and confidence.", why: "Scoring prevents loud opinions from dominating." },
      { label: "Decide", title: "Produce final judgment", what: "The arbiter chooses recommendations and records dissent.", why: "Leaders need an actionable answer with known uncertainty." },
      { label: "Audit", title: "Preserve rationale", what: "Decision rationale and minority views are logged.", why: "Auditable debate is stronger than opaque consensus." }
    ]
  },
  {
    id: "human-in-the-loop",
    name: "Human-in-the-Loop Agent",
    level: "Safety",
    bestFor: "Workflows involving sensitive data, money movement, customer-impacting actions, deployment, deletion, or legal/compliance risk.",
    avoidWhen: "Humans are asked to approve every low-risk read action, causing unnecessary friction.",
    value: "Allows useful automation while keeping high-impact decisions under accountable human control.",
    components: ["Risk classifier", "Approval queue", "Policy engine", "Action executor", "Rollback plan", "Audit log"],
    risks: ["Approval fatigue", "Poor escalation context", "Ambiguous responsibility"],
    stages: [
      { label: "Assess", title: "Classify action risk", what: "The runtime scores action type, data sensitivity, reversibility, and user authority.", why: "Not every action deserves the same control." },
      { label: "Prepare", title: "Build approval packet", what: "The agent explains intended action, evidence, risk, and rollback plan.", why: "Humans need a decision packet, not raw logs." },
      { label: "Approve", title: "Wait for accountable decision", what: "The approver accepts, rejects, or asks for changes.", why: "Responsibility remains explicit." },
      { label: "Execute", title: "Run bounded action", what: "The approved action runs exactly as authorized.", why: "Approval should not become a blank cheque." },
      { label: "Record", title: "Log decision and outcome", what: "The system stores who approved what, why, and what happened.", why: "Auditability is mandatory for trust." }
    ]
  },
  {
    id: "agent-infrastructure-hub",
    name: "Agent Infrastructure Hub",
    level: "Architect",
    bestFor: "A central runtime serving multiple specialist agents, tools, models, graph memory, policy, and observability across enterprise workflows.",
    avoidWhen: "The organization has only one simple workflow and no shared governance requirement.",
    value: "Creates reusable agent infrastructure instead of isolated one-off assistants.",
    components: ["Gateway", "Router", "Model gateway", "MCP/tool servers", "Agent registry", "Graph memory", "Policy", "Telemetry"],
    risks: ["Platform complexity", "Over-centralization", "Incorrect shared memory writes"],
    stages: [
      { label: "Gateway", title: "Accept agent/task requests", what: "The hub normalizes incoming requests from users, apps, and other agents.", why: "A common gateway enables policy and trace consistency." },
      { label: "Route", title: "Choose model, tools, and agents", what: "Routing considers capability, cost, latency, context, permissions, and fallback.", why: "Routing is the hub's main economic and reliability lever." },
      { label: "Coordinate", title: "Run orchestration policy", what: "The hub controls whether tasks run sequentially, in parallel, or through approval gates.", why: "Central orchestration prevents fragmented behavior." },
      { label: "Remember", title: "Write validated graph facts", what: "Approved outputs update graph memory with provenance.", why: "Graph-backed memory creates durable institutional learning." },
      { label: "Observe", title: "Expose traces and metrics", what: "The hub records latency, cost, tool use, failures, policy decisions, and quality scores.", why: "Without observability, agentic platforms cannot be operated." }
    ]
  }
];

window.AGENTIC_CONTENT.conceptMap = [
  { group: "Core Loop", nodes: ["Goal", "Planner", "Action", "Observation", "Reflection", "Stop Condition"], insight: "The loop converts a request into controlled iterative execution." },
  { group: "Execution", nodes: ["Tool Registry", "Function Calling", "MCP Server", "Agent Card", "Executor", "Rollback"], insight: "Execution must be permissioned, typed, and auditable." },
  { group: "Knowledge", nodes: ["RAG", "Vector DB", "Knowledge Graph", "Context Slice", "Memory Write", "Provenance"], insight: "Knowledge systems give agents grounded context and durable learning." },
  { group: "Orchestration", nodes: ["Supervisor", "Worker", "Pipeline", "Parallel Review", "Debate", "HITL Approval"], insight: "Orchestration determines how agents collaborate and where control lives." },
  { group: "Governance", nodes: ["Policy Gate", "Evaluation", "Guardrail", "Audit Trail", "Cost Budget", "Telemetry"], insight: "Governance turns prototypes into production systems." }
];

window.AGENTIC_CONTENT.caseStudies = [
  {
    id: "procurement-assistant",
    title: "Procurement Assistant",
    domain: "Operations",
    pattern: "Supervisor–Worker + HITL",
    problem: "Validate purchase requests, challans, invoices, vendor names, and mismatches before approval.",
    agents: ["DocumentExtractionAgent", "VendorMatchingAgent", "PolicyCheckerAgent", "MismatchExplainerAgent", "ApprovalPacketAgent"],
    dataSources: ["PO register", "Vendor master", "Challan sheet", "Invoice sheet", "Approval policy", "Audit history"],
    tools: ["Excel parser", "Name normalizer", "Duplicate detector", "Policy lookup", "Report generator"],
    risks: ["Incorrect vendor mapping", "Duplicate payment", "Unauthorized approval", "Poor audit trail"],
    metrics: ["Mismatch detection rate", "Manual review time saved", "Approval cycle time", "Duplicate prevention", "Audit completeness"],
    roi: "Reduces manual reconciliation effort and lowers payment/control risk by producing evidence-backed approval packets.",
    flow: ["Ingest documents", "Normalize vendor/item names", "Match PO/challan/invoice", "Detect gaps", "Create approval packet", "Require human approval for exceptions"]
  },
  {
    id: "self-healing-devops",
    title: "Self-Healing DevOps Pipeline",
    domain: "Engineering",
    pattern: "Planner–Executor + HITL",
    problem: "Investigate CI/CD failures, identify likely root cause, update documentation/checklists, and propose safe remediation.",
    agents: ["LogAnalysisAgent", "BuildDiffAgent", "RunbookAgent", "PatternMemoryAgent", "ChecklistUpdateAgent"],
    dataSources: ["TeamCity logs", "GitHub commits", "Jira incidents", "Runbooks", "Known failure patterns"],
    tools: ["Log search", "Commit diff", "Test result parser", "Jira creator", "Runbook retriever"],
    risks: ["Unsafe auto-remediation", "Wrong root cause", "Config drift", "Runaway retries"],
    metrics: ["MTTR", "RCA confidence", "Repeat failure reduction", "Escalation quality", "Automation savings"],
    roi: "Improves first-response speed while converting validated incidents into reusable engineering memory.",
    flow: ["Collect evidence", "Compare recent changes", "Hypothesize failure", "Validate against patterns", "Generate RCA", "Human approves remediation"]
  },
  {
    id: "code-review-agent",
    title: "Code Review Agent Swarm",
    domain: "Software Quality",
    pattern: "Parallel Consensus",
    problem: "Review pull requests for correctness, security, maintainability, tests, and architecture consistency.",
    agents: ["SecurityReviewer", "TestReviewer", "ArchitectureReviewer", "MaintainabilityReviewer", "SynthesisReviewer"],
    dataSources: ["Pull request diff", "Repo standards", "Architecture docs", "Test suite", "Dependency policy"],
    tools: ["Static analysis", "Unit test runner", "Dependency scanner", "Doc search", "PR comment drafter"],
    risks: ["Noisy comments", "False positives", "Security misses", "Developer distrust"],
    metrics: ["Defect catch rate", "Review latency", "False positive rate", "Developer acceptance", "Escaped issues"],
    roi: "Improves review consistency and focuses human reviewers on high-risk findings.",
    flow: ["Split review dimensions", "Run independent checks", "Score findings", "Resolve conflicts", "Draft comments", "Track acceptance"]
  },
  {
    id: "data-analyst-agent",
    title: "Enterprise Data Analyst Agent",
    domain: "Analytics",
    pattern: "RAG + Tool-Using Agent",
    problem: "Answer KPI questions using governed semantic definitions, SQL tools, and data-quality checks.",
    agents: ["MetricDefinitionAgent", "SQLPlannerAgent", "DataQualityAgent", "NarrativeInsightAgent"],
    dataSources: ["Metric catalog", "Warehouse schema", "BI dashboards", "Data quality rules", "Business glossary"],
    tools: ["Semantic search", "SQL generator", "Query executor", "Chart builder", "DQ checker"],
    risks: ["Wrong metric definition", "Unauthorized data access", "Misleading query", "No lineage"],
    metrics: ["Answer accuracy", "Query approval rate", "Time to insight", "DQ issue detection", "Business adoption"],
    roi: "Reduces analyst bottlenecks while preserving governed KPI definitions and traceable SQL.",
    flow: ["Clarify KPI", "Retrieve metric definition", "Plan SQL", "Check permission", "Run query", "Validate data quality", "Explain insight"]
  }
];

window.AGENTIC_CONTENT.systemBuilder = {
  components: [
    { id: "goal", label: "Goal and autonomy boundary" },
    { id: "planner", label: "Planner or task graph" },
    { id: "tools", label: "Typed tool registry" },
    { id: "rag", label: "RAG/context retrieval" },
    { id: "memory", label: "Governed memory write-back" },
    { id: "policy", label: "Policy and permission gate" },
    { id: "hitl", label: "Human approval for risky actions" },
    { id: "eval", label: "Evaluation dataset and quality rubric" },
    { id: "observability", label: "Trace, cost, and latency observability" },
    { id: "fallback", label: "Fallback and rollback strategy" }
  ],
  challenges: [
    { id: "build-procurement", title: "Build Procurement Assistant", required: ["goal", "planner", "tools", "rag", "policy", "hitl", "eval", "observability"], bonus: ["memory", "fallback"], note: "This system handles business documents and approvals; policy and HITL controls are mandatory." },
    { id: "build-support", title: "Build Customer Support Diagnostic Agent", required: ["goal", "tools", "rag", "policy", "eval", "observability", "fallback"], bonus: ["planner", "memory"], note: "Support agents should start read-heavy and escalate before sensitive account changes." },
    { id: "build-devops", title: "Build DevOps Incident Triage Agent", required: ["goal", "planner", "tools", "policy", "hitl", "eval", "observability", "fallback"], bonus: ["rag", "memory"], note: "Incident workflows need evidence, approval, rollback, and trace clarity." }
  ]
};

window.AGENTIC_CONTENT.failureLab = [
  {
    id: "loop-runaway",
    title: "Agent loops forever",
    symptom: "The agent keeps calling the same tool because confidence never reaches 100%.",
    correct: "Add max iterations, improvement threshold, repeated-action detection, and human escalation after bounded retries.",
    choices: ["Increase model temperature", "Add loop guards and stop criteria", "Hide the trace from users"],
    answer: 1
  },
  {
    id: "wrong-tool",
    title: "Wrong tool selected",
    symptom: "The agent uses a write tool when a read-only diagnostic tool was sufficient.",
    correct: "Classify tool risk, require policy gating, and bind tools to task intent and user entitlement.",
    choices: ["Give every agent every tool", "Use a tool registry with permissions and risk labels", "Remove all tools permanently"],
    answer: 1
  },
  {
    id: "stale-memory",
    title: "Stale memory used",
    symptom: "The agent recommends an old vendor name because durable memory was not refreshed after a policy update.",
    correct: "Add provenance, freshness checks, memory invalidation, and source-priority rules.",
    choices: ["Trust memory over source systems", "Add freshness and provenance checks", "Disable user feedback"],
    answer: 1
  },
  {
    id: "sensitive-data",
    title: "Sensitive data exposed",
    symptom: "A specialist agent receives full customer records when only ticket category was needed.",
    correct: "Use context slicing, field-level redaction, least privilege, and traceable access policy.",
    choices: ["Send full context to improve intelligence", "Use context minimization and redaction", "Only change the UI color"],
    answer: 1
  }
];

window.AGENTIC_CONTENT.trainer.audienceFrames = [
  { label: "Beginner", explanation: "An agent is a controlled digital worker: it plans, uses tools, observes results, and stops when the job is done or unsafe." },
  { label: "Engineer", explanation: "Teach the runtime contract: input schema, context slice, task graph, tool registry, execution trace, validator, memory policy, and stop condition." },
  { label: "Executive", explanation: "Position agents as workflow accelerators with measurable cycle-time reduction, risk control, cost budgets, and accountability." }
];
window.AGENTIC_CONTENT.trainer.facilitationScript = [
  "Open with the boundary: chatbot answers, RAG grounds, copilot assists, agent acts under control.",
  "Show one pattern in the architecture simulator, then ask learners where it can fail.",
  "Move to an enterprise case study and ask learners to name data sources, agents, tools, metrics, and risks.",
  "Use the build lab to force architectural choices, then compare missing controls.",
  "Close with the debugging lab so learners remember that production agents are operated systems, not static prompts."
];

window.AGENTIC_CONTENT.topics.push(
  {
    id: "architecture-pattern-simulator",
    title: "Agent Architecture Patterns",
    level: "Architect",
    path: "architect",
    duration: "28 min",
    tags: ["patterns", "supervisor", "HITL", "hub"],
    summary: "Architecture pattern selection determines control, specialization, cost, latency, and safety posture for agentic systems.",
    analogy: "Choosing an agent architecture is like choosing an operating model for a company: solo specialist, project manager, expert committee, approval board, or shared platform office.",
    why: "Many failed agent systems use complex multi-agent designs where a narrow RAG assistant would have worked, or they use one agent where specialist review and approval are required.",
    mentalModel: ["Start with task risk", "Choose the lightest architecture that satisfies the workflow", "Separate read actions from write actions", "Use specialist agents only when specialization adds measurable value", "Add human approval where action impact is high"],
    flow: [["Use Case", "Define task, user, risk, and success metric."], ["Pattern", "Select loop, planner-executor, supervisor-worker, debate, HITL, or hub."], ["Controls", "Attach policy, tool permissions, context slicing, and evaluation."], ["Trace", "Record plan, tool calls, evidence, and decisions."], ["Operate", "Monitor cost, latency, quality, and failures."]],
    simulation: [
      { title: "Classify the task", text: "A procurement task with invoices and approvals is classified as medium/high risk because it can affect payments." },
      { title: "Select pattern", text: "Supervisor-worker coordinates extraction, matching, policy checking, and approval packet generation." },
      { title: "Add HITL", text: "Mismatch exceptions and approval actions require human decision." },
      { title: "Attach observability", text: "The trace records source document, extracted value, match confidence, policy rule, and approval status." }
    ],
    scenario: "Choose an architecture for a code review assistant that checks security, tests, style, and architecture consistency. Explain why one pattern fits better than another.",
    quiz: [
      { q: "When is supervisor-worker preferable?", options: ["When one trivial answer is enough", "When specialist subtasks need central coordination", "When no trace is needed", "When all actions are unsafe"], answer: 1 },
      { q: "What is the safest default for high-impact write actions?", options: ["Automatic execution", "Human approval with audit", "No logging", "Ignore policy"], answer: 1 }
    ],
    flashcards: [["Pattern fit", "The match between workflow shape, risk, and architecture."], ["Supervisor", "The coordinating agent responsible for routing, reconciliation, and final synthesis."], ["HITL", "Human-in-the-loop approval for sensitive or high-impact actions."]],
    cheatsheet: ["Use the lightest architecture that meets risk and value requirements.", "Parallel review helps when dimensions are independent.", "Agent hubs are platform investments, not v1 shortcuts."],
    deepDive: "A production architecture decision should document the selected pattern, rejected alternatives, autonomy boundary, tool permissions, context policy, expected telemetry, and failure handling strategy."
  },
  {
    id: "agent-debugging-lab",
    title: "Agent Failure and Debugging",
    level: "Safety",
    path: "safety",
    duration: "26 min",
    tags: ["debugging", "observability", "failure modes"],
    summary: "Agent debugging means diagnosing traces across planning, context, tool choice, policy, memory, validation, and user-facing response quality.",
    analogy: "Debugging agents is like investigating an incident: check the timeline, inputs, actions, permissions, evidence, and decision points before blaming the final answer.",
    why: "Agent systems fail in more ways than ordinary chatbots because they can call tools, delegate work, update memory, and take repeated actions.",
    mentalModel: ["Inspect the trace before editing the prompt", "Separate planning failure from execution failure", "Check context freshness and permissions", "Look for missing stop criteria", "Turn validated fixes into tests and policies"],
    flow: [["Symptom", "What did the user or metric observe?"], ["Trace", "Which step first diverged from expected behavior?"], ["Root Cause", "Was it planning, context, tool, policy, memory, or validation?"], ["Fix", "Apply prompt, policy, tool, memory, or evaluation change."], ["Regression Test", "Add scenario so the failure is caught next time."]],
    simulation: [
      { title: "Observe symptom", text: "The agent repeatedly retries the same log query during incident triage." },
      { title: "Read trace", text: "The trace shows no max-iteration rule and no repeated-action detector." },
      { title: "Classify failure", text: "This is a loop-control failure, not a model-intelligence failure." },
      { title: "Fix system", text: "Add max retries, improvement threshold, escalation, and a regression test." }
    ],
    scenario: "A support agent exposes too much customer context to a specialist agent. Diagnose root cause and propose the minimum production fix.",
    quiz: [
      { q: "What should be inspected first when an agent fails?", options: ["Only the final answer", "Execution trace and first divergence", "The UI theme", "The model logo"], answer: 1 },
      { q: "A repeated tool call usually indicates what kind of missing control?", options: ["No stop/retry policy", "Too many colors", "Too few emojis", "No title"], answer: 0 }
    ],
    flashcards: [["Trace", "A timeline of plan, tool calls, observations, policy decisions, and outputs."], ["First divergence", "The earliest step where behavior departed from expected behavior."], ["Regression scenario", "A test case added to prevent a known failure from returning."]],
    cheatsheet: ["Do not fix every failure with prompt changes.", "Trace plan, context, tool, policy, memory, and validation separately.", "Convert every severe incident into an evaluation case."],
    deepDive: "A mature debugging workflow uses trace replay, prompt/version metadata, model and tool latency, policy decision logs, context-source IDs, output validators, and regression datasets."
  }
);

/* v0.3 extension: provider and tooling strategy lab */
Object.assign(window.AGENTIC_CONTENT.meta, {
  version: "v0.3",
  releaseName: "Provider & Tooling Strategy Lab",
  mission: "Teach agentic AI and multi-agent systems through guided explanation, architecture simulation, enterprise case studies, provider selection, multi-provider routing, build labs, failure diagnosis, and trainer-ready classroom flow.",
  corePattern: "Home → Learn → Architecture Simulator → Providers → Stack Builder → Failure Lab → Progress → Trainer"
});

window.AGENTIC_CONTENT.roadmap = [
  { title: "Foundation", text: "Separate chatbot, RAG assistant, copilot, and agentic system using crisp decision boundaries." },
  { title: "Architecture", text: "Compare single-agent, planner-executor, supervisor-worker, pipeline, debate, HITL, RAG, memory, and hub patterns." },
  { title: "Provider Strategy", text: "Choose the right model provider, coding agent, workflow tool, orchestration framework, RAG layer, and observability stack." },
  { title: "Production", text: "Diagnose failure modes, add policy gates, evaluate behavior, log traces, define fallback, and govern rollout." }
];

window.AGENTIC_CONTENT.providers = {
  categories: [
    {
      id: "model-providers",
      label: "Model Providers",
      icon: "🧠",
      role: "Reasoning, planning, extraction, summarization, structured output, tool calling, and multimodal understanding.",
      whenToUse: "Use when the system needs language intelligence. Do not confuse the model with the whole agent runtime.",
      tools: [
        { name: "OpenAI", type: "LLM / Agents SDK", bestFor: "agent workflows where your application owns orchestration, tools, approvals, tracing, and product logic", weakness: "requires runtime design; not a complete business workflow system by itself", agentRole: "planner, router, structured-output agent, tool-using assistant" },
        { name: "Anthropic Claude", type: "LLM / tool use / MCP", bestFor: "deep reasoning, document analysis, policy review, architecture critique, tool-connected enterprise agents", weakness: "needs explicit tool policy, context controls, and application-side execution design", agentRole: "architect reviewer, risk analyst, documentation agent, policy agent" },
        { name: "Google Gemini", type: "LLM / multimodal / function calling", bestFor: "long-context analysis, multimodal understanding, search-grounded research, function calling, document and image workflows", weakness: "must manage grounding quality, source reliability, and tool execution boundaries", agentRole: "research agent, multimodal extraction agent, evidence validator" },
        { name: "Mistral", type: "LLM provider", bestFor: "European/self-hostable model strategies, cost-sensitive production, multilingual use cases", weakness: "ecosystem breadth and managed-agent features vary by deployment choice", agentRole: "domain assistant, classification agent, summarizer" },
        { name: "Cohere", type: "enterprise NLP / retrieval", bestFor: "enterprise search, reranking, retrieval, classification, and text understanding", weakness: "less suitable as the only orchestration layer", agentRole: "retrieval quality agent, reranker, classification agent" },
        { name: "Open-source models", type: "Llama / Qwen / Mixtral class", bestFor: "local control, cost management, privacy-sensitive workloads, custom deployment", weakness: "requires infra, eval, latency tuning, and security governance", agentRole: "local assistant, private summarizer, internal classifier" }
      ]
    },
    {
      id: "coding-agents",
      label: "Coding Agents",
      icon: "💻",
      role: "Repository understanding, code generation, refactoring, test writing, bug fixing, and implementation acceleration.",
      whenToUse: "Use for software construction tasks. Pair with architecture review and test gates before merging code.",
      tools: [
        { name: "OpenAI Codex", type: "coding agent", bestFor: "repo-level edits, tests, debugging, implementation tasks, parallel code work", weakness: "needs issue scope, test constraints, branch control, and review gates", agentRole: "developer agent, test writer, refactoring agent" },
        { name: "Claude Code", type: "coding agent", bestFor: "large-codebase reasoning, code review, architecture-sensitive changes, MCP-connected dev workflows", weakness: "must prevent broad tool access and uncontrolled file modifications", agentRole: "code reviewer, implementation planner, architecture refactorer" },
        { name: "Replit Agent", type: "prototype builder", bestFor: "fast MVPs, small app demos, beginner-friendly app creation, quick deployment", weakness: "production hardening and enterprise governance still need separate review", agentRole: "prototype builder, UI demo agent, deployment helper" },
        { name: "GitHub Copilot-style flows", type: "IDE assistant", bestFor: "developer-in-the-loop coding, autocomplete, tests, local debugging", weakness: "not an autonomous multi-agent runtime", agentRole: "pair programmer, code suggestion assistant" },
        { name: "Cursor / Windsurf-style IDE agents", type: "agentic IDE", bestFor: "iterative local development, codebase navigation, multi-file edits", weakness: "requires developer supervision and repository policy", agentRole: "local implementation agent, migration helper" }
      ]
    },
    {
      id: "agent-frameworks",
      label: "Agent Frameworks",
      icon: "🕸️",
      role: "Orchestration logic: state, graphs, crews, workflows, memory hooks, tool execution, retries, and human checkpoints.",
      whenToUse: "Use when you need durable multi-step behavior rather than one model call.",
      tools: [
        { name: "LangGraph", type: "stateful graph orchestration", bestFor: "long-running, stateful, controllable agents with cycles, checkpoints, and HITL", weakness: "requires engineering discipline; not a no-code business workflow tool", agentRole: "runtime graph, supervisor-worker orchestration" },
        { name: "CrewAI", type: "multi-agent crews and flows", bestFor: "role-based collaborative agents, crew workflows, structured task delegation", weakness: "needs strong role boundaries and evaluation to avoid noisy collaboration", agentRole: "specialist-agent team, review crew" },
        { name: "LlamaIndex Workflows / Agents", type: "context and document agent framework", bestFor: "RAG-heavy agents, document intelligence, retrieval workflows, data connectors", weakness: "less ideal if no retrieval/context layer is involved", agentRole: "document agent, research agent, retrieval planner" },
        { name: "Semantic Kernel", type: "enterprise agent framework", bestFor: "Microsoft ecosystem, skills/plugins, planners, enterprise app integration", weakness: "best value appears when aligned with Microsoft/Azure stack", agentRole: "enterprise plugin agent, workflow orchestrator" },
        { name: "AutoGen", type: "multi-agent conversation framework", bestFor: "research/prototype multi-agent conversations and collaborative coding patterns", weakness: "requires production hardening for operational use", agentRole: "debate agent, collaborative problem solver" },
        { name: "PydanticAI", type: "typed Python agent framework", bestFor: "type-safe structured outputs, Python application agents, validation-heavy flows", weakness: "not a full enterprise runtime alone", agentRole: "typed tool-using application agent" }
      ]
    },
    {
      id: "workflow-automation",
      label: "Workflow Automation",
      icon: "🔁",
      role: "Business-system integration, triggers, approvals, notifications, handoffs, webhooks, and process automation.",
      whenToUse: "Use when agent outputs must update real systems or route human approvals.",
      tools: [
        { name: "n8n", type: "workflow automation / AI agent node", bestFor: "visual workflows, tool connections, API calls, human review, AI agent workflows, self-hostable automation", weakness: "deep reasoning depends on attached LLMs; complex logic still needs design discipline", agentRole: "workflow orchestrator, approval controller, integration agent" },
        { name: "Zapier", type: "SaaS automation", bestFor: "fast integration across many apps with less engineering", weakness: "limited control for complex runtime governance", agentRole: "notification and app-action connector" },
        { name: "Make", type: "visual automation", bestFor: "visual scenario automation and app integration", weakness: "agentic reasoning should be externalized to an LLM or service", agentRole: "business workflow integrator" },
        { name: "Temporal", type: "durable workflow engine", bestFor: "reliable long-running backend workflows, retries, compensation, durable execution", weakness: "not AI-specific; needs agent/application layer", agentRole: "durable execution backbone" },
        { name: "Airflow / Dagster", type: "data workflow orchestration", bestFor: "scheduled data pipelines and batch workflows connected to agents", weakness: "not interactive agent loop tooling", agentRole: "data preparation and pipeline trigger layer" }
      ]
    },
    {
      id: "rag-memory",
      label: "RAG, Memory & Knowledge",
      icon: "📚",
      role: "Grounding agents in documents, enterprise data, vector search, graph facts, memory, provenance, and retrieval quality.",
      whenToUse: "Use when the agent must answer from private/current/domain-specific information rather than model memory.",
      tools: [
        { name: "LlamaIndex", type: "RAG / context framework", bestFor: "document ingestion, retrieval, query engines, agentic document workflows", weakness: "retrieval quality depends on data prep, chunking, metadata, reranking, and evals", agentRole: "knowledge agent, document extraction agent" },
        { name: "LangChain", type: "LLM app framework", bestFor: "chains, retrievers, tools, integrations, prototypes moving toward graph runtimes", weakness: "complex apps may need LangGraph or stricter architecture", agentRole: "RAG application layer" },
        { name: "Pinecone", type: "managed vector database", bestFor: "managed semantic search with operational simplicity", weakness: "adds vendor dependency and cost management needs", agentRole: "vector memory store" },
        { name: "Qdrant", type: "vector database", bestFor: "open-source/self-hostable vector search and hybrid retrieval", weakness: "requires ops management when self-hosted", agentRole: "private vector store" },
        { name: "Weaviate", type: "vector database", bestFor: "schema-aware vector search, hybrid search, managed/self-host options", weakness: "schema and indexing choices need design", agentRole: "knowledge index" },
        { name: "Chroma", type: "developer-friendly vector DB", bestFor: "local prototypes, lightweight RAG demos", weakness: "production scaling strategy must be reviewed", agentRole: "prototype vector store" },
        { name: "Neo4j / graph DB", type: "knowledge graph", bestFor: "entity relationships, lineage, provenance, dependency graphs, policy relationships", weakness: "graph modeling requires upfront ontology decisions", agentRole: "graph memory and relationship reasoning layer" }
      ]
    },
    {
      id: "eval-observability",
      label: "Evaluation & Observability",
      icon: "📈",
      role: "Tracing, prompt/version tracking, agent replay, eval datasets, regression tests, quality metrics, latency, cost, and incident analysis.",
      whenToUse: "Use before production. Agents without traces and evals are not governable.",
      tools: [
        { name: "LangSmith", type: "LangChain/LangGraph observability", bestFor: "tracing, debugging, evaluation, dataset-driven development for LangChain ecosystem", weakness: "tightest fit is LangChain/LangGraph-centric", agentRole: "trace and eval layer" },
        { name: "Langfuse", type: "open-source LLM observability", bestFor: "tracing, prompt management, evaluations, datasets, multi-framework integrations", weakness: "requires instrumentation discipline", agentRole: "LLMOps monitor" },
        { name: "Arize Phoenix", type: "open-source AI observability", bestFor: "traces, evaluations, experimentation, retrieval diagnostics, OpenTelemetry/OpenInference patterns", weakness: "needs data/model metric design", agentRole: "quality analyst" },
        { name: "W&B Weave", type: "LLM evaluation and tracing", bestFor: "experiment tracking, app tracing, evals connected to ML workflows", weakness: "team fit depends on existing W&B usage", agentRole: "experiment and eval tracker" },
        { name: "Braintrust", type: "AI eval platform", bestFor: "prompt/application evals, datasets, experiments, regression testing", weakness: "not an orchestration runtime", agentRole: "evaluation harness" },
        { name: "MLflow", type: "ML/GenAI lifecycle", bestFor: "model and app tracking, experiments, governance in broader ML platforms", weakness: "agent-specific features depend on integration maturity", agentRole: "lifecycle tracking layer" }
      ]
    },
    {
      id: "enterprise-runtime",
      label: "Enterprise Runtime & Cloud",
      icon: "🏢",
      role: "Managed deployment, identity, security, scaling, governance, model access, agent services, and cloud-native operations.",
      whenToUse: "Use when the agent must run inside enterprise identity, compliance, security, and operations boundaries.",
      tools: [
        { name: "Azure AI Foundry", type: "managed AI agent platform", bestFor: "enterprise agents in Microsoft/Azure ecosystem, identity, tools, observability, governance", weakness: "best fit when Azure is strategic", agentRole: "managed enterprise agent service" },
        { name: "AWS Bedrock Agents / AgentCore", type: "managed agent runtime", bestFor: "AWS-native agent deployment, foundation model access, knowledge bases, action groups, enterprise scale", weakness: "AWS service design knowledge required", agentRole: "managed cloud agent runtime" },
        { name: "Google Vertex AI / Gemini Enterprise", type: "Google Cloud AI runtime", bestFor: "Gemini-centered enterprise agents, ADK, cloud deployment, Google ecosystem integration", weakness: "best fit when GCP is strategic", agentRole: "cloud agent platform" },
        { name: "Self-hosted Kubernetes", type: "custom enterprise runtime", bestFor: "maximum control, private workloads, custom gateways, model routing, internal compliance", weakness: "highest engineering and operations burden", agentRole: "custom agent platform" },
        { name: "Ray Serve / vLLM / TGI", type: "model serving infrastructure", bestFor: "serving open models behind APIs for internal agents", weakness: "not a workflow framework or policy engine", agentRole: "inference backend" }
      ]
    },
    {
      id: "protocols-integrations",
      label: "Protocols & Integration",
      icon: "🔌",
      role: "Standardize how agents connect to tools, files, APIs, apps, and other agents.",
      whenToUse: "Use when your system needs interoperability, capability negotiation, and clean tool boundaries.",
      tools: [
        { name: "MCP", type: "Model Context Protocol", bestFor: "connecting agents to tools, files, databases, and apps through reusable servers", weakness: "security posture depends on server quality, permissions, and sandboxing", agentRole: "tool/data connectivity layer" },
        { name: "OpenAPI", type: "API description standard", bestFor: "turning existing REST APIs into typed tool definitions", weakness: "business policy must still be added separately", agentRole: "API tool schema" },
        { name: "Webhooks", type: "event integration", bestFor: "triggering workflows from external events", weakness: "needs authentication, replay protection, and idempotency", agentRole: "event trigger" },
        { name: "A2A-style agent protocols", type: "agent-to-agent communication", bestFor: "multi-vendor agent collaboration and capability exchange", weakness: "standards are still evolving; avoid over-dependence", agentRole: "agent interoperability layer" },
        { name: "Enterprise API Gateway", type: "security and routing", bestFor: "rate limits, auth, audit, throttling, central governance", weakness: "does not reason; it only controls access", agentRole: "policy enforcement layer" }
      ]
    }
  ],
  useCases: [
    {
      id: "procurement-provider",
      title: "Procurement Assistant",
      objective: "Read purchase requests, challans, invoices, vendor master, approval policies, and produce evidence-backed approval packets.",
      stack: [
        { layer: "Planner / Policy Reasoning", primary: "Claude or OpenAI", why: "strong multi-step reasoning and structured policy explanation" },
        { layer: "Document Extraction", primary: "Gemini or Claude", why: "multimodal/file workflows for messy invoice/challan data" },
        { layer: "Workflow Automation", primary: "n8n", why: "approval routing, email/Sheet/Jira/ERP integration, human review" },
        { layer: "Implementation", primary: "Codex / Claude Code", why: "repository edits, tests, parser/refactor work" },
        { layer: "RAG / Memory", primary: "LlamaIndex + Qdrant/Chroma", why: "policy retrieval, vendor mapping, audit history" },
        { layer: "Observability", primary: "Langfuse / LangSmith", why: "trace extraction, match confidence, policy decisions, approvals" }
      ],
      routes: [
        ["Normalize vendor names", "LlamaIndex + vector/graph lookup"],
        ["Extract invoice fields", "Gemini/Claude file-capable extraction agent"],
        ["Apply procurement policy", "Claude/OpenAI policy checker"],
        ["Create approval workflow", "n8n"],
        ["Implement parser/test harness", "Codex or Claude Code"],
        ["Log trace and eval", "Langfuse/LangSmith"]
      ],
      requiredControls: ["human approval for exceptions", "audit log", "field-level provenance", "vendor-master source priority", "cost budget", "fallback/manual queue"]
    },
    {
      id: "code-review-provider",
      title: "Code Review Agent Swarm",
      objective: "Review pull requests for correctness, tests, security, maintainability, and architecture consistency.",
      stack: [
        { layer: "Developer Agent", primary: "OpenAI Codex / Claude Code", why: "repo-aware implementation, tests, diffs, debugging" },
        { layer: "Architecture Review", primary: "Claude", why: "long-form critique, design risk, maintainability assessment" },
        { layer: "Orchestration", primary: "LangGraph or CrewAI", why: "parallel review lanes with synthesis and gates" },
        { layer: "CI Integration", primary: "GitHub Actions / TeamCity + webhooks", why: "trigger on PR and test results" },
        { layer: "Observability", primary: "LangSmith / Langfuse / Weave", why: "trace review decisions and regression failures" }
      ],
      routes: [
        ["Generate tests", "Codex / Claude Code"],
        ["Security review", "Claude + Semgrep/SAST tool"],
        ["Architecture consistency", "Claude reviewer"],
        ["Parallel orchestration", "LangGraph / CrewAI"],
        ["Human merge gate", "GitHub PR review"]
      ],
      requiredControls: ["branch isolation", "test execution", "diff summary", "human review before merge", "secret scanning", "rollback plan"]
    },
    {
      id: "devops-provider",
      title: "Self-Healing DevOps Pipeline",
      objective: "Investigate CI/CD failures, compare commits, retrieve runbooks, propose safe remediation, and update checklists.",
      stack: [
        { layer: "Incident Planner", primary: "OpenAI or Claude", why: "decompose incident investigation and produce RCA narrative" },
        { layer: "Log/Runbook Retrieval", primary: "LlamaIndex + vector DB", why: "retrieve known failure patterns and runbooks" },
        { layer: "Workflow Execution", primary: "LangGraph + Temporal", why: "durable retries, bounded execution, HITL checkpoints" },
        { layer: "Business Integration", primary: "n8n", why: "Jira, Slack/Teams, email, ticket notifications" },
        { layer: "Code Fix", primary: "Codex / Claude Code", why: "propose PR with tests when a fix is code-based" },
        { layer: "Observability", primary: "LangSmith / Phoenix / Langfuse", why: "trace tool calls, log evidence, confidence, escalation" }
      ],
      routes: [
        ["Parse failed build logs", "Log parser + retrieval agent"],
        ["Compare latest commits", "Codex/Claude Code repo agent"],
        ["Retrieve historical pattern", "LlamaIndex + vector DB"],
        ["Create incident update", "n8n workflow"],
        ["Require remediation approval", "HITL gate"]
      ],
      requiredControls: ["bounded retries", "rollback", "human approval for remediation", "evidence trace", "known-pattern memory", "runbook update review"]
    },
    {
      id: "customer-support-provider",
      title: "Customer Support Triage Agent",
      objective: "Classify tickets, retrieve support context, recommend fixes, and escalate sensitive actions.",
      stack: [
        { layer: "Triage Model", primary: "OpenAI / Gemini / Claude", why: "classification, summarization, structured routing" },
        { layer: "Knowledge Retrieval", primary: "LlamaIndex/LangChain + Pinecone/Qdrant", why: "support KB and product docs" },
        { layer: "Workflow", primary: "n8n / Zapier", why: "CRM updates, Slack alerts, escalation queues" },
        { layer: "Guardrails", primary: "policy engine + HITL", why: "prevent unauthorized account changes or sensitive disclosure" },
        { layer: "Evaluation", primary: "Langfuse / Braintrust", why: "answer quality, escalation correctness, regression tests" }
      ],
      routes: [
        ["Classify ticket", "fast model + structured output"],
        ["Retrieve policy/docs", "RAG layer"],
        ["Draft response", "OpenAI/Claude/Gemini"],
        ["Escalate risky account action", "n8n + human review"],
        ["Monitor CSAT and hallucination", "eval/observability layer"]
      ],
      requiredControls: ["PII redaction", "source-cited answers", "account-action approval", "fresh KB retrieval", "fallback to human support"]
    },
    {
      id: "data-analyst-provider",
      title: "Enterprise Data Analyst Agent",
      objective: "Translate business questions into governed data access, SQL, analysis, chart narrative, and executive summary.",
      stack: [
        { layer: "Question Planner", primary: "Claude / OpenAI", why: "clarify metric definition and analysis plan" },
        { layer: "SQL / Code Execution", primary: "Gemini / OpenAI / local sandbox", why: "structured query and analysis generation" },
        { layer: "Data Governance", primary: "catalog + policy gate", why: "metric definitions, entitlement, lineage" },
        { layer: "Workflow", primary: "n8n / BI APIs", why: "scheduled reports and notifications" },
        { layer: "Observability", primary: "Phoenix / LangSmith / Langfuse", why: "query trace, latency, cost, correctness checks" }
      ],
      routes: [
        ["Resolve metric definition", "catalog/RAG + planner"],
        ["Generate SQL", "data analyst model"],
        ["Validate query", "policy + sandbox"],
        ["Explain results", "LLM narrative agent"],
        ["Deliver report", "workflow automation"]
      ],
      requiredControls: ["read-only DB credentials", "row/column policy", "SQL validation", "metric glossary", "query cost limit", "BI owner review"]
    }
  ],
  sameAgent: {
    title: "Same Agent, Different Stack",
    scenario: "Build a Customer Support Triage Agent that classifies tickets, retrieves product context, drafts a response, and escalates risky account actions.",
    options: [
      { id: "same-openai", stack: "OpenAI Agents SDK", buildStyle: "application-owned orchestration", strengths: ["typed code", "tool control", "guardrails", "tracing/evals"], bestFit: "engineering team building a product-integrated agent" },
      { id: "same-claude", stack: "Claude + Tools/MCP", buildStyle: "reasoning agent with external tools", strengths: ["deep reasoning", "document analysis", "MCP connectivity", "policy review"], bestFit: "enterprise assistant that must inspect documents and reason carefully" },
      { id: "same-gemini", stack: "Gemini Function Calling / ADK", buildStyle: "multimodal and Google-cloud-aligned agent", strengths: ["multimodal", "function calling", "ADK", "Google ecosystem"], bestFit: "support agent using URLs, docs, images, and Google Cloud services" },
      { id: "same-langgraph", stack: "LangGraph", buildStyle: "stateful graph runtime", strengths: ["cycles", "checkpoints", "HITL", "stateful routing"], bestFit: "long-running support workflow with audit and escalation states" },
      { id: "same-crewai", stack: "CrewAI", buildStyle: "role-based collaborative crew", strengths: ["specialist roles", "crew tasks", "flows", "team mental model"], bestFit: "support scenario where triage, policy, and response review are separate agents" },
      { id: "same-n8n", stack: "n8n", buildStyle: "visual workflow + AI nodes", strengths: ["app integration", "approval", "webhooks", "CRM/ticket updates"], bestFit: "business team needs automation with human review and low-code maintainability" },
      { id: "same-replit", stack: "Replit Agent", buildStyle: "rapid prototype", strengths: ["fast UI/MVP", "beginner friendly", "deployable demo", "feedback loop"], bestFit: "quick demo before investing in production architecture" }
    ]
  },
  builder: {
    components: [
      { id: "planner", label: "Planner / Router", category: "model", value: "OpenAI / Claude / Gemini" },
      { id: "coding", label: "Coding Agent", category: "build", value: "Codex / Claude Code / Replit Agent" },
      { id: "framework", label: "Agent Framework", category: "orchestration", value: "LangGraph / CrewAI / LlamaIndex / Semantic Kernel" },
      { id: "workflow", label: "Workflow Automation", category: "business", value: "n8n / Zapier / Make / Temporal" },
      { id: "rag", label: "RAG / Memory", category: "knowledge", value: "LlamaIndex / LangChain + vector/graph DB" },
      { id: "eval", label: "Evaluation Harness", category: "quality", value: "Braintrust / OpenAI Evals / custom datasets" },
      { id: "observability", label: "Observability", category: "ops", value: "LangSmith / Langfuse / Phoenix / Weave" },
      { id: "cloud", label: "Enterprise Runtime", category: "deploy", value: "Azure AI Foundry / AWS Bedrock / Vertex / self-hosted" },
      { id: "protocol", label: "Tool Protocol", category: "integration", value: "MCP / OpenAPI / webhooks / API gateway" },
      { id: "hitl", label: "Human Approval", category: "governance", value: "approval queue, decision packet, audit" },
      { id: "fallback", label: "Fallback Strategy", category: "resilience", value: "backup model, manual queue, safe degradation" },
      { id: "cost", label: "Cost Budget", category: "finance", value: "routing policy, cache, rate limit, spend cap" }
    ],
    challenges: [
      { id: "stack-procurement", title: "Design a Procurement Agent Stack", required: ["planner", "workflow", "rag", "observability", "hitl", "fallback", "cost"], bonus: ["coding", "protocol", "eval", "cloud"] },
      { id: "stack-code-review", title: "Design a Code Review Agent Stack", required: ["coding", "framework", "eval", "observability", "hitl", "fallback"], bonus: ["planner", "protocol", "cloud"] },
      { id: "stack-support", title: "Design a Customer Support Agent Stack", required: ["planner", "workflow", "rag", "observability", "hitl", "fallback", "cost"], bonus: ["eval", "cloud", "protocol"] },
      { id: "stack-devops", title: "Design a Self-Healing DevOps Stack", required: ["planner", "framework", "workflow", "observability", "hitl", "fallback", "eval"], bonus: ["coding", "rag", "protocol", "cloud"] }
    ]
  },
  failureLab: [
    { id: "provider-overkill", title: "Every task routed to the strongest model", symptom: "Cost spikes because low-risk classification, summarization, and formatting all use the most expensive reasoning model.", choices: ["Add a model-routing policy by task risk and complexity", "Disable all models", "Give every agent a bigger context window"], answer: 0, correct: "Use tiered routing: cheap/fast models for low-risk tasks, strong models for planning/review, fallback only when confidence or risk requires it." },
    { id: "coding-no-review", title: "Coding agent modifies repo without review", symptom: "A coding agent commits a broad change that passes some tests but violates architecture rules.", choices: ["Add branch isolation, tests, diff summary, and human merge gate", "Let the coding agent merge directly", "Remove all tests because they slow development"], answer: 0, correct: "Coding agents need scoped tasks, sandbox/worktree isolation, automated tests, architecture review, and human merge approval." },
    { id: "workflow-no-reasoning", title: "Workflow tool expected to reason deeply", symptom: "A visual automation sends the wrong escalation because the workflow lacks policy reasoning and source checks.", choices: ["Attach an LLM/policy agent and evidence checks before action", "Add more email steps", "Ignore policy and automate all outcomes"], answer: 0, correct: "Workflow automation connects systems; deep reasoning should come from a governed LLM/policy agent with evidence and HITL for risky actions." },
    { id: "mcp-tool-risk", title: "MCP server exposes broad tool access", symptom: "An agent with file and shell tools can access more than the task requires.", choices: ["Sandbox tools, use least privilege, approve writes, and audit access", "Trust all tool servers equally", "Hide the tool list from operators"], answer: 0, correct: "MCP/tool access must be permissioned, sandboxed, scoped by task, and logged. Tool quality is part of the security model." },
    { id: "eval-missing", title: "Provider migration breaks behavior", symptom: "The team switches from one model provider to another and support quality silently drops.", choices: ["Run provider-neutral regression evals before rollout", "Switch all users immediately", "Only compare marketing pages"], answer: 0, correct: "Provider abstraction is useful only when backed by eval datasets, trace comparison, canary rollout, and rollback plan." }
  ],
  governanceChecklist: [
    { area: "Task-provider fit", checks: ["Is the task reasoning, coding, workflow automation, retrieval, evaluation, or deployment?", "Is the selected provider in the correct layer?", "Is a lighter option sufficient?"] },
    { area: "Data privacy", checks: ["Which provider receives sensitive data?", "Can context be sliced or redacted?", "Is source data retained by provider policy?", "Is local/self-hosted execution required?"] },
    { area: "Cost and latency", checks: ["Is routing tiered by complexity?", "Are cheap models used for low-risk tasks?", "Are cache, rate limits, and spend caps defined?", "Is fallback bounded?"] },
    { area: "Tool safety", checks: ["Are tools read-only by default?", "Are write actions gated?", "Is MCP/API access least-privilege?", "Are rollback and audit logs present?"] },
    { area: "Evaluation", checks: ["Is there a provider-neutral test set?", "Are quality, refusal, retrieval, and action-safety evals defined?", "Is migration tested before rollout?"] },
    { area: "Operations", checks: ["Are traces captured across providers?", "Can incidents be replayed?", "Is owner/on-call defined?", "Can the system degrade to manual workflow?"] }
  ],
  sourceNotes: [
    { label: "OpenAI Agents SDK", note: "application-owned orchestration, tools, guardrails, and tracing patterns" },
    { label: "Claude Tool Use and MCP", note: "client/server tools and model-connected external systems" },
    { label: "Gemini Function Calling and ADK", note: "function calling, multimodal models, and enterprise-scale agent development" },
    { label: "n8n AI Agent node", note: "visual AI workflows, tools, and human review for tool calls" },
    { label: "LangGraph / CrewAI / LlamaIndex", note: "stateful graph agents, role-based crews, and context-heavy agent workflows" },
    { label: "LangSmith / Langfuse / Phoenix / Weave", note: "tracing, evaluation, prompt/app observability, and regression testing" }
  ]
};

window.AGENTIC_CONTENT.badges.push(
  { id: "provider-strategist", title: "Provider Strategist", condition: "Use Provider Strategy Lab or complete provider topics" }
);

window.AGENTIC_CONTENT.topics.push(
  {
    id: "provider-strategy-stack",
    title: "Provider & Tooling Strategy for Agents",
    level: "Architect",
    path: "architect",
    duration: "32 min",
    tags: ["providers", "routing", "tooling", "architecture"],
    summary: "Agentic AI is a stack decision: model provider, coding agent, orchestration framework, workflow layer, memory/RAG, evals, observability, and runtime governance.",
    analogy: "A hospital does not use one specialist for every patient need. It routes tasks to surgeon, radiologist, pharmacist, billing, and compliance based on the job and risk.",
    why: "Many teams fail by asking one provider or tool to do everything. Mature systems route each task to the correct layer and add governance around the handoff.",
    mentalModel: ["Separate provider category from provider brand", "Route by task type, risk, cost, and context sensitivity", "Use workflow tools for business actions, not deep reasoning", "Use coding agents for code, but gate merges", "Instrument every provider boundary"],
    flow: [["Classify Task", "Reasoning, coding, workflow, retrieval, evaluation, deployment, or integration."], ["Select Layer", "Choose the stack layer before choosing a vendor."], ["Route Provider", "Pick primary and fallback by capability, cost, data policy, and latency."], ["Apply Controls", "Add HITL, tool permissions, evals, traces, and rollback."], ["Operate", "Monitor quality, cost, incidents, and provider drift."]],
    simulation: [
      { title: "Task arrives", text: "A team asks for an AI Procurement Assistant that reads invoices, matches vendors, applies policy, and triggers approvals." },
      { title: "Classify layers", text: "Extraction, reasoning, workflow, RAG, observability, and HITL are identified as separate layers." },
      { title: "Route providers", text: "Claude/OpenAI for policy reasoning, Gemini/Claude for files, n8n for approvals, LlamaIndex/Qdrant for retrieval, Langfuse for traces." },
      { title: "Add fallback", text: "If extraction confidence is low, route to manual review rather than forcing a model answer." },
      { title: "Operate", text: "Track cost, field-level provenance, approval decisions, and mismatch-detection quality." }
    ],
    scenario: "Design a provider stack for a self-healing DevOps agent. Identify which provider/tool handles reasoning, code, workflow automation, memory, evaluation, observability, and cloud runtime.",
    quiz: [
      { q: "What is the first step in provider selection?", options: ["Pick the most famous logo", "Classify the task and stack layer", "Use the largest context window", "Ignore cost"], answer: 1 },
      { q: "Which statement is correct?", options: ["n8n replaces all reasoning models", "Coding agents should merge directly", "Workflow tools connect systems; reasoning should be governed separately", "Observability is optional"], answer: 2 }
    ],
    flashcards: [["Provider routing", "Selecting the right provider/tool for each task based on capability, risk, latency, cost, and data policy."], ["Stack layer", "The role a tool plays: model, coding, orchestration, workflow, RAG, eval, observability, runtime, or protocol."], ["Provider-neutral eval", "A test set used to compare behavior across model/provider changes."]],
    cheatsheet: ["Choose the layer before the vendor.", "Keep write actions behind approval gates.", "Treat provider migration as a regression-risk event.", "Always include fallback, tracing, and cost policy."],
    deepDive: "A strong provider architecture uses a model gateway, capability registry, tool permission layer, provider-neutral evaluation dataset, trace schema, budget policy, and fallback plan. It avoids tight coupling between business workflow and a single provider's temporary feature set."
  },
  {
    id: "coding-agents-workflow-tools",
    title: "Coding Agents vs Workflow Automation",
    level: "Engineer",
    path: "engineer",
    duration: "24 min",
    tags: ["Codex", "Claude Code", "Replit", "n8n", "automation"],
    summary: "Coding agents build and modify software; workflow tools connect business systems and execute process steps. Confusing them creates brittle agent systems.",
    analogy: "A software engineer writes the system; an operations coordinator runs the business process. Both are needed, but they are not interchangeable.",
    why: "Teams often expect a coding agent to own business approvals or expect a workflow tool to perform complex reasoning. This topic draws the operational boundary.",
    mentalModel: ["Coding agent changes code", "Workflow automation moves work across systems", "LLM reasoner interprets policy", "Orchestration framework manages agent state", "Human gate approves high-impact changes"],
    flow: [["Requirement", "What needs to be built or automated?"], ["Code Work", "Use Codex/Claude Code/Replit-style tools."], ["Business Flow", "Use n8n/Zapier/Make/Temporal."], ["Policy Reasoning", "Use LLM + governed tools."], ["Approval", "Use HITL before writes, deployments, or payments."]],
    simulation: [
      { title: "Build parser", text: "A coding agent implements invoice parser tests and schema validation." },
      { title: "Route exception", text: "n8n sends a mismatch approval packet to the finance owner." },
      { title: "Review policy", text: "Claude/OpenAI explains why the mismatch violates policy." },
      { title: "Approve action", text: "A human approves or rejects the payment exception." }
    ],
    scenario: "For a code review platform, decide what belongs to Codex/Claude Code, what belongs to LangGraph/CrewAI, and what belongs to GitHub Actions or n8n.",
    quiz: [
      { q: "Best use for a coding agent?", options: ["Send invoices to finance", "Modify repository code and tests", "Approve vendor payment", "Replace observability"], answer: 1 },
      { q: "Best use for n8n?", options: ["Deep architecture reasoning alone", "Visual workflow integration and approval routing", "Model training", "Vector similarity search only"], answer: 1 }
    ],
    flashcards: [["Coding agent", "Agent that edits, tests, reviews, or explains code."], ["Workflow automation", "Tooling that connects apps, triggers processes, and routes approvals."], ["Merge gate", "Human/automated control before a coding agent's work reaches production."]],
    cheatsheet: ["Code changes need tests and review.", "Business actions need approvals and audit.", "Do not give broad tools to a vague agent role."],
    deepDive: "A robust engineering workflow may use Codex/Claude Code for implementation, LangGraph for stateful review lanes, GitHub Actions/TeamCity for CI evidence, n8n for notifications and ticket updates, and LangSmith/Langfuse/Phoenix for traces and evaluations."
  },
  {
    id: "provider-observability-evals",
    title: "Provider-Neutral Evaluation and Observability",
    level: "Safety",
    path: "safety",
    duration: "27 min",
    tags: ["evals", "observability", "Langfuse", "LangSmith", "Phoenix", "migration"],
    summary: "Provider flexibility is only safe when behavior is measured with traces, eval datasets, and canary rollout before changing models or tools.",
    analogy: "Changing a model provider without evals is like changing an aircraft part without test flights or telemetry.",
    why: "Agent behavior can drift when models, prompts, tools, retrieval, or workflow policies change. Observability and regression tests catch breakage before users do.",
    mentalModel: ["Trace every provider boundary", "Keep provider-neutral test cases", "Compare quality, latency, cost, and safety", "Canary before full rollout", "Keep rollback path"],
    flow: [["Trace", "Capture prompts, model/tool calls, retrieval evidence, outputs, cost, latency, and policy decisions."], ["Evaluate", "Run business scenarios and safety tests."], ["Compare", "Measure old vs new provider behavior."], ["Canary", "Roll out to small traffic."], ["Rollback", "Return to prior provider if quality or safety drops."]],
    simulation: [
      { title: "Migration request", text: "The team wants to move support triage from Provider A to Provider B for cost reasons." },
      { title: "Run eval set", text: "Regression cases include PII, refund policy, escalation, hallucination, and ambiguous ticket examples." },
      { title: "Compare traces", text: "Provider B is faster but misses refund escalation in 8% of cases." },
      { title: "Gate rollout", text: "The switch is blocked until policy prompt and retrieval ranking are fixed." }
    ],
    scenario: "Create a provider migration checklist for an enterprise data analyst agent moving from one model provider to another.",
    quiz: [
      { q: "What makes provider migration safe?", options: ["Provider logo comparison", "Regression evals, trace comparison, canary, rollback", "Changing the UI", "Skipping tests"], answer: 1 },
      { q: "What should be traced in an agent?", options: ["Only final answer", "Plan, context, tools, retrieval, policy, model, cost, latency, output", "Only user name", "Nothing"], answer: 1 }
    ],
    flashcards: [["Trace", "Structured timeline of agent decisions and actions."], ["Canary rollout", "Limited deployment used to detect behavior problems before full release."], ["Provider drift", "Quality/safety change caused by model/provider/prompt/tool updates."]],
    cheatsheet: ["No evals, no safe provider swap.", "Trace provider boundaries.", "Compare outputs against business scenarios, not only generic benchmarks."],
    deepDive: "Provider-neutral observability separates business behavior from vendor implementation. The system should know what task was attempted, which provider handled it, what evidence was used, what action was taken, and which metric changed after deployment."
  }
);

/* v0.4 extension: guided teaching, misconception breakers, decision advisor, rubric scoring, and mini projects */
Object.assign(window.AGENTIC_CONTENT.meta, {
  version: "v0.4",
  releaseName: "Guided Teaching & Architecture Review Upgrade",
  mission: "Teach agentic AI and multi-agent systems through progressive lessons, architecture simulation, provider strategy, decision guidance, misconception correction, design review, mini-projects, and trainer-ready workshop flow.",
  corePattern: "Home → Teaching Lab → Learn → Architecture Simulator → Providers → Mini Projects → Rubric Review → Trainer"
});

window.AGENTIC_CONTENT.roadmap = [
  { title: "Mental Model", text: "First separate chatbot, RAG assistant, copilot, workflow automation, and true agentic execution." },
  { title: "Guided Build", text: "Move step-by-step from business problem to architecture pattern, provider stack, controls, and evaluation." },
  { title: "Review & Debug", text: "Use misconception breakers, decision trees, before/after architecture, and review rubrics to correct weak designs." },
  { title: "Teach & Apply", text: "Run mini-projects and trainer scripts so learners can explain and defend an agentic design." }
];

window.AGENTIC_CONTENT.teaching = {
  levels: [
    { label: "Beginner", goal: "Understand what an agent is and what it is not.", output: "Can classify chatbot vs RAG vs copilot vs agent." },
    { label: "Builder", goal: "Design a narrow controlled agent workflow.", output: "Can define plan, tools, memory, stop rules, and validation." },
    { label: "Architect", goal: "Choose orchestration, provider stack, governance, and operational controls.", output: "Can review production readiness and provider-risk tradeoffs." },
    { label: "Trainer", goal: "Teach the system clearly to students, engineers, or executives.", output: "Can run a 30/60/90-minute session with activities and review prompts." }
  ],
  guidedFlows: [
    {
      id: "chatbot-to-agent",
      title: "From Chatbot to Agentic System",
      objective: "Teach why a normal chatbot is insufficient when a task requires actions, tools, validation, and controlled state.",
      steps: [
        { label: "Problem", title: "Start with the business request", simple: "The user does not only need an answer. They need a task completed safely.", technical: "Identify goal, constraints, risk, required systems, evidence sources, and success criteria before selecting any model or tool.", prompt: "Ask learners: What must the system do besides generate text?", artifact: "Problem statement + success criteria" },
        { label: "Boundary", title: "Decide whether agency is required", simple: "If the system must choose actions or use tools, it moves beyond chatbot behavior.", technical: "Agency is justified when the workflow needs planning, tool execution, iterative observation, state transitions, or escalation decisions.", prompt: "Ask learners to classify the request as chatbot, RAG, copilot, workflow, or agent.", artifact: "Agentic necessity decision" },
        { label: "Pattern", title: "Choose the architecture pattern", simple: "Pick the smallest safe pattern that can do the work.", technical: "Prefer single-agent loop for narrow tasks, planner-executor for sequenced work, supervisor-worker for specialist review, and HITL for high-impact actions.", prompt: "Ask: Which pattern is sufficient without over-engineering?", artifact: "Selected architecture pattern" },
        { label: "Tools", title: "Attach tools and memory", simple: "Only give the agent the tools and context it needs.", technical: "Use scoped tool permissions, context slicing, retrieval filters, provenance, and write-back policy. Avoid broad MCP/tool access.", prompt: "Ask: What is the minimum tool permission for this step?", artifact: "Tool and memory map" },
        { label: "Controls", title: "Add guardrails and human approval", simple: "High-risk actions need checks before execution.", technical: "Add policy gates, schema validation, approval queues, idempotency, rollback, budget limits, and PII minimization.", prompt: "Ask: What action could cause damage if automated?", artifact: "Control checklist" },
        { label: "Evaluate", title: "Measure before rollout", simple: "A working demo is not a production-ready agent.", technical: "Create scenario evals, trace review, regression cases, cost/latency budgets, provider fallback tests, and operator dashboards.", prompt: "Ask: What test proves this agent is safe and useful?", artifact: "Evaluation and rollout plan" }
      ]
    },
    {
      id: "provider-stack-design",
      title: "Design a Multi-Provider Agent Stack",
      objective: "Teach learners to choose providers by stack layer, not by brand preference.",
      steps: [
        { label: "Classify", title: "Separate stack layers", simple: "Not every tool does the same job.", technical: "Separate model provider, coding agent, orchestration framework, workflow automation, RAG/memory, observability, runtime, and protocols.", prompt: "Ask learners to label each needed capability by layer.", artifact: "Layer map" },
        { label: "Route", title: "Route tasks to the right provider", simple: "Use the right tool for each job.", technical: "Route by capability, data sensitivity, latency, cost, context length, coding ability, integration needs, and governance requirement.", prompt: "Ask: Which task belongs to model reasoning, coding, workflow, or RAG?", artifact: "Provider routing table" },
        { label: "Fallback", title: "Add fallback and migration control", simple: "Provider failure should not break the business workflow.", technical: "Define fallback provider, manual queue, retry policy, provider-neutral evals, trace comparison, and rollback plan.", prompt: "Ask: What happens if the primary provider fails or changes behavior?", artifact: "Fallback design" },
        { label: "Govern", title: "Constrain data and actions", simple: "Every provider boundary is a risk boundary.", technical: "Control PII exposure, tool permissions, model inputs, logs, retention, model gateway policy, and high-risk action approvals.", prompt: "Ask: What data leaves the enterprise boundary?", artifact: "Governance controls" },
        { label: "Operate", title: "Monitor quality, cost, and safety", simple: "The architecture must be observable after launch.", technical: "Trace prompts, tools, retrieval, policy decisions, model/provider, cost, latency, eval pass rate, and user outcome metrics.", prompt: "Ask: Which dashboard would prove this system is improving?", artifact: "Operations dashboard definition" }
      ]
    },
    {
      id: "debug-failing-agent",
      title: "Debug a Failing Agent",
      objective: "Teach learners how to inspect trace evidence and find the first divergence instead of randomly editing prompts.",
      steps: [
        { label: "Symptom", title: "Describe the failure", simple: "Do not start by changing the prompt. First name the failure.", technical: "Classify the failure as planning, retrieval, tool permission, memory freshness, policy, provider routing, validation, loop control, or user instruction ambiguity.", prompt: "Ask: What exactly failed and who observed it?", artifact: "Failure statement" },
        { label: "Trace", title: "Find first divergence", simple: "Look for the first wrong step, not only the final bad answer.", technical: "Replay the trace and inspect intent classification, selected pattern, context slice, retrieved evidence, tool call, policy decision, and validator output.", prompt: "Ask learners to mark the earliest wrong event.", artifact: "First divergence marker" },
        { label: "Root Cause", title: "Map symptom to cause", simple: "The visible issue may not be the root cause.", technical: "Wrong answers may come from stale retrieval, bad schema, over-broad tools, weak stop criteria, missing evals, or provider behavior drift.", prompt: "Ask: What evidence proves this root cause?", artifact: "Root-cause hypothesis" },
        { label: "Fix", title: "Select the minimum safe fix", simple: "Fix the control layer, not only the wording.", technical: "Potential fixes include better routing, stricter schemas, retrieval filters, HITL, rollback, retry limits, eval cases, or provider fallback.", prompt: "Ask: What is the smallest fix that prevents recurrence?", artifact: "Fix plan" },
        { label: "Prevent", title: "Turn incident into regression test", simple: "A serious failure should become a future test case.", technical: "Add eval scenario, trace assertion, policy rule, data-quality check, or runbook update so the failure is caught before rollout.", prompt: "Ask: Which automated test should fail if this returns?", artifact: "Regression test" }
      ]
    }
  ],
  misconceptions: [
    { myth: "Every chatbot is an agent.", correction: "No. An agent needs goal-directed control, actions/tools, observations, state, and stop or escalation logic.", classroomMove: "Ask learners to mark which parts of the loop are missing from a normal chatbot." },
    { myth: "More agents always means a better system.", correction: "No. More agents can increase latency, cost, coordination failure, and conflicting outputs. Add agents only when role separation creates value.", classroomMove: "Compare single-agent vs supervisor-worker for the same simple task." },
    { myth: "MCP or tool access solves agent safety.", correction: "No. MCP/tool access improves connectivity. Safety still requires least privilege, policy gates, audit, and human approval for risky actions.", classroomMove: "Give a broad tool list and ask students to remove dangerous permissions." },
    { myth: "n8n replaces the reasoning layer.", correction: "No. n8n is strong for workflow automation and integrations. Complex reasoning still needs a governed model or agent layer.", classroomMove: "Separate workflow steps from judgment steps in a business process." },
    { myth: "A coding agent can own production changes alone.", correction: "No. Code changes need tests, branch isolation, review, secret scanning, rollback, and merge gates.", classroomMove: "Ask what should block an automated PR from being merged." },
    { myth: "RAG is the same as memory.", correction: "No. RAG retrieves external knowledge. Memory stores durable state, user/system preferences, decisions, artifacts, and provenance under write policy.", classroomMove: "Sort examples into prompt context, RAG, working state, trace, and durable memory." },
    { myth: "Switching providers is a simple configuration change.", correction: "No. Provider migration can change behavior, tool semantics, latency, cost, and safety outcomes. It needs provider-neutral evals and canary rollout.", classroomMove: "Run a migration review using quality, cost, and safety criteria." }
  ],
  decisionQuestions: [
    { id: "writes", question: "Will the agent update business systems, send messages, deploy code, approve money, or change records?", yes: ["Add human approval", "Use workflow automation with audit", "Require rollback/idempotency"], no: ["Keep tools read-only where possible"] },
    { id: "knowledge", question: "Does the agent need internal documents, policies, tickets, code, or enterprise data?", yes: ["Add RAG/memory layer", "Add permission-aware retrieval", "Track source provenance"], no: ["Use model reasoning and public/static context only"] },
    { id: "risk", question: "Could a wrong answer create financial, legal, security, operational, or customer-impact risk?", yes: ["Add policy gate", "Add eval suite", "Escalate low-confidence outputs"], no: ["Automate with monitoring and clear user feedback"] },
    { id: "code", question: "Will the system generate, edit, test, or deploy code?", yes: ["Use coding agent in branch/worktree", "Run tests and secret scanning", "Require human merge gate"], no: ["No coding-agent layer needed"] },
    { id: "longrunning", question: "Does the workflow require multiple steps, waiting, retries, or long-running state?", yes: ["Use LangGraph/Temporal-style state", "Add checkpoints", "Define stop and retry policy"], no: ["Use simpler request/response or short task workflow"] },
    { id: "multivendor", question: "Will more than one provider/tool category be used?", yes: ["Use provider routing table", "Add fallback policy", "Normalize trace and eval schema"], no: ["Still define provider exit path and eval coverage"] },
    { id: "sensitive", question: "Will sensitive data, PII, secrets, financial data, or customer records be processed?", yes: ["Minimize context exposure", "Redact before model calls", "Log access and retention policy"], no: ["Keep standard privacy and logging controls"] },
    { id: "audit", question: "Will someone need to explain why the agent made a decision later?", yes: ["Capture trace", "Store evidence and rationale summary", "Export audit packet"], no: ["Still keep minimal operational logs"] }
  ],
  beforeAfter: [
    {
      id: "procurement-before-after",
      title: "Procurement Assistant",
      before: ["User uploads invoice", "Chatbot explains likely fields", "Human manually checks vendor and challan", "Approval happens outside the system"],
      after: ["Router classifies request", "Extractor reads invoice/challan", "Vendor matcher checks master data", "Policy agent flags mismatch", "n8n routes approval", "Human approves exception", "Trace stores evidence packet"],
      addedLayers: ["RAG/vendor master lookup", "field-level provenance", "policy gate", "workflow automation", "human approval", "audit trace"],
      value: "Reduces manual checking effort while preserving approval control for exceptions.",
      risk: "Bad extraction or vendor mismatch can trigger wrong approval if provenance and HITL are weak."
    },
    {
      id: "devops-before-after",
      title: "Self-Healing DevOps Pipeline",
      before: ["Build fails", "Engineer reads logs manually", "Searches old incidents", "Creates fix or ticket", "Runbook may not update"],
      after: ["Failure event triggers investigator", "Log parser extracts symptoms", "RAG retrieves known patterns", "Codex/Claude Code proposes safe PR if code-related", "Human approves remediation", "Runbook/checklist update is suggested", "Incident trace becomes eval case"],
      addedLayers: ["event trigger", "runbook retrieval", "code agent branch isolation", "approval gate", "documentation intelligence", "regression test"],
      value: "Shortens investigation and improves engineering system memory.",
      risk: "Automatic remediation without rollback or approval can amplify outages."
    },
    {
      id: "support-before-after",
      title: "Customer Support Triage",
      before: ["Customer sends ticket", "Chatbot drafts generic answer", "Agent manually checks CRM", "Escalation depends on human judgment"],
      after: ["Triage agent classifies intent", "RAG retrieves product and policy docs", "Risk detector checks account-action sensitivity", "Response drafter cites sources", "Workflow routes escalation", "CSAT and hallucination evals monitor quality"],
      addedLayers: ["ticket classification", "permission-aware RAG", "risk scoring", "source-cited response", "workflow routing", "quality evals"],
      value: "Improves response speed while maintaining escalation discipline.",
      risk: "PII leakage and unauthorized account actions require strong data minimization and approval."
    }
  ],
  rubric: [
    { id: "goal", title: "Goal clarity", question: "Is the agent objective specific, bounded, and measurable?", weakSignal: "The design says 'help users' without success criteria.", improvement: "Define task, user, output, constraints, and success metrics." },
    { id: "pattern", title: "Architecture pattern", question: "Is the simplest sufficient orchestration pattern selected?", weakSignal: "The design uses many agents without clear role separation.", improvement: "Choose single-agent, planner-executor, supervisor-worker, pipeline, or HITL based on actual need." },
    { id: "tools", title: "Tool safety", question: "Are tool permissions scoped and validated?", weakSignal: "The agent can call broad tools or write systems without approval.", improvement: "Use least privilege, schemas, dry-run, approval, and audit." },
    { id: "memory", title: "Memory and RAG", question: "Are retrieval, durable memory, provenance, and freshness handled?", weakSignal: "The system dumps all context into the prompt or stores everything.", improvement: "Separate prompt context, RAG, working state, trace, and durable memory." },
    { id: "provider", title: "Provider routing", question: "Are providers selected by layer, capability, risk, and fallback plan?", weakSignal: "One provider is used for all reasoning, code, workflow, and retrieval needs.", improvement: "Create provider routing table and provider-neutral eval suite." },
    { id: "human", title: "Human approval", question: "Are high-impact actions gated by the right human review?", weakSignal: "The agent sends, pays, deletes, deploys, or changes records automatically.", improvement: "Gate high-risk actions; automate low-risk read-only tasks." },
    { id: "evals", title: "Evaluation", question: "Are business scenarios, safety cases, and regression tests defined?", weakSignal: "The only test is whether the demo looked good once.", improvement: "Create scenario evals for correctness, escalation, refusals, provenance, and cost." },
    { id: "observability", title: "Observability", question: "Are traces, tool calls, retrieval evidence, costs, and policy decisions logged?", weakSignal: "No one can explain why the agent made a decision.", improvement: "Add trace schema, dashboards, runbooks, and incident replay." },
    { id: "security", title: "Security and privacy", question: "Is sensitive data minimized, redacted, permissioned, and retained correctly?", weakSignal: "Full customer or enterprise context is sent to every agent/provider.", improvement: "Apply data minimization, permission-aware retrieval, redaction, and retention policy." },
    { id: "operations", title: "Operations readiness", question: "Is there a fallback, rollback, owner, budget, and support model?", weakSignal: "No owner knows what to do when the provider fails or cost spikes.", improvement: "Define owner, budget, fallback, rollback, incident path, and service-level expectations." }
  ],
  miniProjects: [
    {
      id: "mini-procurement",
      title: "Design an AI Procurement Assistant",
      difficulty: "Builder → Architect",
      brief: "Build a blueprint for an assistant that reads invoices, challans, vendor master data, and approval policy before producing an approval packet.",
      expectedOutputs: ["architecture pattern", "agent roles", "provider stack", "data sources", "tool permissions", "HITL gates", "eval scenarios", "ROI metrics"],
      requiredControls: ["field provenance", "vendor-source priority", "manual exception queue", "approval audit", "PII minimization", "extraction confidence threshold"],
      starterStack: ["Claude/OpenAI policy checker", "Gemini/Claude document extraction", "LlamaIndex + vector/graph retrieval", "n8n approval workflow", "Langfuse/LangSmith trace"],
      challengeQuestion: "Where should the system stop and ask a human instead of trying to decide automatically?"
    },
    {
      id: "mini-devops",
      title: "Design a Self-Healing DevOps Agent",
      difficulty: "Architect",
      brief: "Build a blueprint for an agent that investigates TeamCity/GitHub pipeline failures, retrieves runbooks, proposes remediation, and updates checklists.",
      expectedOutputs: ["failure taxonomy", "event trigger", "investigation DAG", "code-fix lane", "approval gate", "runbook update policy", "regression eval"],
      requiredControls: ["bounded retries", "rollback", "human approval", "branch isolation", "incident trace", "runbook review"],
      starterStack: ["LangGraph/Temporal state", "Codex/Claude Code branch work", "RAG over runbooks", "n8n/Jira/Slack integration", "Phoenix/Langfuse traces"],
      challengeQuestion: "How does the platform improve the engineering system after the incident, not only fix the current build?"
    },
    {
      id: "mini-code-review",
      title: "Design a Code Review Agent Swarm",
      difficulty: "Builder → Architect",
      brief: "Build a PR review system with separate security, test, architecture, and maintainability lanes before final synthesis.",
      expectedOutputs: ["review lanes", "parallel execution pattern", "merge gate", "test requirements", "security checks", "trace summary", "developer feedback"],
      requiredControls: ["secret scanning", "test execution", "human merge approval", "diff-only scope", "review confidence", "rollback path"],
      starterStack: ["Codex/Claude Code implementation lane", "Claude architecture reviewer", "LangGraph/CrewAI orchestration", "GitHub/TeamCity triggers", "LangSmith/Weave trace"],
      challengeQuestion: "What must be proven before an AI-generated change can be merged?"
    },
    {
      id: "mini-data-analyst",
      title: "Design an Enterprise Data Analyst Agent",
      difficulty: "Architect",
      brief: "Build a read-only analyst agent that turns business questions into governed SQL, analysis, chart narrative, and executive explanation.",
      expectedOutputs: ["metric definition flow", "data entitlement checks", "SQL validation", "semantic layer", "explainability output", "cost limits", "BI owner review"],
      requiredControls: ["read-only credentials", "row/column policy", "query dry-run", "metric glossary", "lineage", "executive disclaimer"],
      starterStack: ["Claude/OpenAI planner", "SQL sandbox", "catalog/RAG", "BI API", "Phoenix/Langfuse observability"],
      challengeQuestion: "How do you prevent the agent from inventing KPI definitions or querying unauthorized data?"
    }
  ],
  trainerScripts: [
    { title: "5-minute beginner explanation", script: "An agent is not just a chatbot. It is a controlled workflow that can plan, use tools, observe results, and decide whether to continue, stop, or ask a human. The key is not autonomy for its own sake; the key is useful action with governance." },
    { title: "15-minute engineer explanation", script: "Teach the loop first: plan, act, observe, reflect, stop. Then add tool schemas, context slices, state, retrieval, policy gates, and traces. Close by showing why stop conditions, tests, and approval gates matter more than clever prompts." },
    { title: "45-minute architecture workshop", script: "Start from a business case. Classify agentic need. Select the pattern. Choose providers by layer. Add RAG/memory. Add guardrails. Define evals. Run the rubric. End with a mini-project presentation and review." },
    { title: "Executive explanation", script: "The business question is not whether we can build an agent. The question is which decisions should be automated, which should be recommended, and which must remain human-approved. The ROI comes from faster evidence gathering and better handoffs; the risk is uncontrolled action." }
  ]
};

window.AGENTIC_CONTENT.badges.push(
  { id: "teaching-architect", title: "Teaching Architect", condition: "Use the Teaching Lab, complete a mini-project, or run a rubric review" }
);
