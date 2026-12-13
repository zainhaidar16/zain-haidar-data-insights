import type { Project, Service } from "@/lib/api";
export const fallbackProjects: Project[] = [];
export const fallbackServices: Service[] = [
  {
    slug: "power-bi-dashboards",
    title: "Business Intelligence & Dashboards",
    short_description:
      "Track revenue, margins and service levels in one Power BI report with agreed KPI definitions.",
    icon: "BarChart3",
    sort_order: 1,
    is_active: true,
    hero_title: "Business Intelligence & Dashboards",
    hero_description:
      "Track revenue, margins and service levels in one Power BI report with agreed KPI definitions.",
    technologies: ["Power BI", "DAX", "Power Query", "Tableau", "SQL"],
    problems_solved: ["Conflicting totals", "Manual spreadsheet reports"],
    deliverables: [
      "Interactive dashboard and data model",
      "KPI dictionary and DAX measures",
      "Refresh instructions",
    ],
    benefits: ["Compare results by period and team"],
    full_description:
      "Start with the questions behind your monthly review. I model the transactions, define each measure and compare the report with a closed accounting period.",
    faq: [
      {
        question: "Which numbers should we check first?",
        answer:
          "Choose one closed period. I reconcile totals against the source before adding drilldowns.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Compare results by period and team.",
      },
      {
        title: "Build",
        description: "Prepare the interactive dashboard and data model and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the refresh instructions.",
      },
    ],
    cta_title: "Discuss your project",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-power-bi-dashboards",
  },
  {
    slug: "dashboard-automation",
    title: "AI & Workflow Automation",
    short_description:
      "Automate recurring reports and route exceptions for review with Python, n8n or Power Automate.",
    icon: "Workflow",
    sort_order: 2,
    is_active: true,
    hero_title: "AI & Workflow Automation",
    hero_description:
      "Automate recurring reports and route exceptions for review with Python, n8n or Power Automate.",
    technologies: ["n8n", "Python", "Power Automate", "Make", "REST APIs"],
    problems_solved: ["Repeated data entry", "Silent refresh failures"],
    deliverables: [
      "Workflow export and trigger setup",
      "Exception queue and retry rules",
      "Test log and operating guide",
    ],
    benefits: ["Review only the records that need attention"],
    full_description:
      "I map the steps from trigger to handover. Routine work follows fixed rules, while uncertain items go to a named reviewer. We choose the platform based on your existing tools.",
    faq: [
      {
        question: "Where does AI help?",
        answer:
          "Use rules for totals and validation. Add an LLM for tasks such as drafting a reply, with a person approving it before sending.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Review only the records that need attention.",
      },
      {
        title: "Build",
        description: "Prepare the workflow export and trigger setup and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the test log and operating guide.",
      },
    ],
    cta_title: "Discuss your project",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-dashboard-automation",
  },
  {
    slug: "etl-data-cleaning",
    title: "Data Engineering & Integration",
    short_description:
      "Connect files, APIs and SQL databases with a repeatable pipeline that flags bad rows.",
    icon: "Database",
    sort_order: 3,
    is_active: true,
    hero_title: "Data Engineering & Integration",
    hero_description:
      "Connect files, APIs and SQL databases with a repeatable pipeline that flags bad rows.",
    technologies: ["Python", "SQL", "PostgreSQL", "REST APIs", "ETL"],
    problems_solved: ["Duplicate records", "Inconsistent exports"],
    deliverables: [
      "Source-to-target field map",
      "Repeatable load script",
      "Reconciliation and reject report",
    ],
    benefits: ["Trace each output back to its source"],
    full_description:
      "I map fields from each source into a consistent SQL model. Each run records accepted and rejected rows so a reviewer can trace changes in the totals.",
    faq: [
      {
        question: "Can a batch run twice?",
        answer:
          "I define a unique key and test a second import to check that totals stay unchanged.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Trace each output back to its source.",
      },
      {
        title: "Build",
        description: "Prepare the source-to-target field map and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the reconciliation and reject report.",
      },
    ],
    cta_title: "Discuss your project",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-etl-data-cleaning",
  },
  {
    slug: "intelligent-document-processing",
    title: "Intelligent Document Processing",
    short_description:
      "Pilot invoice extraction on sample documents and flag missing fields or mismatched totals.",
    icon: "FileText",
    sort_order: 4,
    is_active: true,
    hero_title: "Intelligent Document Processing",
    hero_description:
      "Pilot invoice extraction on sample documents and flag missing fields or mismatched totals.",
    technologies: ["OCR", "Gemini", "Python", "LLMs"],
    problems_solved: ["Manual invoice entry", "Unclear scans"],
    deliverables: [
      "Field schema and sample extraction",
      "Review queue for uncertain values",
      "Accuracy report by field",
    ],
    benefits: ["Find extraction errors before import"],
    full_description:
      "Choose one document type and the fields you need. We compare extracted values with a manually checked sample and route unreadable fields to a reviewer.",
    faq: [
      {
        question: "Will invoices be posted automatically?",
        answer:
          "The pilot produces a review file. A person approves corrections before any accounting import.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Find extraction errors before import.",
      },
      {
        title: "Build",
        description: "Prepare the field schema and sample extraction and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the accuracy report by field.",
      },
    ],
    cta_title: "Scope a pilot",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-intelligent-document-processing",
  },
  {
    slug: "ai-knowledge-assistants",
    title: "AI Assistants & Knowledge Systems",
    short_description:
      "Pilot a search assistant that answers questions from approved documents and points to its sources.",
    icon: "Bot",
    sort_order: 5,
    is_active: true,
    hero_title: "AI Assistants & Knowledge Systems",
    hero_description:
      "Pilot a search assistant that answers questions from approved documents and points to its sources.",
    technologies: ["Python", "RAG", "LangChain", "LLMs", "Vector search"],
    problems_solved: ["Scattered documentation", "Answers without evidence"],
    deliverables: [
      "Searchable document index",
      "Question answering prototype",
      "Evaluation set with source checks",
    ],
    benefits: ["Check answers against original passages"],
    full_description:
      "Choose a small set of approved documents and questions your team asks often. I build a retrieval index and check whether each answer cites a passage that supports it.",
    faq: [
      {
        question: "What happens if the answer is missing?",
        answer:
          "The assistant should flag insufficient evidence. I test that behavior with questions outside the source material.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Check answers against original passages.",
      },
      {
        title: "Build",
        description: "Prepare the searchable document index and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the evaluation set with source checks.",
      },
    ],
    cta_title: "Scope a pilot",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-ai-knowledge-assistants",
  },
  {
    slug: "crm-marketing-automation",
    title: "CRM & Marketing Automation",
    short_description:
      "Pilot a lead workflow that checks duplicates, assigns owners and prepares follow-up drafts.",
    icon: "Users",
    sort_order: 6,
    is_active: true,
    hero_title: "CRM & Marketing Automation",
    hero_description:
      "Pilot a lead workflow that checks duplicates, assigns owners and prepares follow-up drafts.",
    technologies: ["HubSpot", "n8n", "REST APIs", "Python"],
    problems_solved: ["Duplicate contacts", "Missed follow-ups"],
    deliverables: [
      "Lead intake and field mapping",
      "Routing rules and duplicate checks",
      "Follow-up draft and activity report",
    ],
    benefits: ["Give each lead a clear next step"],
    full_description:
      "Start with one lead source and a test CRM. We agree on duplicate rules, route each record to an owner and review proposed follow-ups before enabling live actions.",
    faq: [
      {
        question: "Will the pilot email customers?",
        answer:
          "It uses test records and creates drafts only. Live delivery requires a separate approval step.",
      },
      {
        question: "What should I share first?",
        answer:
          "Start with a redacted example, your expected output and the person who will review it.",
      },
    ],
    process_steps: [
      {
        title: "Scope",
        description:
          "Agree on a sample and a way to measure success. Give each lead a clear next step.",
      },
      {
        title: "Build",
        description: "Prepare the lead intake and field mapping and review it together.",
      },
      {
        title: "Test and hand over",
        description: "Test edge cases and deliver the follow-up draft and activity report.",
      },
    ],
    cta_title: "Scope a pilot",
    cta_description: "Describe one task you want to improve and the result you need.",
    id: "service-crm-marketing-automation",
  },
];
