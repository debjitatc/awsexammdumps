window.AIF_DOMAINS = [
  { id: 1, name: "Domain 1: Fundamentals of AI and ML", weight: 20, targetCount: 13 },
  { id: 2, name: "Domain 2: Fundamentals of Generative AI", weight: 24, targetCount: 16 },
  { id: 3, name: "Domain 3: Applications of Foundation Models", weight: 28, targetCount: 18 },
  { id: 4, name: "Domain 4: Guidelines for Responsible AI", weight: 14, targetCount: 9 },
  { id: 5, name: "Domain 5: Security, Compliance & Governance", weight: 14, targetCount: 9 }
];

window.REDDIT_INSIGHTS = {
  summary: "Synthesized from r/AWSCertifications candidate debriefs for AWS Certified AI Practitioner (AIF-C01).",
  examSnapshot: [
    { label: "Total Questions", value: "65 (50 scored + 15 unscored)" },
    { label: "Duration", value: "90 minutes (~80 sec/question)" },
    { label: "Passing Score", value: "700 / 1,000 scaled" },
    { label: "Result Timing", value: "Immediate PASS / FAIL on screen (typical)" },
    { label: "Exam Feel", value: "Scenario-based ('Mini-SAA'), not pure definition recall" }
  ],
  highYieldPillars: [
    {
      title: "Amazon Bedrock Dominates (~Half the Exam Feel)",
      topicFilter: "Bedrock",
      points: [
        "Know when to use Prompt Engineering vs. RAG (Knowledge Bases) vs. Fine-Tuning vs. Continued Pre-Training.",
        "Know Bedrock Guardrails (toxic content, PII filtering, denied topics, prompt attack detection, contextual grounding), Agents, Prompt Caching, and token-based pricing.",
        "Understand inference parameters: Temperature, Top-P, Top-K, Max Tokens, and Stop Sequences."
      ]
    },
    {
      title: "Bedrock vs. SageMaker vs. Purpose-Built Services",
      topicFilter: "SageMaker",
      points: [
        "Default to managed/serverless (Bedrock, Amazon Q, Rekognition, Textract, Comprehend) when the prompt asks for 'least operational overhead' or 'minimal ML expertise'.",
        "Know SageMaker sub-tools cold: Canvas (no-code analysts), JumpStart (pre-built FMs/algos with infra control), Ground Truth (labeling), Data Wrangler (prep), Feature Store (consistent train/serve features), Clarify (bias & SHAP explainability), Model Cards (governance)."
      ]
    },
    {
      title: "Must-Memorize Metrics & Tricky Pairs",
      topicFilter: "Metrics",
      points: [
        "GenAI Text Metrics: BLEU (translation / n-gram precision), ROUGE (summarization / recall), BERTScore (semantic similarity via embeddings), plus LLM-as-a-Judge.",
        "Classic ML Metrics: Precision vs. Recall vs. F1 vs. ROC-AUC (classification); RMSE, MAE, R-squared (regression).",
        "Service Pairs: Rekognition (vision/faces) vs. Textract (OCR/forms/tables); Comprehend (NLP/entities/sentiment) vs. Transcribe (speech-to-text); Personalize (recommendations) vs. Forecast (time-series); Kendra (enterprise search) vs. Bedrock Knowledge Bases (RAG)."
      ]
    },
    {
      title: "Newer Topics & Question Styles Noted on Reddit",
      topicFilter: "Nova",
      points: [
        "Amazon Nova family (Micro = text-only cheapest/fastest; Lite = fast low-cost multimodal; Pro = balanced workhorse; Premier = 1M context frontier reasoning & teacher model).",
        "Agentic AI, Model Context Protocol (MCP) / tool use, and Prompt Caching for repeated system prompts.",
        "Expect mostly single-choice (1 of 4), plus multiple-response (Select TWO) and scenario-matching questions."
      ]
    },
    {
      title: "Responsible AI, Security & Governance (28% Combined)",
      topicFilter: "Security",
      points: [
        "Amazon Bedrock does NOT share customer prompts/data with model providers or use them to train base models.",
        "Know Shared Responsibility Model, IAM least privilege, KMS encryption at rest, PrivateLink (no public internet), Macie (PII in S3), CloudTrail (API audit), Artifact (compliance reports), and Amazon A2I (human review)."
      ]
    }
  ],
  redditTips: [
    "Eliminate 2 obviously wrong options first, then compare the final 2 strictly against constraints like 'lowest cost', 'least operational overhead', 'real-time', or 'data privacy'.",
    "Do not skip missed-question explanations — understanding WHY distractors are wrong matters more than memorizing answers.",
    "Check official AWS Skill Builder -> 'Exam Prep Plan: AWS Certified AI Practitioner (AIF-C01)' Step 1 for AWS's free Official Practice Question Set."
  ]
};

