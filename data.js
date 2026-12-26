// Edit this file to update projects and experience. No build step is needed.
// Links: set github / demo to a URL; leave "" to hide the button.
// logo: put an image at the path shown; the initials appear until the file exists.
// art: nodes are [label, x, y] on a 400 x 240 canvas; edges join node positions (0 = first node).
window.PORTFOLIO = {
  projects: [
    { name: "RootCause", featured: true,
      outcome: "Raised retrieval Recall@1 from 18% to 85% on 94 held-out queries in a multi-agent incident analysis system.",
      tags: ["LangGraph", "Claude", "pgvector", "FastAPI", "AWS", "Terraform"],
      github: "https://github.com/Mouryan-J/Root-Cause-Analysis-Agent-using-Hybrid-RAG",
      demo: "https://d12kg3nspxok7d.cloudfront.net",
      art: { nodes: [["Alerts, logs",70,50],["Triage",200,50],["Retrieval",330,50],["Diagnosis",330,180],["Fix plan",200,180],["pgvector",200,115]],
             edges: [[0,1],[1,2],[2,3],[3,4],[5,2]] } },
    { name: "Multimodal Video RAG Platform", featured: true,
      outcome: "Reached 0.92 Recall@5 and 0.86 MRR across 145 evaluation queries with a nine-node LangGraph workflow.",
      tags: ["LangGraph", "Pinecone", "AWS CDK", "LangSmith", "Titan Embeddings"],
      github: "", demo: "",   // TODO: add links
      art: { nodes: [["Question",65,120],["Dense",200,55],["BM25",200,185],["Rank fusion",335,55],["Confidence",335,120],["Answer",335,185]],
             edges: [[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]] } },
    { name: "IntelliFlow", featured: true,
      outcome: "Routes plain-language requests to three MCP servers, with GraphRAG over a 50K+ entity graph.",
      tags: ["MCP", "GraphRAG", "Neo4j", "Text-to-SQL", "FastAPI"],
      github: "", demo: "",   // TODO: add links; confirm description (not in resume)
      art: { nodes: [["Request",65,120],["Router",195,120],["Ticketing",330,45],["Database",330,120],["Knowledge",330,195]],
             edges: [[0,1],[1,2],[1,3],[1,4]] } },
    { name: "Medicaid Managed Care Performance Analytics",
      outcome: "Flagged all 3 planted outlier plans with no false flags on a 298K-member synthetic dataset.",
      tags: ["dbt", "DuckDB", "FastAPI", "Claude API", "Next.js", "AWS CDK"],
      github: "https://github.com/Mouryan-J/medicaid-managed-care-analytics",
      demo: "https://d3ki8z99aliqhl.cloudfront.net/results/",
      art: { nodes: [["Claims",65,120],["dbt models",195,120],["Risk model",330,50],["Data quality",330,120],["Text-to-SQL",330,190]],
             edges: [[0,1],[1,2],[1,3],[1,4]] } },
    { name: "Diabetic Retinopathy Detection",
      outcome: "Scored 0.887 QWK grading five severity stages from retinal images.",
      tags: ["ViT", "ResNet50", "TensorFlow/Keras", "MLflow"],
      github: "https://github.com/Mouryan-J/Diabetic-Retinopathy-using-ViT-Resnet50", demo: "",
      art: { nodes: [["Retina image",70,120],["ViT",200,55],["ResNet50",200,185],["Ensemble",330,75],["5 stages",330,165]],
             edges: [[0,1],[0,2],[1,3],[2,3],[3,4]] } },
    { name: "Room Reservation Platform",
      outcome: "Served 6,063 requests per second at 1.06 ms average latency in k6 load tests.",
      tags: ["Spring Boot", "Angular", "Redis", "RabbitMQ", "Kubernetes", "k6"],
      github: "", demo: "",   // TODO: add links
      art: { nodes: [["Angular",65,120],["Users",200,45],["Rooms",200,120],["Bookings",200,195],["RabbitMQ",335,80],["Redis",335,165]],
             edges: [[0,1],[0,2],[0,3],[1,4],[2,4],[3,4],[3,5]] } },
    { name: "No Detours travel agent",
      outcome: "Compared GPT-4, Claude and Gemini on cost, latency and quality to choose the trip-planning model.",
      tags: ["GPT-4", "Claude", "Gemini", "FastAPI"],
      github: "", demo: "",   // TODO: add links
      art: { nodes: [["Trip request",65,55],["GPT-4",200,55],["Claude",200,120],["Gemini",200,185],["Itinerary",335,120]],
             edges: [[0,1],[0,2],[0,3],[1,4],[2,4],[3,4]] } },
    { name: "Austin Airbnb data pipeline",
      outcome: "Took about 15,000 listings from raw files to dashboards on Google Cloud.",
      tags: ["PySpark", "Dataproc", "BigQuery", "Looker Studio"],
      github: "https://github.com/Mouryan-J/AustinAirbnb-GCP-Pipeline", demo: "",
      art: { nodes: [["Cloud Storage",75,60],["PySpark",200,60],["BigQuery",200,175],["Looker Studio",325,175]],
             edges: [[0,1],[1,2],[2,3]] } }
  ],
  experience: [
    { role: "Applied AI Consultant", logo: "assets/logos/heartland.png", initials: "HC", org: "Heartland Community Network", dates: "Jun 2026 - Present", points: [
      "Produced a ranked shortlist for AI adoption across 11 counties by scoring 15–25 organizations on a 5-level ladder.",
      "Resolved 36 prioritized defects in an AI-driven mobile platform and scripted pre-release regression checks."] },
    { role: "Graduate Research Assistant", logo: "assets/logos/indiana-university.png", initials: "IU", org: "Luddy School, Indiana University", dates: "Jan - May 2026", points: [
      "Built field-level extraction from scientific PDFs with FAISS retrieval and cross-encoder reranking.",
      "Reached 50 ms time to first token by benchmarking quantization schemes and serving models with vLLM."] },
    { role: "ML Engineer Intern", logo: "assets/logos/myedmaster.png", initials: "ME", org: "MyEdMaster", dates: "Jun - Aug 2025", points: [
      "Delivered real-time posture feedback with MediaPipe joint-angle extraction and ML inference.",
      "Made deployments consistent with Docker services and automated delivery on GitHub Actions and AWS."] },
    { role: "Software Engineer", logo: "assets/logos/hcltech.png", initials: "HT", org: "HCLTech", dates: "Aug 2023 - Jul 2024", points: [
      "Resolved escalated iTime application incidents, validating root causes with SQL and tracking tickets to closure.",
      "Surfaced recurring failure patterns by analyzing ticket closure categories."] }
  ]
};
