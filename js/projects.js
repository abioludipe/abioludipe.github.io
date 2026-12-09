/* =========================================================
   YOUR PROJECTS: edit this file to add, change or remove projects.

   Each project is one { ... } block. Fields:
   - title:    project name
   - category: "automation" or "data" (controls the filter buttons)
   - status:   "live" (finished demo), "progress" (in progress) or "client" (client work)
   - summary:  1–3 sentences on what it does
   - result:   the outcome or benefit (leave "" to hide)
   - tags:     tools used
   - links:    add or remove links; delete any you don't have yet.
               Links set to "#" are hidden automatically.

   To add a project: copy a block, paste it, and change the text.
   Remember the comma between blocks!
   ========================================================= */

const PROJECTS = [
  {
    title: "AI Inbox Triage Assistant",
    category: "automation",
    status: "live",
    summary:
      "Watches a Gmail inbox, uses AI to classify every email (lead, support, invoice, newsletter), applies labels, drafts context-aware replies for human approval, and sends a daily priority digest.",
    result: "Built to save 5–8 hours a week of inbox admin, with nothing sent without a human's approval.",
    tags: ["n8n", "OpenAI", "Gmail API", "Google Sheets", "Error monitoring"],
    links: [
      { label: "Watch demo", url: "#" },   // ← paste your Loom link
      { label: "GitHub", url: "#" }        // ← paste your GitHub repo link
    ]
  },
  {
    title: "AI Enquiry Responder",
    category: "automation",
    status: "live",
    summary:
      "Replies to website enquiries within seconds with a personalised message and booking link. Scores each lead with AI, logs it to a sheet, and alerts the owner about the most promising ones.",
    result: "Cuts lead response time from hours to seconds.",
    tags: ["n8n", "OpenAI", "Webhooks", "Gmail", "Google Sheets"],
    links: [
      { label: "Watch demo", url: "#" },
      { label: "GitHub", url: "#" }
    ]
  },
  {
    title: "AI Invoice & Document Processing",
    category: "automation",
    status: "progress",
    summary:
      "Invoices arriving by email or Drive are read by AI (supplier, date, line items, VAT), checked so the totals add up, and written to a database. Anything that fails goes to a review queue with an alert.",
    result: "",
    tags: ["n8n", "AI document extraction", "PostgreSQL", "Validation"],
    links: []
  },
  {
    title: "Company Knowledge Chatbot (RAG)",
    category: "automation",
    status: "progress",
    summary:
      "An AI assistant that answers questions from a company's own documents, with citations to the source. Built on a vector database and can be embedded on a website.",
    result: "",
    tags: ["n8n", "AI agents", "RAG", "Vector database", "OpenAI"],
    links: []
  },
  {
    title: "DataTrace: Data Reliability Copilot",
    category: "data",
    status: "progress",
    summary:
      "A data observability tool for financial data pipelines. Traces incidents back to their root cause through data lineage, and uses an LLM to explain what broke and why in plain English.",
    result: "",
    tags: ["Python", "BigQuery", "dbt", "Airflow", "LLM"],
    links: []
  },
  {
    title: "API-to-Warehouse ELT Pipeline",
    category: "data",
    status: "client",
    summary:
      "An end-to-end pipeline ingesting transactional data from a REST API into AWS S3 and Redshift, orchestrated with Airflow, with KPIs surfaced in Tableau.",
    result: "Saved ~8 hours of manual reporting every week.",
    tags: ["Python", "AWS S3", "Redshift", "Airflow", "Tableau"],
    links: []
  },
  {
    title: "Legacy Warehouse Audit & Refactor",
    category: "data",
    status: "client",
    summary:
      "Removed duplicate pipelines, standardised naming, added dbt source freshness tests and documented every model across a legacy data warehouse.",
    result: "Infrastructure costs cut by ~30%, and reliability improved.",
    tags: ["dbt", "SQL", "Data modelling", "Documentation"],
    links: []
  },
  {
    title: "Automated Data Quality Monitoring",
    category: "data",
    status: "client",
    summary:
      "Defined quality checks across critical datasets with Great Expectations, ran validation automatically on every pipeline run, and alerted the team on failures that put SLAs at risk.",
    result: "Problems caught before they reached reports and decision-makers.",
    tags: ["Great Expectations", "Python", "Alerting", "SLAs"],
    links: []
  },
  {
    title: "AI CV Tailoring Tool",
    category: "automation",
    status: "live",
    summary:
      "A React app that takes a master CV and a job description, uses the Anthropic API to tailor the CV, and scores and highlights keyword matches.",
    result: "",
    tags: ["React", "Anthropic API", "Prompt design"],
    links: [
      { label: "GitHub", url: "#" }
    ]
  }
];
