window.QUESTIONS_D1_D2 = [
  {
    id: 1,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["ML Fundamentals", "Unsupervised"],
    question: "A retail company has historical purchase logs for 2 million shoppers without any predefined customer labels. The marketing team wants to automatically group shoppers into behavioral segments for targeted campaigns. Which machine learning paradigm should the company use?",
    options: [
      "Supervised classification",
      "Unsupervised clustering",
      "Reinforcement learning",
      "Linear regression"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Supervised classification requires labeled training examples with known target categories.",
      "Correct. Clustering is an unsupervised learning technique that discovers natural groupings in unlabeled data.",
      "Incorrect. Reinforcement learning trains an agent via rewards and penalties in an interactive environment, not static segmentation.",
      "Incorrect. Linear regression predicts a continuous numeric value using labeled targets, not unlabeled group discovery."
    ]
  },
  {
    id: 2,
    domain: 1,
    type: "single",
    redditHot: false,
    tags: ["ML Fundamentals", "Supervised"],
    question: "A logistics company wants to predict the exact delivery duration in minutes for each shipment based on distance, weather, traffic, and package weight. Which ML task best fits this requirement?",
    options: [
      "Multi-class classification",
      "Dimensionality reduction",
      "Regression",
      "Anomaly detection"
    ],
    answer: [2],
    optionReasons: [
      "Incorrect. Multi-class classification predicts discrete categories rather than a continuous number like minutes.",
      "Incorrect. Dimensionality reduction compresses features (such as PCA) and does not predict delivery times.",
      "Correct. Regression is a supervised learning task used to predict a continuous numerical quantity.",
      "Incorrect. Anomaly detection identifies rare outliers rather than estimating continuous delivery times."
    ]
  },
  {
    id: 3,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["ML Fundamentals", "Overfitting"],
    question: "An ML engineer trains a deep neural network that achieves 99.2% accuracy on the training dataset but only 61.5% accuracy on the unseen validation dataset. Which issue is occurring, and what is an effective remedy?",
    options: [
      "Underfitting; increase model complexity and train longer",
      "Overfitting; apply regularization, dropout, or gather more diverse training data",
      "Data leakage; remove the validation set",
      "High bias; decrease the number of training examples"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Underfitting produces poor accuracy on both training and validation sets.",
      "Correct. A large gap between very high training accuracy and poor validation accuracy indicates overfitting (high variance), which is mitigated by regularization, dropout, early stopping, or more diverse data.",
      "Incorrect. Data leakage typically causes artificially inflated validation performance, and removing the validation set breaks evaluation.",
      "Incorrect. High bias corresponds to underfitting, and reducing training data worsens generalization."
    ]
  },
  {
    id: 4,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "Classification"],
    question: "A healthcare provider builds a machine learning classifier to screen chest X-rays for a rare but life-threatening lung condition. Failing to detect an actual positive case is far more dangerous than flagging a healthy scan for follow-up review. Which metric should the team prioritize?",
    options: [
      "Precision",
      "Recall",
      "R-squared",
      "Mean Absolute Error (MAE)"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Precision minimizes false positives, whereas here missing a true positive (false negative) is the critical risk.",
      "Correct. Recall (True Positive Rate = TP / (TP + FN)) measures how many actual positive cases the model catches, minimizing dangerous false negatives.",
      "Incorrect. R-squared is a regression metric, not a classification metric.",
      "Incorrect. MAE evaluates continuous numerical errors in regression tasks."
    ]
  },
  {
    id: 5,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "Classification"],
    question: "A bank trains a fraud detection classifier on a dataset where 99.6% of transactions are legitimate and 0.4% are fraudulent. Why is overall accuracy misleading here, and which metric provides a balanced view of both false positives and false negatives?",
    options: [
      "Accuracy rewards predicting the majority class; use F1 score",
      "Accuracy ignores training speed; use Perplexity",
      "Accuracy requires regression labels; use RMSE",
      "Accuracy cannot handle binary targets; use BLEU"
    ],
    answer: [0],
    optionReasons: [
      "Correct. A naive model predicting 'not fraud' for everything reaches 99.6% accuracy while catching zero fraud; F1 score (harmonic mean of Precision and Recall) balances both error types on imbalanced classes.",
      "Incorrect. Perplexity evaluates language models, not imbalanced fraud classification.",
      "Incorrect. RMSE is for regression tasks predicting continuous quantities.",
      "Incorrect. BLEU evaluates machine translation n-gram precision."
    ]
  },
  {
    id: 6,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "Regression"],
    question: "An energy company predicts daily grid electricity demand in megawatts. Because large prediction misses cause costly emergency power purchases, the data science team wants an error metric that penalizes large errors more heavily than small ones and stays in the original megawatt units. Which metric should they use?",
    options: [
      "Mean Absolute Error (MAE)",
      "Root Mean Squared Error (RMSE)",
      "ROC-AUC",
      "ROUGE-L"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. MAE weights every error linearly and does not heavily penalize large outliers compared to squared errors.",
      "Correct. RMSE squares residuals before averaging and taking the square root, heavily penalizing large outlier errors while preserving the target unit (megawatts).",
      "Incorrect. ROC-AUC measures binary classification ranking across thresholds.",
      "Incorrect. ROUGE-L measures text summarization overlap."
    ]
  },
  {
    id: 7,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["AWS AI Services", "Textract vs Rekognition"],
    question: "An insurance firm receives thousands of scanned PDF claim forms containing multi-column tables, checkboxes, and key-value fields. They need to automatically extract structured form fields and table rows with minimal ML development effort. Which AWS service should they use?",
    options: [
      "Amazon Rekognition",
      "Amazon Textract",
      "Amazon Comprehend",
      "Amazon Kendra"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Amazon Rekognition specializes in image/video object, face, and moderation analysis rather than structured tables and form key-value extraction.",
      "Correct. Amazon Textract goes beyond basic OCR to extract text, structured tables, checkboxes, and key-value pairs from scanned documents and PDFs.",
      "Incorrect. Amazon Comprehend analyzes plain text for sentiment, entities, and topics rather than extracting layout/tables from scanned images or PDFs.",
      "Incorrect. Amazon Kendra is an enterprise search service, not a document layout and form extraction OCR engine."
    ]
  },
  {
    id: 8,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["AWS AI Services", "Comprehend vs Transcribe"],
    question: "A call center already converts customer support phone recordings into written text transcripts. Now the analytics team wants to automatically detect customer sentiment, identify product names, and redact personally identifiable information (PII) in those transcripts with no custom training. Which AWS service meets this need?",
    options: [
      "Amazon Transcribe",
      "Amazon Polly",
      "Amazon Comprehend",
      "Amazon Lex"
    ],
    answer: [2],
    optionReasons: [
      "Incorrect. Amazon Transcribe converts audio speech to text, which is already completed here.",
      "Incorrect. Amazon Polly converts written text into lifelike spoken audio.",
      "Correct. Amazon Comprehend is a managed NLP service for sentiment analysis, entity recognition, key-phrase extraction, language detection, and PII detection/redaction.",
      "Incorrect. Amazon Lex builds conversational voice and text chatbots."
    ]
  },
  {
    id: 9,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["AWS AI Services", "Personalize vs Forecast"],
    question: "A streaming media platform wants to deliver real-time personalized movie recommendations tailored to each user's viewing history with minimal operational overhead. Which managed AWS service is designed specifically for this use case?",
    options: [
      "Amazon Forecast",
      "Amazon Personalize",
      "Amazon Kendra",
      "Amazon SageMaker Ground Truth"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Amazon Forecast predicts numerical time-series metrics such as product demand or staffing needs.",
      "Correct. Amazon Personalize is a managed service built for real-time personalized item, content, and product recommendations.",
      "Incorrect. Amazon Kendra provides semantic enterprise document search, not personalized behavioral recommendation feeds.",
      "Incorrect. SageMaker Ground Truth is a data labeling tool for creating training datasets."
    ]
  },
  {
    id: 10,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["SageMaker", "Canvas"],
    question: "A financial analyst with strong business domain knowledge but no coding or machine learning background needs to build churn prediction models from CSV files using a visual interface. Which AWS tool is best suited for this analyst?",
    options: [
      "Amazon SageMaker Canvas",
      "Amazon SageMaker Feature Store",
      "Amazon Bedrock Agents",
      "Amazon SageMaker Clarify"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Amazon SageMaker Canvas provides a visual, no-code interface enabling business analysts to prepare data, train ML models, and generate predictions without writing code.",
      "Incorrect. SageMaker Feature Store is a centralized repository for storing and serving engineered ML features.",
      "Incorrect. Bedrock Agents orchestrate foundation model tool calls, not tabular no-code ML training.",
      "Incorrect. SageMaker Clarify detects bias and explains model predictions rather than serving as a no-code visual ML builder."
    ]
  },
  {
    id: 11,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["SageMaker", "Feature Store"],
    question: "Multiple data science teams at an e-commerce company repeatedly compute the same customer lifetime-value features in different notebooks, causing discrepancies between batch model training and real-time inference. Which SageMaker capability solves this?",
    options: [
      "Amazon SageMaker Ground Truth",
      "Amazon SageMaker Feature Store",
      "Amazon SageMaker JumpStart",
      "Amazon SageMaker Debugger"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Ground Truth manages human data labeling workflows.",
      "Correct. SageMaker Feature Store is a purpose-built repository to store, share, discover, and serve ML features consistently for both offline training and low-latency online inference.",
      "Incorrect. JumpStart is a hub of pre-trained models and built-in algorithms.",
      "Incorrect. Debugger inspects training job metrics and tensors during optimization."
    ]
  },
  {
    id: 12,
    domain: 1,
    type: "single",
    redditHot: true,
    tags: ["SageMaker", "Ground Truth"],
    question: "An autonomous robotics startup has 50,000 raw warehouse camera images and needs human annotators to draw accurate bounding boxes around pallets and forklifts before training a custom vision model. Which AWS service streamlines this labeling workflow?",
    options: [
      "Amazon Rekognition Custom Labels alone without annotations",
      "Amazon SageMaker Ground Truth",
      "Amazon Augmented AI (Amazon A2I)",
      "Amazon Textract"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Custom object detection still requires labeled bounding boxes first.",
      "Correct. Amazon SageMaker Ground Truth builds high-accuracy labeled training datasets using private, vendor, or public human workforces plus optional automated pre-labeling.",
      "Incorrect. Amazon A2I is designed for human review of live model predictions (for example, low-confidence outputs in production), whereas Ground Truth is for building training datasets.",
      "Incorrect. Amazon Textract extracts text and forms from documents, not warehouse pallet bounding boxes."
    ]
  },
  {
    id: 13,
    domain: 1,
    type: "multi",
    redditHot: false,
    tags: ["ML Fundamentals", "SageMaker"],
    question: "A data science team is preparing tabular customer records in AWS for an end-to-end supervised ML project. Which TWO practices are essential to ensure clean data preparation and unbiased final model evaluation? (Select TWO.)",
    options: [
      "Hold out a separate test set that is never used during training or hyperparameter tuning",
      "Evaluate final generalization accuracy on the training split to maximize reported performance",
      "Use Amazon SageMaker Data Wrangler to visually inspect, clean, and transform raw features",
      "Normalize features using statistics computed across the entire combined train+test dataset before splitting",
      "Delete all categorical columns so only numerical columns remain"
    ],
    answer: [0, 2],
    optionReasons: [
      "Correct. Keeping a strictly unseen test set prevents hyperparameter overfitting and yields an unbiased estimate of real-world generalization.",
      "Incorrect. Measuring accuracy on the training split hides overfitting.",
      "Correct. Amazon SageMaker Data Wrangler simplifies visual data cleaning, exploratory checks, and repeatable feature transformations.",
      "Incorrect. Computing scaling/imputation statistics across the test set leaks future test distribution info into training (data leakage).",
      "Incorrect. Categorical columns often hold strong predictive signal and should be encoded (e.g., one-hot or target encoding), not blindly dropped."
    ]
  },
  {
    id: 14,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["GenAI Fundamentals", "Embeddings"],
    question: "An engineering team is building a semantic search engine over technical manuals so that queries like 'how to reset login credentials' retrieve documents mentioning 'password recovery steps' even without matching exact keywords. What underlying representation enables this capability?",
    options: [
      "One-hot sparse word counts",
      "Dense vector embeddings stored in a vector database",
      "ASCII character encoding tables",
      "Decision tree leaf indices"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. One-hot and keyword bags only match identical tokens and fail to capture semantic synonyms.",
      "Correct. Embedding models convert text into dense numerical vectors that place semantically similar concepts close together in vector space for similarity search.",
      "Incorrect. ASCII only maps characters to numeric codes without capturing meaning.",
      "Incorrect. Decision tree leaf indices do not capture semantic similarity across natural language phrases."
    ]
  },
  {
    id: 15,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["GenAI Fundamentals", "Tokens"],
    question: "A company sends long legal contracts into a foundation model API and notices that critical clauses at the end of very long contracts are sometimes ignored or cause API errors. Which foundation model concept directly explains this limit?",
    options: [
      "Learning rate decay",
      "Context window size (maximum token limit)",
      "Batch normalization",
      "Gradient clipping"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Learning rate decay controls step sizes during model training, not inference input length.",
      "Correct. Every foundation model has a finite context window measured in tokens covering input plus output; exceeding it causes truncation or request errors.",
      "Incorrect. Batch normalization is an internal neural network layer technique used during training.",
      "Incorrect. Gradient clipping stabilizes training updates and does not govern prompt length at inference."
    ]
  },
  {
    id: 16,
    domain: 2,
    type: "single",
    redditHot: false,
    tags: ["GenAI Fundamentals", "Transformers"],
    question: "Why did the Transformer architecture become the foundation for modern Large Language Models (LLMs) compared to older sequential Recurrent Neural Networks (RNNs)?",
    options: [
      "Transformers remove the need for any training data",
      "Self-attention processes all tokens in parallel and captures long-range relationships across text",
      "Transformers only work on numeric spreadsheets",
      "Transformers eliminate tokenization completely"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Transformers require massive pre-training datasets.",
      "Correct. The self-attention mechanism attends across all positions simultaneously, enabling massive parallel training on GPUs/accelerators and strong long-range context modeling.",
      "Incorrect. Transformers were designed for sequences such as text and now power multimodal models too.",
      "Incorrect. LLMs based on Transformers still rely on tokenizers to convert text into subword tokens."
    ]
  },
  {
    id: 17,
    domain: 2,
    type: "single",
    redditHot: false,
    tags: ["GenAI Fundamentals", "Diffusion"],
    question: "A gaming studio wants to generate original concept-art images from text descriptions by iteratively refining random visual noise into coherent artwork. Which family of generative models operates this way?",
    options: [
      "Support Vector Machines (SVMs)",
      "Diffusion models",
      "K-means clustering",
      "Logistic regression"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. SVMs are discriminative classifiers/regressors, not image generators.",
      "Correct. Diffusion models learn to reverse a gradual noise-addition process, iteratively denoising random noise conditioned on a text prompt to synthesize images.",
      "Incorrect. K-means is an unsupervised clustering algorithm.",
      "Incorrect. Logistic regression outputs binary or multi-class probabilities."
    ]
  },
  {
    id: 18,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Bedrock", "SageMaker", "Bedrock vs SageMaker"],
    question: "A startup wants to integrate foundation models from multiple providers (such as Anthropic, Amazon Nova, and Meta) into its web app via a single unified API without provisioning or managing GPU instances. Which AWS service is the MOST operationally efficient choice?",
    options: [
      "Amazon SageMaker JumpStart on self-managed EC2 GPU instances",
      "Amazon Bedrock",
      "Amazon EC2 Deep Learning AMIs",
      "Amazon EMR with Spark MLlib"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. SageMaker JumpStart deploys model endpoints on SageMaker compute instances that you manage and scale.",
      "Correct. Amazon Bedrock is a fully managed serverless service offering a unified API (including Converse API) across leading third-party and Amazon foundation models with zero infrastructure management.",
      "Incorrect. Deep Learning AMIs on EC2 require full instance provisioning, scaling, patching, and model serving setup.",
      "Incorrect. Amazon EMR is a big-data Hadoop/Spark cluster service, not a serverless multi-FM GenAI API."
    ]
  },
  {
    id: 19,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Bedrock", "SageMaker"],
    question: "A research team requires full control over the underlying GPU instance types, custom container runtime, and PyTorch serving code when hosting an open-weights large language model with custom inference optimizations. Which AWS service best fits this requirement?",
    options: [
      "Amazon Q Business",
      "Amazon SageMaker (with JumpStart or custom endpoints)",
      "Amazon Comprehend",
      "Amazon Bedrock On-Demand API"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Amazon Q Business is a turnkey SaaS enterprise assistant, not custom GPU model hosting.",
      "Correct. Amazon SageMaker provides full control over instance types, custom Docker inference containers, and model hosting configurations.",
      "Incorrect. Amazon Comprehend is a managed NLP API with no custom open-weights LLM container hosting.",
      "Incorrect. Bedrock's serverless On-Demand API abstracts away instance types and containers."
    ]
  },
  {
    id: 20,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Bedrock", "Nova"],
    question: "A SaaS platform processes millions of short customer support tickets per day for text-only classification and brief summaries. Cost and ultra-low latency are the highest priorities, and no image or video input is needed. Which Amazon Nova model on Amazon Bedrock is the BEST fit?",
    options: [
      "Amazon Nova Micro",
      "Amazon Nova Lite",
      "Amazon Nova Pro",
      "Amazon Nova Premier"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Amazon Nova Micro is a text-only model (128K context) engineered for extreme speed and lowest cost on high-volume text tasks.",
      "Incorrect. Nova Lite adds multimodal (image/video) capability and is more than needed for text-only classification at maximum speed/lowest cost.",
      "Incorrect. Nova Pro targets heavier reasoning, coding, and complex multimodal RAG rather than ultra-cheap simple text classification.",
      "Incorrect. Nova Premier is the highest-capacity frontier reasoning model (up to 1M context) and would be unnecessarily expensive and slower for simple text tickets."
    ]
  },
  {
    id: 21,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Bedrock", "Nova"],
    question: "An engineering team needs a foundation model on Amazon Bedrock capable of deep multi-step reasoning across massive multimodal bundles (documents, codebases, charts, and video) up to 1 million tokens, and also serving as a teacher model for distilling smaller models. Which Amazon Nova tier matches this requirement?",
    options: [
      "Amazon Nova Micro",
      "Amazon Nova Lite",
      "Amazon Nova Premier",
      "Amazon Polly"
    ],
    answer: [2],
    optionReasons: [
      "Incorrect. Nova Micro is text-only with a 128K context window.",
      "Incorrect. Nova Lite supports 300K context for fast, low-cost everyday multimodal tasks rather than frontier 1M-token reasoning.",
      "Correct. Amazon Nova Premier supports multimodal inputs (text, images, video, code, documents) up to a 1 million token context window for complex reasoning, agent planning, and model distillation.",
      "Incorrect. Amazon Polly is a text-to-speech service."
    ]
  },
  {
    id: 22,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["AWS AI Services", "Amazon Q"],
    question: "An enterprise wants to give 5,000 employees an out-of-the-box generative AI assistant connected to SharePoint, Confluence, and Amazon S3 that automatically respects existing user permissions and requires minimal engineering effort. Which AWS service should they deploy?",
    options: [
      "Amazon Q Business",
      "Amazon SageMaker Studio",
      "Amazon Rekognition",
      "Amazon Forecast"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Amazon Q Business is a ready-to-use generative AI assistant with built-in enterprise data connectors and permission-aware (ACL) responses requiring minimal custom coding.",
      "Incorrect. SageMaker Studio is a developer IDE for building custom ML/FM pipelines.",
      "Incorrect. Amazon Rekognition analyzes images and videos.",
      "Incorrect. Amazon Forecast generates numerical time-series predictions."
    ]
  },
  {
    id: 23,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["AWS AI Services", "Amazon Q"],
    question: "A software engineering team wants an AI assistant directly inside VS Code and JetBrains IDEs to generate unit tests, explain legacy code, scan for security vulnerabilities, and assist with Java version upgrades. Which service is purpose-built for this?",
    options: [
      "Amazon Q Business",
      "Amazon Q Developer",
      "Amazon Bedrock Guardrails",
      "Amazon Comprehend"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Amazon Q Business focuses on enterprise workplace search and Q&A across business documents.",
      "Correct. Amazon Q Developer provides IDE code generation, security vulnerability scanning, debugging, and automated code transformation/upgrades.",
      "Incorrect. Bedrock Guardrails enforces safety policies on FM inputs and outputs.",
      "Incorrect. Amazon Comprehend is an NLP analysis API for text analytics."
    ]
  },
  {
    id: 24,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["GenAI Fundamentals", "Hallucinations"],
    question: "A customer-facing chatbot powered by an LLM occasionally invents plausible-sounding but false warranty coverage rules. Which combination best explains why this occurs and how to minimize it?",
    options: [
      "It is caused by under-allocation of GPU RAM; increase max_tokens to 8,000",
      "It is a hallucination because the model predicts probable tokens without grounded facts; use RAG with source grounding and lower temperature",
      "It is caused by low temperature; increase temperature to 1.0",
      "It is caused by tokenization; disable subword tokenization"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Increasing max_tokens merely allows longer responses and does not ground facts.",
      "Correct. Hallucinations happen when LLMs generate fluent probabilistic text ungrounded in truth; grounding responses with RAG (e.g., Bedrock Knowledge Bases + Guardrails contextual grounding) and lowering temperature reduces fabrication.",
      "Incorrect. Increasing temperature toward 1.0 increases randomness and worsens hallucinations.",
      "Incorrect. Subword tokenization is standard in LLMs and is not the cause of factual hallucinations."
    ]
  },
  {
    id: 25,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "GenAI Evaluation"],
    question: "A translation team evaluates a fine-tuned foundation model against human-written English-to-Spanish reference translations, focusing on n-gram precision overlap, alongside a separate news summarization team measuring how much reference summary information was retained (recall). Which metric pair matches these two tasks respectively?",
    options: [
      "ROUGE for translation; BLEU for summarization",
      "BLEU for translation; ROUGE for summarization",
      "F1 score for translation; R-squared for summarization",
      "RMSE for translation; Accuracy for summarization"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. This reverses the two standard definitions.",
      "Correct. BLEU (Bilingual Evaluation Understudy) measures n-gram precision and is standard for machine translation; ROUGE (Recall-Oriented Understudy for Gisting Evaluation) emphasizes recall of overlapping n-grams for text summarization.",
      "Incorrect. F1 and R-squared are classic classification and regression metrics, not standard text translation/summarization benchmarks.",
      "Incorrect. RMSE is a regression error metric and Accuracy does not apply cleanly to free-form translation."
    ]
  },
  {
    id: 26,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "GenAI Evaluation"],
    question: "A QA engineer notices that an LLM answer uses valid synonyms (for example, 'automobile' instead of 'car') compared to the reference answer, causing exact word-overlap metrics like BLEU and ROUGE to score it unfairly low. Which automated metric solves this by comparing contextual embeddings?",
    options: [
      "BERTScore",
      "Mean Squared Error (MSE)",
      "Perplexity",
      "Word Error Rate (WER)"
    ],
    answer: [0],
    optionReasons: [
      "Correct. BERTScore computes token-level cosine similarity using contextual BERT embeddings, capturing semantic equivalence and paraphrasing even when exact words differ.",
      "Incorrect. MSE measures squared numerical errors in regression.",
      "Incorrect. Perplexity evaluates how confident a language model is on a token distribution, not semantic similarity against a reference paraphrase.",
      "Incorrect. WER measures exact word insertions/deletions/substitutions (commonly for speech-to-text) and penalizes synonyms."
    ]
  },
  {
    id: 27,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["Metrics", "GenAI Evaluation"],
    question: "A product team wants to score thousands of open-ended chatbot answers for helpfulness, tone, and rubric adherence without hiring human reviewers for every test run. Which evaluation strategy in Amazon Bedrock Model Evaluation supports this?",
    options: [
      "K-means silhouette scoring",
      "LLM-as-a-Judge (using a strong evaluator FM with a scoring rubric)",
      "Confusion matrix accuracy",
      "Pearson correlation on raw token IDs"
    ],
    answer: [1],
    optionReasons: [
      "Incorrect. Silhouette score evaluates unsupervised clustering compactness.",
      "Correct. LLM-as-a-Judge uses a capable foundation model to automatically evaluate generated responses against defined criteria such as helpfulness, relevance, and correctness at scale.",
      "Incorrect. Confusion matrices apply to fixed discrete classification labels.",
      "Incorrect. Raw token IDs are arbitrary vocabulary integers with no ordinal meaning."
    ]
  },
  {
    id: 28,
    domain: 2,
    type: "single",
    redditHot: true,
    tags: ["GenAI Fundamentals", "Distillation"],
    question: "A company achieves high reasoning quality using a large frontier model (teacher) for customer routing, but inference latency and per-token cost are too high in production. They want to train a much smaller, faster model (student) to mimic the large model's outputs. What is this technique called?",
    options: [
      "Model distillation",
      "One-hot encoding",
      "Zero-shot prompting",
      "Tokenization padding"
    ],
    answer: [0],
    optionReasons: [
      "Correct. Model distillation transfers knowledge from a large, capable teacher model (e.g., Nova Pro/Premier) into a smaller, faster, lower-cost student model.",
      "Incorrect. One-hot encoding represents categorical data as sparse binary vectors.",
      "Incorrect. Zero-shot prompting only changes inference instructions without creating a smaller student model.",
      "Incorrect. Padding merely aligns sequence lengths inside a batch."
    ]
  },
  {
    id: 29,
    domain: 2,
    type: "multi",
    redditHot: true,
    tags: ["Bedrock", "Pricing & Latency"],
    question: "An architect is estimating and optimizing costs for an application calling Amazon Bedrock foundation models via On-Demand pricing. Which TWO factors directly govern On-Demand cost and can reduce recurring token expenses? (Select TWO.)",
    options: [
      "Costs scale with the number of input tokens processed and output tokens generated (varying by model tier)",
      "Using Prompt Caching for large, repeated prompt prefixes reduces redundant input processing cost and latency",
      "On-Demand Bedrock charges an hourly EC2 instance fee even when zero requests are sent",
      "Increasing output verbosity (max_tokens and longer responses) lowers total token charges",
      "Amazon Bedrock charges extra per S3 object stored even if Bedrock Knowledge Bases are not used"
    ],
    answer: [0, 1],
    optionReasons: [
      "Correct. Bedrock On-Demand pricing is pay-per-token based on input tokens, output tokens, and the chosen model.",
      "Correct. Prompt Caching caches repeated prefixes (via cachePoint) to reduce time-to-first-token latency and input token costs for repeated heavy contexts.",
      "Incorrect. On-Demand pricing is serverless pay-per-use with no idle hourly EC2 instance fee (unlike Provisioned Throughput commitments).",
      "Incorrect. Longer outputs generate more output tokens, which increases rather than decreases billing.",
      "Incorrect. S3 storage is billed separately by Amazon S3, not as an extra Bedrock surcharge."
    ]
  }
];
