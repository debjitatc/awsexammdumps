window.QUESTIONS_PDF_EXTRA = [
  {
    id: 66,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "When AI Is Not Needed"],
    question: "An accounting team needs a system that applies fixed statutory tax brackets and invoice rounding rules so the exact same input invoice always yields the exact same tax calculation with zero variation. Which solution should they implement?",
    options: [
      "An Amazon Bedrock foundation model with temperature set to 0",
      "Standard deterministic software code or SQL rules without AI",
      "Amazon SageMaker Autopilot",
      "Supervised deep neural network classification"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Foundation models add unnecessary cost, latency, and potential non-determinism for deterministic arithmetic.",
      "Correct. When fixed rules always map identical inputs to identical outputs, standard deterministic code or SQL is simpler, cheaper, faster, and 100% predictable—AI is not the answer.",
      "Incorrect. SageMaker Autopilot builds ML models for pattern prediction, not fixed statutory tax formulas.",
      "Incorrect. Neural networks approximate patterns statistically and are inappropriate for deterministic tax rules."
    ]
  },
  {
    id: 67,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Inference Modes"],
    question: "A media archive platform receives 1 GB raw video files from editors and needs ML inference that can take up to 20 minutes per video, returning an Amazon SNS notification when processing finishes. Which Amazon SageMaker inference option fits best?",
    options: [
      "Real-time inference",
      "Asynchronous inference",
      "Batch transform on fixed nightly schedules only",
      "Amazon Polly"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Real-time endpoints have tight payload and timeout limits (milliseconds to seconds) and are meant for immediate waiting callers.",
      "Correct. Asynchronous inference queues large payloads and long-running jobs, scaling down to zero when idle and notifying when processing completes.",
      "Incorrect. Batch transform runs offline bulk scoring across datasets rather than queuing individual large on-demand uploads with notifications.",
      "Incorrect. Amazon Polly converts text to speech."
    ]
  },
  {
    id: 68,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Inference Modes"],
    question: "An internal HR team uses a lightweight ML classifier only a few times per day with unpredictable traffic spikes and wants zero idle infrastructure management while paying strictly per request. Which SageMaker hosting option should they choose?",
    options: [
      "SageMaker Serverless Inference",
      "Provisioned multi-GPU real-time cluster running 24/7",
      "SageMaker Ground Truth",
      "AWS Trainium dedicated cluster"
    ],
    answer: [0],
    optionReasons: [
      "Correct. SageMaker Serverless Inference automatically provisions and scales compute without server management, charging only for compute duration and requests—ideal for intermittent or spiky traffic.",
      "Incorrect. Running dedicated 24/7 GPU instances wastes money for rare daily requests.",
      "Incorrect. Ground Truth is for human data annotation.",
      "Incorrect. Trainium instances are designed for large-scale model training workloads."
    ]
  },
  {
    id: 69,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "AWS AI Services"],
    question: "A hospital analytics team wants to extract medication names, dosages, and medical diagnoses from unstructured doctor clinical notes without training a custom healthcare NLP model. Which AWS service is built specifically for this?",
    options: [
      "Amazon Comprehend Medical",
      "Amazon Rekognition",
      "Amazon Personalize",
      "Amazon Forecast"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Amazon Comprehend Medical is a HIPAA-eligible NLP service specifically trained to extract medical entities, medications, dosages, and conditions from clinical text.",
      "Incorrect. Rekognition analyzes images and video.",
      "Incorrect. Personalize generates behavioral product/content recommendations.",
      "Incorrect. Forecast predicts numerical time-series trends."
    ]
  },
  {
    id: 70,
    domain: 1,
    type: "single",
    redditHot: false,
    tags: ["PDF Guide", "SageMaker", "MLOps"],
    question: "An ML engineering team wants to automate model building, hyperparameter tuning, model approval workflows, CI/CD retraining pipelines, and live production drift alerts in Amazon SageMaker. Which pair of SageMaker features handles automated CI/CD workflow orchestration and production drift monitoring?",
    options: [
      "SageMaker Pipelines and SageMaker Model Monitor",
      "SageMaker Canvas and Amazon Polly",
      "SageMaker Ground Truth and Amazon Translate",
      "Amazon Lex and Amazon Kendra"
    ],
    answer: [0],
    optionReasons: [
      "Correct. SageMaker Pipelines automates repeatable MLOps workflows (CI/CD for ML), while SageMaker Model Monitor continuously watches deployed endpoints for data and model quality drift.",
      "Incorrect. Canvas is a no-code UI for analysts, and Polly is text-to-speech.",
      "Incorrect. Ground Truth labels training data, and Translate performs language translation.",
      "Incorrect. Lex builds chatbots and Kendra provides enterprise search."
    ]
  },
  {
    id: 71,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Chips", "Cost Optimization"],
    question: "A company plans to pre-train and fine-tune custom foundation models on AWS and also serve high-volume deep learning inference at lower cost per job than standard GPU instances. Which pair of purpose-built AWS ML chips targets training and inference respectively?",
    options: [
      "AWS Trainium for training; AWS Inferentia for inference",
      "AWS Inferentia for training; AWS Trainium for inference",
      "AWS Graviton for GPU training; Amazon Macie for inference",
      "AWS KMS for training; AWS PrivateLink for inference"
    ],
    answer: [0],
    optionReasons: [
      "Correct. AWS Trainium is purpose-built for high-performance, cost-effective deep learning training, while AWS Inferentia accelerates low-cost, high-throughput inference.",
      "Incorrect. This swaps the two chip roles.",
      "Incorrect. Graviton is an ARM general-purpose CPU, and Macie discovers PII in S3.",
      "Incorrect. KMS and PrivateLink are encryption and private networking services."
    ]
  },
  {
    id: 72,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Vector Databases"],
    question: "A development team already runs their transactional database on Amazon Aurora PostgreSQL and wants to store vector embeddings and run similarity search for RAG without introducing a separate vector database vendor. Which AWS option fits best?",
    options: [
      "Enable the pgvector extension on Amazon Aurora PostgreSQL",
      "Store raw vectors in Amazon S3 Glacier Deep Archive",
      "Use AWS CloudTrail as a vector index",
      "Convert vectors into audio via Amazon Polly"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Aurora PostgreSQL (and RDS for PostgreSQL) supports the pgvector extension, making it a supported vector store for Bedrock Knowledge Bases and RAG.",
      "Incorrect. S3 Glacier Deep Archive is cold archival storage and cannot serve real-time similarity queries.",
      "Incorrect. CloudTrail logs AWS API events.",
      "Incorrect. Polly converts text to speech."
    ]
  },
  {
    id: 73,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Fine-Tuning", "RLHF"],
    question: "After supervised instruction tuning, an AI lab collects pairs of model responses ranked by human reviewers ('Response A is safer and more helpful than Response B') and updates the LLM so it consistently prefers higher-ranked outputs. Which technique is this?",
    options: [
      "Reinforcement Learning from Human Feedback (RLHF)",
      "Unsupervised K-means clustering",
      "Zero-shot prompting",
      "Chunk overlap tuning"
    ],
    answer: [0],
    optionReasons: [
      "Correct. RLHF uses human preference rankings to train a reward signal and align model behavior toward helpfulness, safety, and human preferences.",
      "Incorrect. K-means groups unlabeled data without human ranking feedback.",
      "Incorrect. Zero-shot prompting does not update model weights.",
      "Incorrect. Chunk overlap applies to RAG document splitting."
    ]
  },
  {
    id: 74,
    domain: 2,
    type: "single",
    redditHot: false,
    tags: ["PDF Guide", "Metrics", "Business Metrics"],
    question: "Six months after launching a Bedrock customer-service assistant, executives want to measure whether the AI is actually delivering business value—not just token accuracy. Which set of metrics best captures business impact?",
    options: [
      "ROI, cost per interaction, user satisfaction (CSAT), and task completion rate",
      "Perplexity, training loss, and learning rate",
      "Gradient norm, batch size, and token vocabulary count",
      "Number of vector dimensions and embedding bit width"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Business metrics such as ROI, cost per interaction (e.g., $0.05 bot chat vs. $4 human call), CSAT, and task completion rate directly prove business value.",
      "Incorrect. Perplexity and training loss measure technical model fit, not business ROI or customer satisfaction.",
      "Incorrect. Hyperparameters and training stats do not measure customer or financial outcomes.",
      "Incorrect. Vector size is an architectural parameter, not a business outcome."
    ]
  },
  {
    id: 75,
    domain: 3,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Bedrock", "Prompting"],
    question: "Multiple engineering squads copy-paste slightly different system prompts for the same Bedrock summarization workflow, making testing and rollbacks chaotic. Which Amazon Bedrock capability lets teams centrally store, version, test, and share approved prompts, alongside building multi-step GenAI workflows?",
    options: [
      "Amazon Bedrock Prompt Management and Bedrock Flows",
      "Amazon SageMaker Ground Truth",
      "AWS Secrets Manager",
      "Amazon Forecast"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Bedrock Prompt Management centrally versions and shares reusable prompt templates, while Bedrock Flows orchestrates multi-step generative AI workflows.",
      "Incorrect. Ground Truth manages human data labeling.",
      "Incorrect. Secrets Manager stores and rotates passwords/API keys.",
      "Incorrect. Forecast predicts numerical time series."
    ]
  },
  {
    id: 76,
    domain: 3,
    type: "single",
    redditHot: false,
    tags: ["PDF Guide", "Fine-Tuning"],
    question: "After fine-tuning a foundation model narrowly on 10,000 internal insurance claim templates, the team notices the model has noticeably degraded on general summarization and translation tasks it previously handled well. What phenomenon occurred?",
    options: [
      "Catastrophic forgetting",
      "Prompt caching eviction",
      "Serverless cold start",
      "Context window overflow"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Catastrophic forgetting occurs when narrow fine-tuning overwrites weights needed for previously learned general capabilities.",
      "Incorrect. Cache eviction only drops temporary prompt prefixes and does not alter model capabilities.",
      "Incorrect. Cold start only affects initial startup latency.",
      "Incorrect. Context window overflow relates to prompt token length."
    ]
  },
  {
    id: 77,
    domain: 4,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Responsible AI", "Governance"],
    question: "During an internal AI audit, regulators demand traceability showing exactly which S3 datasets, transformations, and upstream sources produced the training dataset used by an ML model, plus a centralized catalog describing dataset schemas and owners. Which AWS tools address data lineage and data cataloging?",
    options: [
      "SageMaker Lineage Tracking / AWS Glue for lineage, and AWS Glue Data Catalog / Amazon DataZone for cataloging",
      "Amazon Polly and Amazon Transcribe",
      "Amazon Lex and Amazon Personalize",
      "AWS Pricing Calculator and AWS Budgets"
    ],
    answer: [0],
    optionReasons: [
      "Correct. SageMaker Lineage Tracking and AWS Glue track data origin and transformations, while AWS Glue Data Catalog and Amazon DataZone organize, describe, and govern data assets.",
      "Incorrect. Polly and Transcribe are speech services.",
      "Incorrect. Lex and Personalize are conversational and recommendation services.",
      "Incorrect. Pricing Calculator and Budgets manage billing."
    ]
  },
  {
    id: 78,
    domain: 5,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Security", "Compliance"],
    question: "A regulated enterprise needs a service that continuously checks whether S3 buckets feeding Bedrock stay encrypted (tracking resource configuration changes) AND another service that automatically collects evidence for regulatory compliance audits. Which AWS service pair matches these two jobs?",
    options: [
      "AWS Config (tracks configuration compliance) and AWS Audit Manager (collects audit evidence)",
      "Amazon Rekognition and Amazon Comprehend",
      "Amazon SageMaker JumpStart and Amazon Canvas",
      "Amazon Kendra and Amazon Translate"
    ],
    answer: [0],
    optionReasons: [
      "Correct. AWS Config tracks and evaluates resource settings/compliance over time (such as S3 encryption rules), while AWS Audit Manager automates gathering evidence for audits.",
      "Incorrect. Rekognition and Comprehend are image/NLP services.",
      "Incorrect. JumpStart and Canvas are SageMaker ML tools.",
      "Incorrect. Kendra and Translate are search and translation services."
    ]
  },
  {
    id: 79,
    domain: 5,
    type: "single",
    redditHot: true,
    tags: ["PDF Guide", "Security", "Compliance"],
    question: "An AI team uses a third-party external API inside an agent action group and needs to store and automatically rotate the external API key without hardcoding it in Lambda code or prompts. Meanwhile, security engineers want automated scanning to detect unexpected suspicious account activity. Which TWO services solve these respectively?",
    options: [
      "AWS Secrets Manager (store/rotate API keys) and Amazon GuardDuty (detect suspicious threats)",
      "Amazon Macie and Amazon Polly",
      "AWS Artifact and Amazon Forecast",
      "Amazon Transcribe and Amazon Textract"
    ],
    answer: [0],
    optionReasons: [
      "Correct. AWS Secrets Manager securely stores and rotates API keys/credentials, while Amazon GuardDuty continuously detects anomalous and suspicious account threats.",
      "Incorrect. Macie finds PII in S3, and Polly generates speech.",
      "Incorrect. Artifact provides compliance reports, and Forecast predicts time series.",
      "Incorrect. Transcribe and Textract handle audio and document OCR."
    ]
  },
  {
    id: 80,
    domain: 5,
    type: "single",
    redditHot: false,
    tags: ["PDF Guide", "Security", "Scoping Matrix"],
    question: "According to the AWS Generative AI Security Scoping Matrix (which spans 5 scopes from consumer apps to building/training your own FM), how does customer security ownership change as you move from Scope 1 (Consumer app) toward Scope 5 (Train your own FM)?",
    options: [
      "The customer owns progressively more security, data, and governance responsibility as they build and customize more",
      "AWS takes 100% responsibility for training data quality and IAM policies in Scope 5",
      "Customer responsibility drops to zero in Scope 4 and Scope 5",
      "Security scoping eliminates the need for encryption in Scope 3"
    ],
    answer: [0],
    optionReasons: [
      "Correct. The core rule of the AWS GenAI Security Scoping Matrix is: the more you build and customize (from consumer apps -> SaaS -> Bedrock+RAG -> fine-tuning -> training from scratch), the more security and data layers you own.",
      "Incorrect. In Scope 5, the customer owns the largest share of training data, model code, infrastructure, and access controls.",
      "Incorrect. Customer ownership increases—not decreases—from Scope 1 to Scope 5.",
      "Incorrect. Encryption and access controls remain essential customer responsibilities in Scope 3 (pre-trained FM + RAG)."
    ]
  }
];