window.CHEAT_SHEET = {
  customizationMatrix: [
    {
      approach: "Prompt Engineering (Zero/Few-shot, CoT)",
      whenToUse: "Control format, tone, or reasoning style without changing model weights or adding external docs.",
      costEffort: "Lowest cost & fastest; zero training",
      trap: "Cannot inject large dynamic company knowledge or permanently adapt to massive datasets."
    },
    {
      approach: "RAG (Bedrock Knowledge Bases)",
      whenToUse: "Model needs up-to-date, proprietary, or verifiable source-cited facts (policies, catalogs, tickets).",
      costEffort: "Low-moderate; updates instantly as docs change",
      trap: "Best when facts change frequently; does not teach a completely new writing style/task."
    },
    {
      approach: "Fine-Tuning (Supervised)",
      whenToUse: "Adapt behavior, output structure, classification, or domain style using labeled prompt-completion pairs.",
      costEffort: "Higher cost; requires curated labeled data",
      trap: "Poor fit for rapidly changing facts (use RAG instead)."
    },
    {
      approach: "Continued Pre-Training",
      whenToUse: "Teach deep domain vocabulary/knowledge (e.g., biotech, legal corpus) using huge unlabeled text corpora.",
      costEffort: "Highest compute/data requirement",
      trap: "Overkill unless vast unlabeled domain text exists and base models lack domain fluency."
    }
  ],
  novaMatrix: [
    { model: "Amazon Nova Micro", modalities: "Text only", context: "128K", bestFor: "Lowest latency & lowest cost text chat, classification, summarization, translation" },
    { model: "Amazon Nova Lite", modalities: "Text, Image, Video", context: "300K", bestFor: "Fast, very low-cost multimodal tasks (visual Q&A, chart/doc analysis, short video)" },
    { model: "Amazon Nova Pro", modalities: "Text, Image, Video, Code", context: "300K", bestFor: "Balanced enterprise workhorse: complex RAG, coding, financial doc parsing, agents, distillation teacher" },
    { model: "Amazon Nova Premier", modalities: "Text, Image, Video, Code, Docs", context: "1M", bestFor: "Deepest reasoning, complex multi-step agent planning, very large context, top distillation teacher" }
  ],
  metricsMatrix: [
    { metric: "BLEU", category: "GenAI / NLP", bestFor: "Machine translation (n-gram precision vs. reference translations)" },
    { metric: "ROUGE", category: "GenAI / NLP", bestFor: "Text summarization (recall of overlapping n-grams vs. reference summary)" },
    { metric: "BERTScore", category: "GenAI / NLP", bestFor: "Semantic similarity using contextual embeddings (captures synonyms/paraphrases)" },
    { metric: "Perplexity", category: "Language Models", bestFor: "How well a language model predicts a sample (lower = better fluency/prediction)" },
    { metric: "Precision", category: "Classification", bestFor: "Minimize false positives (e.g., spam filter shouldn't block important work emails)" },
    { metric: "Recall", category: "Classification", bestFor: "Minimize false negatives (e.g., cancer screening or fraud detection must catch positives)" },
    { metric: "F1 Score", category: "Classification", bestFor: "Harmonic mean of Precision & Recall; ideal for imbalanced classes" },
    { metric: "ROC-AUC", category: "Classification", bestFor: "Threshold-independent separability across true vs. false positive rates" },
    { metric: "RMSE / MAE", category: "Regression", bestFor: "Continuous number prediction error (RMSE penalizes large outliers more than MAE)" },
    { metric: "R-squared", category: "Regression", bestFor: "Proportion of variance in the target explained by the model" }
  ],
  servicePairs: [
    { pair: "Amazon Bedrock vs. SageMaker JumpStart", distinction: "Bedrock = fully managed serverless API for FMs (zero infra). JumpStart = deploy/fine-tune open-weights/custom models on managed SageMaker instances with full infra control." },
    { pair: "Amazon Rekognition vs. Amazon Textract", distinction: "Rekognition = image/video objects, faces, moderation, basic scene text. Textract = OCR + structured extraction of tables, forms, invoices, IDs from documents." },
    { pair: "Amazon Comprehend vs. Amazon Transcribe", distinction: "Transcribe = converts speech audio into text. Comprehend = analyzes text for sentiment, entities, key phrases, language, and PII." },
    { pair: "Amazon Personalize vs. Amazon Forecast", distinction: "Personalize = real-time product/content recommendations. Forecast = time-series numerical forecasting (demand, inventory, revenue)." },
    { pair: "Amazon Kendra vs. Bedrock Knowledge Bases", distinction: "Kendra = intelligent enterprise document search across connectors. Bedrock Knowledge Bases = end-to-end managed RAG pipeline feeding retrieved chunks into an FM for generated answers with citations." },
    { pair: "Amazon Q Business vs. Custom Bedrock App", distinction: "Q Business = ready-to-use enterprise GenAI assistant over company connectors with minimal setup. Custom Bedrock app = bespoke workflows, custom UI/API logic, Agents, and Guardrails." }
  ]
};

// Flashcards (1,000 cards) are loaded from flashcards-1000.js
window.FLASHCARDS = window.FLASHCARDS || [];

