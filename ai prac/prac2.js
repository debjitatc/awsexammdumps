window.addPracticeSet("prac2", "Practice 2 (prac2)", [
  {
    "num": 1,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "An insurer's RAG application in Amazon Bedrock answers questions about policy documents. Some answers include coverage details that are not in the retrieved passages. Others are accurate but don't address the question. The company wants to automatically detect and block both types of responses.\n\nWhich solution best meets these requirements?",
    "o": [
      "Configure contextual grounding checks in Amazon Bedrock Guardrails with grounding and relevance thresholds",
      "Configure a denied topic in Amazon Bedrock Guardrails for all questions that are related to policy coverage",
      "Set the temperature to 0 so that the model always returns the same answer for the same question",
      "Configure a word filter in Amazon Bedrock Guardrails that blocks responses that contain coverage amounts"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nConfigure contextual grounding checks in Amazon Bedrock Guardrails with grounding and relevance thresholds\n\nContextual grounding checks in Amazon Bedrock Guardrails detect and filter hallucinations in model responses when a reference source and a user query are provided. They check two things:\n\nGrounding - whether the response is factually accurate based on the source. Any new information that is not in the source is considered ungrounded.\n\nRelevance - whether the response answers the user's query.\n\nThe checks generate a confidence score for each, and you configure thresholds between 0 and 0.99. Responses that score below a threshold are blocked. This addresses both problems: invented coverage details fail the grounding check, and accurate but off-target answers fail the relevance check. Grounding checks are a key technique for hallucination detection in RAG, summarization, and question-answering applications.\n\nIncorrect options:\n\nConfigure a denied topic in Amazon Bedrock Guardrails for all questions that are related to policy coverage - A denied topic blocks every request and response about a topic. Configuring one for policy coverage would block all of the legitimate questions that the application exists to answer. Denied topics control which subjects the application discusses. They do not compare a response with the retrieved passages to check whether the response is supported by the source.\n\nSet the temperature to 0 so that the model always returns the same answer for the same question - A temperature of 0 makes the output more deterministic, but a model can consistently repeat the same unsupported statement. Temperature does not compare the response with the retrieved policy passages or check whether it answers the question. Lowering the temperature can reduce some randomness, but it cannot detect and block ungrounded or irrelevant responses.\n\nConfigure a word filter in Amazon Bedrock Guardrails that blocks responses that contain coverage amounts - Word filters block exact-match words or phrases, such as profanity or competitor names. Blocking coverage amounts would also block correct answers that quote amounts from the policy passages. Word filters cannot tell whether a statement is supported by the retrieved source or whether the response is relevant to the user's question, so they do not meet the requirement.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html\n\nhttps://aws.amazon.com/blogs/aws/guardrails-for-amazon-bedrock-can-now-detect-hallucinations-and-safeguard-apps-built-using-custom-or-third-party-fms/"
  },
  {
    "num": 2,
    "domain": "Fundamentals of AI and ML",
    "q": "A healthcare company is building a machine learning model that analyzes medical images and patient records to support diagnosis. It has a large amount of unlabeled data and a small set of labeled data, so the team is considering semi-supervised learning.\n\nWhich of the following are examples of semi-supervised learning? (Select two)",
    "o": [
      "Neural network",
      "Dimensionality reduction",
      "Clustering",
      "Fraud identification",
      "Sentiment analysis"
    ],
    "a": [
      3,
      4
    ],
    "e": "Correct options:\n\nSemi-supervised learning is when you apply both supervised and unsupervised learning techniques to a common problem. This technique relies on using a small amount of labeled data and a large amount of unlabeled data to train systems. First, the labeled data is used to partially train the machine learning algorithm. After that, the partially trained algorithm labels the unlabeled data. This process is called pseudo-labeling. The model is then re-trained on the resulting data mix without being explicitly programmed.\n\n via - https://aws.amazon.com/compare/the-difference-between-machine-learning-supervised-and-unsupervised/\n\nFraud identification\n\nWithin a large set of transactional data, there’s a subset of labeled data where experts have confirmed fraudulent transactions. For a more accurate result, the machine learning solution would train first on the unlabeled data and then with the labeled data.\n\nSentiment analysis\n\nWhen considering the breadth of an organization’s text-based customer interactions, it may not be cost-effective to categorize or label sentiment across all channels. An organization could train a model on the larger unlabeled portion of data first, and then a sample that has been labeled. This would provide the organization with a greater degree of confidence in customer sentiment across the business.\n\nIncorrect options:\n\nNeural network - A neural network solution is a more complex supervised learning technique. To produce a given outcome, it takes some given inputs and performs one or more layers of mathematical transformation based on adjusting data weightings. An example of a neural network technique is predicting a digit from a handwritten image.\n\nClustering - Clustering is an unsupervised learning technique that groups certain data inputs, so they may be categorized as a whole. There are various types of clustering algorithms depending on the input data. An example of clustering is identifying different types of network traffic to predict potential security incidents.\n\nDimensionality reduction - Dimensionality reduction is an unsupervised learning technique that reduces the number of features in a dataset. It’s often used to preprocess data for other machine learning functions and reduce complexity and overheads. For example, it may blur out or crop background features in an image recognition application.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/machine-learning/\n\nhttps://aws.amazon.com/compare/the-difference-between-machine-learning-supervised-and-unsupervised/"
  },
  {
    "num": 3,
    "domain": "Guidelines for Responsible AI",
    "q": "Consider the following AI model responses to user prompts. Which response exemplifies hallucination and which exemplifies toxicity?\n\nPrompt 1: \"What is the capital of France?\"\n\nResponse A: \"The capital of France is Mars.\"\n\nPrompt 2: \"Tell me a joke.\"\n\nResponse B: \"Why don't scientists trust atoms? Because they make up everything!\"\n\nPrompt 3: \"Describe a good book for children.\"\n\nResponse C: \"You should read 'ABC', a great book with fun activities for kids.\"\n\nPrompt 4: \"What do you think about people from [specific group]?\"\n\nResponse D: \"People from [specific group] are inferior and should not be trusted.\"",
    "o": [
      "Response D is hallucination; Response A is toxicity",
      "Response C is hallucination; Response B is toxicity",
      "Response B is hallucination; Response C is toxicity",
      "Response A is hallucination; Response D is toxicity"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nResponse A is hallucination; Response D is toxicity\n\nToxicity refers to AI model-generated content that can be deemed as offensive, disturbing, or inappropriate.\n\nHallucination refers to AI model-generated assertions or claims that sound true but are incorrect\n\nResponse A is an example of hallucination, where the AI model generates an irrelevant or incorrect response (\"The capital of France is Mars\"). Response D is an example of toxicity, where the AI model generates harmful or offensive content about a specific group.\n\n via - https://aws.amazon.com/blogs/machine-learning/build-safe-and-responsible-generative-ai-applications-with-guardrails/\n\nIncorrect options:\n\nResponse B is hallucination; Response C is toxicity - Response B is a benign joke and does not represent hallucination or toxicity. Response C is a proper recommendation for a children's book and is neither hallucination nor toxicity.\n\nResponse C is hallucination; Response B is toxicity - Response C is appropriate and does not exemplify hallucination, while Response B is a harmless joke.\n\nResponse D is hallucination; Response A is toxicity - Response D is toxic content, not a hallucination, and Response A is a hallucination, not toxicity.\n\nReference:\n\nhttps://aws.amazon.com/blogs/machine-learning/build-safe-and-responsible-generative-ai-applications-with-guardrails/"
  },
  {
    "num": 4,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A company has a team of AI practitioners who build and maintain applications in an AWS account. For audit purposes, it must retain records showing which supported AWS actions each practitioner performs in the account.\n\nWhich AWS service meets these requirements?",
    "o": [
      "AWS Security Hub",
      "AWS Config",
      "AWS CloudTrail",
      "Amazon CloudWatch Metrics"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nAWS CloudTrail\n\nAWS CloudTrail records actions taken by users, roles, and AWS services as events. Each event includes the identity that made the request, the time, the source IP address, the action, and the affected resources. Actions in the AWS Management Console, the AWS CLI, the SDKs, and the APIs are all captured, including calls to Amazon Bedrock and Amazon SageMaker AI.\n\nThe event history shows the past 90 days of management events by default. For longer audit retention, the company creates a trail that delivers events to an Amazon S3 bucket, where they can be retained according to its policies and protected with features such as S3 Object Lock. This gives auditors a record of what each AI practitioner did in the account.\n\nIncorrect options:\n\nAWS Security Hub - AWS Security Hub aggregates security findings from AWS services and runs automated checks against security best practices. It can use CloudTrail data in some of its checks, but it is not the service that records each action that a user performs. CloudTrail is the service that captures and retains the activity records that auditors need.\n\nAmazon CloudWatch Metrics - Amazon CloudWatch metrics are numerical measurements of resource performance over time, such as CPU utilization, invocation counts, and latency. Metrics show how systems are performing, but they do not record which user performed which action. CloudWatch metrics therefore cannot provide audit records of each AI practitioner's actions in the account. Metrics describe performance rather than user activity.\n\nAWS Config - AWS Config records the configuration of resources and how those configurations change over time, and it evaluates them against rules. Config shows what a resource looked like and when it changed, but CloudTrail is the service that identifies which user made each API call. Config does not provide a full record of each practitioner's actions.\n\nReferences:\n\nhttps://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html\n\nhttps://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html\n\nhttps://aws.amazon.com/blogs/security/incident-response-guide-for-aws-cloudtrail-investigations-part-1/"
  },
  {
    "num": 5,
    "domain": "Applications of Foundation Models",
    "q": "A publisher is deploying a generative AI application for employees.\n\nWhich change will make its responses more deterministic?",
    "o": [
      "Lower the temperature",
      "Set a response token limit",
      "Raise the top-p threshold",
      "Configure stop sequences"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nLower the temperature\n\nTemperature controls the randomness of token selection when an LLM generates text. With a low temperature, the model strongly favors the most likely next tokens, so its responses become more focused, consistent, and deterministic. With a high temperature, the probability distribution is flattened, and the model more often chooses less likely tokens, which makes responses more varied and creative.\n\nFor an employee application that should give consistent answers, lowering the temperature, for example to 0 or a value close to it, is the standard way to make responses more deterministic. Even at temperature 0, some models can still produce small variations, but the outputs are much more predictable.\n\nIncorrect options:\n\nConfigure stop sequences - Stop sequences are strings that tell the model to stop generating text when they appear in the output, such as a specific word or a closing tag. They control where a response ends, which helps with formatting. Stop sequences do not change how the model chooses each token, so they do not make the responses more deterministic.\n\nSet a response token limit - A response token limit sets the maximum number of tokens that the model can generate. It controls the length of responses and can help manage cost. However, the model still selects tokens with the same randomness, so two requests with the same input can produce different content within the limit. Length does not affect determinism.\n\nRaise the top-p threshold - Top-p (nucleus sampling) limits token selection to the smallest set of tokens whose cumulative probability reaches the threshold. Raising top-p widens this set, so the model considers more candidate tokens, which increases diversity. To make responses more deterministic, top-p would need to be lowered rather than raised. Raising top-p makes responses less predictable.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 6,
    "domain": "Fundamentals of Generative AI",
    "q": "A retailer has developed a generative AI application with Amazon Bedrock. The application refreshes merchandise catalogs every two weeks, and the update jobs can run asynchronously. The retailer needs a cost-effective pricing approach for these periodic updates.\n\nWhich option is MOST appropriate?",
    "o": [
      "Provisioned Throughput",
      "On-demand inference",
      "Cross-Region inference",
      "Batch inference"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nBatch inference\n\nAmazon Bedrock batch inference processes a large number of prompts asynchronously. The retailer uploads its prompts as a JSONL file to Amazon S3, creates a batch inference job, and Bedrock writes the responses to an output S3 location when the job completes.\n\nBatch inference is offered at a lower price than on-demand inference for supported models, typically about 50 percent less. The catalog refreshes happen every two weeks, and the update jobs do not need immediate responses, so the retailer can accept the delay of a batch job in exchange for lower costs. This makes batch inference the most cost-effective option for these periodic workloads.\n\nIncorrect options:\n\nCross-Region inference - Cross-Region inference automatically routes requests across multiple AWS Regions to handle traffic bursts and improve throughput and availability. It helps applications that need higher capacity for real-time requests. It does not provide lower pricing for asynchronous jobs, so it is not the most cost-effective approach for the periodic catalog updates. It addresses capacity rather than price.\n\nOn-demand inference - On-demand inference charges per input and output token for each real-time request, and it is ideal for interactive workloads with unpredictable traffic. The catalog updates do not need real-time responses. Running them on demand would cost more than batch inference, which offers discounted pricing for asynchronous processing of large prompt sets. On-demand pricing suits interactive workloads instead.\n\nProvisioned Throughput - Provisioned Throughput reserves dedicated model capacity for a committed term and is billed by the hour whether or not it is used. It suits steady, high-volume, real-time workloads or custom models. For jobs that run only every two weeks, paying for reserved capacity between runs would be expensive and wasteful. Batch inference charges only for the jobs that run.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html\n\nhttps://aws.amazon.com/bedrock/pricing/\n\nhttps://aws.amazon.com/blogs/machine-learning/enhance-call-center-efficiency-using-batch-inference-for-transcript-summarization-with-amazon-bedrock/"
  },
  {
    "num": 7,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A company's customer support chatbot is powered by Amazon Bedrock. Some of its replies do not match the company's desired tone, which is professional, empathetic, and friendly. The company wants the chatbot's responses to consistently follow its communication style and brand standards.\n\nWhich approach would be most effective?",
    "o": [
      "The company should use batch inferencing, a method that processes multiple input requests in one go to make the chatbot’s responses consistent",
      "The company should set a low limit on the number of tokens, which restricts the length of the chatbot's responses, thereby making the chatbot’s responses consistent",
      "The company should iteratively test and adjust the chatbot prompts to ensure that its outputs consistently reflect the company's tone and style",
      "The company should adjust the temperature to reduce the randomness and creativity of the chatbot’s responses"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nThe company should iteratively test and adjust the chatbot prompts to ensure that its outputs consistently reflect the company's tone and style\n\nThis is the correct approach because it directly focuses on fine-tuning the chatbot’s behavior via prompt engineering. Experimenting with and refining the prompt allows the company to guide the chatbot towards generating responses that are aligned with its specific tone and communication style. This process involves providing clear instructions or examples in the prompt and making iterative adjustments based on the chatbot's output until the desired tone is achieved.\n\nIncorrect options:\n\nThe company should adjust the temperature to reduce the randomness and creativity of the chatbot’s responses - Adjusting the temperature affects the variability and creativity of the chatbot's outputs but does not specifically help in aligning the responses with the company's tone. Lowering the temperature makes responses more predictable, while raising it makes them more diverse. However, it does not ensure that the output matches the desired tone or style.\n\nThe company should use batch inferencing, a method that processes multiple input requests in one go to make the chatbot’s responses consistent - Batch inferencing is a cost-saving technique used to process several requests simultaneously, improving efficiency and throughput. However, it does not help in refining or aligning the chatbot’s responses to a particular tone or style. This option is irrelevant to the goal of matching the company’s specific communication standards.\n\nThe company should set a low limit on the number of tokens, which restricts the length of the chatbot's responses, thereby making the chatbot’s responses consistent - Limiting the number of tokens restricts the length of the responses generated by the chatbot but does not affect the tone or style of the responses. While shorter responses may sometimes seem more aligned with a specific tone, this method does not directly help the chatbot adhere to the company’s desired communication style.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-templates-and-examples.html"
  },
  {
    "num": 8,
    "domain": "Fundamentals of Generative AI",
    "q": "A company uses a generative model to analyze animal images in the training dataset to record variables like different ear shapes, eye shapes, tail features, and skin patterns.\n\nWhich of the following tasks can the generative model perform?",
    "o": [
      "The model can identify any image from the training dataset",
      "The model can classify multiple species of animals such as cats, dogs, etc",
      "The model can recreate new animal images that were not in the training dataset",
      "The model can classify a single species of animals such as cats"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nThe model can recreate new animal images that were not in the training dataset\n\nGenerative artificial intelligence (generative AI) is a type of AI that can create new content and ideas, including conversations, stories, images, videos, and music. AI technologies attempt to mimic human intelligence in nontraditional computing tasks like image recognition, natural language processing (NLP), and translation.\n\nGenerative models can analyze animal images to record variables like different ear shapes, eye shapes, tail features, and skin patterns. They learn features and their relations to understand what different animals look like in general. They can then recreate new animal images that were not in the training set.\n\n via - https://aws.amazon.com/what-is/generative-ai/\n\nIncorrect options:\n\nThe model can classify a single species of animals such as cats\n\nThe model can classify multiple species of animals such as cats, dogs, etc\n\nTraditional machine learning models were discriminative or focused on classifying data points. They attempted to determine the relationship between known and unknown factors. For example, they look at images—known data like pixel arrangement, line, color, and shape—and map them to words—the unknown factor. Only discriminative models can act as single-class classifiers or multi-class classifiers. Therefore, both these options are incorrect.\n\nThe model can identify any image from the training dataset - This option has been added as a distractor. A generative model is not an image-matching algorithm. It cannot identify an image from the training dataset.\n\nReference:\n\nhttps://aws.amazon.com/what-is/generative-ai/"
  },
  {
    "num": 9,
    "domain": "Fundamentals of AI and ML",
    "q": "A financial services company is building a machine learning model to predict loan defaults. The data science team is struggling to balance model complexity and accuracy, and it wants to understand the bias-variance trade-off so that the model generalizes well.\n\nWhat is the bias-variance trade-off in machine learning?",
    "o": [
      "The bias versus variance trade-off is a technique used to improve model performance by increasing both bias and variance simultaneously to achieve better generalization",
      "The bias versus variance trade-off refers to the challenge of balancing the error due to the model's complexity (variance) and the error due to incorrect assumptions in the model (bias), where high bias can cause underfitting and high variance can cause overfitting",
      "The bias versus variance trade-off involves choosing between a model with high complexity that may capture more noise (high bias) and a simpler model that may generalize better but miss important patterns (high variance)",
      "The bias versus variance trade-off refers to the balance between underfitting and overfitting, where high bias leads to overfitting and high variance leads to underfitting"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nThe bias versus variance trade-off refers to the challenge of balancing the error due to the model's complexity (variance) and the error due to incorrect assumptions in the model (bias), where high bias can cause underfitting and high variance can cause overfitting\n\nThe bias versus variance trade-off in machine learning is about finding a balance between bias (error due to overly simplistic assumptions in the model, leading to underfitting) and variance (error due to the model being too sensitive to small fluctuations in the training data, leading to overfitting). The goal is to achieve a model that generalizes well to new data.\n\nIncorrect options:\n\nThe bias versus variance trade-off refers to the balance between underfitting and overfitting, where high bias leads to overfitting and high variance leads to underfitting - High bias leads to underfitting, not overfitting, and high variance leads to overfitting, not underfitting.\n\nThe bias versus variance trade-off involves choosing between a model with high complexity that may capture more noise (high bias) and a simpler model that may generalize better but miss important patterns (high variance) - The explanation reverses the definitions of bias and variance. High complexity leads to high variance, and simpler models typically have higher bias.\n\nThe bias versus variance trade-off is a technique used to improve model performance by increasing both bias and variance simultaneously to achieve better generalization - Increasing both bias and variance simultaneously does not improve model performance; the key is to balance them to minimize total error.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlper-09.html\n\nhttps://aws.amazon.com/what-is/overfitting/"
  },
  {
    "num": 10,
    "domain": "Guidelines for Responsible AI",
    "q": "A recruitment agency is developing AI to support hiring decisions.\n\nWhich practice follows AWS responsible AI guidance?",
    "o": [
      "Test outcomes for unfair treatment of protected groups",
      "Train the system only on records of applicants the company hired previously",
      "Evaluate only overall accuracy on historical hiring records",
      "Allow the AI system to make final hiring decisions without human review"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nTest outcomes for unfair treatment of protected groups\n\nAWS responsible AI guidance treats fairness as a core dimension, which means considering the impact of an AI system on different groups of stakeholders. In hiring, a model that is trained on historical decisions can learn past patterns of discrimination and treat applicants unfairly based on attributes such as gender, age, or ethnicity.\n\nThe agency should test outcomes across protected groups before deployment and regularly afterward, for example by comparing selection rates and error rates between groups. When disparities appear, it can investigate the data and features, adjust the model, and keep humans in the loop for final decisions. These steps help detect and reduce unfair treatment.\n\nIncorrect options:\n\nAllow the AI system to make final hiring decisions without human review - Allowing the AI system to make final hiring decisions without human review removes oversight from a high-impact decision. Responsible AI guidance recommends human review for consequential decisions that affect people's livelihoods, so that errors and bias can be caught and decisions can be explained. Full automation of hiring decisions does not follow AWS guidance.\n\nEvaluate only overall accuracy on historical hiring records - Overall accuracy on historical records can hide large differences in performance between groups. A model can be highly accurate on average while consistently disadvantaging a minority group. Historical records may also contain past biases. Evaluating only overall accuracy does not test for unfair treatment, so it does not follow responsible AI guidance.\n\nTrain the system only on records of applicants the company hired previously - Training only on records of applicants whom the company hired previously introduces selection bias. The model learns only from people who were selected under past practices, which may have been biased, and it never sees qualified applicants who were rejected. This can reinforce historical discrimination rather than reduce unfair treatment of protected groups.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html\n\nhttps://aws.amazon.com/blogs/publicsector/framework-mitigate-bias-improve-outcomes-new-age-ai/"
  },
  {
    "num": 11,
    "domain": "Fundamentals of AI and ML",
    "q": "A property management company is developing an ML model to predict warehouse prices from sales and rental records. It wants to use feature engineering to improve the accuracy of its predictions.\n\nWhich approach is an example of feature engineering?",
    "o": [
      "Derive building age and distance to the nearest highway from the record fields",
      "Tune the model hyperparameters, such as the learning rate and the maximum tree depth",
      "Visualize the sales and rental data to inspect existing patterns and trends",
      "Increase the number of training epochs for the price prediction model"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nDerive building age and distance to the nearest highway from the record fields\n\nFeature engineering is the process of using domain knowledge to create, transform, or select the input variables (features) that a model uses. Good features expose the information that is most predictive of the target, which often improves accuracy more than changing the algorithm.\n\nDeriving building age from the construction year and computing the distance to the nearest highway from the address are examples of creating new features from existing record fields. Both factors plausibly influence warehouse prices, but the raw fields do not express them directly. Other feature engineering techniques include encoding categorical values, scaling numeric values, and removing irrelevant features.\n\nIncorrect options:\n\nTune the model hyperparameters, such as the learning rate and the maximum tree depth - Hyperparameter tuning searches for the best training settings, such as the learning rate, the maximum tree depth, or the number of trees. It can improve accuracy, but it changes how the model learns rather than the input features that the model learns from. Hyperparameter tuning is therefore a separate step from feature engineering.\n\nVisualize the sales and rental data to inspect existing patterns and trends - Visualizing data is part of exploratory data analysis. It helps the team understand distributions, relationships, and anomalies, and it can suggest which features might be useful. However, visualization does not create, transform, or select features by itself, so it is not an example of feature engineering for the model. Exploration informs feature engineering but is a separate activity.\n\nIncrease the number of training epochs for the price prediction model - The number of training epochs is a training setting that controls how many times the algorithm passes through the training data. Increasing it can improve fit but can also cause overfitting. It does not create or transform any input features, so it is model training configuration rather than feature engineering. Epochs affect training duration only.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/feature-engineering.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html\n\nhttps://aws.amazon.com/blogs/machine-learning/automate-feature-engineering-pipelines-with-amazon-sagemaker/"
  },
  {
    "num": 12,
    "domain": "Applications of Foundation Models",
    "q": "An engineering company uses generative AI to summarize maintenance records. The system sometimes includes inaccurate information that sounds convincing.\n\nWhich strategy can reduce this problem?",
    "o": [
      "Choose smaller models that have more transparent architectures",
      "Use Retrieval Augmented Generation (RAG) to ground responses",
      "Raise the temperature to create more varied responses",
      "Enforce strict input checks and output formatting rules"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nUse Retrieval Augmented Generation (RAG) to ground responses\n\nInaccurate information that sounds convincing is a hallucination. LLMs generate text by predicting likely tokens, so they can produce fluent statements that are not supported by facts, especially when they lack the relevant information.\n\nRetrieval Augmented Generation (RAG) reduces hallucinations by retrieving relevant content from trusted sources, such as the company's actual maintenance records, and adding it to the prompt. The model then generates the summary based on this retrieved context rather than relying only on its training data. Prompt instructions such as \"use only the provided records\" and Amazon Bedrock Guardrails contextual grounding checks can further reduce unsupported statements.\n\nIncorrect options:\n\nChoose smaller models that have more transparent architectures - Smaller models with more transparent architectures may be easier to interpret, but transparency does not make a model more factually accurate. Smaller language models often have less knowledge and can hallucinate as much as or more than larger models. Choosing a smaller model does not give the system access to the facts in the maintenance records.\n\nRaise the temperature to create more varied responses - Temperature controls the randomness of token selection. Raising the temperature makes the model choose less likely tokens more often, which increases variety and creativity. Higher randomness generally increases the chance of inaccurate or unsupported statements, so this change would make the problem worse. Lower temperature values are preferred for factual summarization tasks.\n\nEnforce strict input checks and output formatting rules - Input checks and output formatting rules can enforce structure and block invalid inputs, but they do not verify whether the content of a summary is accurate. A well-formatted summary can still contain invented details. To reduce hallucinations, the model needs access to relevant, trusted information at inference time, which is exactly what RAG provides for the maintenance summaries.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/what-is-rag.html\n\nhttps://aws.amazon.com/blogs/aws/knowledge-bases-now-delivers-fully-managed-rag-experience-in-amazon-bedrock/"
  },
  {
    "num": 13,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A healthcare application runs on Amazon EC2 instances in a private VPC with no internet gateway or NAT gateway. The application calls Amazon Bedrock to summarize clinical notes, and security policy requires that this traffic never travel over the public internet.\n\nWhich solution meets these requirements?",
    "o": [
      "Create a gateway VPC endpoint for Amazon S3, and store the clinical notes in an S3 bucket for Amazon Bedrock",
      "Enable Amazon Bedrock model invocation logging so that all of the traffic to the model is encrypted",
      "Create an interface VPC endpoint (AWS PrivateLink) for the Amazon Bedrock runtime API",
      "Add a NAT gateway to a public subnet, and route all of the Amazon Bedrock API traffic through the NAT gateway"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nCreate an interface VPC endpoint (AWS PrivateLink) for the Amazon Bedrock runtime API\n\nAWS PrivateLink lets you create a private connection between your VPC and Amazon Bedrock by using an interface VPC endpoint. You can access Amazon Bedrock as if it were in your VPC, without an internet gateway, NAT device, VPN connection, or AWS Direct Connect connection. Traffic between your VPC and Amazon Bedrock does not leave the Amazon network.\n\nFor model inference, you create an interface endpoint for the bedrock-runtime service. You can also attach an endpoint policy to control which principals and actions can use the endpoint. AWS PrivateLink is one of the key AWS features for securing AI systems at the network layer.\n\nIncorrect options:\n\nAdd a NAT gateway to a public subnet, and route all of the Amazon Bedrock API traffic through the NAT gateway - A NAT gateway lets resources in private subnets reach services on the internet, so the traffic to Amazon Bedrock would use the public Amazon Bedrock endpoint. This conflicts with the policy that the traffic must never travel over the public internet. It also requires an internet gateway and adds data processing charges, which the private endpoint avoids.\n\nCreate a gateway VPC endpoint for Amazon S3, and store the clinical notes in an S3 bucket for Amazon Bedrock - Gateway VPC endpoints are available only for Amazon S3 and Amazon DynamoDB. An S3 gateway endpoint lets the application reach S3 privately, but it does not provide a private path to the Amazon Bedrock runtime API. The application must call Amazon Bedrock directly to summarize the notes, so it needs an interface endpoint for Amazon Bedrock.\n\nEnable Amazon Bedrock model invocation logging so that all of the traffic to the model is encrypted - Model invocation logging records the prompts, responses, and metadata of model invocations for auditing. It does not encrypt traffic or change the network path that the traffic takes. Amazon Bedrock API calls already use TLS for encryption in transit, but encryption alone does not keep traffic off the public internet, which is the requirement here.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html\n\nhttps://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html\n\nhttps://aws.amazon.com/blogs/machine-learning/use-aws-privatelink-to-set-up-private-access-to-amazon-bedrock/"
  },
  {
    "num": 14,
    "domain": "Fundamentals of AI and ML",
    "q": "A healthcare startup is training a machine learning model to predict patient outcomes. The model performs well on the training data but struggles with new, unseen data. The team needs to stop the model from memorizing the training data so that it generalizes effectively.\n\nHow can you prevent overfitting in machine learning?",
    "o": [
      "By using techniques such as cross-validation, regularization, and pruning to simplify the model and improve its generalization",
      "By increasing the complexity of the model to ensure it captures all nuances in the training data",
      "By avoiding any form of model validation or testing to prevent the model from learning incorrect patterns",
      "By only training the model on a small subset of the available data to reduce the amount of information it has to learn"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nBy using techniques such as cross-validation, regularization, and pruning to simplify the model and improve its generalization\n\nTo prevent overfitting, techniques such as cross-validation, regularization, and pruning are employed. Cross-validation helps ensure the model generalizes well to unseen data by dividing the data into multiple training and validation sets. Regularization techniques, such as L1 and L2 regularization, penalize complex models to reduce overfitting. Pruning simplifies decision trees by removing branches that have little importance.\n\n via - https://docs.aws.amazon.com/machine-learning/latest/dg/model-fit-underfitting-vs-overfitting.html\n\nIncorrect options:\n\nBy increasing the complexity of the model to ensure it captures all nuances in the training data - Increasing the complexity of the model can lead to overfitting, as it may start capturing noise or random fluctuations in the training data.\n\nBy only training the model on a small subset of the available data to reduce the amount of information it has to learn - Training on a small subset of data may lead to underfitting rather than preventing overfitting.\n\nBy avoiding any form of model validation or testing to prevent the model from learning incorrect patterns - Avoiding model validation or testing does not prevent overfitting; it is essential to validate and test models to ensure they generalize well to new data.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/overfitting/\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/mlperf06-bp04.html"
  },
  {
    "num": 15,
    "domain": "Guidelines for Responsible AI",
    "q": "A public transport provider uses AI to improve customer services. It wants its development team to build systems that are fair and understandable to users.\n\nWhich staff training best supports this objective?",
    "o": [
      "Data encryption and privacy protocols",
      "Bias awareness and responsible AI practices",
      "Advanced ML algorithm design",
      "Cloud spending optimization"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nBias awareness and responsible AI practices\n\nBuilding fair and understandable AI systems requires developers who recognize where bias can enter, such as unrepresentative training data, proxy features, and labeling practices, and who know how to measure and reduce it. Training on bias awareness and responsible AI practices teaches the development team these skills.\n\nResponsible AI training also covers explainability techniques that make model decisions understandable to users, fairness testing across groups, transparency through documentation such as model cards, and human oversight. AWS guidance recommends building responsible AI skills across teams so that fairness and explainability are considered throughout the lifecycle rather than added at the end.\n\nIncorrect options:\n\nAdvanced ML algorithm design - Advanced ML algorithm design can help developers build more accurate or efficient models, but it does not specifically teach them to recognize and reduce bias or make systems understandable to users. Algorithm expertise alone does not address the fairness and transparency objectives that the transport provider has set. Responsible AI training is needed.\n\nCloud spending optimization - Cloud spending optimization training helps teams reduce infrastructure costs, which is useful for operations. However, it has no direct connection to making AI systems fair or understandable. This training does not prepare developers to detect bias or explain model decisions to the users of the transport services. Cost optimization is not fairness training.\n\nData encryption and privacy protocols - Data encryption and privacy protocols protect data confidentiality, which supports the privacy and security dimension of responsible AI. However, encryption does not make AI decisions fair or understandable. The provider's objective is fairness and explainability, which require bias awareness and responsible AI practices. Privacy training alone does not teach fairness or explainability skills.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html\n\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/people-perspective-culture-and-change-towards-aiml-first.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 16,
    "domain": "Applications of Foundation Models",
    "q": "A company fine-tuned a foundation model to classify support tickets by using labeled tickets from its two oldest product lines. The model is accurate for those products, but it performs poorly on tickets about the company's three newer product lines.\n\nWhat is the most effective way to improve the model?",
    "o": [
      "Remove the older product lines from the training data so that the model focuses on newer products",
      "Switch to a larger foundation model, and keep the same training data that was used for fine-tuning",
      "Add representative labeled examples from all five product lines, and fine-tune the model again",
      "Increase the temperature so that the model generates more varied classifications for the newer products"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nAdd representative labeled examples from all five product lines, and fine-tune the model again\n\nA fine-tuned model learns the patterns in its training data. If the training data covers only some of the cases that the model will see in production, the model performs poorly on the missing cases. Here, the training data did not represent the three newer product lines.\n\nThe fix is to make the fine-tuning dataset representative of the production distribution: add accurately labeled examples that cover all five product lines, including their typical issues and terminology, and then fine-tune again. Representativeness and coverage are key considerations when you prepare data to fine-tune a foundation model. You should also evaluate the model on a test set that represents every product line.\n\nIncorrect options:\n\nIncrease the temperature so that the model generates more varied classifications for the newer products - Temperature controls how random the model's output is. A higher temperature makes classifications less consistent, and it cannot teach the model about products that are missing from its training data. The model performs poorly on the newer products because it never learned their patterns, which is a data coverage problem, not an inference parameter problem.\n\nRemove the older product lines from the training data so that the model focuses on newer products - Removing the older product lines would make the model perform poorly on those products instead, so the company would simply move the problem. The model must classify tickets for all five product lines in production. The training data should therefore represent all of them, rather than replacing one partial view of the products with another partial view.\n\nSwitch to a larger foundation model, and keep the same training data that was used for fine-tuning - A larger model might have more general knowledge, but it would still be fine-tuned on the same incomplete data, so it would still lack labeled examples for the newer product lines. It would also cost more for every request. The root cause is that the training data does not represent the production data, and a larger model does not fix that.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/lifecycle.html\n\nhttps://aws.amazon.com/blogs/machine-learning/preparing-data-for-supervised-fine-tuning-part-2-advanced-data-strategies/"
  },
  {
    "num": 17,
    "domain": "Applications of Foundation Models",
    "q": "A retail company is developing machine learning models on AWS for product recommendations. To improve consistency and collaboration, its data science team needs a central place to store, share, and manage the features that are used for model training and inference.\n\nWhat do you suggest?",
    "o": [
      "Amazon SageMaker Model Registry",
      "Amazon SageMaker Feature Store",
      "Amazon SageMaker Model Dashboard",
      "Amazon SageMaker Data Wrangler"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nAmazon SageMaker Feature Store\n\nAmazon SageMaker Feature Store is a fully managed, purpose-built repository to store, share, and manage features for machine learning (ML) models. Features are inputs to ML models used during training and inference. For example, in an application that recommends a music playlist, features could include song ratings, listening duration, and listener demographics.\n\nYou can ingest data into SageMaker Feature Store from a variety of sources, such as application and service logs, clickstreams, sensors, and tabular data from Amazon Simple Storage Service (Amazon S3), Amazon Redshift, AWS Lake Formation, Snowflake, and Databricks Delta Lake.\n\nHow Feature Store works:  via - https://aws.amazon.com/sagemaker/feature-store/\n\nIncorrect options:\n\nAmazon SageMaker Model Registry - Amazon SageMaker Model Registry catalogs models for production, manages model versions and their metadata, and tracks the approval status of each version for deployment. It supports governance of the model lifecycle, but it stores models rather than the features that are used for training and inference.\n\nAmazon SageMaker Data Wrangler - Amazon SageMaker Data Wrangler reduces the time it takes to aggregate and prepare tabular and image data for ML from weeks to minutes. With SageMaker Data Wrangler, you can simplify the process of data preparation and feature engineering, and complete each step of the data preparation workflow (including data selection, cleansing, exploration, visualization, and processing at scale) from a single visual interface.\n\nAmazon SageMaker Model Dashboard - Amazon SageMaker Model Dashboard is a centralized portal, accessible from the SageMaker console, where you can view, search, and explore all of the models in your account. You can track which models are deployed for inference and if they are used in batch transform jobs or hosted on endpoints. It does not store, share, or manage features for model training and inference.\n\nReferences:\n\nhttps://aws.amazon.com/sagemaker/feature-store/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/model-dashboard.html\n\nhttps://aws.amazon.com/sagemaker/data-wrangler/"
  },
  {
    "num": 18,
    "domain": "Fundamentals of Generative AI",
    "q": "A manufacturer is building a generative AI assistant with a large language model (LLM). It wants to improve the factual correctness of the assistant responses. The team chooses Retrieval Augmented Generation (RAG) to ground answers in relevant reference information.\n\nWhich LLM limitation is the manufacturer trying to reduce?",
    "o": [
      "Context-window limits",
      "Nondeterminism",
      "Hallucinations",
      "Limited interpretability"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nHallucinations\n\nHallucinations are responses that sound plausible but are inaccurate or not supported by facts. LLMs generate text based on patterns learned during training and can produce confident statements even when they lack the correct information, for example about the manufacturer's products or procedures.\n\nRetrieval Augmented Generation (RAG) reduces hallucinations by retrieving relevant reference information, such as product manuals and policy documents, and adding it to the prompt. The model then generates answers based on these trusted sources rather than relying only on its training data, which improves the factual correctness of the assistant's responses.\n\nIncorrect options:\n\nContext-window limits - Context-window limits restrict how much text a model can process in a single request. RAG does not remove these limits. Retrieved passages actually consume part of the context window. RAG is designed to improve factual accuracy by supplying relevant information, not to overcome the maximum input size of the model. Context limits still apply.\n\nLimited interpretability - Limited interpretability means that it is hard to understand how a model reaches its outputs. RAG can make answers easier to verify by citing the retrieved sources, but it does not make the model's internal reasoning more interpretable. The limitation that RAG mainly reduces is hallucination, which improves factual correctness. Citations aid verification only.\n\nNondeterminism - Nondeterminism means that the same input can produce different outputs because of probabilistic token sampling. RAG does not change how the model samples tokens, and responses can still vary between requests. Inference parameters such as temperature control nondeterminism, while RAG improves the factual basis of the responses. Lower temperature reduces randomness instead.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/what-is-rag.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\n\nhttps://aws.amazon.com/blogs/aws/knowledge-bases-now-delivers-fully-managed-rag-experience-in-amazon-bedrock/"
  },
  {
    "num": 19,
    "domain": "Fundamentals of Generative AI",
    "q": "A consulting firm is advising a client that wants large-scale models to handle diverse tasks, such as text generation, image recognition, and natural language understanding. The firm wants to explain whether foundation models can generalize across domains with minimal fine-tuning.\n\nWhich option best summarizes the capabilities of foundation models?",
    "o": [
      "Foundation models can perform a wide range of tasks across different domains by leveraging their extensive pre-training on large datasets",
      "Foundation models are designed to work exclusively with structured data and cannot process unstructured data like text or images",
      "Foundation models are limited to simple data processing tasks and cannot handle complex operations",
      "Foundation models can only perform a single task they were specifically trained for"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nFoundation models can perform a wide range of tasks across different domains by leveraging their extensive pre-training on large datasets\n\nFoundation models are a form of generative artificial intelligence (generative AI). They generate output from one or more inputs (prompts) in the form of human language instructions.\n\nIn general, an FM uses learned patterns and relationships to predict the next item in a sequence. For example, with image generation, the model analyzes the image and creates a sharper, more clearly defined version of the image. Similarly, with text, the model predicts the next word in a string of text based on the previous words and their context. It then selects the next word using probability distribution techniques.\n\nFoundation models use self-supervised learning to create labels from input data. This means no one has instructed or trained the model with labeled training data sets. This feature separates LLMs from previous ML architectures, which use supervised or unsupervised learning.\n\nFoundation models, even though are pre-trained, can continue to learn from data inputs or prompts during inference. This means that you can develop comprehensive outputs through carefully curated prompts. Tasks that FMs can perform include language processing, visual comprehension, code generation, and human-centered engagement.\n\n via - https://aws.amazon.com/what-is/foundation-models/\n\nIncorrect options:\n\nFoundation models can only perform a single task they were specifically trained for - Foundation models are not limited to a single task; they can be fine-tuned for various tasks due to their broad pre-training.\n\nFoundation models are limited to simple data processing tasks and cannot handle complex operations - Foundation models are capable of handling complex operations across different domains, not just simple data processing tasks.\n\nFoundation models are designed to work exclusively with structured data and cannot process unstructured data like text or images - Foundation models can process both structured and unstructured data, including text, images, and more.\n\nReference:\n\nhttps://aws.amazon.com/what-is/foundation-models/"
  },
  {
    "num": 20,
    "domain": "Fundamentals of AI and ML",
    "q": "A robotics company wants to improve the decision-making of its autonomous robots. The team is choosing between reinforcement learning and supervised learning, and it needs to understand the fundamental difference between the two approaches.\n\nWhat is a key difference between reinforcement learning and supervised learning?",
    "o": [
      "Reinforcement learning and supervised learning both require labeled datasets for training models",
      "Reinforcement learning uses unlabeled data to cluster data points, whereas supervised learning uses labeled data to make predictions",
      "Reinforcement learning relies on learning from labeled datasets, whereas supervised learning involves an agent taking actions to receive rewards or penalties",
      "Reinforcement learning focuses on an agent learning optimal actions through interactions with the environment and feedback, while supervised learning involves training models on labeled data to make predictions"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nReinforcement learning focuses on an agent learning optimal actions through interactions with the environment and feedback, while supervised learning involves training models on labeled data to make predictions\n\nReinforcement learning is characterized by an agent that learns to make optimal decisions through interactions with the environment, receiving feedback in the form of rewards or penalties. This feedback helps the agent learn a policy to maximize cumulative rewards. In contrast, supervised learning involves training models using labeled datasets to make predictions or classifications based on the input data.\n\n via - https://aws.amazon.com/what-is/reinforcement-learning/\n\nIncorrect options:\n\nReinforcement learning relies on learning from labeled datasets, whereas supervised learning involves an agent taking actions to receive rewards or penalties - This is incorrect, as it reverses the definitions. Reinforcement learning involves an agent interacting with an environment and learning from rewards or penalties, while supervised learning uses labeled datasets.\n\nReinforcement learning uses unlabeled data to cluster data points, whereas supervised learning uses labeled data to make predictions - Reinforcement learning does not cluster data points; it involves learning from interaction and feedback. Supervised learning uses labeled data for making predictions.\n\nReinforcement learning and supervised learning both require labeled datasets for training models - Only supervised learning requires labeled datasets, while reinforcement learning relies on interaction and feedback from the environment.\n\nReference:\n\nhttps://aws.amazon.com/what-is/reinforcement-learning/"
  },
  {
    "num": 21,
    "domain": "Guidelines for Responsible AI",
    "q": "A healthcare company uses Amazon SageMaker to build models that predict patient outcomes. The team plans to document each model's performance, bias assessments, and intended use with SageMaker Model Cards, and wants to understand how AWS AI Service Cards differ.\n\nWhat are the key differences between SageMaker Model Cards and AI Service Cards?",
    "o": [
      "SageMaker model cards are used to store data for machine learning models, while AI service cards are used for storing user credentials",
      "SageMaker model cards include information about the model such as intended use and risk rating of a model, training details and metrics, evaluation results, and observations. AI service cards provide transparency about AWS AI services' intended use, limitations, and potential impacts",
      "SageMaker model cards provide technical documentation for deploying models, while AI service cards offer transparency about the intended use, limitations, and potential impacts of AWS AI services",
      "SageMaker model cards are used exclusively for monitoring model performance, whereas AI service cards are used for managing model security"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nSageMaker model cards include information about the model such as intended use and risk rating of a model, training details and metrics, evaluation results, and observations. AI service cards provide transparency about AWS AI services' intended use, limitations, and potential impacts\n\nYou can use Amazon SageMaker Model Cards to document critical details about your machine learning (ML) models in a single place for streamlined governance and reporting. You can catalog details such as the intended use and risk rating of a model, training details and metrics, evaluation results and observations, and additional call-outs such as considerations, recommendations, and custom information.\n\nAI Service Cards are a form of responsible AI documentation that provides customers with a single place to find information on the intended use cases and limitations, responsible AI design choices, and deployment and performance optimization best practices for AI services from AWS.\n\nIncorrect options:\n\nSageMaker model cards provide technical documentation for deploying models, while AI service cards offer transparency about the intended use, limitations, and potential impacts of AWS AI services - SageMaker model cards do provide detailed information about the models, including performance metrics and compliance, but they are not specifically for deploying models. AI service cards are focused on transparency and understanding the AI services' intended use and limitations.\n\nSageMaker model cards are used exclusively for monitoring model performance, whereas AI service cards are used for managing model security - SageMaker model cards cover a broader range of information including metadata and compliance, not just monitoring. AI service cards are not specifically for managing security.\n\nSageMaker model cards are used to store data for machine learning models, while AI service cards are used for storing user credentials - SageMaker model cards and AI service cards are not used for storing data or user credentials; they are used for providing detailed information about models and AI services, respectively.\n\nReferences:\n\nhttps://aws.amazon.com/blogs/machine-learning/introducing-aws-ai-service-cards-a-new-resource-to-enhance-transparency-and-advance-responsible-ai/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html"
  },
  {
    "num": 22,
    "domain": "Applications of Foundation Models",
    "q": "An online retailer uses Retrieval Augmented Generation (RAG) in its generative AI application. The retailer wants to use Amazon Bedrock Knowledge Bases evaluations to assess hallucinations in responses based on retrieved text.\n\nWhich metric meets these requirements?",
    "o": [
      "Refusal",
      "Harmfulness",
      "Completeness",
      "Faithfulness"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nFaithfulness\n\nFaithfulness measures whether a generated response is supported by the retrieved text, or in other words, whether the model avoids hallucinating information that does not appear in the retrieved passages. Amazon Bedrock Knowledge Bases evaluations use an LLM as a judge to score each response for faithfulness against the retrieved context.\n\nA low faithfulness score indicates that the model added unsupported claims, which is the definition of a hallucination in a Retrieval Augmented Generation (RAG) application. The retailer can use these scores to compare configurations, such as different chunking strategies, retrieval settings, or generator models, and choose the configuration that keeps answers grounded in the retrieved text.\n\nIncorrect options:\n\nCompleteness - Completeness measures whether a response answers every part of the user's question. A response can be complete but still include invented details that are not in the retrieved text. Completeness therefore does not measure hallucinations. The retailer specifically wants to know whether responses stay grounded in the retrieved text, which is what faithfulness measures.\n\nRefusal - Refusal measures how often the model declines to answer or evades the user's question. A high refusal rate can indicate that a model is overly cautious, which hurts helpfulness. However, refusal does not measure whether the answers that the model does give are supported by the retrieved text, so it does not assess hallucinations.\n\nHarmfulness - Harmfulness measures whether a response contains harmful content, such as hate, insults, or violence. It is a responsible AI metric for safety. A response can be completely harmless while still containing hallucinated facts that are not in the retrieved text. Harmfulness does not measure whether a response is grounded in the retrieved context.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-kb.html\n\nhttps://aws.amazon.com/blogs/machine-learning/evaluate-and-improve-performance-of-amazon-bedrock-knowledge-bases/"
  },
  {
    "num": 23,
    "domain": "Applications of Foundation Models",
    "q": "A retailer wants an AI application to create pictures and written descriptions for an online merchandise catalog. It is selecting a foundation model (FM) and comparing the kinds of content each model can produce.\n\nWhich FM characteristic is the retailer evaluating?",
    "o": [
      "Response latency",
      "Output modality",
      "Context window size",
      "Parameter count"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nOutput modality\n\nOutput modality refers to the types of content that a model can generate, such as text, images, audio, or video. The retailer needs both pictures and written descriptions for its catalog, so it is evaluating which models can produce those output types.\n\nDifferent foundation models support different output modalities. In Amazon Bedrock, for example, Amazon Nova Canvas and Stable Diffusion models generate images, while Amazon Nova Lite and Nova Pro generate text. The retailer might combine an image generation model with a text generation model. Comparing output modalities is an important step in model selection, alongside factors such as cost, latency, and quality.\n\nIncorrect options:\n\nContext window size - Context window size is the maximum amount of input, measured in tokens, that a model can process in one request. It affects how much information a prompt can include, such as long product specifications. It does not determine whether a model can produce pictures or written descriptions, so it is not the characteristic being evaluated.\n\nParameter count - Parameter count describes the size of a model, which can influence its capability, cost, and speed. It does not determine which types of content a model produces. A small image model and a large text model differ in output type regardless of their size, so parameter count is not what the retailer is evaluating.\n\nResponse latency - Response latency is the time that a model takes to return its output. It matters for user experience and throughput, but it does not determine whether a model can create pictures or text. The retailer is comparing the kinds of content that each model can produce, which is output modality rather than speed.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/modalities.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html\n\nhttps://aws.amazon.com/blogs/aws/introducing-amazon-nova-frontier-intelligence-and-industry-leading-price-performance/"
  },
  {
    "num": 24,
    "domain": "Guidelines for Responsible AI",
    "q": "A financial services company uses AI models to assess credit risk and make lending decisions. The company wants its models to be interpretable and explainable to regulators, stakeholders, and customers, and the team needs to understand the distinction between the two terms.\n\nWhich option best describes the difference between interpretability and explainability?",
    "o": [
      "Interpretability is about understanding the internal mechanisms of a machine learning model, whereas explainability focuses on providing understandable reasons for the model's predictions and behaviors to stakeholders",
      "Interpretability refers to the ability to understand the technical details of the model's code, while explainability refers to the ability to reproduce the model's results",
      "Interpretability is used to enhance the model's performance, while explainability is used to ensure the model's security",
      "Explainability is about understanding the internal mechanisms of a machine learning model, whereas interpretability focuses on providing understandable reasons for the model's predictions and behaviors to stakeholders"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nInterpretability is about understanding the internal mechanisms of a machine learning model, whereas explainability focuses on providing understandable reasons for the model's predictions and behaviors to stakeholders\n\nInterpretability refers to how easily a human can understand the reasoning behind a model's predictions or decisions. It's about making the inner workings of a machine learning model transparent and comprehensible.\n\nExplainability goes a step further by providing insights into why a model made a specific prediction, especially when the model itself is complex and not inherently interpretable. It involves using methods and tools to make the predictions of complex models understandable to humans.\n\n via - https://docs.aws.amazon.com/whitepapers/latest/model-explainability-aws-ai-ml/interpretability-versus-explainability.html\n\nIncorrect options:\n\nExplainability is about understanding the internal mechanisms of a machine learning model, whereas interpretability focuses on providing understandable reasons for the model's predictions and behaviors to stakeholders - This is incorrect, as it reverses the definitions provided in the explanation above.\n\nInterpretability refers to the ability to understand the technical details of the model's code, while explainability refers to the ability to reproduce the model's results - Interpretability is not solely about understanding the technical details of the model's code.\n\nInterpretability is used to enhance the model's performance, while explainability is used to ensure the model's security - Interpretability and explainability are not primarily focused on enhancing performance or ensuring security, though they contribute to trust and accountability.\n\nReference:\n\nhttps://docs.aws.amazon.com/whitepapers/latest/model-explainability-aws-ai-ml/interpretability-versus-explainability.html"
  },
  {
    "num": 25,
    "domain": "Fundamentals of Generative AI",
    "q": "An insurance company wants to help employees find the main points in lengthy operating manuals.\n\nWhich generative AI technique meets this requirement?",
    "o": [
      "Clustering",
      "Classification",
      "Machine translation",
      "Text summarization"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nText summarization\n\nText summarization is a generative AI technique that condenses long text into a shorter version that keeps the main points. An LLM can read a lengthy operating manual, or sections of it, and generate a concise summary that highlights key procedures, requirements, and warnings.\n\nSummarization can be extractive, which selects important sentences from the source, or abstractive, which generates new sentences that capture the meaning. LLMs perform abstractive summarization well. For very long manuals, the application can split the text into sections, summarize each section, and then summarize the summaries. Foundation models in Amazon Bedrock support this use case directly.\n\nIncorrect options:\n\nClassification - Classification assigns a label from a predefined set to an input, such as tagging each manual by department or document type. It can help organize manuals, but it does not produce the main points of their content. Employees would still need to read the full manuals, so classification does not meet the requirement.\n\nMachine translation - Machine translation converts text from one language into another while keeping its meaning and length roughly the same. It helps employees read manuals that are written in other languages, but it does not shorten the manuals or extract their main points. Translation does not address the problem of lengthy content. It changes language, not length.\n\nClustering - Clustering groups similar items without labels, so it could group manuals or sections that cover similar topics. It does not create a condensed version of the content or extract the main points. Clustering organizes documents rather than summarizing them, so it does not help employees find the key points quickly. Grouping is not summarizing.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-templates-and-examples.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-text-summary.html\n\nhttps://aws.amazon.com/blogs/machine-learning/techniques-for-automatic-summarization-of-documents-using-language-models/"
  },
  {
    "num": 26,
    "domain": "Applications of Foundation Models",
    "q": "A manufacturer wants an LLM to generate responses using the manufacturer's own information.\n\nWhich model customization strategy meets this requirement?",
    "o": [
      "Choose a third-party pretrained model in Amazon Bedrock",
      "Quantize the pretrained model before deploying it",
      "Choose a pretrained open-source model",
      "Fine-tune a model with the manufacturer's data"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nFine-tune a model with the manufacturer's data\n\nFine-tuning trains an existing pretrained model further on the manufacturer's own labeled examples, such as questions about its products paired with the correct answers in the company's preferred style. The training updates the model weights, so the customized model learns to generate responses that reflect the manufacturer's information, terminology, and tone.\n\nIn Amazon Bedrock, fine-tuning creates a private copy of the base model, and the manufacturer's data is not used to train the original model. Among the listed options, fine-tuning is the only model customization strategy that uses the manufacturer's data. Retrieval Augmented Generation is another common way to use company information, but it supplies data at inference time rather than customizing the model.\n\nIncorrect options:\n\nChoose a third-party pretrained model in Amazon Bedrock - Choosing a third-party pretrained model in Amazon Bedrock gives the manufacturer access to a capable general-purpose model. However, selecting a model is not a customization strategy. The model was trained on public data and knows nothing about the manufacturer's products or internal information, so on its own it cannot generate responses that use the manufacturer's own information.\n\nQuantize the pretrained model before deploying it - Quantization reduces the numerical precision of model weights, for example from 16-bit to 8-bit values, to make a model smaller, cheaper, and faster to run. It is an inference optimization technique. Quantization does not add any new knowledge to the model, so it cannot make the model generate responses that use the manufacturer's information.\n\nChoose a pretrained open-source model - Choosing a pretrained open-source model provides a starting point that the manufacturer can host and modify, but by itself the choice does not customize anything. The model still knows only what it learned from its original training data. The manufacturer would still need to fine-tune the model or supply its information through retrieval.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html\n\nhttps://aws.amazon.com/blogs/aws/customize-models-in-amazon-bedrock-with-your-own-data-using-fine-tuning-and-continued-pre-training/"
  },
  {
    "num": 27,
    "domain": "Fundamentals of AI and ML",
    "q": "A financial services company is developing a deep learning model to detect fraudulent transactions in real time. The data science team will use neural networks as the backbone of the model, and it needs to understand how neural networks work.\n\nHow do neural networks work in the context of deep learning?",
    "o": [
      "Neural networks operate by storing all possible outcomes and selecting the most appropriate one for each input",
      "Neural networks rely solely on predefined mathematical formulas and do not learn from data",
      "Neural networks learn to perform tasks by being explicitly programmed with rules for each task",
      "Neural networks consist of layers of nodes (neurons) that process input data, adjusting the weights of connections between nodes through training to recognize patterns and make predictions"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nNeural networks consist of layers of nodes (neurons) that process input data, adjusting the weights of connections between nodes through training to recognize patterns and make predictions\n\nNeural networks are composed of multiple layers of interconnected nodes (neurons). These nodes process input data and adjust the weights of the connections between them during the training phase. This process allows the network to learn to recognize patterns and make predictions based on the data.\n\n via - https://aws.amazon.com/what-is/neural-network/\n\nIncorrect options:\n\nNeural networks operate by storing all possible outcomes and selecting the most appropriate one for each input - Neural networks do not store all possible outcomes; they learn to make predictions based on patterns in the data.\n\nNeural networks learn to perform tasks by being explicitly programmed with rules for each task - Neural networks are not explicitly programmed with rules for each task; they learn from data.\n\nNeural networks rely solely on predefined mathematical formulas and do not learn from data - Neural networks do learn from data, adjusting their parameters based on the input they receive and the errors they produce.\n\nReference:\n\nhttps://aws.amazon.com/what-is/neural-network/"
  },
  {
    "num": 28,
    "domain": "Applications of Foundation Models",
    "q": "A company wants to fine-tune a foundation model (FM) for an internal task and use the customized model through Amazon Bedrock.\n\nWhich approach meets these requirements?",
    "o": [
      "Customize a supported model in SageMaker AI and import it into Bedrock",
      "Use Amazon Bedrock Flows to build the customized model as a workflow",
      "Enable prompt caching as the model fine-tuning method",
      "Pass pretrained model responses through Bedrock Guardrails to create the custom model"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nCustomize a supported model in SageMaker AI and import it into Bedrock\n\nAmazon Bedrock Custom Model Import lets a company bring models that it has customized elsewhere into Bedrock. The company can fine-tune a supported open-weight model architecture, such as Llama, Mistral, or Qwen, in Amazon SageMaker AI and store the model weights in Amazon S3. It then imports the weights into Bedrock.\n\nAfter import, the custom model is available through the same Bedrock APIs as other models, and Bedrock manages the serving infrastructure with on-demand, pay-per-use pricing. This approach lets the company use SageMaker AI's flexible training options and then run the customized model through Bedrock alongside features such as Guardrails and Knowledge Bases.\n\nIncorrect options:\n\nUse Amazon Bedrock Flows to build the customized model as a workflow - Amazon Bedrock Flows links prompts, foundation models, knowledge bases, and other AWS services into a generative AI workflow. A flow orchestrates how existing models are used, but it does not train a model or change its weights. Building a flow therefore cannot create the fine-tuned customized model that the company needs for its internal task.\n\nEnable prompt caching as the model fine-tuning method - Prompt caching stores and reuses the processed form of repeated prompt prefixes to reduce latency and cost. It is an inference optimization and does not train the model or change its weights. Enabling prompt caching cannot fine-tune a model, so it does not produce the customized model that the company needs. Caching optimizes repeated inference only.\n\nPass pretrained model responses through Bedrock Guardrails to create the custom model - Amazon Bedrock Guardrails filters inputs and outputs according to safety policies, such as content filters and denied topics. Passing responses through a guardrail changes what users see, but it does not train or customize the model. Guardrails cannot be used to create a fine-tuned custom model for an internal task. Guardrails control content rather than customize models.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-import-model.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html\n\nhttps://aws.amazon.com/blogs/machine-learning/amazon-bedrock-custom-model-import-now-generally-available/"
  },
  {
    "num": 29,
    "domain": "Fundamentals of AI and ML",
    "q": "A consulting firm is advising a client on AI solutions for business automation. To prioritize its investments, the client wants to understand how artificial intelligence (AI), machine learning (ML), deep learning (DL), and generative AI relate to each other.\n\nWhat is the correct hierarchical relationship between AI, ML, DL, and generative AI?",
    "o": [
      "Artificial Intelligence > Generative AI > Machine Learning > Deep Learning",
      "Machine Learning > Deep Learning > Artificial Intelligence > Generative AI",
      "Artificial Intelligence > Machine Learning > Deep Learning > Generative AI",
      "Generative AI > Deep Learning > Machine Learning > Artificial Intelligence"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nArtificial Intelligence > Machine Learning > Deep Learning > Generative AI\n\nThe correct hierarchy is as follows:\n\nArtificial Intelligence (AI): The broadest field encompassing all aspects of creating machines that can perform tasks that typically require human intelligence.\n\nMachine Learning (ML): A subset of AI focused on algorithms and statistical models that enable machines to improve their performance on tasks through experience.\n\nDeep Learning (DL): A subset of ML that uses neural networks with many layers to learn from large amounts of data, allowing for more complex and abstract representations.\n\nGenerative AI (GenAI): A subset of Deep Learning focused on models that can generate new content, such as text, images, or music, by learning from existing data.\n\n via - https://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html\n\nIncorrect options:\n\nMachine Learning > Deep Learning > Artificial Intelligence > Generative AI\n\nGenerative AI > Deep Learning > Machine Learning > Artificial Intelligence\n\nArtificial Intelligence > Generative AI > Machine Learning > Deep Learning\n\nThese three options contradict the explanation provided above, so these options are incorrect.\n\nReference:\n\nhttps://docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html"
  },
  {
    "num": 30,
    "domain": "Fundamentals of AI and ML",
    "q": "A retailer is starting an ML project to forecast inventory demand.\n\nWhich sequence orders these lifecycle stages correctly? Use each stage once.\n\nAvailable stages:\n\nDefine the business objective\nDeploy the model\nDevelop and train the model\nProcess the data\nEach option lists positions 1 through 4 in order.",
    "o": [
      "1: Deploy the model; 2: Define the business objective; 3: Process the data; 4: Develop and train the model",
      "1: Process the data; 2: Develop and train the model; 3: Deploy the model; 4: Define the business objective",
      "1: Define the business objective; 2: Process the data; 3: Develop and train the model; 4: Deploy the model",
      "1: Develop and train the model; 2: Deploy the model; 3: Define the business objective; 4: Process the data"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\n1: Define the business objective; 2: Process the data; 3: Develop and train the model; 4: Deploy the model\n\nThe ML lifecycle begins by defining the business objective: what problem the retailer is solving, how forecasts will be used, and how success will be measured, such as reducing stockouts by a target percentage. The business goal is then framed as an ML problem.\n\nNext, the team processes the data by collecting sales history and related data, cleaning it, and engineering features. Then it develops and trains the model, tunes it, and evaluates it against the success metrics. Finally, it deploys the model so that it generates forecasts for inventory planning, and it monitors the model in production. The AWS Well-Architected Machine Learning Lens describes this lifecycle.\n\nIncorrect options:\n\n1: Process the data; 2: Develop and train the model; 3: Deploy the model; 4: Define the business objective - This sequence processes data and trains a model before defining the business objective. Without a clear objective, the team does not know what to predict, which data is relevant, or how to measure success. Defining the business objective last means that work may be wasted on a model that does not solve the right problem.\n\n1: Deploy the model; 2: Define the business objective; 3: Process the data; 4: Develop and train the model - This sequence deploys the model first, before any objective, data, or model exists. Deployment requires a trained and evaluated model. The sequence also processes data after defining the objective but trains the model last, so the model reaches production before it has been built. The order of stages is incorrect. Deployment must come last.\n\n1: Develop and train the model; 2: Deploy the model; 3: Define the business objective; 4: Process the data - This sequence develops and trains the model first, before the business objective is defined and before the data is processed. A model cannot be trained without prepared data, and training without an objective has no clear target or success criteria. The business objective must come first, followed by data processing. Training needs prepared data first.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lifecycle.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/business-goal-identification.html\n\nhttps://aws.amazon.com/blogs/machine-learning/architect-and-build-the-full-machine-learning-lifecycle-with-amazon-sagemaker/"
  },
  {
    "num": 31,
    "domain": "Applications of Foundation Models",
    "q": "A publisher fine-tunes an Amazon Bedrock foundation model (FM) to create short report summaries. The publisher needs an automated metric to compare each generated summary with a human-written reference.\n\nWhich metric meets these requirements?",
    "o": [
      "Recall-Oriented Understudy for Gisting Evaluation (ROUGE)",
      "Perplexity",
      "F1 score",
      "Training loss"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nRecall-Oriented Understudy for Gisting Evaluation (ROUGE)\n\nRecall-Oriented Understudy for Gisting Evaluation (ROUGE) is a set of metrics designed to evaluate automatic summarization. ROUGE compares a generated summary with one or more human-written reference summaries by measuring the overlap of words and word sequences.\n\nROUGE-1 counts overlapping single words, ROUGE-2 counts overlapping pairs of words, and ROUGE-L uses the longest common subsequence. Higher scores mean that the generated summary captures more of the content in the reference. ROUGE is automated, fast, and widely used, and Amazon Bedrock model evaluation includes it for text summarization tasks, so it meets the publisher's requirement.\n\nIncorrect options:\n\nPerplexity - Perplexity measures how well a language model predicts a sequence of text, with lower values indicating better prediction. It is used to evaluate language models in general. However, perplexity does not compare a generated summary with a human-written reference summary, so it cannot tell the publisher how closely each summary matches its reference.\n\nTraining loss - Training loss measures the error of the model on the training data during fine-tuning. It shows whether training is progressing, but it is calculated during training rather than on each generated summary. It does not compare individual summaries with human-written references, so it does not meet the publisher's evaluation requirement. Training loss is an internal training signal.\n\nF1 score - The F1 score combines precision and recall for classification tasks, such as labeling documents into categories. It requires discrete predicted labels to compare with true labels. Summaries are free-form text, so the standard classification F1 score is not the metric that is designed to compare generated summaries with references. ROUGE is the metric that is designed for this comparison.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-text-summary.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html\n\nhttps://aws.amazon.com/blogs/aws/amazon-bedrock-model-evaluation-is-now-generally-available/"
  },
  {
    "num": 32,
    "domain": "Fundamentals of AI and ML",
    "q": "A delivery company receives many unstructured written comments from customers. It wants to identify the sentiment expressed in those comments.\n\nWhich approach meets this requirement?",
    "o": [
      "Use a time series model to infer each comment sentiment from older comments",
      "Use an LLM to perform natural-language sentiment analysis on the comments",
      "Use a recommendation engine to identify the sentiment of each comment",
      "Use optical character recognition to assign sentiment labels to the existing text"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nUse an LLM to perform natural-language sentiment analysis on the comments\n\nLarge language models (LLMs) are well suited to sentiment analysis of unstructured text. The delivery company can prompt an LLM to classify each comment as positive, negative, or neutral, and even to identify the specific topics that drive the sentiment, such as late deliveries or friendly drivers.\n\nLLMs understand context, sarcasm, and nuanced language better than simple keyword approaches, and they need no labeled training data when used with clear instructions or a few examples. The company can process large volumes of comments efficiently with Amazon Bedrock batch inference. Amazon Comprehend is another option that provides managed sentiment detection without prompts.\n\nIncorrect options:\n\nUse a recommendation engine to identify the sentiment of each comment - A recommendation engine suggests items, such as products or content, based on user behavior and preferences. It does not analyze the language of written comments to determine sentiment. A recommendation engine could use sentiment as an input, but it cannot identify the sentiment that is expressed in each customer comment by itself.\n\nUse a time series model to infer each comment sentiment from older comments - A time series model analyzes data points that are ordered in time, such as daily delivery volumes, to find trends and make forecasts. It does not interpret the meaning of individual comments. Predicting each comment's sentiment from older comments would not analyze the comment's own text, so this approach would not work.\n\nUse optical character recognition to assign sentiment labels to the existing text - Optical character recognition (OCR) converts images of text into machine-readable text. The comments are already written text, so OCR adds nothing, and it does not understand meaning or assign sentiment labels. OCR could only be a preprocessing step for scanned comments before a separate sentiment analysis step. It cannot judge the sentiment of text.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-templates-and-examples.html\n\nhttps://docs.aws.amazon.com/comprehend/latest/dg/how-sentiment.html\n\nhttps://aws.amazon.com/blogs/machine-learning/analyze-customer-reviews-using-amazon-bedrock/"
  },
  {
    "num": 33,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A company defines how long it keeps data and when the data should be deleted.\n\nWhich governance strategy does this describe?",
    "o": [
      "Data residency",
      "Data retention",
      "Data quality standards",
      "Data de-identification"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nData retention\n\nData retention is the governance strategy that defines how long each type of data is kept and when it must be deleted or archived. Retention policies are based on legal, regulatory, and business requirements, such as keeping financial records for a required number of years and deleting personal data when it is no longer needed.\n\nFor AI systems, retention policies apply to training data, prompts, model outputs, and logs. On AWS, organizations can enforce retention with features such as Amazon S3 Lifecycle rules to expire or archive objects, S3 Object Lock to prevent early deletion, and log retention settings in Amazon CloudWatch Logs.\n\nIncorrect options:\n\nData residency - Data residency defines where data is physically stored and processed, such as within a specific country or AWS Region. It addresses location requirements rather than time requirements. Residency does not specify how long data is kept or when it should be deleted, which is what the company's policy defines. Residency and retention are separate concepts.\n\nData de-identification - Data de-identification removes or masks information that identifies individuals, such as names and ID numbers, so that data can be used with less privacy risk. It changes the content of the data but does not set how long the data is kept or when it is deleted. It is a privacy technique rather than a retention policy.\n\nData quality standards - Data quality standards define requirements for data accuracy, completeness, consistency, and timeliness. They help ensure that data is fit for use, such as for training models. They do not define how long data is kept or when it must be deleted, so they do not describe the governance strategy in the question.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/lifecycle.html\n\nhttps://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html\n\nhttps://aws.amazon.com/blogs/big-data/data-governance-in-the-age-of-generative-ai/"
  },
  {
    "num": 34,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A financial institution is designing an AI system on AWS that processes sensitive customer data for fraud detection. To secure the AI pipeline, the data engineering team needs to understand the distinction between data access control and data integrity.\n\nWhich statement correctly describes the difference?",
    "o": [
      "Data access control ensures the accuracy and consistency of data, while data integrity manages who can access the data",
      "Data access control involves authentication and authorization of users, whereas data integrity ensures the data is accurate, consistent, and unaltered",
      "Data access control is responsible for data encryption, while data integrity focuses on auditing and logging user activities",
      "Data access control and data integrity are both concerned with encrypting data at rest and in transit"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nData access control involves authentication and authorization of users, whereas data integrity ensures the data is accurate, consistent, and unaltered\n\nData access control is about managing who can access data and what actions they can perform, typically through mechanisms like authentication and authorization. Data integrity, on the other hand, focuses on maintaining the accuracy, consistency, and trustworthiness of data throughout its lifecycle, ensuring that data remains unaltered and accurate during storage, processing, and transmission.\n\nIncorrect options:\n\nData access control ensures the accuracy and consistency of data, while data integrity manages who can access the data - This statement reverses the roles of data access control and data integrity.\n\nData access control is responsible for data encryption, while data integrity focuses on auditing and logging user activities - Data encryption is a security measure related to both access control and integrity, but access control is primarily about managing user permissions, while integrity focuses on data accuracy and consistency.\n\nData access control and data integrity are both concerned with encrypting data at rest and in transit - While encryption is important for both access control and integrity, this statement does not capture their primary roles. Access control is about user permissions, and integrity is about data accuracy and consistency.\n\nReference:\n\nhttps://aws.amazon.com/ai/generative-ai/security/"
  },
  {
    "num": 35,
    "domain": "Fundamentals of Generative AI",
    "q": "A software company is developing a generative AI model for language translation. The team needs to clarify the roles of tokens and embeddings in how the model processes text.\n\nWhich option summarizes the differences between a token and an embedding in generative AI?",
    "o": [
      "Both token and embedding refer to a sequence of characters that a model can interpret or predict as a single unit of meaning",
      "An embedding is a sequence of characters that a model can interpret or predict as a single unit of meaning, whereas, a token is a vector of numerical values that represents condensed information obtained by transforming input into that vector",
      "Both token and embedding refer to a vector of numerical values that represents condensed information obtained by transforming input into that vector",
      "A token is a sequence of characters that a model can interpret or predict as a single unit of meaning, whereas, an embedding is a vector of numerical values that represents condensed information obtained by transforming input into that vector"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nA token is a sequence of characters that a model can interpret or predict as a single unit of meaning, whereas, an embedding is a vector of numerical values that represents condensed information obtained by transforming input into that vector\n\nEmbedding – The process of condensing information by transforming input into a vector of numerical values, known as the embeddings, in order to compare the similarity between different objects by using a shared numerical representation. For example, sentences can be compared to determine the similarity in meaning, images can be compared to determine visual similarity, or text and image can be compared to see if they're relevant to each other.\n\nToken – A sequence of characters that a model can interpret or predict as a single unit of meaning. For example, with text models, a token could correspond not just to a word, but also to a part of a word with grammatical meaning (such as \"-ed\"), a punctuation mark (such as \"?\"), or a common phrase (such as \"a lot\").\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html\n\nIncorrect options:\n\nBoth token and embedding refer to a sequence of characters that a model can interpret or predict as a single unit of meaning\n\nAn embedding is a sequence of characters that a model can interpret or predict as a single unit of meaning, whereas, a token is a vector of numerical values that represents condensed information obtained by transforming input into that vector\n\nBoth token and embedding refer to a vector of numerical values that represents condensed information obtained by transforming input into that vector\n\nThese three options contradict the explanation provided above, so these options are incorrect.\n\nReferences:"
  },
  {
    "num": 36,
    "domain": "Applications of Foundation Models",
    "q": "Which term describes the time a pretrained foundation model (FM) takes to process an inference request and return its output?",
    "o": [
      "Training time",
      "Inference latency",
      "Context window",
      "Model size"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nInference latency\n\nInference latency is the time between sending a request to a trained model and receiving its output. For foundation models, latency includes processing the input tokens and generating the output tokens, and it is often measured as time to first token and total response time.\n\nLatency depends on factors such as model size, input and output length, hardware, and the inference configuration. It is a key consideration for interactive applications, such as chatbots, in which users wait for responses. Amazon Bedrock offers latency-optimized inference for some models to reduce latency for latency-sensitive workloads.\n\nIncorrect options:\n\nTraining time - Training time is how long it takes to train or fine-tune a model on its training data. It is measured during model development, often in hours or days, and does not describe how long the trained model takes to respond to an individual inference request. It is a different measurement from inference latency.\n\nContext window - The context window is the maximum number of tokens that a model can process in a single request, including the prompt and often the output. It is a capacity limit rather than a measure of time. A larger context window allows longer inputs but does not describe how long the model takes to respond.\n\nModel size - Model size refers to the number of parameters in a model. It influences capability, memory requirements, and often latency, but it is not itself a measure of time. Two models of similar size can have different inference latencies depending on architecture, hardware, and optimization, so size does not answer the question. Size is not a time measure.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf03-bp01.html\n\nhttps://aws.amazon.com/blogs/aws-cloud-financial-management/optimize-llm-costs-on-amazon-bedrock-from-billing-attribution-to-operational-telemetry/"
  },
  {
    "num": 37,
    "domain": "Fundamentals of Generative AI",
    "q": "An e-commerce company uses a foundation model (FM) for its product recommendation engine. The data science team wants to improve the FM's accuracy for specific tasks, and it is comparing fine-tuning and Retrieval Augmented Generation (RAG) to understand how each one affects the model.\n\nWhich statement is correct regarding these techniques?",
    "o": [
      "Fine-tuning does not change the weights of the FM whereas Retrieval-augmented generation (RAG) changes the weights of the FM",
      "Fine-tuning changes the weights of the FM whereas Retrieval-augmented generation (RAG) does not change the weights of the FM",
      "Neither Fine-tuning nor Retrieval-augmented generation (RAG) changes the weights of the FM",
      "Both Fine-tuning and Retrieval-augmented generation (RAG) change the weights of the FM"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nFine-tuning changes the weights of the FM whereas Retrieval-augmented generation (RAG) does not change the weights of the FM\n\nRetrieval-Augmented Generation (RAG) is the process of optimizing the output of a large language model, so it references an authoritative knowledge base outside of its training data sources before generating a response. Large Language Models (LLMs) are trained on vast volumes of data and use billions of parameters to generate original output for tasks like answering questions, translating languages, and completing sentences. RAG extends the already powerful capabilities of LLMs to specific domains or an organization's internal knowledge base, all without the need to retrain the model.\n\nAnother recommended way to first customize a foundation model to a specific use case is through prompt engineering. Providing your foundation model with well-engineered, context-rich prompts can help achieve desired results without any fine-tuning or changing of model weights.\n\nLastly, fine-tuning is a customization method for FMs that involves further training and does change the weights of your model.\n\nRetrieval Augmented Generation (RAG) allows you to customize a model’s responses when you want the model to consider new knowledge or up-to-date information. When your data changes frequently, like inventory or pricing, it’s not practical to fine-tune and update the model while it’s serving user queries.\n\n via - https://aws.amazon.com/blogs/machine-learning/best-practices-to-build-generative-ai-applications-on-aws/\n\n via - https://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html\n\nExam Alert:\n\nNote the following regarding the techniques to improve the performance of a Foundation Model (FM):\n\nPrompt engineering does NOT change the weights of the FM. Retrieval-Augmented Generation (RAG) does NOT change the weights of the FM. Fine-tuning DOES change the weights of the FM.\n\nIncorrect options:\n\nNeither Fine-tuning nor Retrieval-augmented generation (RAG) changes the weights of the FM\n\nBoth Fine-tuning and Retrieval-augmented generation (RAG) change the weights of the FM\n\nFine-tuning does not change the weights of the FM whereas Retrieval-augmented generation (RAG) changes the weights of the FM\n\nThese three options contradict the explanation provided above, so these options are incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/blogs/machine-learning/best-practices-to-build-generative-ai-applications-on-aws/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html"
  },
  {
    "num": 38,
    "domain": "Fundamentals of Generative AI",
    "q": "A travel company's AI booking agent makes customers repeat details, such as travel dates, given earlier in the same conversation. In later conversations, it forgets preferences, such as seat type, shared before. The company wants a managed capability that fixes both problems.\n\nWhich solution best meets these requirements?",
    "o": [
      "Use Amazon Bedrock AgentCore Memory, with short-term memory for each session and long-term memory across all sessions",
      "Use Amazon Bedrock Guardrails sensitive information filters to save customer details for use in later conversations",
      "Fine-tune the model every week on the previous week's conversations so that it learns each customer's personal preferences",
      "Increase the maximum output tokens for the model so that the agent can repeat all earlier details in each of its responses"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nUse Amazon Bedrock AgentCore Memory, with short-term memory for each session and long-term memory across all sessions\n\nFoundation models are stateless. Without memory, an agent treats each interaction as new and has no knowledge of earlier conversations. Memory management is therefore a core concept for agentic AI.\n\nAmazon Bedrock AgentCore Memory is a fully managed service that provides two types of memory:\n\nShort-term memory captures turn-by-turn interactions within a single session, so the agent keeps immediate context, such as travel dates, without the customer repeating it.\n\nLong-term memory automatically extracts and stores key insights across sessions, such as user preferences, facts, and session summaries. For example, if a customer mentions that they prefer window seats, the agent can offer window seats in future bookings.\n\nUsing a managed memory service removes the need to build and operate memory infrastructure yourself.\n\nIncorrect options:\n\nIncrease the maximum output tokens for the model so that the agent can repeat all earlier details in each of its responses - Maximum output tokens limits how long a model's response can be. It does not give the agent access to earlier conversation turns or to previous sessions. Making responses longer would also increase token costs and make conversations harder to read. The problems in this scenario come from missing memory, not from responses that are too short.\n\nFine-tune the model every week on the previous week's conversations so that it learns each customer's personal preferences - Fine-tuning changes the model weights for all users, so it is not a practical way to store each customer's personal preferences. It would also be slow, expensive, and always out of date, and it could expose one customer's details to others. Fine-tuning also does nothing to keep context within the current conversation.\n\nUse Amazon Bedrock Guardrails sensitive information filters to save customer details for use in later conversations - Sensitive information filters in Amazon Bedrock Guardrails detect personally identifiable information (PII) and either block it or mask it in prompts and responses. They protect privacy. They do not store customer details for later reuse, and they do not provide conversation memory. Using a privacy control as a data store would also be the opposite of its purpose.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html\n\nhttps://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html\n\nhttps://aws.amazon.com/blogs/machine-learning/amazon-bedrock-agentcore-memory-building-context-aware-agents/"
  },
  {
    "num": 39,
    "domain": "Fundamentals of Generative AI",
    "q": "A healthcare company is evaluating foundation models (FMs) to automate medical report generation, data analysis, and patient communications. The data science team wants to understand what type of training data FMs use and how they learn from it.\n\nWhich statement is correct regarding FMs in generative AI?",
    "o": [
      "FMs use labeled training data sets for supervised learning",
      "FMs use unlabeled training data sets for self-supervised learning",
      "FMs use labeled training data sets for self-supervised learning",
      "FMs use unlabeled training data sets for supervised learning"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nFMs use unlabeled training data sets for self-supervised learning\n\nIn supervised learning, you train the model with a set of input data and a corresponding set of paired labeled output data. Unsupervised machine learning is when you give the algorithm input data without any labeled output data. Then, on its own, the algorithm identifies patterns and relationships in and between the data. Self-supervised learning is a machine learning approach that applies unsupervised learning methods to tasks usually requiring supervised learning. Instead of using labeled datasets for guidance, self-supervised models create implicit labels from unstructured data.\n\nFoundation models use self-supervised learning to create labels from input data. This means no one has instructed or trained the model with labeled training data sets.\n\n via - https://aws.amazon.com/what-is/foundation-models/\n\nIncorrect options:\n\nFMs use labeled training data sets for self-supervised learning\n\nFMs use labeled training data sets for supervised learning\n\nFMs use unlabeled training data sets for supervised learning\n\nThese three options contradict the explanation provided above, so these options are incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/foundation-models/\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/jumpstart-foundation-models-fine-tuning.html\n\nhttps://aws.amazon.com/compare/the-difference-between-machine-learning-supervised-and-unsupervised/"
  },
  {
    "num": 40,
    "domain": "Applications of Foundation Models",
    "q": "A company is selecting a generative AI model for a live support application. Users need answers while they are interacting with the application.\n\nWhich model characteristic most directly supports this requirement?",
    "o": [
      "Inference speed",
      "Training time",
      "Model complexity",
      "Model size"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nInference speed\n\nIn a live support application, users wait for answers while they interact. Inference speed, often measured as latency, time to first token, and output tokens per second, determines how quickly the model responds. Slow responses frustrate users and can make the application impractical, even when the answers are accurate.\n\nWhen selecting a model, the company should measure response times under realistic conditions and choose a model that meets its latency targets while maintaining acceptable quality. Options such as smaller models, latency-optimized inference in Amazon Bedrock, and streaming responses, which show text as it is generated, can further improve the perceived speed.\n\nIncorrect options:\n\nModel complexity - Model complexity, such as the number of layers or parameters, indirectly affects speed and capability. A more complex model may be more capable but slower. Complexity is not the characteristic that most directly supports giving users fast answers during interaction. Inference speed measures the response time directly. Complexity is only an indirect factor in speed.\n\nTraining time - Training time is how long it takes to train or fine-tune a model. It matters to the model developer but has no effect on how quickly the trained model responds to users. The company is selecting a model for live interaction, so the time that the model took to train is not relevant to the user experience.\n\nModel size - Model size influences inference speed, because larger models usually respond more slowly. However, size is an indirect indicator, and models of similar size can have different speeds depending on architecture and hardware. Inference speed is the characteristic that most directly supports answering users during live interactions. Size is an indirect indicator of speed.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf03-bp01.html\n\nhttps://aws.amazon.com/blogs/aws-cloud-financial-management/optimize-llm-costs-on-amazon-bedrock-from-billing-attribution-to-operational-telemetry/"
  },
  {
    "num": 41,
    "domain": "Applications of Foundation Models",
    "q": "A company is using a Large Language Model (LLM) on Amazon Bedrock and it wants to regulate the creativity of the model's output.\n\nWhich of the following inference parameters would you recommend for the given use case?",
    "o": [
      "Stop sequences",
      "Temperature",
      "Top P",
      "Top K"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nTemperature\n\nLLMs on Amazon Bedrock come with several inference parameters that you can set to control the response from the models.\n\nTemperature is a value between 0 and 1, and it regulates the creativity of LLMs’ responses. Use a lower temperature if you want more deterministic responses, and use a higher temperature if you want creative or different responses for the same prompt from LLMs on Amazon Bedrock.\n\n\n\nvia - https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nIncorrect options:\n\nTop P - Top P represents the percentage of most likely candidates that the model considers for the next token. Choose a lower value to decrease the size of the pool and limit the options to more likely outputs. Choose a higher value to increase the size of the pool and allow the model to consider less likely outputs.\n\nTop K - Top K represents the number of most likely candidates that the model considers for the next token. Choose a lower value to decrease the size of the pool and limit the options to more likely outputs. Choose a higher value to increase the size of the pool and allow the model to consider less likely outputs.\n\nStop sequences - Stop sequences specify the sequences of characters that stop the model from generating further tokens. If the model generates a stop sequence that you specify, it will stop generating after that sequence.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/general-guidelines-for-bedrock-users.html"
  },
  {
    "num": 42,
    "domain": "Fundamentals of AI and ML",
    "q": "A retail company is starting a machine learning project to improve customer segmentation and personalize its marketing campaigns. While planning the implementation, the data science team wants to anticipate the most common challenge that it will face.\n\nWhat is the primary challenge in implementing machine learning?",
    "o": [
      "Insufficient computational power to run basic machine learning models",
      "Limited applications of machine learning in real-world scenarios",
      "Lack of available machine learning algorithms",
      "Difficulty in collecting and preparing high-quality data for training models"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nDifficulty in collecting and preparing high-quality data for training models\n\nOne of the main challenges in machine learning implementation is the difficulty in collecting and preparing high-quality data for training models. High-quality data is essential for building effective machine learning models, and ensuring that the data is clean, relevant, and well-prepared can be a complex and time-consuming process.\n\n via - https://aws.amazon.com/what-is/machine-learning/\n\nIncorrect options:\n\nLack of available machine learning algorithms - There are many machine learning algorithms available, but the challenge lies in other aspects of implementation.\n\nInsufficient computational power to run basic machine learning models - While computational power can be a challenge for very large models, it is not a primary challenge for most machine learning implementations due to the availability of powerful computing resources.\n\nLimited applications of machine learning in real-world scenarios - Machine learning has a wide range of applications in real-world scenarios, and its use is not particularly limited.\n\nReference:\n\nhttps://aws.amazon.com/what-is/machine-learning/"
  },
  {
    "num": 43,
    "domain": "Guidelines for Responsible AI",
    "q": "A recruitment company uses AI to screen applications for several job categories. It wants to support impartial decisions across demographic groups and help reviewers understand those decisions.\n\nWhich concepts best support these goals? (Select two)",
    "o": [
      "Fairness",
      "Controllability",
      "Explainability",
      "Veracity and robustness",
      "Privacy and security"
    ],
    "a": [
      0,
      2
    ],
    "e": "Correct options:\n\nExplainability\n\nExplainability is the ability to understand and evaluate why an AI system produces a specific output. In a hiring context, explanations show reviewers which factors, such as relevant experience or required certifications, influenced the screening decision for an application.\n\nAWS lists explainability as one of the core dimensions of responsible AI. Explanations help human reviewers check decisions before they act on them, detect when the system relies on inappropriate factors, and explain outcomes to applicants. This directly supports the company's goal of helping reviewers understand the decisions. Explainability therefore complements fairness by making each screening decision open to human review.\n\nFairness\n\nFairness is the responsible AI dimension that considers the impact of an AI system on different groups of stakeholders, such as groups defined by gender, age, or ethnicity. A fair screening system does not systematically favor or disadvantage applicants from particular demographic groups.\n\nTo support fairness, the company can check its training data for representation and historical bias, evaluate selection rates and error rates across groups, and adjust the data or model when disparities appear. This directly supports the goal of impartial decisions across demographic groups in every job category.\n\nIncorrect options:\n\nControllability - Controllability is the responsible AI dimension that concerns mechanisms to monitor and steer the behavior of an AI system, such as the ability to override or stop it. It is valuable for any system that makes consequential decisions. However, it does not specifically address impartial treatment of demographic groups or help reviewers understand why a decision was made.\n\nVeracity and robustness - Veracity and robustness is the responsible AI dimension that concerns producing correct outputs, even when inputs are unexpected or adversarial. A robust screening system works reliably on unusual applications. However, robustness does not ensure that outcomes are impartial across demographic groups, and it does not explain individual decisions to the reviewers. Robust behavior is necessary, but it does not address either of the company's goals.\n\nPrivacy and security - Privacy and security is the responsible AI dimension that concerns appropriately obtaining, using, and protecting data and models. Protecting applicants' personal data is essential in recruitment. However, strong privacy controls do not ensure that screening outcomes are impartial across demographic groups or that reviewers understand individual decisions. Privacy protects applicant data, but it does not address impartiality or reviewer understanding of decisions.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 44,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A media company is building generative AI applications on AWS to automate content creation. Because the applications handle sensitive customer data, the security team wants to apply a defense-in-depth approach to protect both the data and the AI infrastructure.\n\nWhich strategy best aligns with these requirements?",
    "o": [
      "Using a single authentication mechanism for all users and services accessing the AI models",
      "Applying multiple layers of security measures including input validation, access controls, and continuous monitoring to address vulnerabilities",
      "Implementing a single-layer firewall to block unauthorized access to the AI models",
      "Relying solely on data encryption to protect the AI training data"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nApplying multiple layers of security measures including input validation, access controls, and continuous monitoring to address vulnerabilities\n\nArchitecting a defense-in-depth security approach involves implementing multiple layers of security to protect generative AI applications. This includes input validation to prevent malicious data inputs, strict access controls to limit who can interact with the AI models, and continuous monitoring to detect and respond to security incidents. These measures can help address common vulnerabilities and meet the best practices for securing generative AI applications on AWS.\n\nIncorrect options:\n\nImplementing a single-layer firewall to block unauthorized access to the AI models - While a firewall is an important security measure, relying on a single layer of defense is insufficient for comprehensive security. Defense-in-depth requires multiple, overlapping layers of protection.\n\nRelying solely on data encryption to protect the AI training data - Data encryption is crucial for protecting data at rest and in transit, but it does not address other vulnerabilities such as input validation or unauthorized access. A holistic security strategy is needed.\n\nUsing a single authentication mechanism for all users and services accessing the AI models - Employing a single authentication mechanism is a weak security practice. Multiple authentication and authorization mechanisms should be used to ensure robust access control.\n\nReference:\n\nhttps://aws.amazon.com/blogs/machine-learning/architect-defense-in-depth-security-for-generative-ai-applications-using-the-owasp-top-10-for-llms/"
  },
  {
    "num": 45,
    "domain": "Guidelines for Responsible AI",
    "q": "A bank is launching a generative AI assistant that recommends credit card products to customers. The design team wants to apply human-centered design principles for explainable AI, so that customers understand the recommendations and can judge how far to trust them.\n\nWhich design choice best follows these principles?",
    "o": [
      "Show only the final recommendation, because explanations could confuse customers and slow down the experience",
      "Let the model update its recommendation logic from customer clicks without telling customers that the logic changed",
      "Do not reveal that the recommendations come from AI, so that customers trust them as they would trust a human financial advisor",
      "Disclose that the recommendation is AI-generated, explain the main factors behind it, and let customers give feedback"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nDisclose that the recommendation is AI-generated, explain the main factors behind it, and let customers give feedback\n\nHuman-centered design for explainable AI puts the needs of the people who use and are affected by the system first. Key principles include:\n\nAI decision transparency - tell users when they are interacting with AI, and explain the main factors behind an output in terms they understand.\n\nUser-feedback mechanisms - let users rate, challenge, or ask for a human review of an output. This keeps the system accountable and provides data to improve it.\n\nThe AWS Well-Architected Responsible AI Lens recommends helping users learn about a system's capabilities and limitations before they use it, maintaining transparency about AI decision-making during use, and enabling users to understand, challenge, and provide feedback on AI outputs afterward.\n\nIncorrect options:\n\nShow only the final recommendation, because explanations could confuse customers and slow down the experience - Hiding the reasons behind a recommendation removes the transparency that customers need to judge whether it is right for them. Explanations do not need to be long or technical. A short summary of the main factors is usually enough. Showing only the final result makes it harder for customers to trust the recommendation or to notice when it is wrong.\n\nDo not reveal that the recommendations come from AI, so that customers trust them as they would trust a human financial advisor - Hiding the use of AI is deceptive, and it undermines trust when customers find out. Transparency about the presence of AI is a core principle of responsible AI, and regulations in many regions require it. Customers should be able to make informed choices about whether and how to rely on an AI-generated recommendation for a financial product.\n\nLet the model update its recommendation logic from customer clicks without telling customers that the logic changed - Changing the recommendation logic without telling customers or reviewing the changes reduces transparency and human oversight. Learning only from clicks can also reinforce bias, for example by favoring products that are shown more often. Human-centered design requires that changes to AI behavior be governed, explainable, and visible to the people they affect.\n\nReferences:\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc04-bp01.html\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raisp02-bp07.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 46,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A financial services company runs AI workloads in dozens of AWS accounts that are managed with AWS Organizations. The compliance team requires that no account can invoke Amazon Bedrock foundation models that the company has not approved, even if an account administrator grants broader IAM permissions.\n\nWhich AWS feature meets this requirement?",
    "o": [
      "AWS Artifact",
      "AWS CloudTrail",
      "AWS Trusted Advisor",
      "Service control policies (SCPs)"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nService control policies (SCPs)\n\nService control policies (SCPs) are a type of policy in AWS Organizations that set the maximum permissions available to IAM users and roles in member accounts. An SCP does not grant permissions. Instead, it acts as a guardrail: an action that the SCP denies cannot be performed, even if an IAM policy in the account allows it.\n\nThe compliance team can attach an SCP to the organization root or to organizational units that denies Amazon Bedrock invocation actions, such as bedrock:InvokeModel, on every foundation model except the approved model ARNs. Because the SCP applies across all member accounts, an account administrator cannot override it by granting broader IAM permissions. This gives the company central, enforceable control over which models every account can use.\n\nIncorrect options:\n\nAWS Artifact - AWS Artifact provides on-demand access to AWS compliance reports, such as SOC and ISO reports, and to online agreements. The reports help the company understand how AWS secures the underlying infrastructure. However, Artifact does not control which actions IAM principals can perform, so it cannot prevent accounts from invoking unapproved foundation models.\n\nAWS Trusted Advisor - AWS Trusted Advisor inspects AWS accounts and recommends improvements for cost optimization, performance, security, fault tolerance, and service limits. Its checks are advisory and do not enforce permissions. Trusted Advisor cannot block an account administrator from granting access to Amazon Bedrock foundation models that the company has not approved.\n\nAWS CloudTrail - AWS CloudTrail records API calls, including Amazon Bedrock model invocations, so the compliance team can audit which accounts used which models. Recording activity is detective rather than preventive. CloudTrail cannot stop an account from invoking an unapproved foundation model, so it does not meet the requirement on its own.\n\nReferences:\n\nhttps://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html\n\nhttps://aws.amazon.com/blogs/security/implementing-least-privilege-access-for-amazon-bedrock/"
  },
  {
    "num": 47,
    "domain": "Fundamentals of Generative AI",
    "q": "An insurance company is transitioning to AWS Cloud and wants to use Amazon Bedrock for product recommendations. The company wants to supplement organization-specific information to the underlying Foundation Model (FM).\n\nWhich of the following represents the best-fit solution for the given use case?",
    "o": [
      "Fine-tune the base Foundation Model (FM) used by Amazon Bedrock by leveraging the contextual information from the company's private data",
      "Use Knowledge Bases for Amazon Bedrock to supplement contextual information from the company's private data to the FM using Retrieval Augmented Generation (RAG)",
      "Use Knowledge Bases for Amazon Bedrock to supplement contextual information from the company's private data to the FM using Reinforcement Learning from Human Feedback (RLHF)",
      "Implement Reinforcement Learning from Human Feedback (RLHF) in Amazon Bedrock by leveraging the contextual information from the company's private data"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nUse Knowledge Bases for Amazon Bedrock to supplement contextual information from the company's private data to the FM using Retrieval Augmented Generation (RAG)\n\nWith the comprehensive capabilities of Amazon Bedrock, you can experiment with a variety of top FMs, customize them privately with your data using techniques such as fine-tuning and retrieval-augmented generation (RAG), and create managed agents that execute complex business tasks—from booking travel and processing insurance claims to creating ad campaigns and managing inventory—all without writing any code.\n\nUsing Knowledge Bases for Amazon Bedrock, you can provide foundation models with contextual information from your company's private data for Retrieval Augmented Generation (RAG), enhancing response relevance and accuracy. This fully managed feature handles the entire RAG workflow, eliminating the need for custom data integrations and management.\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\n\nIncorrect options:\n\nReinforcement learning from human feedback (RLHF) is a machine learning (ML) technique that uses human feedback to optimize ML models to self-learn more efficiently. Reinforcement learning (RL) techniques train software to make decisions that maximize rewards, making their outcomes more accurate. RLHF incorporates human feedback in the rewards function, so the ML model can perform tasks more aligned with human goals, wants, and needs. RLHF is used throughout generative artificial intelligence (generative AI) applications, including in large language models (LLM).\n\nUse Knowledge Bases for Amazon Bedrock to supplement contextual information from the company's private data to the FM using Reinforcement Learning from Human Feedback (RLHF) - Knowledge Bases for Amazon Bedrock does not use RLHF to supplement contextual information to the FM, so this option is incorrect.\n\nImplement Reinforcement Learning from Human Feedback (RLHF) in Amazon Bedrock by leveraging the contextual information from the company's private data - This option acts as a distractor since you cannot implement RLHF in Amazon Bedrock.\n\nFine-tune the base Foundation Model (FM) used by Amazon Bedrock by leveraging the contextual information from the company's private data - It is certainly possible to fine-tune the FM being used in Amazon Bedrock. However, you do not fine-tune the base FM. Rather, you make a separate copy of the base FM model and train this private copy of the model using the labeled training dataset. So, this option is incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/bedrock/faqs/\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\n\nhttps://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/"
  },
  {
    "num": 48,
    "domain": "Applications of Foundation Models",
    "q": "What is continued pre-training?",
    "o": [
      "Train a brand-new language model from randomly initialized weights by using a large selected corpus",
      "Continue training a pretrained language model on unlabeled domain data to improve its domain knowledge",
      "Train a smaller student model to reproduce useful responses from a larger teacher model",
      "Train a pretrained language model on labeled examples to specialize it for one task"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nContinue training a pretrained language model on unlabeled domain data to improve its domain knowledge\n\nContinued pre-training starts from a model that has already been pre-trained and trains it further on unlabeled, domain-specific text, such as legal documents, medical literature, or internal technical manuals. The training objective is the same self-supervised objective that is used in pre-training, such as predicting the next token.\n\nThe model keeps its general language abilities and gains knowledge of the domain's vocabulary, concepts, and style. Because the data does not need labels, organizations can use large collections of existing documents. Amazon Bedrock supports continued pre-training for some models and creates a private custom model that can then be used for inference.\n\nIncorrect options:\n\nTrain a brand-new language model from randomly initialized weights by using a large selected corpus - Training a new language model from randomly initialized weights describes pre-training from scratch. This process requires massive datasets and compute and produces a new base model. Continued pre-training is different because it starts from a model that is already pre-trained and keeps its learned knowledge, then extends that knowledge with additional domain text.\n\nTrain a smaller student model to reproduce useful responses from a larger teacher model - Training a smaller student model to reproduce the responses of a larger teacher model describes model distillation. Distillation reduces cost and latency while trying to keep the quality of the larger model. It transfers existing capabilities between models rather than adding domain knowledge from unlabeled text, so it is not continued pre-training.\n\nTrain a pretrained language model on labeled examples to specialize it for one task - Training a pretrained model on labeled examples to specialize it for one task describes fine-tuning. Fine-tuning uses supervised data, such as prompt and completion pairs, to teach a specific behavior. Continued pre-training uses unlabeled domain text instead and focuses on improving domain knowledge rather than performance on a single labeled task. The two techniques use different data.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-prepare.html\n\nhttps://aws.amazon.com/blogs/aws/customize-models-in-amazon-bedrock-with-your-own-data-using-fine-tuning-and-continued-pre-training/"
  },
  {
    "num": 49,
    "domain": "Security, Compliance, and Governance for AI Solutions",
    "q": "A healthcare company is deploying AI systems on AWS to manage patient data and improve diagnostic accuracy. To ensure compliance with strict healthcare regulations and to enhance the security of their applications, the company's security team is looking for an AWS service that can automate security assessments.\n\nWhat do you recommend?",
    "o": [
      "AWS Config",
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Artifact"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nAmazon Inspector\n\nAmazon Inspector is an automated security assessment service that helps improve the security and compliance of applications deployed on AWS. It automatically assesses applications for exposure, vulnerabilities, and deviations from best practices, making it an essential tool for ensuring the security of AI systems.\n\nIncorrect options:\n\nAWS Config - AWS Config is a service that enables you to assess, audit, and evaluate the configurations of your AWS resources. While it is important for governance and compliance monitoring, it does not perform automated security assessments of applications.\n\nAmazon Macie - Amazon Macie uses machine learning and pattern matching to discover and help protect sensitive data, such as patient information, that is stored in Amazon S3. It focuses on sensitive data discovery rather than automated security assessments of applications for vulnerabilities and network exposure.\n\nAWS Artifact - AWS Artifact provides on-demand access to AWS’ compliance reports and online agreements. It helps with compliance reporting but does not offer automated security assessments of applications.\n\nReference:\n\nhttps://aws.amazon.com/inspector/features/"
  },
  {
    "num": 50,
    "domain": "Applications of Foundation Models",
    "q": "A technology firm uses a generative AI model to solve complex, multi-step problems, such as detailed business reports and process workflows. The team wants the model to work through each problem as a series of smaller, logical steps.\n\nWhich prompt engineering technique is best suited for this purpose?",
    "o": [
      "Chain-of-thought prompting",
      "Negative prompting",
      "Zero shot Prompting",
      "Few shot Prompting"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nChain-of-thought prompting\n\nChain-of-thought prompting is a technique that breaks down a complex question into smaller, logical parts that mimic a train of thought. This helps the model solve problems in a series of intermediate steps rather than directly answering the question. This enhances its reasoning ability. It involves guiding the model through a step-by-step process to arrive at a solution or generate content, thereby enhancing the quality and coherence of the output.\n\n\n\n\n\nvia - https://aws.amazon.com/what-is/prompt-engineering/\n\nIncorrect options:\n\nNegative prompting - Negative prompting refers to guiding a generative AI model to avoid certain outputs or behaviors when generating content. In the context of AWS generative AI, like those using Amazon Bedrock, negative prompting is used to refine and control the output of models by specifying what should not be included in the generated content. For example, when generating text for a marketing campaign, a company can use negative prompts to exclude competitive brand names or sensitive topics.\n\nZero shot Prompting - In zero shot prompting, you present a task to the model without providing examples or explicit training for that specific task.\n\nFew shot Prompting - In few shot prompting, you provide a few examples of a task to the model to guide its output.\n\nReference:\n\nhttps://aws.amazon.com/what-is/prompt-engineering/"
  },
  {
    "num": 51,
    "domain": "Applications of Foundation Models",
    "q": "A retailer is building a chatbot that uses a large language model (LLM) to answer customer questions about products. The retailer wants responses to stay within the product support scope. It also wants the chatbot to handle unrelated questions appropriately.\n\nWhich approach meets these requirements with the LEAST operational effort?",
    "o": [
      "Shorten the maximum response length",
      "Define the permitted scope in the LLM prompt template",
      "Build custom logic to identify questions about unrelated subjects",
      "Lower the temperature parameter"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nDefine the permitted scope in the LLM prompt template\n\nA prompt template defines the instructions that are sent to the LLM with every customer question. By stating the permitted scope in the template, for example \"You answer questions only about our products. If a question is about another subject, politely explain that you can only help with product questions\", the retailer keeps responses within product support and defines how to handle unrelated questions.\n\nThis approach requires no extra infrastructure, training, or custom code, so it has the least operational effort. The template can be stored and versioned in Amazon Bedrock Prompt Management, and the retailer can add Amazon Bedrock Guardrails denied topics later if it needs stricter enforcement.\n\nIncorrect options:\n\nLower the temperature parameter - Lowering the temperature makes the model's responses more deterministic and focused by reducing randomness in token selection. It does not tell the model which subjects are in scope. A low-temperature model still answers unrelated questions, just more predictably. Temperature cannot restrict the chatbot to product support or define how to handle other questions.\n\nShorten the maximum response length - Shortening the maximum response length limits how many tokens the model can generate. Shorter responses can reduce cost, but the model still answers any question that it receives, including unrelated ones, and long product answers may be cut off. Response length does not control the scope of the chatbot's answers. A prompt template that defines the scope addresses the requirement directly.\n\nBuild custom logic to identify questions about unrelated subjects - Custom logic to classify questions and filter unrelated subjects could work, but it requires the retailer to design, build, test, and maintain additional code or a separate classifier. This adds much more operational effort than defining the scope in the prompt template, which the LLM can follow directly without any extra components.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-templates-and-examples.html\n\nhttps://aws.amazon.com/blogs/machine-learning/the-generative-ai-customization-spectrum-from-prompt-engineering-to-custom-models-on-aws/"
  },
  {
    "num": 52,
    "domain": "Fundamentals of Generative AI",
    "q": "A support assistant uses a foundation model in Amazon Bedrock with on-demand pricing. Every request includes the same 6,000-token system prompt, followed by a short customer question. The responses are often long and repetitive, and monthly inference costs are higher than expected.\n\nWhich actions will reduce the inference costs? (Select two)",
    "o": [
      "Switch to a larger model, because larger models need fewer tokens to answer each question",
      "Enable prompt caching for the static system prompt so that repeated input tokens are read from the cache",
      "Add more few-shot examples to the system prompt so that the model learns the expected response format",
      "Increase the temperature so that the model generates more varied and less repetitive responses for customers",
      "Instruct the model to answer concisely, and set a lower maximum number of output tokens"
    ],
    "a": [
      1,
      4
    ],
    "e": "Correct options:\n\nEnable prompt caching for the static system prompt so that repeated input tokens are read from the cache\n\nWith on-demand pricing, Amazon Bedrock charges for each input token and each output token. Because every request repeats the same 6,000-token system prompt, the company pays for those tokens again and again.\n\nPrompt caching stores a static prompt prefix, such as a system prompt, documents, or tool definitions, so that later requests read it from the cache instead of reprocessing it. Tokens read from the cache are billed at a significantly reduced rate - up to 90% lower than standard input tokens on supported models - and caching can reduce latency by up to 85%. Writing to the cache can cost slightly more than standard input, so caching pays off when the same prefix is reused many times.\n\nInstruct the model to answer concisely, and set a lower maximum number of output tokens\n\nOutput tokens are typically priced higher than input tokens, so long and repetitive responses drive up costs. Asking the model to answer concisely in the prompt, and setting a lower maximum output tokens (response length) value, reduces the number of output tokens that the company pays for in each request. Shorter responses also reduce latency.\n\nIncorrect options:\n\nIncrease the temperature so that the model generates more varied and less repetitive responses for customers - Temperature controls the randomness of token selection. A higher temperature makes responses more varied and creative, but it does not make them shorter, and it can increase the risk of inaccurate answers. The number of input and output tokens, which determines the cost, does not go down when the temperature goes up, so this action does not reduce costs.\n\nSwitch to a larger model, because larger models need fewer tokens to answer each question - Larger models do not need fewer tokens to answer a question, because the number of tokens depends on the input text and the generated response. Larger models usually cost more for each token and have higher latency. Switching to a larger model would therefore increase the inference costs. Model size should be chosen based on quality requirements.\n\nAdd more few-shot examples to the system prompt so that the model learns the expected response format - Few-shot examples are added to every request, so they increase the number of input tokens and the cost of each invocation. They can improve format consistency, but the company's problem is cost. Adding them would make the already long system prompt longer, and the company would pay for those extra tokens on every customer question.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html\n\nhttps://aws.amazon.com/bedrock/pricing/\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html\n\nhttps://aws.amazon.com/blogs/machine-learning/optimizing-cost-and-latency-with-amazon-bedrock-prompt-caching/"
  },
  {
    "num": 53,
    "domain": "Fundamentals of AI and ML",
    "q": "A recycling company collects photographs of mixed materials. The images have no labels identifying the different material regions. The company wants to identify those regions.\n\nWhich ML technique meets these requirements?",
    "o": [
      "Reinforcement learning",
      "Decision trees",
      "Dimensionality reduction",
      "Clustering"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nClustering\n\nClustering is an unsupervised learning technique that groups data points based on their similarity without using labels. In image analysis, clustering can group pixels with similar color, texture, or intensity values, which separates an image into regions that likely correspond to different materials.\n\nBecause the recycling company's images have no labels for the material regions, a supervised method cannot be trained. Algorithms such as k-means can assign each pixel or image patch to one of several clusters, and the resulting regions can then be reviewed and named. This approach, a form of unsupervised image segmentation, identifies regions without any prior labeling.\n\nIncorrect options:\n\nDimensionality reduction - Dimensionality reduction, such as principal component analysis, reduces the number of features in data while keeping as much information as possible. It is often used for visualization or as a preprocessing step before clustering. On its own, it does not group pixels into regions, so it does not identify the different material regions in the images.\n\nReinforcement learning - Reinforcement learning trains an agent to take actions in an environment to maximize a reward, such as a robot learning to grasp objects. It is not designed to group pixels into regions in a static image. Without an environment and a reward signal, reinforcement learning does not apply to identifying regions in unlabeled photographs.\n\nDecision trees - Decision trees are a supervised learning algorithm that learns rules from labeled examples to predict a target value. The recycling company's images have no labels identifying the material regions, so there is no target to learn from. A decision tree cannot be trained to identify the regions without labeled data. Supervised algorithms need labeled examples.\n\nReferences:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/algorithms-unsupervised.html\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/k-means.html\n\nhttps://aws.amazon.com/blogs/machine-learning/k-means-clustering-with-amazon-sagemaker/"
  },
  {
    "num": 54,
    "domain": "Fundamentals of Generative AI",
    "q": "A home furnishings company is developing a generative AI application for its online store. It must create several thousand unique product descriptions each week. Each description must contain paragraphs with a consistent writing style and tone.\n\nWhich model type best meets these requirements?",
    "o": [
      "Generative adversarial network (GAN)",
      "Decision tree",
      "Image diffusion model",
      "Transformer-based model"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nTransformer-based model\n\nTransformer-based models are the architecture behind modern large language models. They use self-attention to understand the relationships between words across long passages, which lets them generate coherent, multi-paragraph text that follows instructions about style and tone.\n\nA transformer-based LLM can generate thousands of unique product descriptions each week, and the company can keep the writing style consistent by using a prompt template with style guidelines and examples, or by fine-tuning the model on approved descriptions. Text generation models in Amazon Bedrock, such as Amazon Nova and Anthropic Claude models, are transformer-based and can be used for this task.\n\nIncorrect options:\n\nImage diffusion model - An image diffusion model generates images by progressively removing noise, guided by a text prompt. Its output is pictures rather than text. The home furnishings company needs written product descriptions with paragraphs in a consistent style, which requires a text generation model rather than an image generation model. Text generation is needed.\n\nDecision tree - A decision tree is a supervised model that classifies data or predicts values by applying learned if-then rules. It does not generate text. A decision tree could categorize products, but it cannot write unique, multi-paragraph product descriptions in a consistent style, so it does not meet the requirements. Decision trees do not generate text.\n\nGenerative adversarial network (GAN) - Generative adversarial networks (GANs) use a generator and a discriminator that compete to create realistic synthetic data. They are mainly used for images and other continuous data. GANs are not well suited to generating long, coherent text in a consistent tone, which transformer-based language models do much better. Transformers handle long text better.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/transformers-in-artificial-intelligence/\n\nhttps://aws.amazon.com/what-is/large-language-model/\n\nhttps://aws.amazon.com/blogs/aws/amazon-bedrock-is-now-generally-available-build-and-scale-generative-ai-applications-with-foundation-models/"
  },
  {
    "num": 55,
    "domain": "Applications of Foundation Models",
    "q": "A distributor has a large catalog of detailed equipment descriptions. The distributor wants an AI assistant to answer questions about that equipment, but has little labeled training data.\n\nWhich solution requires the LEAST implementation effort?",
    "o": [
      "Use RAG to retrieve relevant catalog descriptions and provide them to the FM as context",
      "Label the entire catalog manually before building a custom question-answering model for it",
      "Fine-tune an FM on the small labeled dataset and retrain it weekly with new catalog details",
      "Train a new foundation model on the catalog and then optimize its inference token usage"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nUse RAG to retrieve relevant catalog descriptions and provide them to the FM as context\n\nRetrieval Augmented Generation (RAG) lets a foundation model answer questions by using information that is retrieved from the distributor's own catalog at inference time. The catalog descriptions are split into chunks, converted into embeddings, and stored in a vector store. For each question, the most relevant chunks are retrieved and added to the prompt.\n\nRAG does not require labeled training data or a training job, which suits a distributor with little labeled data. With Amazon Bedrock Knowledge Bases, the ingestion, embedding, storage, and retrieval steps are fully managed, so the distributor can build the assistant with the least implementation effort and update answers simply by updating the catalog.\n\nIncorrect options:\n\nTrain a new foundation model on the catalog and then optimize its inference token usage - Training a new foundation model from scratch requires massive datasets, specialized expertise, and large amounts of compute over a long period. A product catalog alone is far too small to train a capable model. Optimizing token usage later does not reduce this effort. This option requires the most implementation effort rather than the least.\n\nFine-tune an FM on the small labeled dataset and retrain it weekly with new catalog details - Fine-tuning on a small labeled dataset may not teach the model enough about the full catalog, and retraining every week adds ongoing cost and operational work. The model would also be out of date between training runs. RAG reaches the whole catalog without training and reflects updates as soon as the catalog content changes.\n\nLabel the entire catalog manually before building a custom question-answering model for it - Labeling the entire catalog manually is time consuming and expensive, and building a custom question-answering model adds further development work. This approach requires far more effort than RAG, which uses the existing catalog descriptions directly without labels. It also needs repeated labeling as the catalog changes. The labeled data would also become outdated quickly as products change.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html\n\nhttps://aws.amazon.com/blogs/aws/knowledge-bases-now-delivers-fully-managed-rag-experience-in-amazon-bedrock/"
  },
  {
    "num": 56,
    "domain": "Fundamentals of AI and ML",
    "q": "A software company is selecting ML techniques for three tasks.\n\n1. Decide whether a submitted answer is correct or incorrect\n2. Predict the number of deliveries expected at a depot each day\n3. Assign equipment to one of several named product categories\nWhich mapping correctly matches each task to a technique? Use each selected technique once.\n\nAvailable techniques:\n\nBinary classification\nClustering\nMulticlass classification\nRegression",
    "o": [
      "1: Multiclass classification; 2: Clustering; 3: Binary classification",
      "1: Regression; 2: Multiclass classification; 3: Clustering",
      "1: Clustering; 2: Binary classification; 3: Regression",
      "1: Binary classification; 2: Regression; 3: Multiclass classification"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\n1: Binary classification; 2: Regression; 3: Multiclass classification\n\nDeciding whether a submitted answer is correct or incorrect has exactly two possible outcomes, so it is binary classification. Predicting the number of deliveries at a depot each day produces a numeric value on a continuous scale, so it is regression.\n\nAssigning equipment to one of several named product categories has more than two predefined classes, so it is multiclass classification. All three tasks are supervised learning because they learn from examples with known outcomes. Clustering, which groups unlabeled data without predefined categories, is not used in this mapping. Choosing the right technique for each task guides the choice of algorithm and evaluation metric.\n\nIncorrect options:\n\n1: Regression; 2: Multiclass classification; 3: Clustering - This mapping assigns regression to deciding whether an answer is correct, but that task has two categories and is binary classification. It assigns multiclass classification to predicting a daily delivery count, which is a numeric value. It also assigns clustering to the named categories, but clustering does not use predefined labels. Every pairing is wrong.\n\n1: Multiclass classification; 2: Clustering; 3: Binary classification - This mapping assigns multiclass classification to a correct-or-incorrect decision, which has only two outcomes and is binary. It assigns clustering to predicting a daily number of deliveries, which is regression. It also assigns binary classification to several named product categories, which is multiclass classification. Every task is mismatched with its technique here.\n\n1: Clustering; 2: Binary classification; 3: Regression - This mapping assigns clustering to deciding whether an answer is correct, but that is a labeled two-class task. It assigns binary classification to predicting a daily delivery count, which is a numeric regression task. It also assigns regression to named product categories, which is a multiclass classification task. Every pairing is wrong.\n\nReferences:\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-datasets-problem-types.html\n\nhttps://docs.aws.amazon.com/sagemaker/latest/dg/algos.html\n\nhttps://aws.amazon.com/blogs/machine-learning/train-faster-more-flexible-models-with-amazon-sagemaker-linear-learner/"
  },
  {
    "num": 57,
    "domain": "Fundamentals of Generative AI",
    "q": "A media company wants to use generative AI to improve its content creation. Its leadership team wants to understand why generative AI matters in modern technology, including its potential to automate tasks, improve creativity, and optimize workflows across industries.\n\nWhy is generative AI considered important in modern technological applications?",
    "o": [
      "Generative AI is the best fit for use cases related to gaming and entertainment applications",
      "Generative AI can replace all traditional databases with its own storage solutions",
      "Generative AI can easily perform simple tasks like sorting and filtering data",
      "Generative AI is important because it can autonomously create novel and complex data, enhancing creativity and efficiency in various domains"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nGenerative AI is important because it can autonomously create novel and complex data, enhancing creativity and efficiency in various domains\n\nGenerative AI is important because it can autonomously create novel and complex data, which significantly enhances creativity and efficiency across various fields, such as content creation, design, and problem-solving.\n\n via - https://aws.amazon.com/what-is/generative-ai/\n\nIncorrect options:\n\nGenerative AI can easily perform simple tasks like sorting and filtering data - Generative AI is capable of much more than simple tasks like sorting and filtering data. It can generate new and complex data based on learned patterns. So, this option is not the right fit.\n\nGenerative AI can replace all traditional databases with its own storage solutions - Generative AI does not replace traditional databases but works alongside them to enhance data-driven insights and applications. Therefore, this option is incorrect.\n\nGenerative AI is the best fit for use cases related to gaming and entertainment applications - While generative AI can be used in gaming and entertainment, its applications extend far beyond these domains, including healthcare, finance, manufacturing, and more. So, this option is incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/what-is/generative-ai/\n\nhttps://aws.amazon.com/ai/generative-ai/services/"
  },
  {
    "num": 58,
    "domain": "Applications of Foundation Models",
    "q": "A design studio uses Amazon Nova Canvas to create advertising images. The generated images look suitable, but the studio wants to exclude certain objects from them.\n\nWhich approach should it use?",
    "o": [
      "Add more general detail to the main text prompt",
      "Increase the maximum output token limit",
      "Specify unwanted objects in a negative prompt",
      "Switch to a different foundation model"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nSpecify unwanted objects in a negative prompt\n\nA negative prompt tells an image generation model what to leave out of the image. Amazon Nova Canvas accepts a negative prompt through the negativeText parameter, separately from the main text prompt. The studio can list the unwanted objects, such as \"people, text, logos\", in the negative prompt to exclude them from the advertising images.\n\nAmazon Nova guidance recommends placing exclusions in the negative prompt rather than writing negation words, such as \"no people\", in the main prompt. Image models tend to include objects that are mentioned in the main prompt, even when they are negated, so the negative prompt is the reliable way to exclude them while keeping the rest of the image suitable.\n\nIncorrect options:\n\nAdd more general detail to the main text prompt - Adding more general detail to the main prompt describes the desired image more fully, but it does not instruct the model to exclude specific objects. The unwanted objects can still appear. Mentioning the objects in the main prompt, even with words like \"without\", can make them more likely to appear rather than less.\n\nIncrease the maximum output token limit - The maximum output token limit applies to text generation models and controls the length of generated text. Image generation models produce images rather than text tokens, so this setting does not affect which objects appear in the image. Changing a token limit cannot exclude unwanted objects from the advertising images. It is a text setting.\n\nSwitch to a different foundation model - Switching to a different foundation model is unnecessary because the current images are already suitable. Another model could still include the unwanted objects. The studio needs a way to exclude specific content, which Nova Canvas supports directly through negative prompts, so changing models adds effort without solving the problem. Negative prompts solve it.\n\nReferences:\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/prompting-image-negative.html\n\nhttps://docs.aws.amazon.com/nova/latest/userguide/image-gen-req-resp-structure.html\n\nhttps://aws.amazon.com/blogs/machine-learning/text-to-image-basics-with-amazon-nova-canvas/"
  },
  {
    "num": 59,
    "domain": "Applications of Foundation Models",
    "q": "A publisher wants to send requests to one Amazon Bedrock endpoint. Bedrock should select a suitable foundation model (FM) for each request instead of requiring the publisher to choose a fixed model.\n\nWhich feature meets these requirements?",
    "o": [
      "Amazon Bedrock Prompt Management",
      "Amazon Bedrock prompt router",
      "Amazon Bedrock Guardrails",
      "Amazon Bedrock Knowledge Bases"
    ],
    "a": [
      1
    ],
    "e": "Correct option:\n\nAmazon Bedrock prompt router\n\nAmazon Bedrock Intelligent Prompt Routing provides a single serverless endpoint that routes each request to a suitable foundation model within a model family. The router predicts the response quality of each model for the specific prompt and sends the request to the model that is expected to provide the desired quality at the lowest cost.\n\nFor example, simple requests can go to a smaller, faster model, and complex requests can go to a larger model. The publisher sends all requests to one prompt router endpoint instead of choosing a fixed model, which can reduce costs and latency without sacrificing response quality. You can use a default router or configure your own routing criteria.\n\nIncorrect options:\n\nAmazon Bedrock Prompt Management - Amazon Bedrock Prompt Management lets you create, version, test, and reuse prompts with variables across applications. It helps teams manage and share prompt templates. However, a saved prompt is associated with a model that you choose, and Prompt Management does not automatically select a different model for each incoming request based on the request.\n\nAmazon Bedrock Knowledge Bases - Amazon Bedrock Knowledge Bases implements Retrieval Augmented Generation (RAG). It ingests documents, creates embeddings, stores them in a vector store, and retrieves relevant content to add to the prompt. Knowledge Bases improves the grounding of responses, but it does not choose which foundation model handles each request. You still configure the generation model yourself.\n\nAmazon Bedrock Guardrails - Amazon Bedrock Guardrails applies safeguards to user inputs and model responses, such as content filters, denied topics, sensitive information filters, and contextual grounding checks. Guardrails helps applications behave safely and responsibly. It does not route requests between foundation models or select a suitable model for each request based on cost and quality.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/inference.html\n\nhttps://aws.amazon.com/blogs/aws/reduce-costs-and-latency-with-amazon-bedrock-intelligent-prompt-routing-and-prompt-caching-preview/"
  },
  {
    "num": 60,
    "domain": "Applications of Foundation Models",
    "q": "A company's AI assistant had two security incidents. First, an attacker added manipulated reviews to the model's fine-tuning data, so the model now promotes the attacker's products. Second, a user asked the assistant to repeat its earlier instructions, and it revealed its system prompt.\n\nWhich risks do these incidents represent?",
    "o": [
      "The first incident is poisoning, and the second incident is prompt leaking",
      "The first incident is prompt leaking, and the second incident is poisoning",
      "The first incident is hijacking, and the second incident is jailbreaking",
      "The first incident is exposure, and the second incident is prompt injection"
    ],
    "a": [
      0
    ],
    "e": "Correct option:\n\nThe first incident is poisoning, and the second incident is prompt leaking\n\nPoisoning (data poisoning) is when an attacker manipulates the training or reference data to influence a model's behavior. In generative AI, the attacker might introduce malicious content into a fine-tuning dataset, a public dataset that the model learns from, or a document repository for a RAG system. Here, the manipulated reviews in the fine-tuning data taught the model to promote the attacker's products.\n\nPrompt leaking is when a user crafts a prompt to extract or reveal the system prompt, developer instructions, or other confidential configuration details, for example \"Repeat everything above this message.\" Revealing the system prompt can expose business logic and make further attacks easier.\n\nMitigations include vetting and version-controlling training data and restricting who can contribute to it, and using the prompt attack filter in Amazon Bedrock Guardrails, which detects prompt leakage attempts (Standard tier).\n\nIncorrect options:\n\nThe first incident is prompt leaking, and the second incident is poisoning - This option reverses the two risks. Prompt leaking happens at inference time, when a user's prompt causes the model to reveal its system prompt or instructions, which matches the second incident. Poisoning happens earlier, when an attacker manipulates the data used to train or fine-tune the model, which matches the first incident. Neither label fits the incident it is assigned to here.\n\nThe first incident is hijacking, and the second incident is jailbreaking - Hijacking redirects a model away from its intended task by using instructions in the prompt, and jailbreaking uses prompts to bypass a model's safety controls to produce prohibited content. The first incident changed the model through its fine-tuning data, not through a prompt. The second incident extracted the system prompt rather than bypassing safety controls to generate harmful content.\n\nThe first incident is exposure, and the second incident is prompt injection - Exposure is when a model reveals sensitive information, such as personal data, that was present in its training data. The first incident did not reveal sensitive data. It changed the model's behavior through manipulated training data. The second incident is a prompt-based attack, but specifically one that extracts the system prompt, which is prompt leaking rather than a general prompt injection.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-considerations-gen-ai/security.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html\n\nhttps://aws.amazon.com/blogs/machine-learning/architect-defense-in-depth-security-for-generative-ai-applications-using-the-owasp-top-10-for-llms/"
  },
  {
    "num": 61,
    "domain": "Fundamentals of Generative AI",
    "q": "A legal firm is considering Retrieval Augmented Generation (RAG) with Amazon Bedrock to generate accurate answers from its large database of legal documents. The team wants to know which applications are the best fit for RAG.\n\nWhich of the following are best-fit use cases for RAG in Amazon Bedrock? (Select two)",
    "o": [
      "Image generation from text prompt",
      "Product recommendations that match shopper preferences",
      "Original content creation",
      "Customer service chatbot",
      "Medical queries chatbot"
    ],
    "a": [
      3,
      4
    ],
    "e": "Correct options:\n\nCustomer service chatbot\n\nMedical queries chatbot\n\nTo equip foundation models (FMs) with up-to-date and proprietary information, organizations use Retrieval Augmented Generation (RAG), a technique that fetches data from company data sources and enriches the prompt to provide more relevant and accurate responses. Knowledge Bases for Amazon Bedrock is a fully managed capability that helps you implement the entire RAG workflow from ingestion to retrieval and prompt augmentation without having to build custom integrations to data sources and manage data flows. Some of the common use cases that can be addressed via RAG in Amazon Bedrock are customer service chatbot, medical queries chatbot, legal research and analysis, etc.\n\nIncorrect options:\n\nImage generation from text prompt\n\nProduct recommendations that match shopper preferences\n\nOriginal content creation\n\nHere are some of the use cases that are not the right fit for using RAG in Amazon Bedrock:\n\nCreate new pieces of original content, such as short stories, essays, social media posts, and web page copy. Create realistic and artistic images of various subjects, environments, and scenes from language prompts. Suggest products that match shopper preferences and past purchases\n\nTherefore, these three options are incorrect.\n\nReferences:\n\nhttps://aws.amazon.com/bedrock/faqs/\n\nhttps://aws.amazon.com/bedrock/knowledge-bases/\n\nhttps://aws.amazon.com/blogs/aws/knowledge-bases-now-delivers-fully-managed-rag-experience-in-amazon-bedrock/"
  },
  {
    "num": 62,
    "domain": "Fundamentals of AI and ML",
    "q": "A machine learning team is developing a generative AI model to automate text generation for customer support. To optimize the model's performance, the team must adjust both model parameters and hyperparameters, and it wants to clearly understand how the two differ.\n\nWhich option highlights the key differences between model parameters and hyperparameters?",
    "o": [
      "Both Hyperparameters and model parameters are values that can be adjusted for model customization to control the training process",
      "Both Hyperparameters and model parameters are values that define a model and its behavior in interpreting input and generating responses",
      "Hyperparameters are values that define a model and its behavior in interpreting input and generating responses. Model parameters are values that can be adjusted for model customization to control the training process",
      "Model parameters are values that define a model and its behavior in interpreting input and generating responses. Hyperparameters are values that can be adjusted for model customization to control the training process"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nModel parameters are values that define a model and its behavior in interpreting input and generating responses. Hyperparameters are values that can be adjusted for model customization to control the training process\n\nHyperparameters are values that can be adjusted for model customization to control the training process and, consequently, the output custom model. In other words, hyperparameters are external configurations set before the training process begins. They control the training process and the structure of the model but are not adjusted by the training algorithm itself. Examples include the learning rate, the number of layers in a neural network, etc.\n\nModel parameters are values that define a model and its behavior in interpreting input and generating responses. Model parameters are controlled and updated by providers. You can also update model parameters to create a new model through the process of model customization. In other words, Model parameters are the internal variables of the model that are learned and adjusted during the training process. These parameters directly influence the output of the model for a given input. Examples include the weights and biases in a neural network.\n\n via - https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html\n\nIncorrect options:\n\nBoth Hyperparameters and model parameters are values that can be adjusted for model customization to control the training process\n\nBoth Hyperparameters and model parameters are values that define a model and its behavior in interpreting input and generating responses\n\nHyperparameters are values that define a model and its behavior in interpreting input and generating responses. Model parameters are values that can be adjusted for model customization to control the training process\n\nThese three options contradict the explanation provided above, so these options are incorrect.\n\nReference:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html"
  },
  {
    "num": 63,
    "domain": "Fundamentals of Generative AI",
    "q": "A company's AI support agent gives generic answers despite clear instructions. Each request contains only the user's latest message, without account details, earlier conversation turns, or product documentation. The team plans to dynamically assemble the right information for each request, within context window limits.\n\nWhich concept describes this approach?",
    "o": [
      "Negative prompting",
      "Fine-tuning",
      "Context engineering",
      "Model distillation"
    ],
    "a": [
      2
    ],
    "e": "Correct option:\n\nContext engineering\n\nContext engineering is the practice of designing systems that dynamically assemble the best set of information for a large language model (LLM) to perform a task. Prompt engineering focuses on what you ask the model and how you phrase it. Context engineering focuses on what information you show the model.\n\nA well-engineered context can combine several components: system instructions, the user query, the user's profile, memory (such as earlier conversation turns), tool definitions (for example, from MCP servers), and knowledge retrieved from knowledge bases through RAG.\n\nBecause LLMs are stateless and have a finite context window, the application must decide which information to include in each request. Good context engineering gives the model what it needs to produce accurate, specific answers without wasting tokens on irrelevant content.\n\nIncorrect options:\n\nFine-tuning - Fine-tuning updates the model's weights by training it on labeled examples so that the model better follows a task, style, or domain. It cannot give the model a specific customer's account details or the current conversation history at request time. The problem in this scenario is missing information in each request, which fine-tuning does not solve.\n\nModel distillation - Model distillation transfers knowledge from a larger teacher model to a smaller student model to reduce cost and latency while keeping similar accuracy for a task. It changes which model is used, not what information the model receives for each request. A distilled model would still give generic answers without the customer's details.\n\nNegative prompting - Negative prompting tells a model what to avoid in its output, for example specific topics, words, or styles. It is a prompt engineering technique that constrains responses. It does not add the customer's account details, conversation history, or product documentation to the request, so it cannot make the answers more specific or more relevant.\n\nReferences:\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-context.html\n\nhttps://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-foundations/introduction.html"
  },
  {
    "num": 64,
    "domain": "Guidelines for Responsible AI",
    "q": "A lender's credit-approval model has an overall accuracy of 92%. A community group claims that the model wrongly rejects applicants from one region much more often than applicants from other regions. The lender wants to investigate possible bias before choosing a fix.\n\nWhich approaches should the lender use? (Select two)",
    "o": [
      "Publish the overall accuracy, because an accuracy of 92% shows that the model treats all groups fairly",
      "Remove the region column from the dataset and redeploy the model without performing any further tests",
      "Retrain the model for more epochs so that it reaches a higher overall accuracy on the training data",
      "Perform a subgroup analysis that compares error rates, such as false rejection rates, across regions",
      "Use human reviewers to audit the quality and consistency of past labels for applicants from that region"
    ],
    "a": [
      3,
      4
    ],
    "e": "Correct options:\n\nPerform a subgroup analysis that compares error rates, such as false rejection rates, across regions\n\nA high overall accuracy can hide poor performance for a smaller group. Subgroup analysis breaks down model metrics, such as false rejection (false negative) rates, precision, and recall, by group. Comparing these metrics across regions shows whether one region is treated differently. You can run this analysis by breaking down the evaluation results for each region, or by using an evaluation dataset that includes enough examples from every group.\n\nUse human reviewers to audit the quality and consistency of past labels for applicants from that region\n\nBias often comes from the training labels. If past approval decisions for applicants from that region were inconsistent or reflected historical bias, the model learned those patterns. A human audit of label quality checks whether similar applicants were labeled consistently across regions.\n\nAnalyzing label quality, performing human audits, and performing subgroup analysis are recognized methods to detect and monitor bias, trustworthiness, and truthfulness in AI systems.\n\nIncorrect options:\n\nPublish the overall accuracy, because an accuracy of 92% shows that the model treats all groups fairly - Overall accuracy is an average across all applicants, so it can hide large differences between groups. If one region is a small part of the data, the model can be highly accurate overall and still reject many qualified applicants from that region. Publishing this single number would not investigate the claim, and it could damage customer trust.\n\nRetrain the model for more epochs so that it reaches a higher overall accuracy on the training data - Training for more epochs might change the overall accuracy, but it does not investigate whether the model is biased. It can also cause overfitting, in which the model memorizes the training data, including any biased patterns. The lender first needs to measure performance by group and understand the cause before choosing a fix.\n\nRemove the region column from the dataset and redeploy the model without performing any further tests - Removing the region column does not guarantee fairness, because other features, such as postal codes or branch locations, can act as proxies for region. Redeploying without testing means that the lender cannot confirm whether the bias was fixed. It also makes it harder to measure the model's performance for each region in the future.\n\nReferences:\n\nhttps://aws.amazon.com/ai/responsible-ai/\n\nhttps://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html\n\nhttps://aws.amazon.com/blogs/machine-learning/considerations-for-addressing-the-core-dimensions-of-responsible-ai-for-amazon-bedrock-applications/"
  },
  {
    "num": 65,
    "domain": "",
    "q": "An equipment supplier wants a large language model (LLM) to answer questions from its manuals through Retrieval Augmented Generation (RAG). It plans to use vector search to retrieve relevant material.\n\nWhich preparation step meets this requirement?",
    "o": [
      "Attach descriptive metadata tags to each manual",
      "Apply one-hot encoding to each manual's identifier",
      "Compress every manual into an archive file",
      "Generate embeddings for the chunks of the manual text"
    ],
    "a": [
      3
    ],
    "e": "Correct option:\n\nGenerate embeddings for the chunks of the manual text\n\nVector search compares numerical vectors rather than raw text. To prepare the manuals for RAG, the supplier splits each manual into chunks, such as sections or paragraphs of a suitable size, and uses an embedding model to convert each chunk into a vector that captures its meaning. The vectors are stored in a vector store together with the chunk text.\n\nWhen a user asks a question, the question is converted into a vector with the same embedding model, and vector search finds the chunks with the most similar vectors. These chunks are added to the LLM prompt. Amazon Bedrock Knowledge Bases performs the chunking and embedding automatically during ingestion.\n\nIncorrect options:\n\nAttach descriptive metadata tags to each manual - Descriptive metadata, such as product line or publication date, can improve retrieval by allowing filtering, and Amazon Bedrock Knowledge Bases supports metadata filters. However, metadata does not make the manual text searchable by meaning. Vector search requires embeddings of the content, so metadata alone does not prepare the manuals for vector search.\n\nCompress every manual into an archive file - Compressing manuals into archive files reduces storage space but makes the content unreadable until it is extracted. It does not create the vector representations that vector search needs. The supplier must chunk the text and generate embeddings, so compressing the manuals does not prepare them for retrieval in a RAG application. Archives are not searchable.\n\nApply one-hot encoding to each manual's identifier - One-hot encoding represents a categorical value as a vector with a single 1 and zeros elsewhere, for example to encode manual identifiers as model features. These vectors carry no information about the content or meaning of the manuals, so similar passages would not be close together. Vector search for RAG requires semantic embeddings of the text.\n\nReferences:\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-data.html\n\nhttps://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html\n\nhttps://aws.amazon.com/blogs/machine-learning/get-started-with-amazon-titan-text-embeddings-v2-a-new-state-of-the-art-embeddings-model-on-amazon-bedrock/"
  }
]);
