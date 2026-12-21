window.addPracticeSet("prac5", "Practice 5 (prac5)", [
  {
    "num": 1,
    "domain": "Guidelines for Responsible AI",
    "q": "A marketing agency uses a generative AI model to create campaign images for clients. A client notices that one image closely resembles a well-known cartoon character owned by another company. The agency's legal team wants to understand the risk this creates.\n\nWhich risk is the agency most directly exposed to?",
    "o": [
      "Hallucination, because the model generated content that the prompt did not request",
      "Intellectual property infringement claims from the owner of the character",
      "A data residency violation, because the image was generated in another AWS Region",
      "Model drift, because the model's outputs have changed since it was first deployed"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nIntellectual property infringement claims from the owner of the character\n\nGenerative AI models learn from large amounts of training data and can produce outputs that closely resemble existing protected works, such as characters, logos, artwork, or text. If the agency publishes such an image in a campaign, the owner of the character could bring an intellectual property (IP) infringement claim, such as a copyright or trademark claim, against the agency or its client.\n\nIP infringement is one of the main legal risks of working with generative AI, along with biased outputs, loss of customer trust, end-user risk, and hallucinations. Mitigations include human review of generated content before publication, prompt and output controls, and choosing models with clear terms. For example, AWS offers uncapped IP indemnity coverage for outputs of generally available Amazon Nova models, which protects customers from third-party claims that allege IP infringement by those outputs.\n\nIncorrect options:\n\nHallucination, because the model generated content that the prompt did not request - A hallucination is output that sounds plausible but is factually incorrect or unsupported, usually in text, such as an invented fact or citation. Here, the problem is not that the image is false, but that it resembles a protected character owned by another company. That similarity creates a legal risk related to intellectual property, not a factual accuracy problem.\n\nA data residency violation, because the image was generated in another AWS Region - Data residency concerns where data is stored and processed geographically, typically to comply with laws that require certain data to stay in a specific country or region. Nothing in the scenario indicates that data crossed a regulated boundary. The client's concern is about what the generated image looks like, not where it was generated.\n\nModel drift, because the model's outputs have changed since it was first deployed - Model drift describes a decline in model performance over time because the real-world data or relationships change after deployment. The scenario describes one generated image that resembles a protected character, not a gradual change in the model's behavior. Even a model with no drift can produce content that infringes on someone else's intellectual property.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/responsible-use.html\n\nhttps://aws.amazon.com/service-terms/\n\nhttps://aws.amazon.com/blogs/machine-learning/announcing-new-tools-and-capabilities-to-enable-responsible-ai-innovation/"
  },
  {
    "num": 2,
    "domain": "Fundamentals of Generative AI",
    "q": "A legal research firm wants to answer complex legal queries by retrieving relevant information from its large database of legal documents. The firm wants a fully managed solution in Amazon Bedrock that supports the end-to-end Retrieval Augmented Generation (RAG) workflow.\n\nWhich solution would you recommend?",
    "o": [
      "Guardrails for Amazon Bedrock",
      "Knowledge Bases for Amazon Bedrock",
      "Watermark detection for Amazon Bedrock",
      "Continued pretraining in Amazon Bedrock"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nKnowledge Bases for Amazon Bedrock\n\nWith Knowledge Bases for Amazon Bedrock, you can give FMs and agents contextual information from your company’s private data sources for RAG to deliver more relevant, accurate, and customized responses\n\nKnowledge Bases for Amazon Bedrock takes care of the entire ingestion workflow of converting your documents into embeddings (vector) and storing the embeddings in a specialized vector database. Knowledge Bases for Amazon Bedrock supports popular databases for vector storage, including vector engine for Amazon OpenSearch Serverless, Pinecone, Redis Enterprise Cloud, Amazon Aurora (coming soon), and MongoDB (coming soon). If you do not have an existing vector database, Amazon Bedrock creates an OpenSearch Serverless vector store for you.\n\n via - https://aws.amazon.com/bedrock/knowledge-bases/\n\nIncorrect options:\n\nWatermark detection for Amazon Bedrock - The watermark detection mechanism allows you to identify images generated by Amazon Titan Image Generator, a foundation model that allows users to create realistic, studio-quality images in large volumes and at low cost, using natural language prompts. With watermark detection, you can increase transparency around AI-generated content by mitigating harmful content generation and reducing the spread of misinformation. You cannot use a watermark detection mechanism to implement RAG workflow in Amazon Bedrock.\n\nContinued pretraining in Amazon Bedrock - In the continued pretraining process, you provide unlabeled data to pre-train a model by familiarizing it with certain types of inputs. You can provide data from specific topics to expose a model to those areas. The continued pretraining process will tweak the model parameters to accommodate the input data and improve its domain knowledge. You can use continued pretraining or fine-tuning for model customization in Amazon Bedrock. You cannot use continued pretraining to implement RAG workflow in Amazon Bedrock.\n\nGuardrails for Amazon Bedrock - Guardrails for Amazon Bedrock help you implement safeguards for your generative AI applications based on your use cases and responsible AI policies. It helps control the interaction between users and FMs by filtering undesirable and harmful content, redacts personally identifiable information (PII), and enhances content safety and privacy in generative AI applications. You cannot use guardrails to implement RAG workflow in Amazon Bedrock.\n\nReferences:\n\nhttps://aws.amazon.com/bedrock/faqs/\n\nhttps://aws.amazon.com/bedrock/knowledge-bases/\n\nhttps://aws.amazon.com/about-aws/whats-new/2024/04/watermark-detection-amazon-titan-image-generator-bedrock/"
  },
  {
    "num": 3,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A media company is defining data governance for its AI system. The company needs to track when data is created, changed, and due for deletion.\n\nWhich governance component meets these requirements?",
    "o": [
      "Data lifecycle management",
      "Data classification",
      "Data residency",
      "Data observability"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nData lifecycle management\n\nData lifecycle management governs data from creation or collection through storage, use, archiving, and deletion. It defines policies for each stage, such as how long each type of data is retained, when it moves to lower-cost storage, and when it must be deleted to meet legal or business requirements.\n\nFor an AI system, this includes tracking when training and reference data was created, when it changed, and when it is due for deletion. On AWS, features such as Amazon S3 Lifecycle configurations, object tags, and versioning help implement these policies. Lifecycle management also supports compliance, because the company can show that data is not kept longer than permitted.\n\nIncorrect options:\n\nData observability - Data observability monitors the health of data pipelines and datasets, for example by detecting freshness problems, schema changes, volume anomalies, and quality issues. It helps teams find and fix data problems quickly. However, it does not define when data is due for deletion or govern data through its full lifecycle from creation to disposal.\n\nData classification - Data classification categorizes data by sensitivity or type, such as public, internal, confidential, or personally identifiable information. Classification helps decide which security controls to apply. It does not by itself track when data was created and changed or define when the data is due for deletion, which are core data lifecycle management responsibilities.\n\nData residency - Data residency refers to the geographic location where data is stored and processed, such as keeping data within a specific country or AWS Region to meet regulatory requirements. Residency is an important governance requirement, but it does not track when data is created, modified, or scheduled for deletion over time, so it does not meet this requirement.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/lifecycle.html\n\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html\n\nhttps://aws.amazon.com/blogs/big-data/data-governance-in-the-age-of-generative-ai/"
  },
  {
    "num": 4,
    "domain": "Fundamentals of Generative AI",
    "q": "Which AWS service offers high-performing generative AI foundation models (FMs) from multiple providers?",
    "o": [
      "Amazon Bedrock",
      "Amazon Transcribe",
      "Amazon Comprehend",
      "Amazon Lex"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nAmazon Bedrock\n\nAmazon Bedrock is a fully managed service that offers a choice of high-performing foundation models (FMs) from leading AI companies, such as Anthropic, Meta, Mistral AI, Cohere, Stability AI, and Amazon, through a single API. Because the API is unified, developers can switch between models with minimal code changes.\n\nBedrock is serverless, so customers do not manage any infrastructure. It also provides capabilities to build generative AI applications with security, privacy, and responsible AI, such as Knowledge Bases for Retrieval Augmented Generation (RAG), Guardrails for safety controls, model evaluation, and model customization. Customer data is not used to train the underlying base models.\n\nIncorrect options:\n\nAmazon Lex - Amazon Lex is a service for building conversational interfaces, such as chatbots and voice assistants, by using intents, utterances, and slots. Lex can include generative AI features, but it is not a service that offers a catalog of foundation models from multiple providers. Developers who need direct access to FMs from several providers should use Amazon Bedrock.\n\nAmazon Transcribe - Amazon Transcribe is an automatic speech recognition service that converts speech in audio and video files into text. It is a pretrained AI service for a single task and does not give customers access to foundation models from multiple providers. It cannot be used to choose and invoke different generative AI models for text or image generation.\n\nAmazon Comprehend - Amazon Comprehend is a natural language processing service that extracts insights from text, such as entities, key phrases, sentiment, and language. It uses pretrained and custom models for specific NLP tasks. Comprehend does not offer generative foundation models from multiple providers, so it does not meet the requirement for a choice of FMs.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html\n\nhttps://aws.amazon.com/blogs/aws/amazon-bedrock-is-now-generally-available-build-and-scale-generative-ai-applications-with-foundation-models/"
  },
  {
    "num": 5,
    "domain": "Applications of Foundation Models",
    "q": "A company stores its training datasets on Amazon S3 in the form of tabular data running into millions of rows. The company needs to prepare this data for Machine Learning jobs. The data preparation involves data selection, cleansing, exploration, and visualization using a single visual interface.\n\nWhich Amazon SageMaker service is the best fit for these requirements?",
    "o": [
      "Amazon SageMaker Model Registry",
      "Amazon SageMaker Feature Store",
      "SageMaker Model Dashboard",
      "Amazon SageMaker Data Wrangler"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nAmazon SageMaker Data Wrangler\n\nAmazon SageMaker Data Wrangler reduces the time it takes to aggregate and prepare tabular and image data for ML from weeks to minutes. With SageMaker Data Wrangler, you can simplify the process of data preparation and feature engineering, and complete each step of the data preparation workflow (including data selection, cleansing, exploration, visualization, and processing at scale) from a single visual interface. You can use SQL to select the data that you want from various data sources and import it quickly. Next, you can use the data quality and insights report to automatically verify data quality and detect anomalies, such as duplicate rows and target leakage. SageMaker Data Wrangler contains over 300 built-in data transformations, so you can quickly transform data without writing code.\n\nWith the SageMaker Data Wrangler data selection tool, you can quickly access and select your tabular and image data from various popular sources - such as Amazon Simple Storage Service (Amazon S3), Amazon Athena, Amazon Redshift, AWS Lake Formation, Snowflake, and Databricks - and over 50 other third-party sources - such as Salesforce, SAP, Facebook Ads, and Google Analytics. You can also write queries for data sources using SQL and import data directly into SageMaker from various file formats, such as CSV, Parquet, JSON, and database tables.\n\nHow Data Wrangler works:  via - https://aws.amazon.com/sagemaker/data-wrangler/\n\nIncorrect options:\n\nSageMaker Model Dashboard - Amazon SageMaker Model Dashboard is a centralized portal, accessible from the SageMaker console, where you can view, search, and explore all of the models in your account. You can track which models are deployed for inference and if they are used in batch transform jobs or hosted on endpoints.\n\nAmazon SageMaker Model Registry - Amazon SageMaker Model Registry catalogs models for production, manages model versions and their metadata, and tracks the approval status of each version for deployment. It supports governance of the model lifecycle. It does not provide a visual interface to select, cleanse, explore, and visualize training data.\n\nAmazon SageMaker Feature Store - Amazon SageMaker Feature Store is a fully managed, purpose-built repository to store, share, and manage features for machine learning (ML) models. Features are inputs to ML models used during training and inference.\n\nReference:\n\nhttps://aws.amazon.com/sagemaker/data-wrangler/"
  },
  {
    "num": 6,
    "domain": "Fundamentals of AI and ML",
    "q": "The product team at a media company needs to understand the key distinctions between the tasks performed by Natural Language Processing (NLP) compared to those performed by Computer Vision. This will help the team apply the right AI tools for different types of content.\n\nWhich of the following do you suggest to the team?",
    "o": [
      "NLP is used for tasks such as image recognition and object detection, while Computer Vision is used for text generation and sentiment analysis",
      "NLP is used for analyzing and generating human language, such as text and speech, while Computer Vision is used for interpreting and understanding visual information from images and videos",
      "NLP and Computer Vision are both used exclusively for speech recognition tasks",
      "NLP and Computer Vision are both used for creating 3D models from textual descriptions"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nNLP is used for analyzing and generating human language, such as text and speech, while Computer Vision is used for interpreting and understanding visual information from images and videos\n\nNatural Language Processing (NLP) focuses on tasks involving human language, such as text analysis, speech recognition, language translation, and sentiment analysis. Computer Vision, on the other hand, deals with visual information, enabling tasks like image recognition, object detection, image segmentation, and video analysis.\n\n via - https://aws.amazon.com/what-is/artificial-intelligence/\n\nIncorrect options:\n\nNLP is used for tasks such as image recognition and object detection, while Computer Vision is used for text generation and sentiment analysis - Image recognition and object detection are tasks associated with Computer Vision, while text generation and sentiment analysis are tasks associated with NLP.\n\nNLP and Computer Vision are both used exclusively for speech recognition tasks - While speech recognition can involve NLP, it is not the exclusive task of either NLP or Computer Vision. Computer Vision does not handle speech recognition.\n\nNLP and Computer Vision are both used for creating 3D models from textual descriptions - Creating 3D models from textual descriptions is not a typical task of either NLP or Computer Vision.\n\nReference:\n\nhttps://aws.amazon.com/what-is/artificial-intelligence/"
  },
  {
    "num": 7,
    "domain": "Fundamentals of Generative AI",
    "q": "A research firm is building a large language model (LLM) from a substantial collection of web text. The team begins by randomly initializing the model weights. It then fits the model to the text by optimizing a language-modeling objective.\n\nWhich stage of the model development process does this describe?",
    "o": [
      "Fine-tuning",
      "Evaluation",
      "Pre-training",
      "Deployment"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nPre-training\n\nPre-training is the first stage of building a foundation model. The model starts with randomly initialized weights and learns from a very large collection of unlabeled data, such as web text, by optimizing a self-supervised objective, typically predicting the next token in a sequence.\n\nThrough pre-training, the model learns grammar, facts, reasoning patterns, and general knowledge. Pre-training requires massive datasets and large amounts of compute, often over weeks or months. The result is a general-purpose base model, which can later be adapted to specific tasks or domains through fine-tuning, continued pre-training, or prompt engineering.\n\nIncorrect options:\n\nDeployment - Deployment makes a trained model available for inference, for example through an endpoint or an API that applications can call. Deployment happens after training is complete and does not involve initializing weights or fitting the model to a text collection. The research firm is still building the model, so it has not reached deployment.\n\nFine-tuning - Fine-tuning adapts an existing pretrained model to a specific task by training it further on a smaller labeled dataset. It starts from weights that were already learned during pre-training rather than from random initialization. The scenario describes building a model from randomly initialized weights on a large text collection, which is pre-training.\n\nEvaluation - Evaluation measures a trained model's performance on test data or benchmarks to decide whether it meets requirements. It happens after training and does not change the model weights. The scenario describes the training process that fits the model to the text collection from random weights, which is pre-training rather than evaluation. Evaluation follows training.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/foundation-models/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-customize.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 8,
    "domain": "Guidelines for Responsible AI",
    "q": "A retailer has developed a neural network to replace a decision tree model used for product demand predictions. The neural network achieves greater prediction accuracy on the evaluation data. However, stakeholders find its decision process harder to interpret than the decision tree rules.\n\nWhich tradeoff does the retailer make by adopting the neural network?",
    "o": [
      "Greater prediction accuracy with reduced model portability",
      "Lower prediction performance in exchange for greater robustness",
      "Greater prediction accuracy with reduced interpretability",
      "Greater portability with reduced interpretability"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nGreater prediction accuracy with reduced interpretability\n\nThis scenario describes the classic tradeoff between model performance and interpretability. Simple models, such as decision trees and linear models, are intrinsically interpretable: stakeholders can read the rules or weights and see how each prediction is made. Complex models, such as deep neural networks, can capture more complex patterns and often achieve higher accuracy, but their many layers and weights make the decision process hard to follow.\n\nBy adopting the neural network, the retailer gains prediction accuracy but loses interpretability. To reduce this cost, the retailer can apply post hoc explainability techniques, such as SHAP values or partial dependence plots, to help stakeholders understand the predictions.\n\nIncorrect options:\n\nGreater portability with reduced interpretability - Portability refers to how easily a model can be moved between platforms or environments. Neural networks can be exported and deployed in many environments, and the scenario says nothing about portability. The difference that the stakeholders notice is that the neural network is more accurate but harder to interpret, so the gain is not portability.\n\nGreater prediction accuracy with reduced model portability - The neural network does gain prediction accuracy, but the cost that the scenario describes is reduced interpretability, not reduced portability. Stakeholders find its decision process harder to understand than the decision tree rules. Nothing in the scenario indicates that the neural network is harder to move between platforms or environments than the tree.\n\nLower prediction performance in exchange for greater robustness - The neural network achieves greater prediction accuracy on the evaluation data, so the retailer does not accept lower performance. The scenario also says nothing about robustness to unusual inputs. The tradeoff that the retailer makes is higher accuracy in exchange for a decision process that stakeholders find harder to interpret. Robustness is not part of this tradeoff.\n\nReferences:\n\nhttps://docs.aws.amazon.com/whitepapers/latest/model-explainability-aws-ai-ml/model-explainability-aws-ai-ml.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc03-bp08.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 9,
    "domain": "Fundamentals of AI and ML",
    "q": "A robotics company wants its autonomous robots to improve their decisions by learning from interactions with their environment. The team is considering reinforcement learning and wants to understand how it works and how it differs from other machine learning methods.\n\nHow does reinforcement learning work?",
    "o": [
      "Reinforcement learning uses supervised learning algorithms to label data and make predictions based on those labels",
      "Reinforcement learning transforms raw data into a new feature space to reduce dimensionality and improve the accuracy of the model",
      "Reinforcement learning relies on unsupervised learning techniques to cluster data points into groups without any specific feedback mechanism",
      "Reinforcement learning involves an agent interacting with an environment by taking actions and receiving rewards or penalties, learning a policy to maximize cumulative rewards over time"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nReinforcement learning involves an agent interacting with an environment by taking actions and receiving rewards or penalties, learning a policy to maximize cumulative rewards over time\n\nReinforcement learning works by having an agent take actions in an environment, receiving rewards or penalties based on the actions, and learning a policy that aims to maximize cumulative rewards over time. This process involves continuously adjusting actions based on the feedback received to improve performance.\n\n via - https://aws.amazon.com/what-is/reinforcement-learning/\n\nIncorrect options:\n\nReinforcement learning uses supervised learning algorithms to label data and make predictions based on those labels - Reinforcement learning does not use supervised learning algorithms to label data. Rather, it focuses on learning from interaction with the environment.\n\nReinforcement learning relies on unsupervised learning techniques to cluster data points into groups without any specific feedback mechanism - Reinforcement learning is not an unsupervised learning technique and does not cluster data points without feedback.\n\nReinforcement learning transforms raw data into a new feature space to reduce dimensionality and improve the accuracy of the model - While data transformation can be part of feature engineering, reinforcement learning specifically involves learning optimal actions based on feedback from the environment rather than transforming data into a new feature space.\n\nReference:\n\nhttps://aws.amazon.com/what-is/reinforcement-learning/"
  },
  {
    "num": 10,
    "domain": "Guidelines for Responsible AI",
    "q": "A social media company's AI recommendation system suggests content differently based on user demographics. The team wants to make sure that the system is fair and avoids bias, and it needs a clear example of algorithmic bias to recognize the problem.\n\nWhich scenario best illustrates algorithmic bias?",
    "o": [
      "A human resources manager hires candidates based on personal interviews without considering their resumes",
      "A hiring algorithm consistently prefers candidates from a particular gender, even though the candidates' qualifications are similar across genders",
      "A weather prediction model occasionally makes incorrect forecasts due to random fluctuations in weather patterns",
      "A customer service representative resolves complaints based on their judgment rather than company policy"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nA hiring algorithm consistently prefers candidates from a particular gender, even though the candidates' qualifications are similar across genders\n\nBiases are imbalances in data or disparities in the performance of a model across different groups. Bias may also be introduced by the ML algorithm itself—even with a well-balanced training dataset, the outcomes might favor certain subsets of the data as compared to others.\n\nThis scenario illustrates algorithmic bias, where the hiring algorithm systematically favors candidates of a particular gender, indicating that there may be a bias in the training data or in the algorithm's design that leads to unequal treatment based on gender.\n\nIncorrect options:\n\nA human resources manager hires candidates based on personal interviews without considering their resumes - This scenario describes human bias in the hiring process, not algorithmic bias.\n\nA weather prediction model occasionally makes incorrect forecasts due to random fluctuations in weather patterns - This scenario describes an occasional error in a weather prediction model, which is not an example of bias.\n\nA customer service representative resolves complaints based on their judgment rather than company policy - This scenario describes human bias in customer service decisions, not algorithmic bias.\n\nReference:\n\nhttps://aws.amazon.com/blogs/machine-learning/learn-how-amazon-sagemaker-clarify-helps-detect-bias/"
  },
  {
    "num": 11,
    "domain": "Fundamentals of Generative AI",
    "q": "A publisher compares Amazon Nova Micro and Nova Lite for an application that processes documents and images. The publisher wants to control costs while meeting the input requirements.\n\nWhich model characteristic should guide the choice?",
    "o": [
      "Nova Micro accepts video, while Nova Lite accepts only text",
      "Nova Micro accepts text, while Nova Lite supports text, images, and video",
      "Nova Micro accepts only text, while Nova Lite handles only numerical data",
      "Nova Micro uses transformers, while Nova Lite uses a diffusion architecture"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nNova Micro accepts text, while Nova Lite supports text, images, and video\n\nAmazon Nova Micro is a text-only model. It accepts and generates text and is optimized for the lowest latency and cost in the Nova family. Amazon Nova Lite is a low-cost multimodal understanding model that accepts text, image, and video inputs and generates text.\n\nThe publisher's application processes both documents and images, so Nova Micro alone cannot meet the input requirements because it cannot accept images. Nova Lite meets the requirements while remaining one of the lowest-cost multimodal options. Understanding the input modalities that each model supports is therefore the characteristic that should guide the choice between the two models.\n\nIncorrect options:\n\nNova Micro accepts video, while Nova Lite accepts only text - This statement reverses the capabilities of the models. Nova Micro does not accept video. It is a text-only model. Nova Lite is the multimodal model that accepts text, images, and video. Choosing based on this incorrect description would lead the publisher to select a model that cannot process images. The publisher needs image support.\n\nNova Micro accepts only text, while Nova Lite handles only numerical data - Nova Micro does accept only text, but Nova Lite is not limited to numerical data. Nova Lite is a multimodal model that accepts text, image, and video inputs. Neither model is designed specifically for numerical data. This description would give the publisher an incorrect picture of what Nova Lite can process. Nova Lite handles multimodal inputs.\n\nNova Micro uses transformers, while Nova Lite uses a diffusion architecture - Both Nova Micro and Nova Lite are transformer-based understanding models that generate text. Neither uses a diffusion architecture, which is used by image generation models, such as Amazon Nova Canvas. The model architecture is not the difference between them. The relevant difference is the input modalities that each model supports. Architecture does not guide this choice.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/modalities.html\n\nhttps://aws.amazon.com/blogs/aws/introducing-amazon-nova-frontier-intelligence-and-industry-leading-price-performance/"
  },
  {
    "num": 12,
    "domain": "Applications of Foundation Models",
    "q": "A company uses an Amazon Bedrock foundation model (FM) to summarize internal reports. It has trained a customized model in Bedrock to improve summary quality. The company now needs a supported way to run inference with that customized model through Bedrock.\n\nWhich listed solution meets this requirement?",
    "o": [
      "Deploy the custom model to a SageMaker AI real-time endpoint",
      "Create a Bedrock Knowledge Base for the summarization content",
      "Register the custom model in Amazon SageMaker Model Registry for approval",
      "Reserve Provisioned Throughput capacity for the customized model"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nReserve Provisioned Throughput capacity for the customized model\n\nA model that is customized in Amazon Bedrock is stored as a custom model in the account, and it must be deployed before applications can run inference with it. Provisioned Throughput is a supported deployment option. The company purchases dedicated model units for the custom model, and Bedrock provides a provisioned model ARN that the application uses when it invokes the model.\n\nProvisioned Throughput delivers consistent capacity for the customized summarization model through the standard Bedrock runtime APIs. For some supported models, Bedrock also offers on-demand deployment of custom models, but among the listed solutions, Provisioned Throughput is the one that enables inference through Bedrock.\n\nIncorrect options:\n\nDeploy the custom model to a SageMaker AI real-time endpoint - A SageMaker AI real-time endpoint hosts models that are deployed in SageMaker AI. A model that was customized in Amazon Bedrock is managed by Bedrock, and the company wants to run inference through Bedrock. Deploying to a SageMaker endpoint is a different serving environment and does not meet the requirement to use the customized model through Bedrock.\n\nRegister the custom model in Amazon SageMaker Model Registry for approval - SageMaker Model Registry catalogs model versions, tracks metadata, and manages approval status for SageMaker AI deployments. Registering a model is a governance step and does not create any inference capacity. It does not enable the Bedrock custom model to serve requests, so the company still could not run inference with it through Bedrock.\n\nCreate a Bedrock Knowledge Base for the summarization content - A Bedrock knowledge base retrieves relevant content from documents for Retrieval Augmented Generation. It can improve answers by adding context, but it does not deploy a custom model or provide capacity to run inference with it. Creating a knowledge base does not make the customized summarization model available for invocation. Retrieval content and model serving are separate requirements.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html\n\nhttps://aws.amazon.com/blogs/aws/customize-models-in-amazon-bedrock-with-your-own-data-using-fine-tuning-and-continued-pre-training/"
  },
  {
    "num": 13,
    "domain": "Applications of Foundation Models",
    "q": "The marketing department at a media company wants to leverage Amazon Bedrock for making creative scripts for an upcoming ad campaign.\n\nWhat do you recommend?",
    "o": [
      "Use lower Top-P to get more creative responses for the same prompt on Amazon Bedrock",
      "Use lower Temperature to get more creative responses for the same prompt on Amazon Bedrock",
      "Use higher Top-P to get more creative responses for the same prompt on Amazon Bedrock",
      "Use higher Temperature to get more creative responses for the same prompt on Amazon Bedrock"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nUse higher Temperature to get more creative responses for the same prompt on Amazon Bedrock\n\nTemperature is a value between 0 and 1, and it regulates the creativity of the model's responses. Use a lower temperature if you want more deterministic responses, and use a higher temperature if you want creative or different responses for the same prompt on Amazon Bedrock.\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nIncorrect options:\n\nUse higher Top-P to get more creative responses for the same prompt on Amazon Bedrock\n\nUse lower Top-P to get more creative responses for the same prompt on Amazon Bedrock\n\nThe inference parameter Top P represents the percentage of most likely candidates that the model considers for the next token. So, both these options serve as distractors for the given use case.\n\nUse lower Temperature to get more creative responses for the same prompt on Amazon Bedrock - Use lower temperature if you want more deterministic responses, and use higher temperature if you want creative or different responses for the same prompt on Amazon Bedrock. So, this option is incorrect.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/general-guidelines-for-bedrock-users.html"
  },
  {
    "num": 14,
    "domain": "Fundamentals of AI and ML",
    "q": "A retail company wants to improve customer segmentation and discover hidden patterns in sales data. The data science team plans to use unsupervised learning to find trends and groupings in large volumes of unlabeled data, without predefined categories.\n\nWhich of the following are examples of unsupervised learning? (Select two)",
    "o": [
      "Decision tree",
      "Sentiment analysis",
      "Clustering",
      "Neural network",
      "Dimensionality reduction"
    ],
    "a": [
      2,
      4
    ],
    "e": "Correct options:\n\nUnsupervised learning algorithms train on unlabeled data. They scan through new data and establish meaningful connections between the unknown input and predetermined outputs. For instance, unsupervised learning algorithms could group news articles from different news sites into common categories like sports and crime.\n\nClustering\n\nClustering is an unsupervised learning technique that groups certain data inputs, so they may be categorized as a whole. There are various types of clustering algorithms depending on the input data. An example of clustering is identifying different types of network traffic to predict potential security incidents.\n\nDimensionality reduction\n\nDimensionality reduction is an unsupervised learning technique that reduces the number of features in a dataset. It’s often used to preprocess data for other machine learning functions and reduce complexity and overheads. For example, it may blur out or crop background features in an image recognition application.\n\n via - https://aws.amazon.com/compare/the-difference-between-machine-learning-supervised-and-unsupervised/\n\nIncorrect options:\n\nDecision tree - The decision tree is a supervised machine learning technique that takes some given inputs and applies an if-else structure to predict an outcome. An example of a decision tree problem is predicting customer churn.\n\nNeural network - A neural network solution is a more complex supervised learning technique. To produce a given outcome, it takes some given inputs and performs one or more layers of mathematical transformation based on adjusting data weightings. An example of a neural network technique is predicting a digit from a handwritten image.\n\nSentiment analysis - This is an example of semi-supervised learning. Semi-supervised learning is when you apply both supervised and unsupervised learning techniques to a common problem. This technique relies on using a small amount of labeled data and a large amount of unlabeled data to train systems. When considering the breadth of an organization’s text-based customer interactions, it may not be cost-effective to categorize or label sentiment across all channels. An organization could train a model on the larger unlabeled portion of data first, and then a sample that has been labeled.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/machine-learning/\n\nhttps://aws.amazon.com/compare/the-difference-between-machine-learning-supervised-and-unsupervised/"
  },
  {
    "num": 15,
    "domain": "Fundamentals of Generative AI",
    "q": "A healthcare analytics company wants to use foundation models (FMs) to reduce the manual effort of labeling large volumes of medical data, such as clinical notes. The team wants to understand how FMs generate labels from raw input data.\n\nWhich technique do FMs use to create labels from input data?",
    "o": [
      "Unsupervised learning",
      "Reinforcement learning",
      "Self-supervised learning",
      "Supervised learning"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nSelf-supervised learning\n\nIt works when models are provided vast amounts of raw, almost entirely, or completely unlabeled data and then generate the labels themselves.\n\nFoundation models use self-supervised learning to create labels from input data. In self-supervised learning, models are provided vast amounts of raw completely unlabeled data and then the models generate the labels themselves. This means no one has instructed or trained the model with labeled training data sets.\n\nIncorrect options:\n\nReinforcement learning - Reinforcement learning is a method with reward values attached to the different steps that the algorithm must go through. So the model’s goal is to accumulate as many reward points as possible and eventually reach an end goal.\n\nSupervised learning - In supervised learning, models are supplied with labeled and defined training data to assess for correlations. The sample data specifies both the input and the output for the model. For example, images of handwritten figures are annotated to indicate which number they correspond to. A supervised learning system could recognize the clusters of pixels and shapes associated with each number, given sufficient examples.\n\nData labeling is the process of categorizing input data with its corresponding defined output values. Labeled training data is required for supervised learning. For example, millions of apple and banana images would need to be tagged with the words “apple” or “banana.” Then machine learning applications could use this training data to guess the name of the fruit when given a fruit image.\n\nUnsupervised learning - Unsupervised learning algorithms train on unlabeled data. They scan through new data, trying to establish meaningful connections between the inputs and predetermined outputs. They can spot patterns and categorize data. For example, unsupervised algorithms could group news articles from different news sites into common categories like sports, crime, etc. They can use natural language processing to comprehend meaning and emotion in the article.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/foundation-models/\n\nhttps://aws.amazon.com/what-is/machine-learning/"
  },
  {
    "num": 16,
    "domain": "Fundamentals of AI and ML",
    "q": "A financial services company is deploying a machine learning model that predicts stock market trends in real time. The model must generate predictions quickly to support trading decisions, and the team wants to evaluate its runtime efficiency.\n\nWhich metric is the most appropriate to evaluate the runtime efficiency of this model?",
    "o": [
      "Model Accuracy",
      "Data Throughput",
      "Average Response Time",
      "Precision-Recall Score"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nAverage Response Time\n\nAverage response time measures how long it takes for the model to process input data and generate a prediction. It directly reflects the model's runtime efficiency, which is crucial in scenarios where timely decisions need to be made, such as real-time stock market predictions. A lower average response time indicates better runtime efficiency, ensuring that predictions are delivered quickly enough to be actionable.\n\nIncorrect options:\n\nModel Accuracy - While model accuracy is essential for assessing how well the model's predictions match the actual outcomes, it is not a measure of runtime efficiency. Accuracy evaluates the correctness of the model’s predictions but does not reflect how quickly those predictions are generated. For runtime efficiency, response time is the key metric, not accuracy.\n\nPrecision-Recall Score - Precision and recall are metrics used to evaluate the model's performance in handling imbalanced datasets, particularly in classification tasks. These metrics focus on the trade-off between the model’s ability to correctly identify positive instances and its capacity to avoid false positives. While precision-recall is important for model performance, it does not provide insights into the model's runtime efficiency.\n\nData Throughput - Data throughput measures the amount of data a system can process in a given time. While this can be related to the overall system performance, it does not directly assess the model's runtime efficiency in terms of how quickly it generates predictions. Average response time is a more appropriate metric for measuring runtime efficiency, particularly in real-time prediction scenarios.\n\nReferences:\n\nhttps://aws.amazon.com/blogs/machine-learning/increase-ml-model-performance-and-reduce-training-time-using-amazon-sagemaker-built-in-algorithms-with-pre-trained-models/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
  },
  {
    "num": 17,
    "domain": "Applications of Foundation Models",
    "q": "A media company wants to understand methods for adapting or guiding a foundation model (FM).\n\nWhich option correctly matches each description to a method? Use each selected method once.\n\nDescriptions:\n\n1. Use labeled examples to improve performance on specific tasks\n2. Use unlabeled data to adapt the model to a domain\n3. Transfer knowledge from a larger model to a smaller model\nAvailable methods:\n\nContinued pre-training\nDistillation\nFine-tuning\nPrompt engineering",
    "o": [
      "1: Prompt engineering; 2: Fine-tuning; 3: Continued pre-training",
      "1: Distillation; 2: Prompt engineering; 3: Fine-tuning",
      "1: Fine-tuning; 2: Continued pre-training; 3: Distillation",
      "1: Continued pre-training; 2: Distillation; 3: Prompt engineering"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\n1: Fine-tuning; 2: Continued pre-training; 3: Distillation\n\nFine-tuning uses labeled examples, such as prompt and completion pairs, to train a pretrained model further so that it performs better on a specific task. It is supervised learning.\n\nContinued pre-training uses large amounts of unlabeled domain data, such as technical documents, to extend the model's knowledge of a domain. It uses the same self-supervised objective as pre-training.\n\nDistillation transfers knowledge from a larger teacher model to a smaller student model. The teacher generates responses that are used to train the student, which can then deliver similar quality for a use case at lower cost and latency. Amazon Bedrock supports all three methods, and prompt engineering is not used in this mapping.\n\nIncorrect options:\n\n1: Continued pre-training; 2: Distillation; 3: Prompt engineering - This option assigns continued pre-training to labeled examples, but continued pre-training uses unlabeled data. It assigns distillation to adapting the model with unlabeled domain data, but distillation transfers knowledge between models. It also assigns prompt engineering to knowledge transfer, which is incorrect because prompt engineering does not train a model. No description matches.\n\n1: Distillation; 2: Prompt engineering; 3: Fine-tuning - This option assigns distillation to labeled task data and prompt engineering to domain adaptation with unlabeled data. Prompt engineering changes inputs rather than adapting the model with data. It also assigns fine-tuning to transferring knowledge from a larger model to a smaller one, which describes distillation rather than fine-tuning. All three are mismatched.\n\n1: Prompt engineering; 2: Fine-tuning; 3: Continued pre-training - This option assigns prompt engineering to improving performance with labeled examples. Including examples in a prompt is few-shot prompting, which does not train the model. It also assigns fine-tuning to unlabeled domain data and continued pre-training to knowledge transfer, so every description is matched to the wrong method. Every pairing is wrong.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 18,
    "domain": "Applications of Foundation Models",
    "q": "A publishing company is comparing Amazon Nova models in Amazon Bedrock. It needs a multimodal understanding model that supports several languages.\n\nWhich listed model meets these requirements MOST cost-effectively?",
    "o": [
      "Amazon Nova Pro",
      "Amazon Nova Micro",
      "Amazon Nova Lite",
      "Amazon Nova Premier"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nAmazon Nova Lite\n\nAmazon Nova Lite is a very low-cost multimodal understanding model. It accepts text, image, and video inputs and generates text, and it supports many languages. It is designed for fast processing of multimodal content at a low price per token.\n\nThe publishing company needs multimodal understanding and support for several languages, and it wants the most cost-effective option. Nova Lite meets the functional requirements at a lower price than Nova Pro and Nova Premier, which are more capable but cost more. Nova Micro is cheaper still, but it is text only, so it cannot meet the multimodal requirement.\n\nIncorrect options:\n\nAmazon Nova Micro - Amazon Nova Micro is the lowest-cost model in the Nova understanding family, and it supports many languages. However, it is a text-only model and cannot process images or video. Because the publishing company needs a multimodal understanding model, Nova Micro does not meet the requirements regardless of its lower price. Price alone is not enough.\n\nAmazon Nova Premier - Amazon Nova Premier is the most capable Nova understanding model. It is multimodal and supports many languages, so it meets the functional requirements. However, it is also the most expensive model in the family and is intended for complex tasks and as a teacher for distillation. It is not the most cost-effective option for these requirements.\n\nAmazon Nova Pro - Amazon Nova Pro is a highly capable multimodal model that supports text, image, and video inputs in many languages, so it meets the functional requirements. However, Nova Pro costs more per token than Nova Lite. Because Nova Lite also meets the requirements, Nova Pro is not the most cost-effective choice for the publishing company.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html\n\nhttps://aws.amazon.com/blogs/aws/introducing-amazon-nova-frontier-intelligence-and-industry-leading-price-performance/"
  },
  {
    "num": 19,
    "domain": "Fundamentals of AI and ML",
    "q": "A technology company is building a machine learning model that automatically categorizes the product photos that users upload to its e-commerce platform. The data science team needs to choose the most effective neural network architecture for this image classification task.\n\nWhich architecture do you recommend?",
    "o": [
      "Retrieval-Augmented Generation (RAG)",
      "Recurrent Neural Networks (RNNs)",
      "Generative Adversarial Networks (GANs)",
      "Convolutional Neural Networks (CNNs)"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nConvolutional Neural Networks (CNNs)\n\nConvolutional Neural Networks (CNNs) are specifically designed for processing and classifying image data. They use convolutional layers to automatically and adaptively learn spatial hierarchies of features from input images, making them highly effective for tasks such as image recognition and classification.\n\n via - https://aws.amazon.com/what-is/neural-network/\n\nIncorrect options:\n\nRecurrent Neural Networks (RNNs) - Recurrent Neural Networks (RNNs) are typically used for sequence data, such as time series or natural language processing tasks. RNNs are not the best fit for image classification.\n\nGenerative Adversarial Networks (GANs) - Generative Adversarial Networks (GANs) are used for generating new data that resembles the training data, such as creating realistic images, but are not specifically designed for image classification.\n\nRetrieval-Augmented Generation (RAG) - Retrieval-Augmented Generation (RAG) is the process of optimizing the output of a large language model, so it references an authoritative knowledge base outside of its training data sources before generating a response. While the RAG framework itself is not a single neural network, it integrates multiple neural network components to enhance text generation tasks. RAGs are not designed for image classification.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/neural-network/\n\nhttps://aws.amazon.com/what-is/computer-vision/\n\nhttps://aws.amazon.com/what-is/retrieval-augmented-generation/"
  },
  {
    "num": 20,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A financial analytics company runs an Amazon SageMaker model in a VPC that has no internet access. The model must regularly read data from Amazon S3, and the data must not travel over the public internet between the VPC and Amazon S3.\n\nWhat do you recommend?",
    "o": [
      "The company should use a NAT Gateway which enables outbound internet access for resources within the VPC to securely access Amazon S3",
      "The company should use an Internet Gateway, which provides a direct connection between the VPC and the internet, allowing data to be accessed from Amazon S3",
      "The company should use a SageMaker Inference endpoint that allows secure connectivity between the VPC and Amazon S3",
      "The company should use a VPC endpoint for Amazon S3 that allows secure, private connectivity between the VPC and Amazon S3, without the need for an internet connection, ensuring data is transferred securely within the AWS network"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nThe company should use a VPC endpoint for Amazon S3 that allows secure, private connectivity between the VPC and Amazon S3, without the need for an internet connection, ensuring data is transferred securely within the AWS network\n\nA VPC endpoint for Amazon S3 is the most appropriate choice because it creates a private connection between the VPC and Amazon S3 over the AWS network, without requiring internet access. This VPC endpoint allows the SageMaker model deployed within the VPC to securely access data from Amazon S3 directly, using the internal AWS network paths. It provides enhanced security by keeping data traffic within the AWS infrastructure and not exposing it to the public internet.\n\nYou can use two types of VPC endpoints to access Amazon S3: gateway endpoints and interface endpoints (by using AWS PrivateLink). A gateway endpoint is a gateway that you specify in your route table to access Amazon S3 from your VPC over the AWS network. Interface endpoints extend the functionality of gateway endpoints by using private IP addresses to route requests to Amazon S3 from within your VPC, on premises, or from a VPC in another AWS Region by using VPC peering or AWS Transit Gateway.\n\nIncorrect options:\n\nThe company should use an Internet Gateway, which provides a direct connection between the VPC and the internet, allowing data to be accessed from Amazon S3 - An Internet Gateway enables VPC resources to communicate with the internet, but it is not suitable in this scenario because the VPC does not have internet access, and the objective is to securely access S3 without exposing data traffic to the public internet. Using an Internet Gateway would not only require additional security configurations but also go against the company's requirement to avoid internet access.\n\nThe company should use a SageMaker Inference endpoint that allows secure connectivity between the VPC and Amazon S3 - A SageMaker Inference endpoint allows clients to invoke deployed models and receive predictions but does not serve the purpose of connecting a SageMaker model to Amazon S3. It is not designed to handle data access between the SageMaker model and S3, so it would not meet the company's requirement for secure data retrieval from S3 within a VPC.\n\nThe company should use a NAT Gateway which enables outbound internet access for resources within the VPC to securely access Amazon S3 - A NAT Gateway allows instances in a private subnet to access the internet, but it still routes traffic through the public internet, which may not align with the company's need for secure and private data transfer. Since the goal is to avoid internet access and maintain secure connectivity between the VPC and Amazon S3, a NAT Gateway is not the appropriate solution.\n\nReferences:\n\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html"
  },
  {
    "num": 21,
    "domain": "Guidelines for Responsible AI",
    "q": "An education company offers a generative AI tutor to teenage students. The tutor must neither accept nor produce hateful, violent, sexual, or insulting content. The company wants to set how strictly each type is filtered, separately for prompts and responses, without changing the model.\n\nWhich solution best meets these requirements?",
    "o": [
      "Use Amazon Bedrock Model Evaluation once a month to score the tutor's responses for toxicity and report the results",
      "Fine-tune the foundation model on curated educational content so that the tutor never generates harmful text for students",
      "Configure content filters in Amazon Bedrock Guardrails for each category, with separate strengths for prompts and responses",
      "Configure contextual grounding checks so that every response from the tutor is grounded in the course materials"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nConfigure content filters in Amazon Bedrock Guardrails for each category, with separate strengths for prompts and responses\n\nContent filters in Amazon Bedrock Guardrails detect and filter harmful text and image content in user inputs and model responses. The predefined categories are Hate, Insults, Sexual, Violence, and Misconduct, plus a Prompt Attack category.\n\nFor each category, you set the filter strength to None, Low, Medium, or High, and you can choose different strengths for prompts and for responses. A higher strength filters content more aggressively. Guardrails work independently of the model, so you can apply the same safety policy across different foundation models without retraining any of them.\n\nAmazon Bedrock Guardrails is a key tool for implementing responsible AI features, such as safety, and for reducing toxicity in generative AI applications.\n\nIncorrect options:\n\nFine-tune the foundation model on curated educational content so that the tutor never generates harmful text for students - Fine-tuning can shift a model's style, but it cannot guarantee that the model never generates harmful content, and it does nothing to filter harmful student prompts. It also changes the model, which the company wants to avoid, and it provides no adjustable setting for how strictly each category is filtered. Changing the strictness would require retraining.\n\nConfigure contextual grounding checks so that every response from the tutor is grounded in the course materials - Contextual grounding checks detect hallucinations by verifying that responses are grounded in a reference source and relevant to the query. They do not detect hate, violence, sexual content, or insults. A harmful response could still be grounded in the course materials, and grounding checks do not evaluate the content of student prompts at all.\n\nUse Amazon Bedrock Model Evaluation once a month to score the tutor's responses for toxicity and report the results - Amazon Bedrock Model Evaluation measures model quality and responsible AI metrics, such as toxicity, on evaluation datasets. It is useful for comparing and selecting models, but it does not filter live traffic. A monthly report would detect problems only after students had already been exposed to harmful content, so it cannot prevent harmful inputs or outputs.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html\n\nhttps://aws.amazon.com/blogs/aws/guardrails-for-amazon-bedrock-now-available-with-new-safety-filters-and-privacy-controls/"
  },
  {
    "num": 22,
    "domain": "Fundamentals of AI and ML",
    "q": "A technology startup is building an AI-powered recommendation system and wants to streamline the development process. The product team is trying to understand the distinction between machine learning (ML) algorithms and ML models. Clarifying this difference will help the team better structure their project workflow.\n\nWhat do you recommend?",
    "o": [
      "An ML algorithm is responsible for the security of the machine learning pipeline, while an ML model manages data preprocessing",
      "An ML algorithm is used for storing large datasets, whereas an ML model is used for deploying applications",
      "An ML algorithm is a pre-trained neural network, while an ML model is the raw data used to train the algorithm",
      "An ML algorithm is a set of mathematical instructions for solving a specific type of problem, while an ML model is the output of the algorithm after being trained on data"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nAn ML algorithm is a set of mathematical instructions for solving a specific type of problem, while an ML model is the output of the algorithm after being trained on data\n\nThe central idea behind machine learning is an existing mathematical relationship between any input and output data combination. The machine learning model does not know this relationship in advance but can guess if sufficient examples of input-output data sets are given. This means every machine learning algorithm is built around a modifiable math function. So, an ML algorithm is a set of mathematical instructions or procedures used to solve specific types of problems by learning from data.\n\nThe preprocessed data is used to train the machine learning algorithm. The algorithm tries to iteratively identify the mathematical correlation between the input and expected output from the training data. The model learns patterns and relationships within the data, encapsulating this knowledge in its parameters. It adjusts parameters to minimize the difference between its predictions and the actual outcomes known in the training data. So, an ML model is the output generated by the algorithm after it has been trained on a dataset. The model can then be used to make predictions or decisions based on new data.\n\n via - https://aws.amazon.com/what-is/machine-learning/\n\nIncorrect options:\n\nAn ML algorithm is a pre-trained neural network, while an ML model is the raw data used to train the algorithm - An ML algorithm is not a pre-trained neural network; it is a set of mathematical instructions or procedures. The ML model is the result of training the algorithm on data.\n\nAn ML algorithm is used for storing large datasets, whereas an ML model is used for deploying applications - ML algorithms are not used for storing datasets; they process data to create models. Models are not specifically for deploying applications but for making predictions or decisions based on the learned patterns.\n\nAn ML algorithm is responsible for the security of the machine learning pipeline, while an ML model manages data preprocessing - The ML algorithm is not responsible for security, and the ML model does not manage data preprocessing. These tasks are part of the broader machine learning pipeline.\n\nReference:\n\nhttps://aws.amazon.com/what-is/machine-learning/"
  },
  {
    "num": 23,
    "domain": "Guidelines for Responsible AI",
    "q": "A ferry operator prepares forecasts every two months to plan capacity for expected passenger demand. It uses trained ML models to create those forecasts. An AI practitioner is writing a report to help business stakeholders understand how the models behave.\n\nWhat should the practitioner include in the report to support model transparency and explainability?",
    "o": [
      "Model training code",
      "Overall forecast error metrics",
      "Model convergence tables",
      "Partial dependence plots (PDPs)"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nPartial dependence plots (PDPs)\n\nA partial dependence plot (PDP) shows how a model's predicted outcome changes as one input feature changes, while the effects of the other features are averaged out. For example, a PDP could show how the predicted passenger demand rises as the number of scheduled holidays in a two-month period increases.\n\nPDPs are a model-agnostic explainability technique, so they work even for complex models whose internal logic is hard to read. Because the plots are visual and describe the relationship between familiar business inputs and the forecast, business stakeholders can understand which factors drive the predictions and whether the model behaves in a reasonable way. This supports both transparency and explainability in the report.\n\nIncorrect options:\n\nModel training code - Model training code shows how the model was built, including data processing steps and algorithm settings. It can help technical reviewers reproduce the model. However, most business stakeholders cannot read the code, and the code does not show how the trained model's predictions respond to different inputs. It does not explain model behavior in an understandable way.\n\nModel convergence tables - Model convergence tables show how the training loss or another objective changed across training iterations. They help data scientists judge whether training completed successfully. However, they say nothing about which input features influence the passenger demand forecasts or how. Convergence information is a training diagnostic rather than an explanation of model behavior for business stakeholders.\n\nOverall forecast error metrics - Overall forecast error metrics, such as mean absolute percentage error, show how accurate the forecasts are on average. Accuracy information is useful, but it does not explain why the model makes a particular forecast or which factors influence it. A model can be accurate overall while still relying on factors that stakeholders would question.\n\nReferences:\n\nhttps://docs.aws.amazon.com/whitepapers/latest/model-explainability-aws-ai-ml/model-explainability-aws-ai-ml.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raisp02-bp07.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 24,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A manufacturer runs an application on servers in an Amazon VPC. The application calls Amazon Bedrock APIs to provide AI features. The manufacturer wants those API requests to stay off the public internet.\n\nWhich solution meets this requirement?",
    "o": [
      "Sign each API request with the access key ID and secret access key of an IAM principal",
      "Use AWS CloudTrail to record every Amazon Bedrock API request that the application makes",
      "Encrypt traffic from clients to the application APIs and encrypt calls from the VPC to Amazon Bedrock",
      "Use AWS PrivateLink to establish a private connection between the application VPC and the Amazon Bedrock APIs"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nUse AWS PrivateLink to establish a private connection between the application VPC and the Amazon Bedrock APIs\n\nAWS PrivateLink lets resources in a VPC connect to supported AWS services through interface VPC endpoints, without using an internet gateway, NAT device, VPN connection, or public IP addresses. When the manufacturer creates interface endpoints for Amazon Bedrock in its VPC, the application's API requests travel over the AWS network to Bedrock and never cross the public internet.\n\nThe manufacturer can also attach endpoint policies to control which principals and actions are allowed through each endpoint. This approach keeps traffic private while still letting the application call Bedrock APIs, such as model invocation through the bedrock-runtime endpoint.\n\nIncorrect options:\n\nEncrypt traffic from clients to the application APIs and encrypt calls from the VPC to Amazon Bedrock - Encryption in transit protects the confidentiality and integrity of data, and Bedrock API calls already use TLS. However, encrypted traffic to a public service endpoint still travels across the public internet. Encryption does not change the network path, so it does not meet the requirement to keep the API requests off the public internet.\n\nUse AWS CloudTrail to record every Amazon Bedrock API request that the application makes - AWS CloudTrail records Amazon Bedrock API calls for auditing, including who made each request and when. This visibility is useful for security and compliance. However, CloudTrail only records activity. It does not change how requests are routed, so the requests would still travel to the public endpoint over the internet. Logging and private routing are separate concerns.\n\nSign each API request with the access key ID and secret access key of an IAM principal - Signing each request with IAM credentials authenticates the caller, and Bedrock already requires signed requests. Authentication proves who is making the request, but it does not affect the network path. Signed requests to a public endpoint still travel over the public internet, so this does not meet the requirement. Private routing requires interface VPC endpoints instead.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html\n\nhttps://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html\n\nhttps://aws.amazon.com/blogs/machine-learning/use-aws-privatelink-to-set-up-private-access-to-amazon-bedrock/"
  },
  {
    "num": 25,
    "domain": "Applications of Foundation Models",
    "q": "A bank runs an AI agent on Amazon Bedrock AgentCore that answers customer questions about fraud alerts. To meet regulatory standards, the bank must continuously measure response quality in production and have fraud analysts review high-risk responses before customers see them.\n\nWhich actions should the bank take? (Select two)",
    "o": [
      "Use Amazon SageMaker Data Wrangler to transform the agent's responses before they are sent to customers",
      "Add a human-in-the-loop step that routes high-risk responses to analysts for approval",
      "Use Amazon SageMaker Feature Store to store each response so that analysts can search them later",
      "Lower the temperature of the model to zero so that every response is safe to send without review",
      "Configure online evaluation in AgentCore Evaluations to score sampled production sessions"
    ],
    "a": [
      1,
      4
    ],
    "e": "Correct options:\n\nConfigure online evaluation in AgentCore Evaluations to score sampled production sessions\n\nAmazon Bedrock AgentCore Evaluations measures how well agents perform tasks. Online evaluation continuously evaluates traces from an agent that is running in production, by using built-in evaluators (such as correctness, helpfulness, and goal success rate) and custom evaluators that use LLM-as-a-judge techniques. The results appear in AgentCore Observability, which is powered by Amazon CloudWatch, so the bank can track quality over time and be alerted to regressions.\n\nAdd a human-in-the-loop step that routes high-risk responses to analysts for approval\n\nHuman-in-the-loop means that AI performs a task, but a person must review or approve the result before it takes effect. It is appropriate when the cost of an error is higher than the cost of human review. The application routes high-risk or low-confidence responses to fraud analysts, and it sends a response only after approval. Routine, low-risk responses can still be fully automated.\n\nTogether, continuous evaluation and human review address both requirements: ongoing quality measurement and human oversight of risky outputs.\n\nIncorrect options:\n\nUse Amazon SageMaker Data Wrangler to transform the agent's responses before they are sent to customers - Amazon SageMaker Data Wrangler prepares and transforms data for machine learning, for example by cleaning and featurizing tabular data before training. It is not designed to monitor the quality of live agent responses, and it does not provide a review workflow for human analysts. Transforming responses would neither measure their quality nor add human oversight.\n\nUse Amazon SageMaker Feature Store to store each response so that analysts can search them later - Amazon SageMaker Feature Store stores and shares features that are used for model training and inference. It is not designed to store or review generated responses, and storing responses for later searches would not measure quality continuously. It also would not stop high-risk responses from reaching customers before an analyst reviews them.\n\nLower the temperature of the model to zero so that every response is safe to send without review - A temperature of zero makes the model's output more deterministic, but it does not guarantee that responses are correct or safe. A model can consistently produce the same wrong answer. Regulators require ongoing quality measurement and human review of high-risk responses, which an inference parameter cannot provide on its own, no matter how it is set.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/evaluations.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec04-bp02.html\n\nhttps://aws.amazon.com/blogs/machine-learning/build-reliable-ai-agents-with-amazon-bedrock-agentcore-evaluations/"
  },
  {
    "num": 26,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A consulting firm has enabled Amazon Bedrock for application development. It wants employees to invoke only approved foundation models.\n\nWhich approach meets this requirement?",
    "o": [
      "Issue temporary credentials through AWS Security Token Service without model-specific policies",
      "Create service roles that control model subscriptions instead of employee invocation permissions",
      "Enable model invocation logging without changing any employee permissions",
      "Attach IAM policies that restrict access to the approved model resources"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nAttach IAM policies that restrict access to the approved model resources\n\nAWS Identity and Access Management (IAM) policies control which Amazon Bedrock actions each identity can perform and on which resources. To allow employees to invoke only approved foundation models, the consulting firm attaches identity-based policies that allow actions such as bedrock:InvokeModel and bedrock:Converse only on the ARNs of the approved models, and denies or omits all other models.\n\nThis follows the principle of least privilege and enforces the approval decision at the point of access. The firm can apply the policies through IAM roles or groups and use service control policies in AWS Organizations to enforce the same restriction across multiple accounts.\n\nIncorrect options:\n\nIssue temporary credentials through AWS Security Token Service without model-specific policies - AWS Security Token Service issues temporary credentials, which is a good practice for avoiding long-term keys. However, temporary credentials grant whatever permissions their policies allow. Without model-specific policies, employees could still invoke any model. Temporary credentials alone do not restrict access to approved models. Permissions must be scoped to the approved model ARNs.\n\nCreate service roles that control model subscriptions instead of employee invocation permissions - Model subscriptions and model access settings control which models are available in the account, but the requirement is about which models employees can invoke. Service roles act on behalf of AWS services rather than employees. Without employee invocation permissions scoped to approved models, employees could still use other available models. Invocation permissions are required.\n\nEnable model invocation logging without changing any employee permissions - Model invocation logging records the requests and responses of model calls for monitoring and auditing. It shows which models employees used after the fact, but it does not prevent anyone from invoking an unapproved model. Restricting invocation requires IAM policies that limit access to the approved model resources. Logging only records activity.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_service-with-iam.html\n\nhttps://aws.amazon.com/blogs/security/hardening-the-rag-chatbot-architecture-powered-by-amazon-bedrock-blueprint-for-secure-design-and-anti-pattern-migration/"
  },
  {
    "num": 27,
    "domain": "Fundamentals of Generative AI",
    "q": "A specialty retailer is adding AI-generated product recommendations. It wants to evaluate engagement, order size, and repeat visits.\n\n1. Track the proportion of displayed recommendations that users click\n2. Track the average amount customers spend per completed order\n3. Track the proportion of customers who return over a defined period\nWhich mapping assigns the correct business metric to each goal? Use each selected metric once.\n\nAvailable metrics:\n\nAverage order value (AOV)\nClick-through rate (CTR)\nConversion rate\nRetention rate",
    "o": [
      "1: Average order value (AOV); 2: Conversion rate; 3: Click-through rate (CTR)",
      "1: Retention rate; 2: Click-through rate (CTR); 3: Conversion rate",
      "1: Conversion rate; 2: Retention rate; 3: Average order value (AOV)",
      "1: Click-through rate (CTR); 2: Average order value (AOV); 3: Retention rate"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\n1: Click-through rate (CTR); 2: Average order value (AOV); 3: Retention rate\n\nClick-through rate (CTR) is the proportion of displayed recommendations that users click, which measures engagement with the recommendations. Average order value (AOV) is the average amount that customers spend per completed order, which measures order size.\n\nRetention rate is the proportion of customers who return or remain active over a defined period, which measures repeat visits and loyalty. Conversion rate, which measures the proportion of visits that result in a purchase, is not used in this mapping. Tracking these business metrics, ideally against a control group, shows whether the AI-generated recommendations deliver real business value rather than only technical performance.\n\nIncorrect options:\n\n1: Retention rate; 2: Click-through rate (CTR); 3: Conversion rate - This mapping assigns retention rate to the proportion of recommendations that users click, but clicks measure engagement through CTR. It assigns CTR to the average amount spent per order, which is AOV. It also assigns conversion rate to returning customers, but conversion measures purchases per visit rather than repeat visits. Retention measures repeat visits.\n\n1: Average order value (AOV); 2: Conversion rate; 3: Click-through rate (CTR) - This mapping assigns AOV to the proportion of recommendations that users click, which is CTR. It assigns conversion rate to the average spend per order, which is AOV. It also assigns CTR to the proportion of returning customers, which is retention rate. None of the three goals is matched with its correct metric.\n\n1: Conversion rate; 2: Retention rate; 3: Average order value (AOV) - This mapping assigns conversion rate to clicks on recommendations, but clicks are measured by CTR. It assigns retention rate to the average spend per order, which is AOV. It also assigns AOV to returning customers, which is retention rate. Each metric is matched to the wrong goal in this mapping. None of the pairings is correct.\n\nReferences:\n\nhttps://docs.aws.amazon.com/personalize/latest/dg/metric-attributions.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/prod-value.html\n\nhttps://aws.amazon.com/blogs/machine-learning/navigating-the-generative-ai-journey-the-path-to-value-framework-from-aws/"
  },
  {
    "num": 28,
    "domain": "Fundamentals of AI and ML",
    "q": "A manufacturer's machine learning model classifies materials, such as metals, plastics, and fabrics, in production-line images. The company needs an evaluation method that gives detailed insight into the model's accuracy and classification errors.\n\nWhich option is the most suitable for assessing the performance of the classification model?",
    "o": [
      "Confusion matrix",
      "Correlation matrix",
      "Root Mean Squared Error (RMSE)",
      "Mean Absolute Error (MAE)"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nConfusion matrix\n\nConfusion matrix is a tool specifically designed to evaluate the performance of classification models by displaying the number of true positives, true negatives, false positives, and false negatives. This matrix provides a detailed breakdown of the model's performance across all classes, making it the most suitable choice for evaluating a classification model's accuracy and identifying potential areas for improvement. It provides a comprehensive overview of the model's performance by detailing how many instances were correctly or incorrectly classified in each category. This enables the company to understand where the model is performing well and where it may need adjustments, such as improving the classification of specific material types.\n\nIncorrect options:\n\nRoot Mean Squared Error (RMSE) - Root Mean Squared Error (RMSE) is a metric commonly used to measure the average error in regression models by calculating the square root of the average squared differences between predicted and actual values. However, RMSE is not suitable for classification tasks, as it is designed to measure continuous outcomes, not discrete class predictions.\n\nMean Absolute Error (MAE) - Mean Absolute Error (MAE) measures the average magnitude of errors in a set of predictions without considering their direction. MAE is typically used in regression tasks to quantify the accuracy of a continuous variable's predictions, not for classification tasks where the outputs are categorical rather than continuous.\n\nCorrelation matrix - Correlation matrix measures the statistical correlation between different variables or features in a dataset, typically used to understand the relationships between continuous variables. A correlation matrix is not designed to evaluate the performance of a classification model, as it does not provide any insight into the accuracy or errors of categorical predictions.\n\nReference:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html"
  },
  {
    "num": 29,
    "domain": "Fundamentals of AI and ML",
    "q": "An equipment leasing company wants an interpretable ML model to classify whether an application has a high repayment risk.\n\nWhich model or algorithm best meets these requirements?",
    "o": [
      "Deep learning model",
      "K-means",
      "Logistic regression model",
      "Support vector machine (SVM) with a nonlinear kernel"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nLogistic regression model\n\nLogistic regression is a classification algorithm that predicts the probability that an input belongs to a class, such as high repayment risk. It computes a weighted sum of the input features and passes it through a logistic function to produce a probability between 0 and 1.\n\nThe model is highly interpretable. Each feature's coefficient shows whether that feature increases or decreases the risk and by how much, so the leasing company can explain which factors, such as income or existing debt, drove each decision. This interpretability is important in lending, where companies often must explain decisions to applicants and regulators.\n\nIncorrect options:\n\nSupport vector machine (SVM) with a nonlinear kernel - A support vector machine with a nonlinear kernel can classify data with complex boundaries, but the kernel maps features into a high-dimensional space that is hard to interpret. It is difficult to explain how each feature contributes to a prediction. This makes a nonlinear SVM less suitable when interpretability is required. Logistic regression is clearer.\n\nDeep learning model - Deep learning models use many layers of neurons and can achieve high accuracy on complex data, but they are generally considered black-box models. Their predictions depend on many interacting parameters that people cannot easily trace, so they need additional explainability techniques and do not meet the interpretability requirement as well. They are less interpretable.\n\nK-means - K-means is an unsupervised clustering algorithm that groups unlabeled data by similarity. It does not learn from labeled outcomes and does not predict whether an application has a high repayment risk. Because the company needs a classifier that predicts a known outcome, k-means is not appropriate for this task. It is unsupervised.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/logistic-regression/\n\nhttps://docs.aws.amazon.com/whitepapers/latest/model-explainability-aws-ai-ml/model-explainability-aws-ai-ml.html\n\nhttps://aws.amazon.com/blogs/machine-learning/train-faster-more-flexible-models-with-amazon-sagemaker-linear-learner/"
  },
  {
    "num": 30,
    "domain": "Fundamentals of Generative AI",
    "q": "Which option describes a limitation of generative AI models that a company must plan for when it deploys them in production?",
    "o": [
      "Accepting only tabular input data",
      "Hallucinations and inaccuracies",
      "Producing text in only one language",
      "Retraining before each new prompt"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nHallucinations and inaccuracies\n\nHallucinations are plausible-sounding responses that are incorrect or not supported by facts. Generative AI models produce text by predicting likely tokens rather than by verifying information, so they can state false facts, invent references, or misstate figures with apparent confidence.\n\nIn production, inaccurate outputs can mislead customers, cause poor decisions, and create legal or reputational risk. Companies plan for this limitation by grounding responses with Retrieval Augmented Generation, using Amazon Bedrock Guardrails contextual grounding and automated reasoning checks, testing outputs before deployment, and keeping humans in the loop for high-impact decisions.\n\nIncorrect options:\n\nRetraining before each new prompt - Generative AI models do not need to be retrained before each new prompt. A trained model can respond to new prompts immediately, and its weights stay fixed during inference. Retraining is done occasionally to customize or update a model, so this statement describes a limitation that does not exist. It is not a limitation.\n\nAccepting only tabular input data - Generative AI models are not limited to tabular input. LLMs process natural-language text, and multimodal models accept images, audio, and video. Many models handle unstructured data better than traditional ML models. This statement does not describe a real limitation that a company must plan for in production. Many models are multimodal and accept unstructured inputs.\n\nProducing text in only one language - Many generative AI models support many languages and can translate between them. For example, Amazon Nova understanding models support a wide range of languages. Language support varies by model and should be checked, but producing text in only one language is not a general limitation of generative AI models. Multilingual models are common.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html\n\nhttps://aws.amazon.com/blogs/aws/guardrails-for-amazon-bedrock-can-now-detect-hallucinations-and-safeguard-apps-built-using-custom-or-third-party-fms/"
  },
  {
    "num": 31,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "Which security discipline in the Generative AI Security Scoping Matrix focuses on identifying potential threats to generative AI solutions and recommending mitigations?",
    "o": [
      "Legal and privacy",
      "Resilience",
      "Governance and compliance",
      "Risk management"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nRisk management\n\nRisk management in the Generative AI Security Scoping Matrix involves identifying potential threats to generative AI solutions and recommending mitigations. It encompasses activities like risk assessments and threat modeling, which are essential for understanding and addressing the unique risks associated with generative AI workloads.\n\n\n\n via - https://aws.amazon.com/blogs/security/securing-generative-ai-an-introduction-to-the-generative-ai-security-scoping-matrix/\n\nIncorrect options:\n\nGovernance and compliance - This discipline focuses on the policies, procedures, and reporting specific to generative AI solutions.\n\nLegal and privacy - This discipline addresses regulatory, legal, and privacy requirements specific to generative AI solutions.\n\nResilience - This discipline involves designing generative AI solutions to maintain availability and meet business SLAs.\n\nReference:\n\nhttps://aws.amazon.com/blogs/security/securing-generative-ai-an-introduction-to-the-generative-ai-security-scoping-matrix/"
  },
  {
    "num": 32,
    "domain": "Applications of Foundation Models",
    "q": "A security company is evaluating Amazon Rekognition for its security system. The data science team wants to identify use cases for which Rekognition is not the right choice, so that it can select other tools.\n\nWhich use case is NOT the right fit for Amazon Rekognition?",
    "o": [
      "Enable multilingual user experiences in your applications",
      "Celebrity recognition",
      "Face-based user identity verification",
      "Searchable media libraries"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nEnable multilingual user experiences in your applications\n\nAmazon Translate is a text translation service that uses advanced machine learning technologies to provide high-quality translation on demand. You can enable multilingual user experiences in your applications by integrating Amazon Translate.\n\nAmazon Rekognition cannot be used to create multilingual user experiences.\n\nIncorrect options:\n\nFace-based user identity verification\n\nSearchable media libraries\n\nCelebrity recognition\n\nFace-based user identity verification, searchable media libraries, and celebrity recognition are classic use cases of Amazon Rekognition.\n\nReference:\n\nhttps://docs.aws.amazon.com/translate/latest/dg/what-is.html"
  },
  {
    "num": 33,
    "domain": "Guidelines for Responsible AI",
    "q": "An AI practitioner is developing a recommendation model. The practitioner must record the business problem, data assumptions, training considerations, and risks of using the model.\n\nWhich SageMaker AI feature supports this transparency and governance requirement?",
    "o": [
      "Amazon SageMaker Model Cards",
      "Amazon SageMaker Feature Store",
      "Amazon SageMaker Pipelines",
      "Amazon SageMaker Model Registry"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nAmazon SageMaker Model Cards\n\nAmazon SageMaker Model Cards document critical details about an ML model in one place. A model card can record the business problem that the model addresses, its intended uses, the assumptions about the training data, training details, evaluation results, risk ratings, and caveats and recommendations about how the model should and should not be used.\n\nModel cards support transparency and governance because stakeholders, reviewers, and auditors can see how the model was built and what its risks are. Cards can be versioned as the model changes and exported as PDF files to share outside SageMaker AI, which makes them a good fit for documenting the recommendation model.\n\nIncorrect options:\n\nAmazon SageMaker Pipelines - Amazon SageMaker Pipelines orchestrates ML workflows, such as data processing, training, evaluation, and model registration, as repeatable steps. Pipelines improves automation and reproducibility. It records which steps ran, but it is not designed to document the business problem, the data assumptions, and the risks of using a model for stakeholders. Model Cards provide that structured documentation.\n\nAmazon SageMaker Feature Store - Amazon SageMaker Feature Store stores, shares, and manages ML features for training and inference so that teams can reuse consistent features. It records metadata about features, but it does not document a model's business problem, data assumptions, training considerations, or risks. It does not meet the transparency requirement for the model. Model Cards are the feature that records this information.\n\nAmazon SageMaker Model Registry - Amazon SageMaker Model Registry catalogs model versions, tracks their metadata and lineage, and manages approval status for deployment. It helps control which model versions reach production. However, it does not provide a structured format to document the business problem, data assumptions, training considerations, and risks as model cards do. The registry focuses on versioning and deployment approval.\n\nReferences:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/governance.html\n\nhttps://aws.amazon.com/blogs/machine-learning/improve-governance-of-models-with-amazon-sagemaker-unified-model-cards-and-model-registry/"
  },
  {
    "num": 34,
    "domain": "Fundamentals of AI and ML",
    "q": "A manufacturer has labeled equipment images and wants to build a classifier. It wants useful visual features without designing them manually.\n\nWhich approach requires the LEAST development effort?",
    "o": [
      "Train a new deep neural network from randomly initialized model weights",
      "Use a generative adversarial network as the image classification model",
      "Fine-tune a suitable pretrained deep learning model on the images",
      "Build an SVM classifier that uses manually engineered image features"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nFine-tune a suitable pretrained deep learning model on the images\n\nFine-tuning a pretrained deep learning model is a form of transfer learning. Models such as ResNet or vision transformers, which were pretrained on millions of images, have already learned useful visual features, such as edges, textures, and shapes. The manufacturer replaces or retrains the final layers and fine-tunes the model on its labeled equipment images.\n\nThis approach needs far less data, compute, and development time than training a network from scratch, and it does not require manual feature design. Amazon SageMaker JumpStart provides pretrained image classification models that can be fine-tuned on custom datasets with minimal code, which gives the least development effort.\n\nIncorrect options:\n\nUse a generative adversarial network as the image classification model - A generative adversarial network (GAN) uses a generator and a discriminator to create new synthetic data, such as images. GANs are designed for generation rather than classification and are difficult to train. Using a GAN as an image classifier would add complexity without benefit, so it does not provide the least development effort.\n\nBuild an SVM classifier that uses manually engineered image features - A support vector machine classifier with manually engineered image features requires the manufacturer to design, extract, and test features, such as color histograms or edge descriptors, by hand. This is exactly the manual feature design that the manufacturer wants to avoid, and it requires more development effort than fine-tuning a pretrained model.\n\nTrain a new deep neural network from randomly initialized model weights - Training a deep neural network from randomly initialized weights requires a large labeled dataset, substantial compute, and careful tuning to learn good visual features from scratch. This approach discards the knowledge in existing pretrained models. It requires much more data and development effort than fine-tuning a pretrained model. Pretrained models already provide useful features.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/transfer-learning/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/image-classification.html\n\nhttps://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-jumpstart-2026-year-to-date-in-review/"
  },
  {
    "num": 35,
    "domain": "Fundamentals of AI and ML",
    "q": "A logistics company wants to use machine learning (ML) for demand forecasting, route optimization, and inventory management. The data science team wants to understand the fundamental principles of ML models, including whether their outputs are deterministic or probabilistic.\n\nWhich statement is correct regarding machine learning models?",
    "o": [
      "Machine Learning models can be deterministic or probabilistic or a mix of both",
      "Machine Learning models can only be deterministic",
      "Machine Learning models can only be probabilistic",
      "Machine Learning models are deterministic for supervised learning and probabilistic for unsupervised learning"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nMachine Learning models can be deterministic or probabilistic or a mix of both\n\nMachine Learning models can be deterministic or probabilistic or a mix of both, depending on their nature and how they are designed to operate.\n\nDeterministic models always produce the same output given the same input. Their behavior is predictable and consistent. Example: Decision Trees: Given the same input data, a decision tree will always follow the same path and produce the same output.\n\nProbabilistic models provide a distribution of possible outcomes rather than a single output. They incorporate uncertainty and randomness in their predictions. Example: Bayesian Networks: These models represent probabilistic relationships among variables and provide probabilities for different outcomes.\n\nSome models combine both deterministic and probabilistic elements, such as neural networks and random forests.\n\n via - https://aws.amazon.com/what-is/machine-learning/\n\nIncorrect options:\n\nMachine Learning models can only be probabilistic\n\nMachine Learning models can only be deterministic\n\nThese two options contradict the explanation provided above, so these options are incorrect.\n\nMachine Learning models are deterministic for supervised learning and probabilistic for unsupervised learning - This option acts as a distractor. There is no correlation between the deterministic/probabilistic model and leveraging supervised/unsupervised learning.\n\nReference:\n\nhttps://aws.amazon.com/what-is/machine-learning/"
  },
  {
    "num": 36,
    "domain": "Fundamentals of AI and ML",
    "q": "A media company trains classification models on datasets that contain many more examples of some categories than others. The company wants a metric that balances precision and recall.\n\nWhich metric should the company choose?",
    "o": [
      "Mean squared error (MSE)",
      "Accuracy",
      "Recall",
      "F1 score"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nF1 score\n\nThe F1 score is the harmonic mean of precision and recall. Precision measures how many of the predicted positives are correct, and recall measures how many of the actual positives the model finds. The harmonic mean is high only when both precision and recall are high, so the F1 score balances the two.\n\nF1 is especially useful for imbalanced datasets, where some categories have many more examples than others. In that situation, accuracy can be misleadingly high because a model can perform well on the majority categories while performing poorly on the minority categories. For multiclass problems, F1 scores can be averaged across categories, for example with macro averaging.\n\nIncorrect options:\n\nAccuracy - Accuracy measures the proportion of all predictions that are correct. On imbalanced datasets it can be misleading, because a model that mostly predicts the majority categories can achieve high accuracy while performing poorly on minority categories. Accuracy also does not combine precision and recall, which the media company specifically wants to balance.\n\nRecall - Recall measures the proportion of actual positive cases that the model correctly identifies. It is one of the two components of the F1 score, but on its own it ignores precision. A model could achieve high recall by predicting many false positives. Recall alone does not balance precision and recall as the company requires.\n\nMean squared error (MSE) - Mean squared error (MSE) measures the average squared difference between predicted and actual numeric values. It is a metric for regression models that predict continuous values, such as prices. The media company trains classification models, so MSE is not an appropriate metric, and it does not balance precision and recall. MSE suits regression tasks.\n\nReferences:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/canvas-metrics.html\n\nhttps://docs.aws.amazon.com/rekognition/latest/customlabels-dg/im-metrics-use.html\n\nhttps://aws.amazon.com/blogs/machine-learning/is-your-model-good-a-deep-dive-into-amazon-sagemaker-canvas-advanced-metrics/"
  },
  {
    "num": 37,
    "domain": "Fundamentals of Generative AI",
    "q": "An AI practitioner submits the same input to a large language model (LLM) several times. The LLM returns different answers across the requests.\n\nWhich AI characteristic does this behavior illustrate?",
    "o": [
      "Accuracy",
      "Nondeterminism",
      "Data drift",
      "Hallucinations"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nNondeterminism\n\nNondeterminism means that a system can produce different outputs for the same input. LLMs generate text by sampling each next token from a probability distribution, so when sampling parameters, such as temperature and top-p, allow some randomness, repeated requests with the same prompt can produce different answers.\n\nThis behavior is expected and is a key characteristic of generative AI. It is useful for creative tasks, but applications that need consistent outputs can reduce it by lowering the temperature and top-p values. Even then, some variation may remain, so applications should be designed and tested with this characteristic in mind.\n\nIncorrect options:\n\nAccuracy - Accuracy measures how often a model's outputs are correct. Different answers to the same input might differ in accuracy, but accuracy does not describe the behavior of producing different outputs for identical requests. The observed behavior is variation in output, which is nondeterminism rather than a measure of correctness. Accuracy measures correctness instead.\n\nHallucinations - Hallucinations are plausible but incorrect or unsupported outputs. A model can hallucinate the same incorrect answer every time, and it can give different answers that are all correct. Receiving different answers to the same input describes variation in output, which is nondeterminism rather than hallucination. Hallucination concerns factual accuracy rather than output variation.\n\nData drift - Data drift is a change over time in the statistical properties of the data that a model receives in production compared with its training data. It develops gradually and affects model performance. Submitting the same input several times does not involve any change in data, so the different answers are not caused by data drift.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 38,
    "domain": "Applications of Foundation Models",
    "q": "A logistics company wants to use a generative AI model to convert its shipment-tracking system from one programming language to another. The company needs to compare models and select one suited to this conversion task.\n\nWhich capabilities are MOST important for selecting the model?",
    "o": [
      "Understanding syntax and meaning while preserving and optimizing code behavior",
      "Translate user interface labels between different spoken languages",
      "Use a large model that requires substantial computing resources to run",
      "Generate new code quickly and automatically handle any runtime errors that occur"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nUnderstanding syntax and meaning while preserving and optimizing code behavior\n\nConverting a system from one programming language to another requires a model that understands both the syntax and the meaning of the source code. The model must recognize what each function does, map language-specific constructs and libraries to their equivalents, and produce code that behaves the same way.\n\nThe most important capabilities are therefore strong code understanding and generation in both languages and the ability to preserve functional behavior while following the conventions of the target language. The company can compare candidate models by translating representative modules and running the existing tests against the converted code to confirm that the behavior is unchanged.\n\nIncorrect options:\n\nGenerate new code quickly and automatically handle any runtime errors that occur - Fast code generation is helpful, but speed does not guarantee that the translated code behaves correctly. A model that produces code quickly but changes its logic would create defects. Handling runtime errors is also a property of the running application rather than of the model. Correct, behavior-preserving translation matters most. Correctness outweighs raw speed.\n\nUse a large model that requires substantial computing resources to run - A large model with substantial computing resources may perform well, but size alone does not guarantee good code translation. Some smaller, code-specialized models perform better on programming tasks. Selecting by size also increases cost. The company should select based on demonstrated code understanding and correct translation. Bigger models also cost more to run for every request.\n\nTranslate user interface labels between different spoken languages - Translating user interface labels between spoken languages, such as English and Spanish, is localization of text. The company needs to convert code between programming languages, which requires understanding program syntax and logic. Natural language translation skills do not show whether a model can translate code correctly. Spoken language skills differ from code translation skills.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-accelerate-software-dev-lifecycle-gen-ai/generative-ai-capabilities-assistants.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html\n\nhttps://aws.amazon.com/blogs/machine-learning/use-amazon-bedrock-to-generate-evaluate-and-understand-code-in-your-software-development-pipeline/"
  },
  {
    "num": 39,
    "domain": "Applications of Foundation Models",
    "q": "A company wants its customer service chatbot to produce responses that are more helpful and better aligned with what customers prefer. The data science team plans to use reinforcement learning from human feedback (RLHF) to improve the underlying model.\n\nHow is human feedback used in RLHF?",
    "o": [
      "Human reviewers write new reference documents that are added to a knowledge base for Retrieval Augmented Generation",
      "Human feedback replaces the original pre-training data so that the model is trained again from the beginning",
      "Humans rank or compare model responses, and the preferences train a reward model that guides fine-tuning",
      "Human operators choose the temperature and Top P values that the chatbot uses for each customer conversation"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nHumans rank or compare model responses, and the preferences train a reward model that guides fine-tuning\n\nReinforcement learning from human feedback (RLHF) aligns a model's behavior with human preferences. It works in stages:\n\nCollect human preference data - for the same prompt, the model generates several responses, and humans rank or compare them to indicate which ones are better.\n\nTrain a reward model - a separate model learns from these preferences to predict how a human would rate a response.\n\nFine-tune with reinforcement learning - the language model is optimized to produce responses that the reward model scores highly.\n\nRLHF helps models produce responses that are more helpful, safer, and better aligned with human goals. Preparing preference data is part of preparing data to fine-tune a foundation model.\n\nIncorrect options:\n\nHuman reviewers write new reference documents that are added to a knowledge base for Retrieval Augmented Generation - Adding documents to a knowledge base supports Retrieval Augmented Generation (RAG), which retrieves relevant information at inference time and adds it to the prompt. RAG does not change the model's weights, and it does not use human rankings of model responses. It improves factual grounding, but it is a different technique from RLHF.\n\nHuman operators choose the temperature and Top P values that the chatbot uses for each customer conversation - Temperature and Top P are inference parameters that control the randomness and diversity of the output at request time. Setting them by hand does not train the model, and it does not use human judgments of response quality to change the model's behavior. RLHF changes the model itself, based on human preferences between responses.\n\nHuman feedback replaces the original pre-training data so that the model is trained again from the beginning - RLHF is applied after pre-training, to a model that already has general language skills. It does not replace the pre-training data or train a model from scratch, which would be extremely expensive. RLHF uses a comparatively small amount of human preference data to refine and align the behavior of the existing model.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html\n\nhttps://aws.amazon.com/blogs/aws/improve-model-accuracy-with-reinforcement-fine-tuning-in-amazon-bedrock/"
  },
  {
    "num": 40,
    "domain": "Applications of Foundation Models",
    "q": "An airline's AI agent helps customers change flights and request refunds. Technical metrics, such as relevance and latency, meet their targets. Leadership now wants to know whether the agent delivers more business value than the previous all-human process.\n\nWhich set of metrics best aligns with this objective?",
    "o": [
      "Task completion rate, cost per interaction, and customer satisfaction scores",
      "Precision, recall, and F1 score of the intent classifier that routes customer requests",
      "Token throughput, time to first token, and the number of model invocations made per day",
      "BLEU and ROUGE scores calculated against reference responses written by the human agents"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nTask completion rate, cost per interaction, and customer satisfaction scores\n\nBusiness objective alignment metrics measure whether an AI application achieves the outcomes that the business cares about, rather than only how well the model performs technically.\n\nTask completion rate (or goal success rate) shows how often the agent fully resolves a customer's request, such as completing a flight change, without handing off to a human. Cost per interaction compares the cost of each automated conversation, including model tokens and tools, with the cost of a human-handled request. Customer satisfaction scores, such as CSAT, show whether customers are happy with the experience.\n\nTogether, these metrics show whether the agent improves efficiency and return on investment (ROI) while keeping customers satisfied. Amazon Bedrock AgentCore Evaluations, for example, includes a built-in goal success rate evaluator that assesses whether all user goals were completed in a session.\n\nIncorrect options:\n\nBLEU and ROUGE scores calculated against reference responses written by the human agents - BLEU and ROUGE compare the words in generated text with reference text. They are useful for translation and summarization quality, but they do not show whether customers actually completed a flight change or refund, how much each conversation cost, or whether customers were satisfied. A response can score well on word overlap while still failing to resolve the request.\n\nToken throughput, time to first token, and the number of model invocations made per day - Token throughput, time to first token, and invocation counts are operational metrics that describe performance and usage. They help with capacity planning and cost monitoring, but they do not show whether customer requests were resolved or whether customers were satisfied. High throughput could even mean that customers need many turns to complete a single task.\n\nPrecision, recall, and F1 score of the intent classifier that routes customer requests - Precision, recall, and F1 score measure how accurately a classifier assigns labels, such as customer intents. They evaluate one technical component of the system, not the business outcome. The intent classifier could be highly accurate while the agent still fails to complete flight changes, costs more than human agents, or frustrates customers.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/how-it-works-evaluations.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genops02-bp02.html\n\nhttps://aws.amazon.com/blogs/machine-learning/build-reliable-ai-agents-with-amazon-bedrock-agentcore-evaluations/"
  },
  {
    "num": 41,
    "domain": "Applications of Foundation Models",
    "q": "A retailer is building a generative AI application with a foundation model (FM). The application will automatically draft promotional emails for customers. The retailer wants the generated messages to use creative wording while staying brief.\n\nWhich inference-parameter configuration meets these requirements?",
    "o": [
      "Raise the temperature and reduce the response length limit",
      "Raise the temperature and increase the response length limit",
      "Lower the temperature and reduce the response length limit",
      "Lower the top-p threshold and increase the response length limit"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nRaise the temperature and reduce the response length limit\n\nTemperature controls how random the model's token choices are. A higher temperature makes the model more likely to choose less probable words, which produces more varied and creative wording that suits promotional emails.\n\nThe response length limit, such as the maximum number of tokens, caps how much text the model can generate. Reducing this limit keeps the messages brief. Instructions in the prompt, such as \"Write no more than three sentences\", can work together with the token limit so that messages end naturally rather than being cut off. Combining a higher temperature with a lower length limit gives the retailer creative but short messages.\n\nIncorrect options:\n\nLower the temperature and reduce the response length limit - Lowering the temperature makes the model choose the most probable tokens more often, so the wording becomes more predictable and conventional. This is useful for factual tasks but works against the retailer's goal of creative wording. Reducing the length limit would keep the messages brief, but only half of the requirement would be met.\n\nLower the top-p threshold and increase the response length limit - Lowering top-p restricts token selection to a smaller set of the most probable tokens, which makes the output less diverse and less creative. Increasing the response length limit allows longer messages. This configuration therefore works against both requirements, because it reduces creativity and allows the emails to become longer. Higher temperature and a lower length limit are needed.\n\nRaise the temperature and increase the response length limit - Raising the temperature increases creativity, which meets the first requirement. However, increasing the response length limit allows the model to generate longer messages, which works against the retailer's goal of keeping the promotional emails brief. Only one of the two requirements would be met by this configuration of inference parameters. The length limit must be reduced instead.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 42,
    "domain": "Applications of Foundation Models",
    "q": "A policy institute wants to compare several generative AI models that draft research briefs. The institute has defined representative prompts and needs a way to assess the resulting text. It wants a team of subject-matter analysts to perform the assessments.\n\nWhich solution meets these requirements?",
    "o": [
      "Run content moderation with Amazon Rekognition",
      "Run a human-based model evaluation with Amazon Bedrock",
      "Inspect resource utilization metrics with Amazon CloudWatch",
      "Run sentiment detection on the briefs with Amazon Comprehend"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nRun a human-based model evaluation with Amazon Bedrock\n\nAmazon Bedrock model evaluation supports human-based evaluation jobs. The institute provides a prompt dataset of representative research topics, selects the models to compare, and defines evaluation metrics, such as accuracy, relevance, style, and completeness, with rating methods such as Likert scales, thumbs up or down, or comparison of responses.\n\nThe evaluation can use the institute's own team of subject-matter analysts as the work team. Bedrock presents each response to the analysts, collects their ratings, and produces a report that compares the models. Human evaluation is valuable for subjective qualities, such as the quality of reasoning in a research brief, that automatic metrics capture poorly.\n\nIncorrect options:\n\nRun sentiment detection on the briefs with Amazon Comprehend - Amazon Comprehend can detect whether text expresses positive, negative, or neutral sentiment. The tone of a research brief says little about its accuracy, depth, or usefulness. Sentiment detection is also automated and does not involve the institute's subject-matter analysts, so it does not meet the requirement for expert assessment. Tone is not quality.\n\nInspect resource utilization metrics with Amazon CloudWatch - Amazon CloudWatch monitors operational metrics, such as latency, invocation counts, and errors. These metrics describe how the system performs rather than how good the generated briefs are. CloudWatch cannot assess the quality of the text or involve analysts in rating it, so it does not meet the requirement. It monitors infrastructure only.\n\nRun content moderation with Amazon Rekognition - Amazon Rekognition content moderation detects unsafe or inappropriate content in images and videos. The models generate text briefs, and the institute wants to assess their quality rather than moderate images. Rekognition does not evaluate text quality or support assessments by subject-matter analysts. It moderates visual media rather than evaluating the generated text.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation.html\n\nhttps://aws.amazon.com/blogs/aws/amazon-bedrock-model-evaluation-is-now-generally-available/"
  },
  {
    "num": 43,
    "domain": "Applications of Foundation Models",
    "q": "A company is adding a large language model (LLM) to its document assistant. It wants repeated requests to produce responses that are as stable and predictable as possible.\n\nWhich approach best meets this requirement?",
    "o": [
      "Configure the application to increase Top-P so the LLM considers a broader set of candidate tokens when generating each response",
      "Configure the application to set temperature to 0 before it submits each supported inference request to the LLM",
      "Configure the application to prepend an instruction requesting a deterministic response before it submits each prompt to the LLM",
      "Configure the application to set temperature to 1 before it submits each inference request to the LLM"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nConfigure the application to set temperature to 0 before it submits each supported inference request to the LLM\n\nTemperature controls the randomness of token selection. At a temperature of 0, or the lowest supported value, the model consistently favors the most probable tokens, which makes its responses as stable and predictable as possible across repeated requests.\n\nSetting this inference parameter in each request is a direct, supported way to reduce variation. The application can combine it with other settings, such as a low top-p value and clear, specific prompts. Some models can still produce small differences even at temperature 0, so the company should test reproducibility with its chosen model, but this configuration is the best of the listed approaches.\n\nIncorrect options:\n\nConfigure the application to set temperature to 1 before it submits each inference request to the LLM - A temperature of 1 keeps substantial randomness in token selection, so the model often chooses different tokens across repeated requests. This produces more varied and creative responses. It works against the company's goal of stable, predictable responses, so setting temperature to 1 does not meet the requirement. Lower temperature values are needed.\n\nConfigure the application to prepend an instruction requesting a deterministic response before it submits each prompt to the LLM - Adding an instruction that asks for a deterministic response does not change how the model samples tokens. The model may try to follow the instruction in style, but randomness still comes from the sampling parameters. Determinism is controlled by inference parameters, such as temperature, rather than by wording in the prompt. Prompt wording does not control sampling.\n\nConfigure the application to increase Top-P so the LLM considers a broader set of candidate tokens when generating each response - Increasing top-p widens the set of candidate tokens that the model can choose from, which increases diversity and variation in responses. This works against the goal of stable and predictable output. To make responses more consistent, the application should lower top-p rather than increase it. Higher top-p increases variety in the responses.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 44,
    "domain": "Applications of Foundation Models",
    "q": "A publisher compares AI-generated summaries with reference summaries. The publisher wants metrics for semantic similarity and coverage of important information.\n\nWhich metrics are MOST appropriate? (Select two)",
    "o": [
      "Recall-Oriented Understudy for Gisting Evaluation (ROUGE)",
      "Bilingual Evaluation Understudy (BLEU)",
      "Accuracy",
      "BERTScore",
      "Perplexity"
    ],
    "a": [
      0,
      3
    ],
    "e": "Correct options:\n\nBERTScore\n\nBERTScore compares a generated summary with a reference summary by using contextual embeddings from a pretrained transformer model, such as BERT. Instead of counting exact word matches, it computes the semantic similarity between the tokens in the two texts.\n\nThis means that BERTScore recognizes paraphrases and synonyms. For example, \"the firm's revenue rose\" and \"the company's sales increased\" receive a high score even though they share few words. Amazon Bedrock model evaluation uses BERTScore as a semantic similarity measure for tasks such as text summarization, which makes it appropriate for the publisher's requirement to measure semantic similarity.\n\nRecall-Oriented Understudy for Gisting Evaluation (ROUGE)\n\nRecall-Oriented Understudy for Gisting Evaluation (ROUGE) measures the overlap of words or n-grams between a generated summary and a reference summary. As the name indicates, it is recall oriented: it measures how much of the reference content appears in the generated summary.\n\nVariants include ROUGE-1 (single words), ROUGE-2 (pairs of words), and ROUGE-L (longest common subsequence). A high ROUGE recall score indicates that the generated summary covers the important information in the human-written reference. This makes ROUGE the standard metric for the publisher's requirement to measure coverage of important information in summaries.\n\nIncorrect options:\n\nAccuracy - Accuracy measures the proportion of correct predictions in a classification task, such as whether each email is correctly labeled as spam or not spam. A summary is free-form text with no single correct label, so accuracy cannot measure semantic similarity or coverage between a generated summary and a reference summary written by a human.\n\nPerplexity - Perplexity measures how well a language model predicts a sequence of text. Lower perplexity indicates that the model assigns higher probability to the text. It is useful for evaluating language models in general, but it does not compare a generated summary with a reference summary, so it measures neither semantic similarity nor coverage of key information.\n\nBilingual Evaluation Understudy (BLEU) - Bilingual Evaluation Understudy (BLEU) measures the precision of n-gram matches between generated text and reference text. It was designed for machine translation and focuses on how much of the generated text appears in the reference. It does not capture semantic similarity beyond exact matches, and its precision focus makes it less suitable for measuring coverage.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-text-summary.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html\n\nhttps://aws.amazon.com/blogs/aws/amazon-bedrock-model-evaluation-is-now-generally-available/"
  },
  {
    "num": 45,
    "domain": "Fundamentals of AI and ML",
    "q": "A healthcare company is developing a model that classifies medical conditions from patient data. The data science team must evaluate how well the model makes correct predictions, especially for critical diagnoses, by using metrics that are common for classification systems.\n\nWhich performance metrics do you recommend?",
    "o": [
      "Throughput, Latency and Uptime",
      "Bias and Variance",
      "Mean Absolute Error (MAE), Root Mean Squared Error (RMSE) and R-squared",
      "Precision, Recall and F1-Score"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\n​Precision, Recall and F1-Score\n\nPrecision, Recall, and F1-Score are standard performance metrics used to evaluate the effectiveness of a classification system:\n\nPrecision: Measures the accuracy of the positive predictions, calculated as the ratio of true positives to the sum of true positives and false positives.\n\nRecall (Sensitivity): Measures the ability of the classifier to identify all positive instances, calculated as the ratio of true positives to the sum of true positives and false negatives.\n\nF1-Score: The harmonic mean of Precision and Recall, providing a single metric that balances both concerns.\n\nMetrics to measure model performance:  via - https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html\n\nIncorrect options:\n\nMean Absolute Error (MAE), Root Mean Squared Error (RMSE) and R-squared - Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), and R-squared are metrics used to evaluate regression models, not classification systems.\n\nThroughput, Latency and Uptime - Throughput, Latency, and Uptime are performance metrics used to measure system performance and reliability, not specific to classification systems.\n\nBias and Variance - Bias refers to the error introduced by approximating a real-world problem, which may be complex, with a simplified model. High bias can cause the model to miss relevant relations between features and target outputs, leading to systematic errors in predictions. Variance refers to the error introduced by the model's sensitivity to small fluctuations in the training data. High variance means the model captures noise or random fluctuations in the training data, which may not generalize well to new data. Bias and variance are not performance metrics used to evaluate classification systems.\n\nReference:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html"
  },
  {
    "num": 46,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A technology company runs AI systems on AWS to automate business processes. The IT team wants recommendations and best practices to optimize its AWS environment for cost savings, performance, security, fault tolerance, and service limits.\n\nWhich AWS tool do you recommend?",
    "o": [
      "AWS Config",
      "AWS Trusted Advisor",
      "AWS CloudTrail",
      "AWS Security Hub"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nAWS Trusted Advisor\n\nAWS Trusted Advisor is a service that provides guidance to help you provision your resources following AWS best practices. It helps optimize your AWS environment in areas such as cost savings, performance, security, and fault tolerance, making it an essential tool for governance in AI systems.\n\nIncorrect options:\n\nAWS Config - AWS Config is a service for assessing, auditing, and evaluating the configurations of your AWS resources. It helps with continuous monitoring and compliance but does not provide the broad optimization and guidance offered by AWS Trusted Advisor.\n\nAWS Security Hub - AWS Security Hub aggregates security findings from AWS services and runs automated checks against security best practices and standards. It focuses on security posture rather than providing broad optimization guidance for cost savings, performance, fault tolerance, and service limits.\n\nAWS CloudTrail - AWS CloudTrail records AWS API calls and delivers log files for auditing purposes. While it is essential for tracking user activity and compliance, it does not offer the optimization and best practice recommendations provided by AWS Trusted Advisor.\n\nReference:\n\nhttps://aws.amazon.com/premiumsupport/technology/trusted-advisor/"
  },
  {
    "num": 47,
    "domain": "Applications of Foundation Models",
    "q": "Consider a scenario where a fully-managed AWS service needs to be used for automating the extraction of insights from legal briefs such as contracts and court records.\n\nWhat do you recommend?",
    "o": [
      "Amazon Comprehend",
      "Amazon Translate",
      "Amazon Transcribe",
      "Amazon Rekognition"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nAmazon Comprehend\n\nAmazon Comprehend is a natural language processing (NLP) service that uses machine learning to find meaning and insights in text. Natural Language Processing (NLP) is a way for computers to analyze, understand, and derive meaning from textual information in a smart and useful way. By utilizing NLP, you can extract important phrases, sentiments, syntax, key entities such as brand, date, location, person, etc., and the language of the text.\n\nYou can use Amazon Comprehend to identify the language of the text, extract key phrases, places, people, brands, or events, understand sentiment about products or services, and identify the main topics from a library of documents. The source of this text could be web pages, social media feeds, emails, or articles. You can also feed Amazon Comprehend a set of text documents, and it will identify topics (or groups of words) that best represent the information in the collection. The output from Amazon Comprehend can be used to understand customer feedback, provide a better search experience through search filters, and use topics to categorize documents.\n\nHow Amazon Comprehend works:  via - https://aws.amazon.com/comprehend/\n\nComprehend use cases:  via - https://aws.amazon.com/comprehend/\n\nIncorrect options:\n\nAmazon Transcribe - Amazon Transcribe is an automatic speech recognition service that uses machine learning models to convert audio to text. You can use Amazon Transcribe as a standalone transcription service or add speech-to-text capabilities to any application.\n\nAmazon Translate - Amazon Translate is a text translation service that uses advanced machine learning technologies to provide high-quality translation on demand. You can use Amazon Translate to translate unstructured text documents or to build applications that work in multiple languages.\n\nAmazon Rekognition - Amazon Rekognition is a cloud-based image and video analysis service that makes it easy to add advanced computer vision capabilities to your applications. You can add features that detect objects, text, and unsafe content, analyze images/videos, and compare faces to your application using Rekognition's APIs.\n\nReference:\n\nhttps://aws.amazon.com/comprehend/"
  },
  {
    "num": 48,
    "domain": "Fundamentals of Generative AI",
    "q": "A retail company uses Amazon Bedrock to improve its product recommendation system with generative AI. The data science team wants to tailor the foundation model to the company's needs.\n\nWhich of the following are valid model customization methods for Amazon Bedrock? (Select two)",
    "o": [
      "Continued Pre-training",
      "Retrieval Augmented Generation (RAG)",
      "Chain-of-thought prompting",
      "Zero-shot prompting",
      "Fine-tuning"
    ],
    "a": [
      0,
      4
    ],
    "e": "Correct options:\n\nModel customization involves further training and changing the weights of the model to enhance its performance. You can use continued pre-training or fine-tuning for model customization in Amazon Bedrock.\n\nContinued Pre-training\n\nIn the continued pre-training process, you provide unlabeled data to pre-train a foundation model by familiarizing it with certain types of inputs. You can provide data from specific topics to expose a model to those areas. The Continued Pre-training process will tweak the model parameters to accommodate the input data and improve its domain knowledge.\n\nFor example, you can train a model with private data, such as business documents, that are not publicly available for training large language models. Additionally, you can continue to improve the model by retraining the model with more unlabeled data as it becomes available.\n\nFine-tuning\n\nWhile fine-tuning a model, you provide labeled data to train a model to improve performance on specific tasks. By providing a training dataset of labeled examples, the model learns to associate what types of outputs should be generated for certain types of inputs. The model parameters are adjusted in the process and the model's performance is improved for the tasks represented by the training dataset.\n\n via - https://aws.amazon.com/blogs/machine-learning/best-practices-to-build-generative-ai-applications-on-aws/\n\n via - https://aws.amazon.com/blogs/machine-learning/best-practices-to-build-generative-ai-applications-on-aws/\n\nIncorrect options:\n\nZero-shot prompting\n\nChain-of-thought prompting\n\nPrompt engineering is the practice of carefully designing prompts to efficiently tap into the capabilities of FMs. It involves the use of prompts, which are short pieces of text that guide the model to generate more accurate and relevant responses. With prompt engineering, you can improve the performance of FMs and make them more effective for a variety of applications. Prompt engineering has techniques such as zero-shot and few-shot prompting, which rapidly adapts FMs to new tasks with just a few examples, and chain-of-thought prompting, which breaks down complex reasoning into intermediate steps.\n\nPrompt engineering is not a model customization method. Therefore, both these options are incorrect.\n\nRetrieval Augmented Generation (RAG) - Retrieval Augmented Generation (RAG) allows you to customize a model’s responses when you want the model to consider new knowledge or up-to-date information. When your data changes frequently, like inventory or pricing, it’s not practical to fine-tune and update the model while it’s serving user queries. To equip the FM with up-to-date proprietary information, organizations turn to RAG, a technique that involves fetching data from company data sources and enriching the prompt with that data to deliver more relevant and accurate responses. RAG is not a model customization method.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html\n\nhttps://aws.amazon.com/blogs/machine-learning/best-practices-to-build-generative-ai-applications-on-aws/"
  },
  {
    "num": 49,
    "domain": "Applications of Foundation Models",
    "q": "A bank is choosing between two foundation models in Amazon Bedrock to draft responses to customer complaints. The bank wants its own compliance experts to rate the responses for accuracy, tone, and regulatory appropriateness, by using criteria that the bank defines.\n\nWhich solution meets these requirements?",
    "o": [
      "Run an automatic evaluation job that compares BLEU scores for the two models",
      "Configure Amazon Bedrock Guardrails with denied topics for regulatory subjects",
      "Store the responses of both models in Amazon SageMaker Feature Store",
      "Run an Amazon Bedrock model evaluation job that uses the bank's own work team"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nRun an Amazon Bedrock model evaluation job that uses the bank's own work team\n\nAmazon Bedrock supports model evaluation jobs that use human workers. You choose \"Bring your own work team\" and add your reviewers, such as the bank's compliance experts, by email address. The job can compare the responses of up to two models.\n\nYou define custom metrics, such as accuracy, tone, and regulatory appropriateness, with a description of each metric and a rating method, such as thumbs up or down, a Likert scale, choice buttons, or ordinal ranking. You also provide instructions for the reviewers. The results report includes the ratings from every worker, which helps the bank choose the model that best meets its criteria.\n\nHuman-in-the-loop evaluation is valuable for subjective, domain-specific qualities that automatic metrics cannot measure well.\n\nIncorrect options:\n\nConfigure Amazon Bedrock Guardrails with denied topics for regulatory subjects - Amazon Bedrock Guardrails filters harmful content, denied topics, and sensitive information in prompts and responses at runtime. It is a safety control, not an evaluation tool. Denied topics would block regulatory discussions instead of having experts rate the quality of each model's responses, so Guardrails cannot help the bank compare the two models.\n\nStore the responses of both models in Amazon SageMaker Feature Store - Amazon SageMaker Feature Store stores and shares features for model training and inference. Storing the model responses there would not give compliance experts an interface to rate them, would not apply the bank's criteria, and would not produce a comparison report. It is not designed for human evaluation of foundation models or for comparing their quality.\n\nRun an automatic evaluation job that compares BLEU scores for the two models - BLEU measures word overlap between generated text and reference text. It cannot judge tone or regulatory appropriateness, and it does not involve the bank's compliance experts. An automatic evaluation can be a useful first step, but the bank specifically wants expert human judgment based on criteria that it defines, which requires a human evaluation job.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-type-human.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-jobs-management-create-human.html\n\nhttps://aws.amazon.com/blogs/machine-learning/evaluate-models-or-rag-systems-using-amazon-bedrock-evaluations-now-generally-available/"
  },
  {
    "num": 50,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A financial services company is preparing for an audit of its AI governance program. Auditors want evidence that AWS operates Amazon Bedrock under a certified AI management system. The compliance team must download the third-party certification on demand.\n\nWhich AWS service should the team use?",
    "o": [
      "AWS Config",
      "AWS Security Hub",
      "AWS Trusted Advisor",
      "AWS Artifact"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nAWS Artifact\n\nAWS Artifact is a self-service portal that provides on-demand access to AWS security and compliance reports, certifications, and agreements, such as SOC reports and ISO certificates.\n\nAWS has achieved ISO/IEC 42001:2023 accredited certification, an international standard for Artificial Intelligence Management Systems (AIMS). The certification covers AI services such as Amazon Bedrock, Amazon Textract, and Amazon Transcribe. Customers can download the AWS ISO/IEC 42001 certificate from AWS Artifact and share it with their auditors.\n\nThis is an example of using AWS services to support governance and regulatory compliance for AI systems under the shared responsibility model: AWS provides evidence for the controls it operates, and the customer remains responsible for governing its own use of AI.\n\nIncorrect options:\n\nAWS Security Hub - AWS Security Hub aggregates security findings and runs automated checks of your own AWS accounts against security best practices and standards, which helps you track your security posture. It produces findings about the company's resources and configurations. It is not where you download third-party certifications that show how AWS operates its own AI services.\n\nAWS Trusted Advisor - AWS Trusted Advisor inspects your AWS environment and makes recommendations for cost optimization, performance, security, fault tolerance, and service quotas. It helps you follow best practices in your own account, but it does not provide AWS compliance reports or third-party certifications, such as an ISO certificate for the AWS AI management system.\n\nAWS Config - AWS Config records the configuration of your AWS resources over time and evaluates them against rules, which helps you track changes and check compliance with internal policies. It provides evidence about the company's own resources. It does not provide the certifications that AWS has received from independent auditors for its own AI services.\n\nReferences:\n\nhttps://aws.amazon.com/compliance/iso-42001-faqs/\n\nhttps://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html\n\nhttps://aws.amazon.com/blogs/machine-learning/aws-achieves-iso-iec-420012023-artificial-intelligence-management-system-accredited-certification/"
  },
  {
    "num": 51,
    "domain": "Fundamentals of Generative AI",
    "q": "A creative agency uses a large language model (LLM) to draft campaign ideas. The responses show less variety than the agency wants.\n\nWhich inference parameter should the agency adjust?",
    "o": [
      "Learning rate",
      "Temperature",
      "Number of epochs",
      "Batch size"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nTemperature\n\nTemperature is an inference parameter that controls the randomness of the model's token selection. A low temperature makes the model choose the most probable tokens, which produces focused but repetitive responses. Raising the temperature flattens the probability distribution, so the model more often chooses less likely tokens and produces more varied and creative ideas.\n\nFor drafting campaign ideas, a higher temperature suits the agency's goal of variety. The agency can also adjust related sampling parameters, such as top-p and top-k, and ask for multiple distinct ideas in the prompt. Very high temperatures can reduce coherence, so the agency should test values to find a good balance.\n\nIncorrect options:\n\nBatch size - Batch size is a training hyperparameter that sets how many examples the model processes before it updates its weights. In inference, it can also refer to how many requests are processed together. Neither meaning affects how varied an individual response is, so batch size does not increase the variety of campaign ideas.\n\nNumber of epochs - The number of epochs is a training hyperparameter that sets how many times the training algorithm passes through the full training dataset. The agency is using an existing LLM for inference and is not training it. Changing epochs would not affect the variety of the responses that the model generates. Epochs apply to training.\n\nLearning rate - The learning rate is a training hyperparameter that controls how much the model weights change during each training update. It has no effect when the agency sends prompts to an existing model for inference. The agency needs to adjust an inference parameter, such as temperature, to change response variety. It only affects training.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 52,
    "domain": "Fundamentals of Generative AI",
    "q": "A technology company is choosing a model architecture for natural language processing (NLP) tasks, such as translation, summarization, and text generation. The team wants to understand how transformer models, which power most modern generative AI applications, process and generate text.\n\nWhich option best summarizes the way transformer models work?",
    "o": [
      "Transformer models use a self-attention mechanism and implement contextual embeddings",
      "Transformer models work by training two neural networks in a competitive manner",
      "Transformer models work by learning a compact representation of data called latent space",
      "Transformer models create new data by iteratively making controlled random changes to an initial data sample"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nTransformer models use a self-attention mechanism and implement contextual embeddings\n\nTransformer models are a type of neural network architecture designed to handle sequential data, such as language, in an efficient and scalable way. They rely on a mechanism called self-attention to process input data, allowing them to understand and generate language effectively. Self-attention allows the model to weigh the importance of different words in a sentence when encoding a particular word. This helps the model capture relationships and dependencies between words, regardless of their position in the sequence.\n\nTransformer models use self-attention to weigh the importance of different words in a sentence, allowing them to capture complex dependencies. Positional encodings provide information about word order, and the encoder-decoder architecture enables effective processing and generation of sequences. This makes transformers highly effective for tasks like language translation, text generation, and more.\n\n via - https://aws.amazon.com/what-is/generative-ai/\n\nIncorrect options:\n\nTransformer models work by training two neural networks in a competitive manner - Generative Adversarial Networks (GANs) work by training two neural networks in a competitive manner. The first network, known as the generator, generates fake data samples by adding random noise. The second network, called the discriminator, tries to distinguish between real data and the fake data produced by the generator.\n\nTransformer models work by learning a compact representation of data called latent space - Variational autoencoders (VAEs) learn a compact representation of data called latent space. You can think of it as a unique code representing the data based on all its attributes. VAEs use two neural networks—the encoder and the decoder. The encoder neural network maps the input data to a mean and variance for each dimension of the latent space. The decoder neural network takes this sampled point from the latent space and reconstructs it back into data that resembles the original input.\n\nTransformer models create new data by iteratively making controlled random changes to an initial data sample - Diffusion models work by first corrupting data with noise through a forward diffusion process and then learning to reverse this process to denoise the data. They use neural networks to predict and remove the noise step by step, ultimately generating new, structured data from random noise.\n\nReference:\n\nhttps://aws.amazon.com/what-is/generative-ai/"
  },
  {
    "num": 53,
    "domain": "Fundamentals of Generative AI",
    "q": "A technology company wants to add generative AI features to its products with Amazon Bedrock, but it does not know how much it will use the service. It wants to experiment with different use cases without a long-term commitment or a fixed usage level.\n\nWhich pricing model is the most appropriate?",
    "o": [
      "The company should select reserved instances, which offer lower rates in exchange for a long-term commitment",
      "The company should opt for on-demand pricing, which allows it to pay only for the actual usage of resources without any long-term commitments",
      "The company should choose provisioned throughput, a model that reserves a certain amount of capacity in advance for a discounted rate",
      "The company should consider spot instances, which provide significant cost savings but come with the risk of interruptions"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nThe company should opt for on-demand pricing, which allows it to pay only for the actual usage of resources without any long-term commitments\n\nOn-demand pricing is the most appropriate option for a company that is uncertain about the time commitment or extent of its usage. This pricing model allows the company to pay for Amazon Bedrock services based on actual usage without requiring any upfront payment or long-term contract. It provides flexibility and scalability, making it suitable for organizations that need to adapt their usage according to evolving needs or have unpredictable workloads.\n\nAmazon Bedrock pricing:\n\n via - https://aws.amazon.com/bedrock/pricing/\n\nIncorrect options:\n\nThe company should choose provisioned throughput, a model that reserves a certain amount of capacity in advance for a discounted rate - Provisioned throughput is less suitable in this scenario because it is designed for situations where the usage is consistent and predictable. This model involves committing to a certain level of capacity, which may lead to unnecessary costs if the actual usage is lower than anticipated. Since the company lacks clarity on its time commitment and usage patterns, provisioned throughput does not offer the flexibility needed.\n\nThe company should consider spot instances, which provide significant cost savings but come with the risk of interruptions - Spot Instances are a pricing model offered by AWS for EC2 compute instances, which allows you to bid for spare EC2 capacity at reduced rates. Spot instances can be interrupted by AWS with little notice. This is not applicable as a pricing model for Amazon Bedrock. This option just acts as a distractor.\n\nThe company should select reserved instances, which offer lower rates in exchange for a long-term commitment - Reserved Instances offer a lower rate for EC2 compute resources in exchange for a one- or three-year commitment. This is not applicable as a pricing model for Amazon Bedrock. This option just acts as a distractor.\n\nReferences:\n\nhttps://aws.amazon.com/bedrock/pricing/\n\nhttps://aws.amazon.com/ec2/pricing/"
  },
  {
    "num": 54,
    "domain": "Guidelines for Responsible AI",
    "q": "A retailer is building a generative AI product recommendation application. The retailer wants to reduce the application's environmental impact.\n\nWhich approach best supports this goal?",
    "o": [
      "Send each request to a randomly selected model in a multi-model deployment setup",
      "Use the largest model for every recommendation request",
      "Replicate several smaller models across multiple Availability Zones",
      "Optimize the deployed model and the inference workflow for computational efficiency"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nOptimize the deployed model and the inference workflow for computational efficiency\n\nThe environmental impact of a generative AI application comes largely from the energy used by compute resources during inference. Optimizing for computational efficiency reduces the resources that are needed for each request, which lowers energy use and cost.\n\nPractical techniques include choosing the smallest model that meets the quality requirements, using optimized or quantized models, using prompt caching for repeated content, batching requests where possible, and using energy-efficient hardware, such as AWS Inferentia. The AWS Well-Architected Generative AI Lens sustainability pillar recommends these practices to maximize utilization and minimize the resources that a workload consumes.\n\nIncorrect options:\n\nSend each request to a randomly selected model in a multi-model deployment setup - Sending requests to randomly selected models does not reduce resource use. Some requests may go to larger models than necessary, and running several models in a multi-model deployment can keep more infrastructure active. Random routing also makes results inconsistent. It does not reduce the environmental impact of the recommendation application. It adds infrastructure without benefit.\n\nUse the largest model for every recommendation request - Using the largest model for every request maximizes compute and energy consumption for each response. Product recommendations rarely need the largest model, and smaller models can often meet the quality requirements with far fewer resources. This approach increases the application's environmental impact rather than reducing it. Right-sizing the model reduces energy use and cost.\n\nReplicate several smaller models across multiple Availability Zones - Replicating several models across multiple Availability Zones improves availability and resilience, but it increases the total compute that runs. More replicas consume more energy, even when they are idle. Replication is a reliability decision and does not reduce the environmental impact of the recommendation application. Additional replicas consume more energy and compute resources overall.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/sustainability.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/framework/sustainability.html\n\nhttps://aws.amazon.com/blogs/machine-learning/optimize-generative-ai-workloads-for-environmental-sustainability/"
  },
  {
    "num": 55,
    "domain": "Applications of Foundation Models",
    "q": "A manufacturer has an AI assistant that answers employee questions about internal procedures. The assistant uses a fine-tuned foundation model (FM). The manufacturer wants employee feedback to further improve its responses.\n\nWhich approach meets these requirements?",
    "o": [
      "Apply model distillation",
      "Apply reinforcement learning from human feedback (RLHF)",
      "Use continued pre-training with employee rating information",
      "Create embeddings for employee feedback messages"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nApply reinforcement learning from human feedback (RLHF)\n\nReinforcement learning from human feedback (RLHF) improves a model by using human judgments about the quality of its responses. Humans rate or rank model outputs, and these preferences are used to train a reward model. The language model is then optimized to produce responses that receive higher rewards.\n\nFor the manufacturer, employees can rate the assistant's answers about internal procedures as helpful or unhelpful, or choose the better of two responses. Over time, RLHF aligns the model with what employees find accurate and useful. Amazon Bedrock also supports reinforcement fine-tuning, which uses reward signals to improve a model's responses for specific tasks.\n\nIncorrect options:\n\nCreate embeddings for employee feedback messages - Embeddings convert text into numerical vectors that capture meaning, and they are used for semantic search and retrieval. Creating embeddings of feedback messages could help the manufacturer search or group the feedback, but embeddings do not change how the model responds. The feedback is not used to improve the model's answers through this approach.\n\nUse continued pre-training with employee rating information - Continued pre-training trains a model on large amounts of unlabeled domain text to add domain knowledge. Employee ratings are preference signals about specific responses, not domain text, so they are not suitable data for continued pre-training. The technique that is designed to learn from human ratings of responses is reinforcement learning from human feedback.\n\nApply model distillation - Model distillation transfers knowledge from a larger teacher model to a smaller student model, often to reduce cost and latency while keeping similar quality. Distillation does not use employee feedback to improve response quality. It copies the behavior of an existing model rather than aligning the model with what employees find helpful.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/reinforcement-fine-tuning.html\n\nhttps://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/\n\nhttps://aws.amazon.com/blogs/machine-learning/improving-your-llms-with-rlhf-on-amazon-sagemaker/"
  },
  {
    "num": 56,
    "domain": "Applications of Foundation Models",
    "q": "Which Amazon Bedrock foundation model supports fine-tuning for text, image, and video understanding?",
    "o": [
      "Amazon Titan Multimodal Embeddings G1",
      "Amazon Nova Micro",
      "Amazon Nova Pro",
      "Amazon Nova Reel"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nAmazon Nova Pro\n\nAmazon Nova Pro is a multimodal understanding model in Amazon Bedrock. It accepts text, image, and video inputs and generates text, so it can answer questions about images, analyze documents, and summarize video content.\n\nNova Pro supports fine-tuning in Amazon Bedrock with text, image, and video training data. Teams can therefore customize it with their own labeled examples to improve performance on specific multimodal understanding tasks, such as classifying product images or extracting information from video frames. Nova Lite also supports multimodal fine-tuning, but among the listed models, Nova Pro is the one that meets all of the requirements.\n\nIncorrect options:\n\nAmazon Nova Reel - Amazon Nova Reel is a video generation model that creates short videos from text prompts and optional reference images. It is a creative content generation model rather than an understanding model. It does not analyze text, images, and video to answer questions, so it does not meet the requirement for multimodal understanding with fine-tuning.\n\nAmazon Nova Micro - Amazon Nova Micro is a text-only model that is optimized for low latency and low cost. It supports fine-tuning for text tasks, but it does not accept image or video inputs. Because it cannot understand images or video, it does not support fine-tuning for text, image, and video understanding together. Micro is optimized for low-cost text tasks.\n\nAmazon Titan Multimodal Embeddings G1 - Amazon Titan Multimodal Embeddings G1 converts text and images into vector embeddings for tasks such as multimodal search and recommendations. It produces embeddings rather than generated understanding responses, and it does not support video inputs. It does not meet the requirement for fine-tuning a model for text, image, and video understanding. Embedding models do not generate responses.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/nova-fine-tune-1.html\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/modalities.html\n\nhttps://aws.amazon.com/blogs/aws/introducing-amazon-nova-frontier-intelligence-and-industry-leading-price-performance/"
  },
  {
    "num": 57,
    "domain": "Fundamentals of Generative AI",
    "q": "An ecommerce company is transitioning to AWS Cloud and wants to use Amazon Bedrock for product recommendations. The company wants to provide its own labeled training dataset to improve the selected Foundation Model's (FM) performance.\n\nWhich of the following represents the best-fit solution for the given use case?",
    "o": [
      "Leverage Amazon Bedrock to make a separate copy of the base FM model and train this private copy of the model using the labeled training dataset",
      "Leverage Amazon Bedrock to discard the selected FM and create a new model from scratch by using the labeled training dataset",
      "Leverage Amazon Bedrock to make a public copy of the base FM model and train this public copy of the model using the labeled training dataset",
      "Leverage Amazon Bedrock to train the base FM itself using the labeled training dataset"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nLeverage Amazon Bedrock to make a separate copy of the base FM model and train this private copy of the model using the labeled training dataset\n\nAmazon Bedrock is a fully managed service that makes high-performing foundation models (FMs) from leading AI startups and Amazon available for your use through a unified API. Using Amazon Bedrock, you can easily experiment with and evaluate top foundation models for your use cases, privately customize them with your data using techniques such as fine-tuning and Retrieval Augmented Generation (RAG), and build agents that execute tasks using your enterprise systems and data sources.\n\nWith Amazon Bedrock, you can privately customize FMs, retaining control over how your data is used and encrypted. Amazon Bedrock makes a separate copy of the base FM and trains this private copy of the model. Your data includes prompts, information used to supplement a prompt, and FM responses. Customized FMs remain in the Region where the API call is processed.\n\nWith Amazon Bedrock, your data, including prompts and customized foundation models, stays within the AWS Region where the API call is processed and encrypted in transit as well as at rest. You can use AWS PrivateLink to ensure private connectivity between your models and on-premises networks without exposing traffic to the internet.\n\nIncorrect options:\n\nLeverage Amazon Bedrock to make a public copy of the base FM model and train this public copy of the model using the labeled training dataset\n\nLeverage Amazon Bedrock to train the base FM itself using the labeled training dataset\n\nThese two options contradict the explanation provided above, so these options are incorrect.\n\nLeverage Amazon Bedrock to discard the selected FM and create a new model from scratch by using the labeled training dataset\n\nYou cannot use Amazon Bedrock to create a new model from scratch. Instead, you may use Amazon SageMaker to develop a new model. So, this option is incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/bedrock/faqs/\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html"
  },
  {
    "num": 58,
    "domain": "Applications of Foundation Models",
    "q": "A company is using Amazon Bedrock and it wants to set an upper limit on the number of tokens returned in the model's response.\n\nWhich of the following inference parameters would you recommend for the given use case?",
    "o": [
      "Top P",
      "Stop sequence",
      "Response length",
      "Top K"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nResponse length\n\nResponse length represents the minimum or maximum number of tokens to return in the generated response.\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nIncorrect options:\n\nStop sequence - Stop sequences specify the sequences of characters that stop the model from generating further tokens. If the model generates a stop sequence that you specify, it will stop generating after that sequence.\n\nTop P - Top P represents the percentage of most likely candidates that the model considers for the next token.\n\nTop K - Top K represents the number of most likely candidates that the model considers for the next token.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/general-guidelines-for-bedrock-users.html"
  },
  {
    "num": 59,
    "domain": "Fundamentals of Generative AI",
    "q": "A financial services company is evaluating Amazon Bedrock for fraud detection, personalized customer service, and automated reporting. Before deciding, the company wants to confirm how Amazon Bedrock handles customized models, pricing modes, and the relative cost of different models.\n\nWhich statements accurately apply to Amazon Bedrock? (Select two)",
    "o": [
      "Smaller models are cheaper to use than larger models",
      "You can use the On-Demand mode only with time-based term commitments",
      "You can use a customized model in the Provisioned Throughput or On-Demand mode",
      "You can use a customized model only in the Provisioned Throughput mode",
      "Larger models are cheaper to use than smaller models"
    ],
    "a": [
      0,
      2
    ],
    "e": "Correct options:\n\nWith Amazon Bedrock, you will be charged for model inference and customization. You have a choice of two pricing plans for inference: 1. On-Demand and Batch: This mode allows you to use FMs on a pay-as-you-go basis without having to make any time-based term commitments. 2. Provisioned Throughput: This mode allows you to provision sufficient throughput to meet your application's performance requirements in exchange for a time-based term commitment.\n\nYou can use a customized model in the Provisioned Throughput or On-Demand mode\n\nThis option is correct because Amazon Bedrock supports the use of customized models through Provisioned Throughput or On-Demand mode. To use a custom model with dedicated compute capacity and guaranteed throughput, you can purchase Provisioned Throughput for the custom model and then use the resulting provisioned model for inference. This mode is suitable when the company needs predictable performance for steady or production-grade workloads, such as fraud detection or automated reporting pipelines that require consistent throughput.\n\nYou can also deploy a custom model for on-demand inference, and after the deployment becomes active, you use the deployment ARN as the modelId for inference requests.\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html\n\nSmaller models are cheaper to use than larger models\n\nThe cost of generative AI models can vary. It's important to weigh the trade-offs between model size and speed. Larger models tend to be more accurate but are costly and have limited deployment options. In contrast, smaller models are more affordable and faster, offering more deployment flexibility.\n\nIncorrect options:\n\nYou can use the On-Demand mode only with time-based term commitments - With the On-Demand mode, you only pay for what you use, with no time-based term commitments. So, this option is incorrect.\n\nLarger models are cheaper to use than smaller models - As mentioned above, larger models tend to be more accurate but are costly and have limited deployment options. In contrast, smaller models are more affordable and faster, offering more deployment flexibility.\n\nYou can use a customized model only in the Provisioned Throughput mode - Amazon Bedrock supports inference for customized models through Provisioned Throughput or On-Demand mode. So, this option is incorrect.\n\nReference:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html"
  },
  {
    "num": 60,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A procurement agent creates purchase orders through tools exposed by Amazon Bedrock AgentCore Gateway. The finance team requires a guarantee that the agent can never create an order over $10,000, even if a prompt injection or model error causes it to try.\n\nWhich solution best meets these requirements?",
    "o": [
      "Add a sentence to the agent's system prompt that tells the agent never to create a purchase order above $10,000",
      "Configure a denied topic in Amazon Bedrock Guardrails for every user request that mentions purchase orders",
      "Use Policy in Amazon Bedrock AgentCore to define rules that the gateway checks for each tool call",
      "Use AgentCore Observability to review the traces each week and cancel the purchase orders that exceed the limit"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nUse Policy in Amazon Bedrock AgentCore to define rules that the gateway checks for each tool call\n\nPolicy in Amazon Bedrock AgentCore provides deterministic control so that agents operate within defined boundaries and business rules. When you associate a policy engine with AgentCore Gateway, the gateway intercepts every tool call and evaluates it against your policies before the tool runs. A gateway with a policy attached denies everything by default, and policies selectively allow specific tool calls under specific conditions, such as an order amount of $10,000 or less.\n\nPolicies are written in Cedar, the AWS open-source policy language, or authored in natural language and converted to Cedar. Because enforcement happens outside the model, it holds even if a prompt injection or model error causes the agent to attempt a forbidden action.\n\nIncorrect options:\n\nAdd a sentence to the agent's system prompt that tells the agent never to create a purchase order above $10,000 - Instructions in a system prompt guide the model, but they are not enforced. A prompt injection attack, an ambiguous request, or a model error can cause the agent to ignore them. The finance team needs a guarantee, so the rule must be enforced deterministically outside the model, at the point where the tool is called.\n\nConfigure a denied topic in Amazon Bedrock Guardrails for every user request that mentions purchase orders - A denied topic blocks conversations about a subject. Blocking every request that mentions purchase orders would stop the agent from doing its job. Denied topics evaluate text in inputs and outputs. They do not inspect the parameters of a tool call, such as the order amount, so they cannot enforce a limit on the purchase orders that the agent creates.\n\nUse AgentCore Observability to review the traces each week and cancel the purchase orders that exceed the limit - AgentCore Observability provides traces and metrics to debug and monitor agents. Reviewing traces weekly would detect violations only after purchase orders were already created, which could cause financial loss. The requirement is to prevent the action from happening in the first place, which requires a preventive control rather than detection after the fact.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-core-concepts.html\n\nhttps://aws.amazon.com/blogs/machine-learning/secure-ai-agents-with-policy-in-amazon-bedrock-agentcore/"
  },
  {
    "num": 61,
    "domain": "Guidelines for Responsible AI",
    "q": "A company tests its generative AI assistant by sending prompts that contain typos, unusual phrasing, and deliberately misleading statements. In these tests, the assistant often gives incorrect answers, even though it correctly answers questions that are phrased normally.\n\nWhich dimension of responsible AI do these tests primarily evaluate?",
    "o": [
      "Veracity and robustness",
      "Fairness",
      "Privacy and security",
      "Controllability"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nVeracity and robustness\n\nAWS describes eight core dimensions of responsible AI: fairness, explainability, privacy and security, safety, controllability, veracity and robustness, governance, and transparency.\n\nVeracity and robustness focuses on achieving correct system outputs, even with unexpected or adversarial inputs. Robustness means that a model's outputs stay consistent and reliable under different conditions, including typos, unusual phrasing, and deliberately misleading prompts.\n\nThe tests in this scenario show that the assistant is accurate only for well-formed questions, which reveals a robustness weakness. The company can improve robustness with techniques such as adversarial testing, data augmentation, grounding with RAG, and guardrails.\n\nIncorrect options:\n\nFairness - Fairness considers the impact of an AI system on different groups of stakeholders, and whether the system performs equally well for different demographic groups. These tests vary the quality and intent of the input, not the group that the user belongs to. They measure whether answers stay correct under difficult inputs, which is veracity and robustness.\n\nControllability - Controllability is about having mechanisms to monitor and steer an AI system's behavior, such as the ability to adjust, constrain, or override what the system does. These tests do not evaluate the company's ability to steer the assistant. They evaluate whether the assistant's answers remain correct when the inputs are noisy or misleading.\n\nPrivacy and security - Privacy and security is about appropriately obtaining, using, and protecting data and models, for example by protecting personal information and preventing unauthorized access. These tests do not check how data is collected, stored, or protected. They check whether the assistant still answers correctly when prompts contain typos, unusual phrasing, or misleading statements, which is veracity and robustness.\n\nReferences:\n\nhttps://aws.amazon.com/ai/responsible-ai/\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/responsible-use.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 62,
    "domain": "Applications of Foundation Models",
    "q": "A marketing analytics company uses generative AI to create custom reports from client data. To consistently get high-quality, accurate outputs, the team wants to follow best practices for crafting effective prompts.\n\nWhat are the key constituents of a good prompting technique in this context?",
    "o": [
      "Hyperparameters, Context, Input data, Output Indicator",
      "Instructions, Parameters, Input data, Output Indicator",
      "Instructions, Context, Input data, Output Indicator",
      "Instructions, Hyperparameters, Input data, Output Indicator"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nInstructions, Context, Input data, Output Indicator\n\nThe following are the constituents of a good prompting technique: • Instructions – a task for the model to do (description, how the model should perform) • Context – external information to guide the model • Input data – the input for which you want a response • Output Indicator – the output type or format\n\n via - https://aws.amazon.com/what-is/prompt-engineering/\n\nIncorrect options:\n\nInstructions, Parameters, Input data, Output Indicator\n\nHyperparameters, Context, Input data, Output Indicator\n\nInstructions, Hyperparameters, Input data, Output Indicator\n\nHyperparameters are values that can be adjusted for model customization to control the training process and, consequently, the output custom model. In other words, hyperparameters are external configurations set before the training process begins. They control the training process and the structure of the model but are not adjusted by the training algorithm itself. Examples include the learning rate, the number of layers in a neural network, etc.\n\nModel parameters are values that define a model and its behavior in interpreting input and generating responses. Model parameters are controlled and updated by providers. You can also update model parameters to create a new model through the process of model customization. In other words, Model parameters are the internal variables of the model that are learned and adjusted during the training process. These parameters directly influence the output of the model for a given input. Examples include the weights and biases in a neural network.\n\nHyperparameters and parameters are not part of the prompting technique, so these three options are incorrect.\n\nReference:\n\nhttps://aws.amazon.com/what-is/prompt-engineering/"
  },
  {
    "num": 63,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A credit union is fine-tuning an Amazon Bedrock large language model (LLM) to answer account questions. It wants to reduce the risk that the model learns private customer identifiers.\n\nWhich data preparation action should the credit union take before fine-tuning?",
    "o": [
      "Remove personally identifiable information from the fine-tuning dataset",
      "Upload the same unmodified records to additional AWS Regions",
      "Configure Amazon Bedrock Guardrails for the deployed assistant",
      "Encrypt the customer records in Amazon S3 with AWS KMS keys before training"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nRemove personally identifiable information from the fine-tuning dataset\n\nLLMs can memorize parts of their training data and reproduce them in responses. If the fine-tuning dataset contains customer identifiers, such as account numbers, names, and social security numbers, the model could reveal them to other users.\n\nRemoving or masking personally identifiable information (PII) before fine-tuning addresses this risk at the source, because the model cannot learn identifiers that are not in the data. The credit union can use tools such as Amazon Comprehend PII detection or Amazon Macie to find PII, then redact it or replace it with placeholders while keeping the question-and-answer patterns that the model needs to learn. This is a data minimization practice.\n\nIncorrect options:\n\nEncrypt the customer records in Amazon S3 with AWS KMS keys before training - Encrypting the records in Amazon S3 with AWS KMS keys protects them while they are stored, which is an important security control. However, the data is decrypted when it is used for training, so the model still sees and can learn the customer identifiers. Encryption at rest does not reduce what the model learns.\n\nUpload the same unmodified records to additional AWS Regions - Uploading the same unmodified records to additional AWS Regions copies the identifiers to more locations, which increases the exposure of sensitive data and may violate data residency requirements. It does not remove anything from the training data, so it does nothing to reduce the risk that the model learns customer identifiers. It increases exposure.\n\nConfigure Amazon Bedrock Guardrails for the deployed assistant - Amazon Bedrock Guardrails can mask PII in the deployed assistant's responses, which is a useful second layer of defense. However, it acts after training and does not stop the model from learning identifiers during fine-tuning. The question asks for a data preparation action before fine-tuning, which is removing the PII. Guardrails acts after training.\n\nReferences:\n\nhttps://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html\n\nhttps://aws.amazon.com/blogs/machine-learning/protect-sensitive-data-in-rag-applications-with-amazon-bedrock/"
  },
  {
    "num": 64,
    "domain": "Applications of Foundation Models",
    "q": "A digital image library wants customers to search and filter pictures by using natural-language descriptions. The library needs a vector database that supports similarity searches and nearest-neighbor queries over image representations.\n\nWhich AWS service best meets these requirements?",
    "o": [
      "Amazon Personalize",
      "Amazon Comprehend",
      "Amazon Textract",
      "Amazon OpenSearch Service"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nAmazon OpenSearch Service\n\nAmazon OpenSearch Service supports vector databases through its k-nearest neighbor (k-NN) capability. The image library can generate embeddings of its pictures with a multimodal embedding model, such as Amazon Titan Multimodal Embeddings or Amazon Nova Multimodal Embeddings, and store them in an OpenSearch vector index.\n\nWhen a customer types a natural-language description, the text is converted into an embedding in the same vector space, and OpenSearch runs a nearest-neighbor query to find the most similar images. OpenSearch can also combine vector search with filters, such as image category or date, which supports the requirement to both search and filter pictures.\n\nIncorrect options:\n\nAmazon Personalize - Amazon Personalize generates personalized recommendations based on user interaction data. It could suggest images that a customer might like, but it is not a vector database and does not run similarity searches over image embeddings in response to natural-language descriptions. It does not meet the library's search requirement. It is a recommendation service.\n\nAmazon Comprehend - Amazon Comprehend extracts entities, key phrases, and sentiment from text. It analyzes text but does not store image representations or perform nearest-neighbor searches. Comprehend cannot provide the vector database that the image library needs to search pictures by natural-language descriptions. It analyzes text rather than images, and it does not store or search vector embeddings.\n\nAmazon Textract - Amazon Textract extracts text, forms, and tables from scanned documents and images. It could read text that appears in some images, but it does not create image embeddings or support similarity searches. Textract is not a vector database and does not meet the requirement for nearest-neighbor queries. It extracts text from documents only.\n\nReferences:\n\nhttps://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html\n\nhttps://aws.amazon.com/blogs/aws/introducing-the-next-generation-of-amazon-opensearch-serverless-for-building-your-agentic-ai-applications/"
  },
  {
    "num": 65,
    "domain": "",
    "q": "A financial services company wants to use machine learning to automate credit scoring and fraud detection. The leadership team is new to the technology, and as an AI Practitioner, you are asked to explain the central idea behind machine learning.\n\nWhat do you tell the leadership team?",
    "o": [
      "Machine learning involves training algorithms on large datasets to identify patterns and make predictions or decisions based on new data",
      "Machine learning is primarily based on hardware configurations and does not rely on software algorithms or data analysis",
      "Machine learning works by using predefined rules to generate outcomes without the need for data input",
      "Machine learning only functions effectively when data is manually labeled and categorized by humans"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nMachine learning involves training algorithms on large datasets to identify patterns and make predictions or decisions based on new data\n\nMachine learning works by training algorithms on large datasets, allowing them to identify patterns within the data. Once trained, these algorithms can make predictions or decisions when presented with new data, improving their performance over time as they are exposed to more data.\n\nThe central idea behind machine learning is an existing mathematical relationship between any input and output data combination. The machine learning model does not know this relationship in advance but can guess if sufficient examples of input-output data sets are given. This means every machine learning algorithm is built around a modifiable math function. The underlying principle can be understood like this:\n\nWe ‘train’ the algorithm by giving it the following input/output (i,o) combinations – (2,10), (5,19), and (9,31) The algorithm computes the relationship between input and output to be: o=3*i+4 We then give it input 7 and ask it to predict the output. It can automatically determine the output as 25.\n\nWhile this is a basic understanding, machine learning focuses on the principle that computer systems can mathematically link all complex data points as long as they have sufficient data and computing power to process. Therefore, the accuracy of the output is directly co-relational to the magnitude of the input given. Machine learning phases are given below.\n\n via - https://aws.amazon.com/what-is/machine-learning/\n\nIncorrect options:\n\nMachine learning works by using predefined rules to generate outcomes without the need for data input - Machine learning does not rely on predefined rules alone; it uses data to learn and make predictions or decisions.\n\nMachine learning is primarily based on hardware configurations and does not rely on software algorithms or data analysis - Machine learning is fundamentally based on software algorithms and data analysis rather than solely on hardware configurations.\n\nMachine learning only functions effectively when data is manually labeled and categorized by humans - While labeled data can improve the performance of supervised learning models, machine learning can also function with unlabeled data through unsupervised learning methods.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/machine-learning/"
  }
]);
