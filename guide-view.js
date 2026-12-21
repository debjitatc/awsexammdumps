(function () {
  "use strict";

  const SELF_TEST_ITEMS = [
    { q: "1. An FM must answer from the latest HR policies without retraining.", a: "RAG with Bedrock Knowledge Bases." },
    { q: "2. A model flags 10 payments as fraud. 8 are real. There were 20 real fraud cases. Precision and recall?", a: "Precision = 8/10 = 80%. Recall = 8/20 = 40%." },
    { q: "3. Which service turns a scanned invoice into text and fields?", a: "Amazon Textract." },
    { q: "4. Which service finds sentiment in customer reviews?", a: "Amazon Comprehend." },
    { q: "5. Which tool detects bias in a trained model?", a: "SageMaker Clarify." },
    { q: "6. A task always follows fixed rules (calculate a tax amount). Use AI?", a: "No. Use traditional software." },
    { q: "7. Which service finds PII stored in S3?", a: "Amazon Macie." },
    { q: "8. Which service shows who called a particular API?", a: "AWS CloudTrail." },
    { q: "9. A business analyst with no coding skill wants a prediction model.", a: "SageMaker Canvas." },
    { q: "10. Cheapest first step to improve FM output?", a: "Prompt engineering." },
    { q: "11. A bank bot must never give medical advice and must hide card numbers.", a: "Bedrock Guardrails." },
    { q: "12. Nightly scoring of 1 million customers, nobody waiting.", a: "Batch inference." },
    { q: "13. Which is better for a regulated loan decision: a simple model or a big FM?", a: "A simple, explainable model." },
    { q: "14. What do Trainium and Inferentia do?", a: "AWS chips for training (Trainium) and for inference (Inferentia)." }
  ];

  window.renderPdfStudyGuide = function renderPdfStudyGuide() {
    const root = document.getElementById("tab-guide");
    if (!root) return;

    root.innerHTML = `
      <article class="pdf-book">
        <!-- PAGE 1: COVER HERO -->
        <section class="pdf-cover">
          <div class="pdf-cover-top">
            <div class="pdf-cover-copy">
              <span class="pdf-cover-code">EXAM CODE AIF-C01</span>
              <h2 class="pdf-cover-title">AWS Certified<br />AI Practitioner</h2>
              <p class="pdf-cover-sub">Complete study guide in simple English</p>
              <p class="pdf-cover-meta">Every topic &bull; real examples &bull; diagrams &bull; exam tricks</p>
              <div class="pdf-cover-actions">
                <a class="btn btn-primary btn-sm" href="AWS_AI_Practitioner_Study_Guide%20(1).pdf" target="_blank" rel="noopener noreferrer">Open Original PDF</a>
                <button class="btn btn-cover-ghost btn-sm" id="guideToDrillBtn">Drill 80 Questions &rarr;</button>
                <button class="btn btn-cover-ghost btn-sm" id="guideToExamBtn">65-Q Mock Exam</button>
                <button class="btn btn-cover-ghost btn-sm" id="guideToUdemyBtn">Udemy 6&times;65 Exams</button>
              </div>
            </div>
            <div class="pdf-cover-art" aria-hidden="true">
              <svg viewBox="0 0 210 210" class="cover-rings-svg">
                <circle cx="105" cy="105" r="95" fill="rgba(37,99,235,0.22)" stroke="#3b82f6" stroke-width="2" />
                <circle cx="105" cy="122" r="74" fill="rgba(109,90,230,0.26)" stroke="#7c3aed" stroke-width="2" />
                <circle cx="105" cy="142" r="52" fill="rgba(15,157,138,0.28)" stroke="#14b8a6" stroke-width="2" />
                <circle cx="105" cy="162" r="30" fill="rgba(234,139,22,0.4)" stroke="#f59e0b" stroke-width="2" />
              </svg>
            </div>
          </div>
          <div class="pdf-cover-stripe"></div>
          <div class="pdf-cover-stats">
            <div class="pdf-stat-box"><strong>25+</strong><span>diagrams and charts so you can SEE each idea</span></div>
            <div class="pdf-stat-box"><strong>4 types</strong><span>of boxes: Exam tip, Real example, Trap, Remember</span></div>
            <div class="pdf-stat-box"><strong>470 Qs</strong><span>80 rapid drill + 390 Udemy (6&times;65) + 65-Q mock</span></div>
          </div>
        </section>

        <!-- PAGE 2: START HERE & CONTENTS -->
        <section class="pdf-sheet" id="sec-start">
          <div class="sec-banner sec-navy">
            <div class="sec-banner-text">
              <h3>Start here</h3>
              <p>How to use this guide for your exam</p>
            </div>
          </div>

          <p class="pdf-p">
            This exam is about <strong>choosing the right tool</strong>, not building anything. Almost every question gives you a business problem and a clue, and asks for the <strong>best AWS service or idea</strong>. For every topic, this guide gives you a plain-English meaning, a real example, a visual diagram, and the trick the exam uses.
          </p>

          <div class="box-legend-stack">
            <div class="callout callout-tip"><strong>EXAM TIP</strong> Orange box = something the exam loves to test.</div>
            <div class="callout callout-example"><strong>REAL EXAMPLE</strong> Teal box = a real-life example so the idea sticks.</div>
            <div class="callout callout-trap"><strong>COMMON TRAP</strong> Red box = a wrong answer that looks right. Learn these.</div>
            <div class="callout callout-remember"><strong>REMEMBER</strong> Purple box = a short memory trick.</div>
          </div>

          <h4 class="pdf-h4">Contents (Jump to Section)</h4>
          <div class="toc-grid">
            <a href="#sec-1" class="toc-item"><span class="toc-num">1</span> Vocabulary you must know cold</a>
            <a href="#sec-2" class="toc-item"><span class="toc-num">2</span> When AI is NOT the answer</a>
            <a href="#sec-3" class="toc-item"><span class="toc-num">3</span> AWS AI services: know the job of each</a>
            <a href="#sec-4" class="toc-item"><span class="toc-num">4</span> The big comparisons</a>
            <a href="#sec-5" class="toc-item"><span class="toc-num">5</span> Machine learning basics</a>
            <a href="#sec-6" class="toc-item"><span class="toc-num">6</span> Generative AI in depth</a>
            <a href="#sec-7" class="toc-item"><span class="toc-num">7</span> Responsible AI</a>
            <a href="#sec-8" class="toc-item"><span class="toc-num">8</span> Security, compliance and governance</a>
            <a href="#sec-9" class="toc-item"><span class="toc-num">9</span> How to answer exam questions</a>
            <a href="#sec-10" class="toc-item"><span class="toc-num">10</span> Study plan &amp; interactive self-test</a>
          </div>

          <h4 class="pdf-h4">The exam at a glance</h4>
          <ul class="pdf-ul">
            <li>About <strong>65 questions</strong> in <strong>90 minutes</strong>. Pass mark: <strong>700 out of 1000</strong>. Questions are multiple choice, multiple response, ordering, matching and case study.</li>
            <li>You do <strong>not</strong> write code. You pick the right service or concept.</li>
            <li>There is no penalty for wrong answers, so <strong>answer every question</strong>.</li>
          </ul>
          <div class="pdf-domain-bars">
            <div class="pbar-row"><span>1 AI &amp; ML fundamentals</span><div class="pbar-track"><div class="pbar-fill" style="width:20%;background:#2563eb;"></div></div><strong>20%</strong></div>
            <div class="pbar-row"><span>2 Generative AI fundamentals</span><div class="pbar-track"><div class="pbar-fill" style="width:24%;background:#6d5ae6;"></div></div><strong>24%</strong></div>
            <div class="pbar-row"><span>3 Applications of foundation models</span><div class="pbar-track"><div class="pbar-fill" style="width:28%;background:#ea8b16;"></div></div><strong>28%</strong></div>
            <div class="pbar-row"><span>4 Responsible AI</span><div class="pbar-track"><div class="pbar-fill" style="width:14%;background:#0f9d8a;"></div></div><strong>14%</strong></div>
            <div class="pbar-row"><span>5 Security, compliance &amp; governance</span><div class="pbar-track"><div class="pbar-fill" style="width:14%;background:#d9383a;"></div></div><strong>14%</strong></div>
          </div>
          <p class="pdf-note">Domain weights are approximate. Domain 3 (using foundation models) and Domain 2 (GenAI basics) together are over half of the exam.</p>
        </section>

        <!-- SECTION 1: VOCABULARY -->
        <section class="pdf-sheet" id="sec-1">
          <div class="sec-banner sec-navy">
            <span class="sec-badge" style="background:#ea8b16;">1</span>
            <div class="sec-banner-text">
              <h3>Vocabulary you must know cold</h3>
              <p>Meaning in plain words + a real example for each term</p>
            </div>
          </div>

          <h4 class="pdf-h4">1.1 The AI family tree</h4>
          <p class="pdf-p">Think of circles inside circles. <strong>Everything below is a smaller part of what is above it.</strong></p>
          <div class="two-col-diagram">
            <div class="diagram-frame">
              <svg viewBox="0 0 260 250" class="pdf-svg" role="img" aria-label="AI nested hierarchy">
                <circle cx="130" cy="125" r="115" fill="#e2e8f0" stroke="#1e293b" stroke-width="2" />
                <text x="130" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">AI</text>
                <circle cx="130" cy="144" r="90" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
                <text x="130" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Machine Learning</text>
                <circle cx="130" cy="162" r="65" fill="#ede9fe" stroke="#6d5ae6" stroke-width="2" />
                <text x="130" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">Deep Learning</text>
                <circle cx="130" cy="182" r="39" fill="#fed7aa" stroke="#ea8b16" stroke-width="2" />
                <text x="130" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">GenAI</text>
                <text x="130" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">LLMs</text>
              </svg>
            </div>
            <div class="family-list">
              <div><span class="dot-tag" style="background:#0f294a;"></span><strong>AI</strong> &ndash; Machines doing tasks that need human-like thinking. <span class="ex-green">Example: spam filter, chess program</span></div>
              <div><span class="dot-tag" style="background:#2563eb;"></span><strong>Machine Learning</strong> &ndash; A part of AI that <strong>learns patterns from data</strong> instead of hand-written rules. <span class="ex-green">Example: predict house price from past sales</span></div>
              <div><span class="dot-tag" style="background:#6d5ae6;"></span><strong>Deep Learning</strong> &ndash; ML with many-layer neural networks. Great for images, sound, text. <span class="ex-green">Example: phone unlocks with your face</span></div>
              <div><span class="dot-tag" style="background:#ea8b16;"></span><strong>GenAI / LLM</strong> &ndash; <strong>Creates new content</strong> (text, images, code). An LLM predicts the next token. <span class="ex-green">Example: assistant drafts an email reply</span></div>
            </div>
          </div>

          <p class="pdf-p">
            <strong>Foundation model (FM)</strong> is a very big model pre-trained on huge, broad data that can be adapted to many jobs. One FM can summarise, translate and answer questions without being rebuilt. An <strong>LLM</strong> is one kind of FM that works with text. Examples: Claude, Amazon Titan, Amazon Nova, Llama.
          </p>
          <div class="callout callout-remember"><strong>REMEMBER</strong> AI &gt; ML &gt; Deep learning &gt; GenAI. If an option says &ldquo;GenAI is a part of deep learning&rdquo;, that is correct.</div>

          <h4 class="pdf-h4">1.2 Training vs inference</h4>
          <p class="pdf-p"><strong>Training</strong> is the model <em>studying</em> (slow, costly, done rarely). <strong>Inference</strong> is the model <em>answering a question</em> with what it learned (happens on every request). The exam asks which kind of inference fits a situation:</p>
          <div class="four-cards">
            <div class="mini-card mc-blue">
              <div class="mc-head">REAL-TIME</div>
              <div class="mc-body">Instant answer in milliseconds. Someone is waiting.<p class="ex-green"><strong>Example:</strong> Card fraud check while the customer is at the till.</p></div>
            </div>
            <div class="mini-card mc-teal">
              <div class="mc-head">BATCH</div>
              <div class="mc-body">Big pile of data, offline. Nobody is waiting.<p class="ex-green"><strong>Example:</strong> Every night, score 1 million customers for churn risk.</p></div>
            </div>
            <div class="mini-card mc-purple">
              <div class="mc-head">ASYNCHRONOUS</div>
              <div class="mc-body">Large or slow jobs. Request is queued, result comes later.<p class="ex-green"><strong>Example:</strong> Analyse a 1 GB video, get a notification when done.</p></div>
            </div>
            <div class="mini-card mc-orange">
              <div class="mc-head">SERVERLESS</div>
              <div class="mc-body">No servers to manage. Pay per use. Good for rare or spiky traffic.<p class="ex-green"><strong>Example:</strong> A small internal bot used a few times a day.</p></div>
            </div>
          </div>
          <div class="callout callout-tip"><strong>EXAM TIP</strong> Clue words: &ldquo;immediately / while the customer waits&rdquo; = real-time. &ldquo;Nightly / millions of records / no rush&rdquo; = batch. &ldquo;Large file, long processing&rdquo; = asynchronous. &ldquo;Rarely used / unpredictable&rdquo; = serverless.</div>

          <h4 class="pdf-h4">1.3 Three ways a machine learns</h4>
          <div class="three-cards">
            <div class="mini-card mc-blue">
              <div class="mc-head">SUPERVISED</div>
              <div class="mc-body">
                <svg viewBox="0 0 180 78" class="mini-svg">
                  <rect x="6" y="4" width="168" height="70" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                  <line x1="90" y1="8" x2="90" y2="70" stroke="#64748b" stroke-dasharray="4 3"/>
                  <text x="48" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#ea8b16">spam</text>
                  <text x="132" y="18" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">not spam</text>
                  <circle cx="32" cy="36" r="4" fill="#ea8b16"/><circle cx="52" cy="52" r="4" fill="#ea8b16"/><circle cx="66" cy="33" r="4" fill="#ea8b16"/>
                  <circle cx="112" cy="38" r="4" fill="#2563eb"/><circle cx="136" cy="56" r="4" fill="#2563eb"/><circle cx="152" cy="34" r="4" fill="#2563eb"/>
                </svg>
                <strong>Has the answers (labels).</strong> Learns from examples.
                <p class="ex-green"><strong>Example:</strong> emails marked spam / not spam; predict a house price.</p>
              </div>
            </div>
            <div class="mini-card mc-teal">
              <div class="mc-head">UNSUPERVISED</div>
              <div class="mc-body">
                <svg viewBox="0 0 180 78" class="mini-svg">
                  <rect x="6" y="4" width="168" height="70" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                  <circle cx="44" cy="34" r="20" fill="none" stroke="#64748b" stroke-dasharray="3 3"/>
                  <circle cx="38" cy="30" r="3.5" fill="#475569"/><circle cx="48" cy="38" r="3.5" fill="#475569"/><circle cx="36" cy="40" r="3.5" fill="#475569"/>
                  <circle cx="122" cy="34" r="20" fill="none" stroke="#64748b" stroke-dasharray="3 3"/>
                  <circle cx="116" cy="30" r="3.5" fill="#475569"/><circle cx="128" cy="36" r="3.5" fill="#475569"/><circle cx="118" cy="42" r="3.5" fill="#475569"/>
                  <circle cx="156" cy="60" r="3" fill="#475569"/>
                </svg>
                <strong>No labels.</strong> Finds groups or odd items by itself.
                <p class="ex-green"><strong>Example:</strong> group customers into segments; spot strange spending.</p>
              </div>
            </div>
            <div class="mini-card mc-purple">
              <div class="mc-head">REINFORCEMENT</div>
              <div class="mc-body">
                <svg viewBox="0 0 180 78" class="mini-svg">
                  <rect x="6" y="4" width="168" height="70" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
                  <rect x="16" y="25" width="48" height="26" rx="5" fill="#ede9fe" stroke="#6d5ae6"/>
                  <text x="40" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">Agent</text>
                  <rect x="116" y="25" width="48" height="26" rx="5" fill="#ede9fe" stroke="#6d5ae6"/>
                  <text x="140" y="42" text-anchor="middle" font-size="9" font-weight="700" fill="#5b21b6">World</text>
                  <path d="M66 31 H112" stroke="#6d5ae6" stroke-width="1.5"/>
                  <text x="89" y="26" text-anchor="middle" font-size="8" fill="#5b21b6">action</text>
                  <path d="M112 45 H66" stroke="#0f9d8a" stroke-width="1.5"/>
                  <text x="89" y="57" text-anchor="middle" font-size="8" fill="#0f9d8a">reward</text>
                </svg>
                <strong>Learns by trial.</strong> Rewards and penalties.
                <p class="ex-green"><strong>Example:</strong> game agent, robot; RLHF makes chatbots more helpful.</p>
              </div>
            </div>
          </div>
          <p class="pdf-p">Supervised learning has two jobs: <strong>classification</strong> (pick a category, e.g. spam or not spam) and <strong>regression</strong> (predict a number, e.g. a price). <strong>Self-supervised learning</strong> is how LLMs are pre-trained: hide a word in a sentence and predict it, so the text supplies its own answer.</p>

          <h4 class="pdf-h4">1.4 Tokens, context window and embeddings</h4>
          <p class="pdf-label">TEXT BECOMES TOKENS</p>
          <div class="token-strip">
            <span class="tok t-blue">Amazon</span>
            <span class="tok t-blue">Bed</span>
            <span class="tok t-orange">rock</span>
            <span class="tok t-teal">helps</span>
            <span class="tok t-teal">you</span>
            <span class="tok t-blue">build</span>
            <span class="tok t-teal">AI</span>
            <span class="tok t-purple">apps</span>
            <span class="tok t-gray">.</span>
            <span class="tok-note">9 tokens</span>
          </div>
          <p class="pdf-note">1 token &approx; 4 characters &approx; &frac34; of an English word. You are usually billed per token (input + output).</p>

          <p class="pdf-label">CONTEXT WINDOW = the most tokens the model can see at once (prompt + answer)</p>
          <div class="ctx-bar">
            <span style="width:14%;background:#0f294a;color:#fff;">System prompt</span>
            <span style="width:34%;background:#0f9d8a;color:#fff;">Retrieved chunks (RAG)</span>
            <span style="width:12%;background:#2563eb;color:#fff;">Question</span>
            <span style="width:24%;background:#ea8b16;color:#fff;">Answer</span>
            <span style="width:16%;background:#e2e8f0;color:#334155;">Free</span>
          </div>

          <div class="two-col-diagram">
            <div class="diagram-frame">
              <svg viewBox="0 0 320 190" class="pdf-svg" role="img" aria-label="Embedding vector meaning space">
                <rect x="4" y="4" width="312" height="182" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
                <ellipse cx="90" cy="68" rx="68" ry="44" fill="#eff6ff" stroke="#3b82f6" stroke-dasharray="4 3"/>
                <circle cx="52" cy="64" r="4" fill="#2563eb"/><text x="60" y="67" font-size="10" fill="#1d4ed8">car</text>
                <circle cx="98" cy="44" r="4" fill="#2563eb"/><text x="105" y="47" font-size="10" fill="#1d4ed8">automobile</text>
                <circle cx="52" cy="92" r="4" fill="#2563eb"/><text x="60" y="95" font-size="10" fill="#1d4ed8">truck</text>
                <circle cx="116" cy="86" r="4" fill="#2563eb"/><text x="123" y="89" font-size="10" fill="#1d4ed8">bus</text>
                <text x="82" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f9d8a">&starf; search: "auto"</text>

                <ellipse cx="242" cy="62" rx="58" ry="38" fill="#fefce8" stroke="#eab308" stroke-dasharray="4 3"/>
                <circle cx="222" cy="46" r="4" fill="#ea8b16"/><text x="229" y="49" font-size="10" fill="#b45309">apple</text>
                <circle cx="256" cy="65" r="4" fill="#ea8b16"/><text x="263" y="68" font-size="10" fill="#b45309">mango</text>
                <circle cx="226" cy="84" r="4" fill="#ea8b16"/><text x="233" y="87" font-size="10" fill="#b45309">banana</text>

                <ellipse cx="205" cy="145" rx="74" ry="32" fill="#f5f3ff" stroke="#7c3aed" stroke-dasharray="4 3"/>
                <circle cx="176" cy="134" r="4" fill="#6d5ae6"/><text x="183" y="137" font-size="10" fill="#5b21b6">credit</text>
                <circle cx="164" cy="154" r="4" fill="#6d5ae6"/><text x="171" y="157" font-size="10" fill="#5b21b6">loan</text>
                <circle cx="212" cy="162" r="4" fill="#6d5ae6"/><text x="219" y="165" font-size="10" fill="#5b21b6">mortgage</text>
              </svg>
              <div class="fig-cap">Meaning space (simplified to 2 numbers; real ones have hundreds)</div>
            </div>
            <div>
              <p class="pdf-p"><strong>What is an embedding?</strong><br/>A list of numbers that stores the <strong>meaning</strong> of text (or an image).</p>
              <p class="pdf-code">car &rarr; [0.21, &minus;0.54, 0.77, &hellip;]</p>
              <p class="pdf-p">Similar meaning = nearby numbers.</p>
              <p class="pdf-p"><strong>Why it matters:</strong> a search for &ldquo;auto&rdquo; finds &ldquo;car&rdquo; and &ldquo;automobile&rdquo; even though the words differ. This is how RAG finds the right paragraph. Vectors are stored in a <strong>vector database</strong>.</p>
            </div>
          </div>
          <p class="pdf-p"><strong>Chunking</strong> means cutting a long document into smaller pieces before you create embeddings. A 200-page policy might become many chunks of about 500 tokens, often overlapping a little. <strong>Too big</strong> = noisy and costly. <strong>Too small</strong> = the piece loses its meaning.</p>
          <p class="pdf-p"><strong>Vector databases</strong> store embeddings and find the closest ones fast. On AWS: Amazon OpenSearch Service, Aurora PostgreSQL (pgvector), RDS for PostgreSQL, Neptune, DocumentDB, MemoryDB. To create embeddings use an embedding model such as <strong>Amazon Titan Embeddings</strong>.</p>

          <h4 class="pdf-h4">1.5 Making a model use your own knowledge</h4>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Term</th><th>Plain meaning</th><th>Real example</th></tr></thead>
            <tbody>
              <tr><td><strong>RAG</strong></td><td>Look up relevant text from <em>your</em> data first, put it in the prompt, then let the model answer.</td><td>HR bot finds the leave policy paragraph, then answers.</td></tr>
              <tr><td><strong>Grounding</strong></td><td>Making the answer depend on real, trusted sources instead of the model&rsquo;s memory. RAG is the main way. It cuts <strong>hallucination</strong> (confident wrong answers).</td><td>Answer shows &ldquo;source: HR_Policy.pdf page 4&rdquo;.</td></tr>
              <tr><td><strong>Pre-training</strong></td><td>Train a model from zero on huge data. Extremely costly. Done by model builders.</td><td>Building a new Titan-style model.</td></tr>
              <tr><td><strong>Fine-tuning</strong></td><td>Train an existing model a bit more on <em>your</em> labeled examples so it learns a style, format or task.</td><td>Writes replies in your brand voice.</td></tr>
              <tr><td><strong>Model distillation</strong></td><td>A big &ldquo;teacher&rdquo; model trains a small &ldquo;student&rdquo; model to copy it on one task. Cheaper and faster.</td><td>Small model handles support replies at lower cost.</td></tr>
            </tbody>
          </table></div>

          <h4 class="pdf-h4">1.6 Prompts, settings and prompt management</h4>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Technique</th><th>What you do</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><strong>Zero-shot</strong></td><td>Give the task with no examples.</td><td>&ldquo;Summarise this email.&rdquo;</td></tr>
              <tr><td><strong>One / few-shot</strong></td><td>Show 1 to a few examples in the prompt.</td><td>Give 3 sample ticket &rarr; category pairs, then a new ticket.</td></tr>
              <tr><td><strong>Chain-of-thought</strong></td><td>Ask the model to think step by step. Helps with reasoning and maths.</td><td>&ldquo;Work this out step by step, then answer.&rdquo;</td></tr>
              <tr><td><strong>Role prompt</strong></td><td>Tell the model who to be.</td><td>&ldquo;You are a careful tax advisor&hellip;&rdquo;</td></tr>
              <tr><td><strong>Negative prompt</strong></td><td>Say what to avoid.</td><td>&ldquo;Do not mention competitors.&rdquo;</td></tr>
            </tbody>
          </table></div>

          <div class="diagram-frame">
            <svg viewBox="0 0 600 170" class="pdf-svg" role="img" aria-label="Low vs high temperature next-word probabilities">
              <text x="150" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">LOW temperature: steady, predictable</text>
              <text x="455" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">HIGH temperature: varied, creative</text>
              <line x1="40" y1="30" x2="40" y2="140" stroke="#94a3b8"/>
              <line x1="40" y1="140" x2="275" y2="140" stroke="#94a3b8"/>
              <rect x="52" y="47" width="32" height="93" fill="#2563eb"/><text x="68" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">84%</text>
              <rect x="96" y="128" width="32" height="12" fill="#2563eb"/><text x="112" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">11%</text>
              <rect x="140" y="135" width="32" height="5" fill="#2563eb"/><text x="156" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">4%</text>
              <rect x="184" y="138" width="32" height="2" fill="#2563eb"/><text x="200" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">1%</text>
              <rect x="228" y="140" width="32" height="0" fill="#2563eb"/><text x="244" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">0%</text>

              <line x1="330" y1="30" x2="330" y2="140" stroke="#94a3b8"/>
              <line x1="330" y1="140" x2="570" y2="140" stroke="#94a3b8"/>
              <rect x="342" y="92" width="32" height="48" fill="#ea8b16"/><text x="358" y="87" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">43%</text>
              <rect x="386" y="113" width="32" height="27" fill="#ea8b16"/><text x="402" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">24%</text>
              <rect x="430" y="120" width="32" height="20" fill="#ea8b16"/><text x="446" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">18%</text>
              <rect x="474" y="128" width="32" height="12" fill="#ea8b16"/><text x="490" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">11%</text>
              <rect x="518" y="134" width="32" height="6" fill="#ea8b16"/><text x="534" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">5%</text>

              <text x="68" y="153" text-anchor="middle" font-size="9.5" fill="#334155">blue</text><text x="112" y="153" text-anchor="middle" font-size="9.5" fill="#334155">clear</text><text x="156" y="153" text-anchor="middle" font-size="9.5" fill="#334155">cloudy</text><text x="200" y="153" text-anchor="middle" font-size="9.5" fill="#334155">grey</text><text x="244" y="153" text-anchor="middle" font-size="9.5" fill="#334155">falling</text>
              <text x="358" y="153" text-anchor="middle" font-size="9.5" fill="#334155">blue</text><text x="402" y="153" text-anchor="middle" font-size="9.5" fill="#334155">clear</text><text x="446" y="153" text-anchor="middle" font-size="9.5" fill="#334155">cloudy</text><text x="490" y="153" text-anchor="middle" font-size="9.5" fill="#334155">grey</text><text x="534" y="153" text-anchor="middle" font-size="9.5" fill="#334155">falling</text>
            </svg>
            <div class="fig-cap">Prompt: &ldquo;The sky is ___&rdquo; &rarr; the model picks the next word using these chances</div>
          </div>

          <ul class="pdf-ul">
            <li><strong>Temperature:</strong> low = steady and predictable, high = creative and varied.</li>
            <li><strong>Top-p / top-k:</strong> limit which words the model may pick from. <strong>Max tokens:</strong> cap the answer length. <strong>Stop sequences:</strong> text where the model must stop.</li>
            <li><strong>Prompt management and versioning:</strong> save prompts as reusable items with version numbers so you can test, roll back and share them. AWS: <strong>Amazon Bedrock Prompt Management</strong>.</li>
          </ul>

          <h4 class="pdf-h4">1.7 Agents and tools</h4>
          <p class="pdf-p"><strong>Agentic AI:</strong> the model does not only answer. It plans, uses tools, checks the result and repeats until the goal is done.</p>
          <div class="diagram-frame">
            <svg viewBox="0 0 650 130" class="pdf-svg" role="img" aria-label="Agentic AI loop">
              <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker></defs>
              <rect x="10" y="34" width="66" height="34" rx="6" fill="#e2e8f0" stroke="#475569"/><text x="43" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Goal</text>
              <rect x="94" y="34" width="94" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="141" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">Plan the steps</text>
              <rect x="206" y="34" width="84" height="34" rx="6" fill="#ede9fe" stroke="#6d5ae6"/><text x="248" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Pick a tool</text>
              <rect x="308" y="34" width="96" height="34" rx="6" fill="#fef3c7" stroke="#ea8b16"/><text x="356" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Act (call API)</text>
              <rect x="422" y="34" width="102" height="34" rx="6" fill="#ccfbf1" stroke="#0f9d8a"/><text x="473" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">Check result</text>
              <rect x="542" y="34" width="98" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="591" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Final answer</text>
              <path d="M76 51 H92 M188 51 H204 M290 51 H306 M404 51 H420 M524 51 H540" stroke="#475569" stroke-width="1.5" marker-end="url(#arr)"/>
              <path d="M473 34 V16 H141 V32" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr)"/>
              <text x="307" y="12" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">not done yet? repeat</text>
              <rect x="94" y="92" width="110" height="26" rx="5" fill="#fff7ed" stroke="#f59e0b"/><text x="149" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Orders API</text>
              <rect x="224" y="92" width="110" height="26" rx="5" fill="#fff7ed" stroke="#f59e0b"/><text x="279" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Payments API</text>
              <rect x="354" y="92" width="110" height="26" rx="5" fill="#fff7ed" stroke="#f59e0b"/><text x="409" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Email service</text>
              <rect x="484" y="92" width="116" height="26" rx="5" fill="#fff7ed" stroke="#f59e0b"/><text x="542" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">Knowledge Base</text>
            </svg>
          </div>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Term</th><th>Meaning</th><th>AWS example</th></tr></thead>
            <tbody>
              <tr><td><strong>Tool usage</strong></td><td>The model asks the app to run a function or API (weather, database, calculator).</td><td>Bedrock Agents calling your order API</td></tr>
              <tr><td><strong>Multi-agent</strong></td><td>Several specialist agents, often with a supervisor that splits the work.</td><td>Research agent + writer agent + reviewer agent</td></tr>
              <tr><td><strong>Workflow orchestration</strong></td><td>Controlling the order of steps in a process.</td><td>AWS Step Functions, Bedrock Flows</td></tr>
            </tbody>
          </table></div>

          <h4 class="pdf-h4">1.8 Measuring a model: performance metrics</h4>
          <p class="pdf-p">Use the fraud example below. A lazy model that says &ldquo;no fraud&rdquo; every time would be <strong>98% accurate</strong> and catch <strong>zero fraud</strong>. That is why accuracy alone is not enough.</p>
          <div class="two-col-diagram">
            <div class="cm-grid">
              <div></div><div class="cm-col-h">Model says FRAUD</div><div class="cm-col-h">Model says FINE</div>
              <div class="cm-row-h">Really fraud (20)</div>
              <div class="cm-cell cm-tp"><strong>8</strong><span>caught fraud (TP)</span></div>
              <div class="cm-cell cm-fn"><strong>12</strong><span>missed fraud (FN)</span></div>
              <div class="cm-row-h">Really fine (980)</div>
              <div class="cm-cell cm-fp"><strong>2</strong><span>false alarm (FP)</span></div>
              <div class="cm-cell cm-tn"><strong>978</strong><span>correctly cleared (TN)</span></div>
            </div>
            <div class="cm-bars">
              <div class="pbar-row"><span><strong>Accuracy</strong> (8+978)/1000</span><div class="pbar-track"><div class="pbar-fill" style="width:98.6%;background:#2563eb;"></div></div><strong>98.6%</strong></div>
              <div class="pbar-row"><span><strong>Precision</strong> 8/(8+2)</span><div class="pbar-track"><div class="pbar-fill" style="width:80%;background:#0f9d8a;"></div></div><strong>80%</strong></div>
              <div class="pbar-row"><span><strong>Recall</strong> 8/(8+12)</span><div class="pbar-track"><div class="pbar-fill" style="width:40%;background:#d9383a;"></div></div><strong>40%</strong></div>
              <div class="pbar-row"><span><strong>F1 score</strong> balance</span><div class="pbar-track"><div class="pbar-fill" style="width:53.3%;background:#ea8b16;"></div></div><strong>53.3%</strong></div>
            </div>
          </div>

          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Metric</th><th>Plain meaning</th><th>Use it when</th></tr></thead>
            <tbody>
              <tr><td><strong>Accuracy</strong></td><td>Share of all predictions that were right.</td><td>Classes are balanced.</td></tr>
              <tr><td><strong>Precision</strong></td><td>Of everything flagged, how many were truly positive? (&ldquo;When I say yes, am I right?&rdquo;)</td><td>False alarms are costly (blocking good customers).</td></tr>
              <tr><td><strong>Recall</strong></td><td>Of all real positives, how many did we catch? (&ldquo;Did I find them all?&rdquo;)</td><td>Missing one is costly (fraud, disease).</td></tr>
              <tr><td><strong>F1 score</strong></td><td>One number balancing precision and recall.</td><td>Classes are unbalanced and both matter.</td></tr>
              <tr><td><strong>AUC-ROC</strong></td><td>How well the model separates two classes.</td><td>Comparing classifiers.</td></tr>
              <tr><td><strong>RMSE / MAE</strong></td><td>Average size of the error for number predictions.</td><td>Regression.</td></tr>
              <tr><td><strong>ROUGE</strong></td><td>Overlap with a reference summary.</td><td>Judging summaries.</td></tr>
              <tr><td><strong>BLEU</strong></td><td>Overlap with a reference translation.</td><td>Judging translations.</td></tr>
              <tr><td><strong>BERTScore</strong></td><td>Similarity of <em>meaning</em>, using embeddings.</td><td>Quality beyond exact words.</td></tr>
              <tr><td><strong>Perplexity</strong></td><td>How &ldquo;surprised&rdquo; a language model is (lower is better).</td><td>Judging a language model.</td></tr>
            </tbody>
          </table></div>
          <div class="callout callout-remember"><strong>REMEMBER</strong> Precision = quality of the flags. Recall = coverage of the real cases. Cancer screening and fraud: favour recall. Spam filter blocking real mail: favour precision.</div>

          <h4 class="pdf-h4">Overfitting and underfitting</h4>
          <div class="diagram-frame">
            <svg viewBox="0 0 600 130" class="pdf-svg" role="img" aria-label="Underfitting vs Good fit vs Overfitting">
              <text x="100" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">UNDERFITTING</text>
              <rect x="20" y="24" width="160" height="82" fill="#fff" stroke="#cbd5e1"/>
              <line x1="28" y1="62" x2="172" y2="70" stroke="#dc2626" stroke-width="2.5"/>
              <circle cx="40" cy="80" r="3.5" fill="#2563eb"/><circle cx="70" cy="45" r="3.5" fill="#2563eb"/><circle cx="105" cy="92" r="3.5" fill="#2563eb"/><circle cx="140" cy="78" r="3.5" fill="#2563eb"/><circle cx="164" cy="48" r="3.5" fill="#2563eb"/>
              <text x="100" y="122" text-anchor="middle" font-size="9" fill="#475569">Too simple. Bad on train &amp; new data.</text>

              <text x="300" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">GOOD FIT</text>
              <rect x="220" y="24" width="160" height="82" fill="#fff" stroke="#cbd5e1"/>
              <path d="M228 78 Q265 30 300 68 T372 46" fill="none" stroke="#16a34a" stroke-width="2.5"/>
              <circle cx="236" cy="72" r="3.5" fill="#2563eb"/><circle cx="268" cy="46" r="3.5" fill="#2563eb"/><circle cx="305" cy="78" r="3.5" fill="#2563eb"/><circle cx="338" cy="86" r="3.5" fill="#2563eb"/><circle cx="366" cy="52" r="3.5" fill="#2563eb"/>
              <text x="300" y="122" text-anchor="middle" font-size="9" fill="#475569">Learns real pattern. Good on new data.</text>

              <text x="500" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">OVERFITTING</text>
              <rect x="420" y="24" width="160" height="82" fill="#fff" stroke="#cbd5e1"/>
              <path d="M428 76 L444 42 L462 78 L480 34 L504 88 L528 48 L552 92 L572 34" fill="none" stroke="#dc2626" stroke-width="2"/>
              <circle cx="444" cy="42" r="3.5" fill="#2563eb"/><circle cx="462" cy="78" r="3.5" fill="#2563eb"/><circle cx="480" cy="34" r="3.5" fill="#2563eb"/><circle cx="504" cy="88" r="3.5" fill="#2563eb"/><circle cx="552" cy="92" r="3.5" fill="#2563eb"/>
              <text x="500" y="122" text-anchor="middle" font-size="9" fill="#475569">Memorized noise. Bad on new data.</text>
            </svg>
          </div>
          <p class="pdf-p"><strong>Overfitting</strong> = the model memorised the training data. Fix with more data, a simpler model or regularisation. <strong>Underfitting</strong> = too simple. Always keep separate <strong>training / validation / test</strong> data, and judge the model on the <strong>test set</strong>.</p>

          <h4 class="pdf-h4">Business metrics: is the AI worth it?</h4>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Metric</th><th>Meaning</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><strong>ROI</strong></td><td>Money gained compared with money spent.</td><td>Saves $120k a year, costs $40k.</td></tr>
              <tr><td><strong>Cost per interaction</strong></td><td>Cost of each chat or request.</td><td>Bot $0.05 per chat vs $4 for a human agent.</td></tr>
              <tr><td><strong>User satisfaction</strong></td><td>Surveys, thumbs up/down, CSAT.</td><td>4.5 out of 5 stars.</td></tr>
              <tr><td><strong>Task completion rate</strong></td><td>% of users who finish what they came to do.</td><td>78% solve the problem without a human.</td></tr>
              <tr><td><strong>Customer feedback</strong></td><td>Comments, complaints, repeat use.</td><td>Fewer complaints after launch.</td></tr>
            </tbody>
          </table></div>
        </section>

        <!-- SECTION 2: WHEN AI IS NOT THE ANSWER -->
        <section class="pdf-sheet" id="sec-2">
          <div class="sec-banner sec-red">
            <span class="sec-badge" style="background:#f59e0b;color:#0f172a;">2</span>
            <div class="sec-banner-text">
              <h3>When AI is NOT the answer</h3>
              <p>One of the highest-yield ideas in the exam</p>
            </div>
          </div>
          <p class="pdf-p">AWS likes answers that are <strong>simple, cheap and fit the need</strong>. Do not choose AI just because it sounds modern. Walk through this chart whenever a question smells like &ldquo;do we even need AI?&rdquo;</p>
          <div class="diagram-frame">
            <svg viewBox="0 0 650 185" class="pdf-svg" role="img" aria-label="Decision flowchart for when AI is not needed">
              <defs><marker id="arr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker></defs>
              <rect x="6" y="10" width="96" height="58" rx="6" fill="#f8fafc" stroke="#334155"/><text x="54" y="28" text-anchor="middle" font-size="8.5" font-weight="700">Same input</text><text x="54" y="40" text-anchor="middle" font-size="8.5" font-weight="700">always gives</text><text x="54" y="52" text-anchor="middle" font-size="8.5" font-weight="700">same output?</text>
              <rect x="122" y="10" width="90" height="58" rx="6" fill="#f8fafc" stroke="#334155"/><text x="167" y="32" text-anchor="middle" font-size="8.5" font-weight="700">Enough</text><text x="167" y="45" text-anchor="middle" font-size="8.5" font-weight="700">useful data?</text>
              <rect x="232" y="10" width="90" height="58" rx="6" fill="#f8fafc" stroke="#334155"/><text x="277" y="32" text-anchor="middle" font-size="8.5" font-weight="700">Benefit &gt;</text><text x="277" y="45" text-anchor="middle" font-size="8.5" font-weight="700">cost?</text>
              <rect x="342" y="10" width="92" height="58" rx="6" fill="#f8fafc" stroke="#334155"/><text x="388" y="30" text-anchor="middle" font-size="8.5" font-weight="700">Must explain</text><text x="388" y="42" text-anchor="middle" font-size="8.5" font-weight="700">every step?</text><text x="388" y="54" text-anchor="middle" font-size="8">(regulated)</text>
              <rect x="454" y="10" width="92" height="58" rx="6" fill="#f8fafc" stroke="#334155"/><text x="500" y="30" text-anchor="middle" font-size="8.5" font-weight="700">Language,</text><text x="500" y="42" text-anchor="middle" font-size="8.5" font-weight="700">images or</text><text x="500" y="54" text-anchor="middle" font-size="8.5" font-weight="700">open-ended?</text>
              <rect x="562" y="10" width="82" height="58" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="603" y="33" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Foundation</text><text x="603" y="45" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">model</text><text x="603" y="57" text-anchor="middle" font-size="8">(Bedrock)</text>
              <path d="M102 39 H120 M212 39 H230 M322 39 H340 M434 39 H452 M546 39 H560" stroke="#475569" stroke-width="1.4" marker-end="url(#arr2)"/>

              <rect x="6" y="112" width="96" height="54" rx="6" fill="#e2e8f0" stroke="#475569"/><text x="54" y="135" text-anchor="middle" font-size="8.5" font-weight="700">Normal code,</text><text x="54" y="148" text-anchor="middle" font-size="8.5" font-weight="700">SQL or formula</text>
              <rect x="122" y="112" width="90" height="54" rx="6" fill="#e2e8f0" stroke="#475569"/><text x="167" y="135" text-anchor="middle" font-size="8.5" font-weight="700">Collect data</text><text x="167" y="148" text-anchor="middle" font-size="8.5" font-weight="700">or use rules</text>
              <rect x="232" y="112" width="90" height="54" rx="6" fill="#e2e8f0" stroke="#475569"/><text x="277" y="135" text-anchor="middle" font-size="8.5" font-weight="700">Skip it. No</text><text x="277" y="148" text-anchor="middle" font-size="8.5" font-weight="700">business value</text>
              <rect x="342" y="112" width="92" height="54" rx="6" fill="#ccfbf1" stroke="#0f9d8a"/><text x="388" y="135" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">Explainable ML</text><text x="388" y="148" text-anchor="middle" font-size="8">(decision tree)</text>
              <rect x="454" y="112" width="92" height="54" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="500" y="135" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">Traditional ML</text><text x="500" y="148" text-anchor="middle" font-size="8">(SageMaker AI)</text>
              <path d="M54 68 V110 M167 68 V110 M277 68 V110 M388 68 V110 M500 68 V110" stroke="#475569" stroke-width="1.4" marker-end="url(#arr2)"/>
              <text x="62" y="92" font-size="8" font-weight="700" fill="#0f172a">Yes</text><text x="175" y="92" font-size="8" font-weight="700" fill="#dc2626">No</text><text x="285" y="92" font-size="8" font-weight="700" fill="#dc2626">No</text><text x="396" y="92" font-size="8" font-weight="700" fill="#0f172a">Yes</text><text x="508" y="92" font-size="8" font-weight="700" fill="#dc2626">No</text>
            </svg>
          </div>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Situation</th><th>Why AI is the wrong tool</th><th>Better choice and example</th></tr></thead>
            <tbody>
              <tr><td><strong>Task is deterministic</strong></td><td>Same input must always give the same output. AI adds randomness and cost.</td><td>Normal code. Calculating GST on an invoice.</td></tr>
              <tr><td><strong>Traditional software works</strong></td><td>No need for a model.</td><td>Rules or SQL. &ldquo;If order &gt; 5,000, delivery is free.&rdquo;</td></tr>
              <tr><td><strong>Not enough useful data</strong></td><td>Models learn from data. No data, no model.</td><td>Collect data first, or use rules.</td></tr>
              <tr><td><strong>Cost bigger than benefit</strong></td><td>Training and FM calls cost money.</td><td>Spending $50,000 to save $2,000 a year.</td></tr>
              <tr><td><strong>Low latency beats flexibility</strong></td><td>Big models can be slow.</td><td>Small model or fixed logic for a 5 ms decision.</td></tr>
              <tr><td><strong>Explainability or regulation</strong></td><td>You must say <em>why</em> a decision was made.</td><td>Decision tree or logistic regression for audited loan approval.</td></tr>
              <tr><td><strong>Business value is unclear</strong></td><td>No success measure.</td><td>Define the goal and metric first.</td></tr>
            </tbody>
          </table></div>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Choose traditional ML when&hellip;</th><th>Choose a foundation model when&hellip;</th></tr></thead>
            <tbody>
              <tr><td>You need high explainability and predictable behaviour</td><td>The job is language, images, summarising, chat or creating content</td></tr>
              <tr><td>You have structured historical data (tables)</td><td>You have little labeled data</td></tr>
              <tr><td>Operational limits are tight (speed, cost)</td><td>You want fast start with flexible, many-task ability</td></tr>
              <tr><td><em>Example:</em> predict churn from customer tables &rarr; SageMaker AI.</td><td><em>Example:</em> summarise 10,000 support emails &rarr; FM in Bedrock.</td></tr>
            </tbody>
          </table></div>
          <div class="callout callout-trap"><strong>COMMON TRAP</strong> A question that describes a rule-based, repeatable calculation and offers an AI service as the answer is usually a trap. Pick the normal-software option.</div>
        </section>

        <!-- SECTION 3: AWS AI SERVICES -->
        <section class="pdf-sheet" id="sec-3">
          <div class="sec-banner sec-blue">
            <span class="sec-badge" style="background:#ea8b16;">3</span>
            <div class="sec-banner-text">
              <h3>AWS AI services: know the job of each</h3>
              <p>Do not memorise names alone. Memorise the job.</p>
            </div>
          </div>
          <div class="three-cards">
            <div class="mini-card mc-blue"><div class="mc-head">READ DOCUMENTS &amp; TEXT</div><div class="mc-body"><strong>Textract</strong> &ndash; text, forms, tables from scans<br/><strong>Comprehend</strong> &ndash; sentiment, entities, PII<br/><strong>Translate</strong> &ndash; language A &rarr; B<br/><strong>Kendra</strong> &ndash; enterprise search<br/><strong>Comprehend Medical</strong> &ndash; clinical text</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">SEE IMAGES &amp; VIDEO</div><div class="mc-body"><strong>Rekognition</strong> &ndash; objects, faces, text in photo, unsafe content<p class="trap-inline">Trap: scanned invoice = Textract; street photo = Rekognition.</p></div></div>
            <div class="mini-card mc-purple"><div class="mc-head">HEAR &amp; SPEAK</div><div class="mc-body"><strong>Transcribe</strong> &ndash; speech to text<br/><strong>Polly</strong> &ndash; text to speech<br/><strong>Lex</strong> &ndash; chatbots and voice bots (Alexa tech)</div></div>
            <div class="mini-card mc-orange"><div class="mc-head">BUILD GENAI APPS</div><div class="mc-body"><strong>Bedrock</strong> &ndash; many FMs, one API<br/><strong>Knowledge Bases</strong> &ndash; managed RAG<br/><strong>Agents</strong> &ndash; calls your APIs<br/><strong>Guardrails</strong> &ndash; safety filters<br/><strong>Titan / Nova</strong> &ndash; AWS FMs<br/><strong>Q Business / Developer</strong></div></div>
            <div class="mini-card mc-navy"><div class="mc-head">BUILD YOUR OWN ML</div><div class="mc-body"><strong>SageMaker AI</strong> &ndash; build, train, deploy<br/><strong>JumpStart</strong> &ndash; pre-trained hub<br/><strong>Canvas</strong> &ndash; no-code ML<br/><strong>Clarify</strong> &ndash; bias + explainability<br/><strong>Model Cards / Monitor</strong></div></div>
            <div class="mini-card mc-red"><div class="mc-head">RECOMMEND, REVIEW &amp; MORE</div><div class="mc-body"><strong>Personalize</strong> &ndash; recommendations<br/><strong>A2I</strong> &ndash; human reviews AI results<br/><strong>OpenSearch Service</strong> &ndash; search + vector DB<br/><strong>Trainium / Inferentia</strong> &ndash; AWS training &amp; inference chips</div></div>
          </div>

          <h4 class="pdf-h4">SageMaker AI features worth recognising</h4>
          <p class="pdf-p">The four in bold (<strong>JumpStart, Canvas, Clarify, Model Cards</strong>) are the highest-yield.</p>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Feature</th><th>What it is for</th></tr></thead>
            <tbody>
              <tr><td><strong>JumpStart</strong></td><td>Hub of pre-trained models and ready solution templates. Deploy or fine-tune in a few clicks.</td></tr>
              <tr><td><strong>Canvas</strong></td><td><strong>No-code ML</strong> for business analysts. Point and click, no programming.</td></tr>
              <tr><td><strong>Clarify</strong></td><td>Detects <strong>bias</strong> in data and models and <strong>explains</strong> predictions. Also helps evaluate FMs.</td></tr>
              <tr><td><strong>Model Cards</strong></td><td>One-page <strong>documentation</strong> of a model: purpose, data, risks, performance. For governance.</td></tr>
              <tr><td><strong>Data Wrangler</strong></td><td>Prepare and clean data with low code.</td></tr>
              <tr><td><strong>Ground Truth</strong></td><td>Data <strong>labeling</strong> with humans (and automation).</td></tr>
              <tr><td><strong>Feature Store</strong></td><td>Store and reuse ML features.</td></tr>
              <tr><td><strong>Model Monitor</strong></td><td>Watches live models for <strong>drift</strong> and quality problems.</td></tr>
              <tr><td><strong>Model Registry</strong></td><td>Version models and approve them for release.</td></tr>
              <tr><td><strong>Pipelines / Autopilot</strong></td><td>Pipelines = MLOps CI/CD automation. Autopilot = AutoML builds and compares models.</td></tr>
              <tr><td><strong>Role Manager / Studio</strong></td><td>Role Manager = least-privilege ML IAM roles. Studio = web IDE for ML work.</td></tr>
            </tbody>
          </table></div>
        </section>

        <!-- SECTION 4: THE BIG COMPARISONS -->
        <section class="pdf-sheet" id="sec-4">
          <div class="sec-banner sec-purple">
            <span class="sec-badge" style="background:#ea8b16;">4</span>
            <div class="sec-banner-text">
              <h3>The big comparisons</h3>
              <p>The exam shows 2 or 3 plausible services and asks for the best fit</p>
            </div>
          </div>

          <h4 class="pdf-h4">4.1 Bedrock vs SageMaker AI</h4>
          <div class="two-cards">
            <div class="mini-card mc-orange">
              <div class="mc-head">AMAZON BEDROCK</div>
              <div class="mc-body">
                <ul><li>Use a <strong>ready foundation model</strong></li><li>GenAI apps: chat, summaries, content</li><li>Prompts, agents, knowledge bases</li><li>Ground answers on company data (RAG)</li><li>Guardrails and FM evaluation</li></ul>
                <div class="callout callout-example"><strong>Example:</strong> HR chatbot that answers from company documents</div>
              </div>
            </div>
            <div class="mini-card mc-blue">
              <div class="mc-head">AMAZON SAGEMAKER AI</div>
              <div class="mc-body">
                <ul><li><strong>Train or customise</strong> your own model</li><li>Whole ML lifecycle: experiment, deploy, monitor</li><li>Classic ML on your own tabular data</li><li>More control over algorithms and infrastructure</li><li>Governance: Clarify, Model Cards</li></ul>
                <div class="callout callout-example"><strong>Example:</strong> Fraud model trained on past card transactions</div>
              </div>
            </div>
          </div>
          <div class="callout callout-tip"><strong>EXAM TIP</strong> If the question says &ldquo;foundation model&rdquo;, &ldquo;prompt&rdquo;, &ldquo;agent&rdquo;, &ldquo;knowledge base&rdquo; or &ldquo;guardrails&rdquo;, think Bedrock. If it says &ldquo;train&rdquo;, &ldquo;model lifecycle&rdquo;, &ldquo;experiment&rdquo; or &ldquo;monitor model drift&rdquo;, think SageMaker AI.</div>

          <h4 class="pdf-h4">4.2 Textract vs Comprehend vs Rekognition &amp; 4.3 Speech/Language Chains</h4>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Service</th><th>Direction / Job</th><th>Memory trick</th></tr></thead>
            <tbody>
              <tr><td><strong>Textract</strong></td><td>&ldquo;What does this document say?&rdquo; Reads text, forms, tables from PDF/scans.</td><td>Text-extract</td></tr>
              <tr><td><strong>Comprehend</strong></td><td>&ldquo;What does this text mean?&rdquo; Sentiment, entities, key phrases, PII.</td><td>Comprehend meaning</td></tr>
              <tr><td><strong>Rekognition</strong></td><td>&ldquo;What is in this photo/video?&rdquo; Objects, faces, unsafe content.</td><td>Recognise visuals</td></tr>
              <tr><td><strong>Transcribe</strong></td><td>Audio &rarr; text</td><td>Transcript</td></tr>
              <tr><td><strong>Translate</strong></td><td>Text in language A &rarr; language B</td><td>Translation</td></tr>
              <tr><td><strong>Polly</strong></td><td>Text &rarr; spoken voice</td><td>A parrot speaks</td></tr>
              <tr><td><strong>Lex</strong></td><td>Back-and-forth conversation (chatbot)</td><td>Alexa&rsquo;s cousin</td></tr>
            </tbody>
          </table></div>

          <p class="pdf-label">REAL WORKFLOWS CHAIN SERVICES TOGETHER</p>
          <div class="chain-row">
            <span class="chain-step cs-gray">Call recording<small>audio</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-purple">Transcribe<small>speech &rarr; text</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">Comprehend<small>sentiment</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">Translate<small>to English</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-orange">Polly<small>text &rarr; voice</small></span>
          </div>
          <div class="chain-row">
            <span class="chain-step cs-gray">Scanned letter<small>image / PDF</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">Textract<small>reads text</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-purple">Comprehend<small>entities</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">Result<small>negative, product=X</small></span>
          </div>
        </section>

        <!-- SECTION 5: ML BASICS -->
        <section class="pdf-sheet" id="sec-5">
          <div class="sec-banner sec-teal">
            <span class="sec-badge" style="background:#ea8b16;">5</span>
            <div class="sec-banner-text">
              <h3>Machine learning basics</h3>
              <p>Domain 1: how ML projects work</p>
            </div>
          </div>
          <div class="lifecycle-grid">
            <div class="lc-step"><span>1</span><strong>Define problem</strong><small>Success metric</small></div>
            <div class="lc-step"><span>2</span><strong>Collect data</strong><small>Historical records</small></div>
            <div class="lc-step"><span>3</span><strong>Clean &amp; features</strong><small>Fix gaps</small></div>
            <div class="lc-step"><span>4</span><strong>Train</strong><small>Train / val / test</small></div>
            <div class="lc-step"><span>5</span><strong>Tune</strong><small>Hyperparameters</small></div>
            <div class="lc-step"><span>6</span><strong>Evaluate</strong><small>Test set metrics</small></div>
            <div class="lc-step"><span>7</span><strong>Deploy</strong><small>Real-time / batch / async</small></div>
            <div class="lc-step"><span>8</span><strong>Monitor</strong><small>Watch for drift</small></div>
          </div>
          <p class="pdf-p"><strong>Hyperparameters</strong> are settings you choose <em>before</em> training (learning rate, tree depth). <strong>Parameters</strong> are what the model learns itself. <strong>Drift</strong> means the real world changed, so the model slowly gets worse. <strong>MLOps</strong> applies DevOps habits to ML: automation, versioning, repeatable pipelines and monitoring (SageMaker Pipelines, Model Registry, Model Monitor).</p>
        </section>

        <!-- SECTION 6: GENERATIVE AI IN DEPTH -->
        <section class="pdf-sheet" id="sec-6">
          <div class="sec-banner sec-orange">
            <span class="sec-badge" style="background:#0f294a;">6</span>
            <div class="sec-banner-text">
              <h3>Generative AI in depth</h3>
              <p>Domains 2 and 3: the biggest part of the exam</p>
            </div>
          </div>

          <h4 class="pdf-h4">6.3 The customisation ladder</h4>
          <p class="pdf-p">Start with the cheapest step. Only go further up the cost ladder if the step before does not solve the problem.</p>
          <div class="ladder-grid">
            <div class="ladder-step ls-1"><span class="ls-tag">TRY FIRST</span><strong>1. Prompt engineering</strong><small>Write better instructions. Minutes. Almost free.</small></div>
            <div class="ladder-step ls-2"><strong>2. RAG</strong><small>Look up your own data at question time. Fresh facts.</small></div>
            <div class="ladder-step ls-3"><strong>3. Fine-tuning</strong><small>Train on labeled examples. Teaches style or a task.</small></div>
            <div class="ladder-step ls-4"><strong>4. Continued pre-training</strong><small>Train on lots of unlabeled domain text.</small></div>
            <div class="ladder-step ls-5"><span class="ls-tag">LAST RESORT</span><strong>5. Pre-training from scratch</strong><small>Build a model from zero. Model builders only.</small></div>
          </div>
          <div class="callout callout-tip"><strong>EXAM TIP</strong> If the business wants a foundation model to use <strong>company-specific information</strong>, the practical answer is usually <strong>RAG</strong> (Bedrock Knowledge Bases).</div>
          <div class="callout callout-trap"><strong>COMMON TRAP</strong> &ldquo;Fine-tune the model with our latest documents so it knows the facts&rdquo; is usually the wrong answer. Facts change; fine-tuning is for style and tasks. Use RAG.</div>

          <h4 class="pdf-h4">6.4 How RAG works, step by step</h4>
          <p class="pdf-label" style="color:#2563eb;">A. PREPARE (once, ahead of time)</p>
          <div class="chain-row">
            <span class="chain-step cs-blue">1 Your documents<small>S3, SharePoint</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">2 Chunk<small>small pieces</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">3 Embed<small>Titan Embeddings</small></span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">4 Vector DB<small>OpenSearch, pgvector</small></span>
          </div>
          <p class="pdf-label" style="color:#0f9d8a;">B. ANSWER (every question)</p>
          <div class="chain-row">
            <span class="chain-step cs-teal">5 User question</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">6 Embed question</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">7 Retrieve chunks</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">8 Build prompt</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-orange">9 FM writes</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">10 Answer + sources</span>
          </div>
          <p class="pdf-p"><strong>Watch for catastrophic forgetting</strong> during narrow fine-tuning (the model forgets older general skills). Key fine-tuning types: <strong>Instruction tuning</strong> (prompt+ideal pairs), <strong>Domain adaptation</strong> (unlabeled text), <strong>Transfer learning</strong> (reuse prior task weights), and <strong>RLHF</strong> (humans rank answers).</p>
        </section>

        <!-- SECTION 7: RESPONSIBLE AI -->
        <section class="pdf-sheet" id="sec-7">
          <div class="sec-banner sec-teal">
            <span class="sec-badge" style="background:#ea8b16;">7</span>
            <div class="sec-banner-text">
              <h3>Responsible AI</h3>
              <p>Domain 4: not filler. Think like a responsible cloud practitioner.</p>
            </div>
          </div>
          <div class="four-cards">
            <div class="mini-card mc-blue"><div class="mc-head">FAIRNESS</div><div class="mc-body">Similar people get similar outcomes</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">EXPLAINABILITY</div><div class="mc-body">Can say WHY it gave an answer</div></div>
            <div class="mini-card mc-purple"><div class="mc-head">PRIVACY &amp; SECURITY</div><div class="mc-body">Protect personal data</div></div>
            <div class="mini-card mc-orange"><div class="mc-head">TRANSPARENCY</div><div class="mc-body">Open about data, limits and AI use</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">VERACITY &amp; ROBUSTNESS</div><div class="mc-body">Right answers, even with odd input</div></div>
            <div class="mini-card mc-navy"><div class="mc-head">GOVERNANCE</div><div class="mc-body">Policies, reviews, accountability</div></div>
            <div class="mini-card mc-red"><div class="mc-head">SAFETY</div><div class="mc-body">Does not harm people</div></div>
            <div class="mini-card mc-navy"><div class="mc-head">CONTROLLABILITY</div><div class="mc-body">Humans can steer or stop it</div></div>
          </div>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>Need</th><th>AWS Tool</th></tr></thead>
            <tbody>
              <tr><td>Find bias in data and models, explain predictions</td><td><strong>SageMaker Clarify</strong></td></tr>
              <tr><td>Document a model&rsquo;s purpose, data and risks</td><td><strong>SageMaker Model Cards</strong></td></tr>
              <tr><td>Filter harmful content, block topics, hide PII in GenAI apps</td><td><strong>Bedrock Guardrails</strong></td></tr>
              <tr><td>Human review of AI results</td><td><strong>Amazon A2I</strong></td></tr>
              <tr><td>Watch models in production for drift and bias</td><td><strong>SageMaker Model Monitor</strong></td></tr>
              <tr><td>Evaluate FMs for quality and safety</td><td><strong>Bedrock Model Evaluation</strong></td></tr>
              <tr><td>Track where data came from (data lineage) &amp; catalog</td><td><strong>SageMaker Lineage / AWS Glue Data Catalog / Amazon DataZone</strong></td></tr>
            </tbody>
          </table></div>
        </section>

        <!-- SECTION 8: SECURITY & COMPLIANCE -->
        <section class="pdf-sheet" id="sec-8">
          <div class="sec-banner sec-red">
            <span class="sec-badge" style="background:#ea8b16;">8</span>
            <div class="sec-banner-text">
              <h3>Security, compliance and governance</h3>
              <p>Domain 5: protect the data, prove you did</p>
            </div>
          </div>

          <h4 class="pdf-h4">8.1 Shared Responsibility &amp; 8.2 Security services</h4>
          <div class="two-cards">
            <div class="mini-card mc-orange"><div class="mc-head">YOU (security IN the cloud)</div><div class="mc-body">Your data &bull; Who can access (IAM) &bull; Encryption choices (KMS) &bull; Prompts &amp; outputs &bull; Guardrail settings &bull; Training data you choose</div></div>
            <div class="mini-card mc-navy"><div class="mc-head">AWS (security OF the cloud)</div><div class="mc-body">Hardware &bull; Data centres &bull; Network &bull; Bedrock / SageMaker infrastructure &bull; Model hosting &bull; Physical security</div></div>
          </div>

          <div class="three-cards">
            <div class="mini-card mc-blue"><div class="mc-head">Who can do what?</div><div class="mc-body"><strong>IAM</strong> &ndash; Roles, policies, least privilege</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">Lock the data?</div><div class="mc-body"><strong>KMS</strong> &ndash; Create and manage encryption keys</div></div>
            <div class="mini-card mc-orange"><div class="mc-head">Where is private data?</div><div class="mc-body"><strong>Macie</strong> &ndash; Finds PII in S3 using ML</div></div>
            <div class="mini-card mc-purple"><div class="mc-head">Who did it?</div><div class="mc-body"><strong>CloudTrail</strong> &ndash; Records API calls (audit trail)</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">How is it running?</div><div class="mc-body"><strong>CloudWatch</strong> &ndash; Metrics, logs, alarms</div></div>
            <div class="mini-card mc-red"><div class="mc-head">Prove compliance?</div><div class="mc-body"><strong>Audit Manager</strong> &ndash; Collects evidence for audits</div></div>
          </div>
          <div class="callout callout-remember"><strong>REMEMBER</strong> CloudTrail = <strong>who</strong> did it. CloudWatch = <strong>how</strong> is it running. Macie = <strong>where</strong> is the private data. Audit Manager = <strong>prove</strong> compliance. KMS = <strong>keys</strong>. Also know <strong>Secrets Manager</strong> (API keys), <strong>AWS Config</strong> (resource compliance), <strong>AWS Artifact</strong> (SOC/ISO/HIPAA reports), <strong>Inspector</strong> (vulnerabilities), and <strong>GuardDuty</strong> (threat detection).</div>

          <h4 class="pdf-h4">8.3 GenAI Threats &amp; 8.5 Security Scoping Matrix</h4>
          <div class="chain-row">
            <span class="chain-step cs-red">Attacker Prompt</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">Input checks (Guardrails)</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-orange">Foundation Model</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-teal">Output filter (mask PII)</span><span class="chain-arr">&rarr;</span>
            <span class="chain-step cs-blue">Safe answer</span>
          </div>
          <div class="pdf-domain-bars" style="margin-top:0.75rem;">
            <div class="pbar-row"><span>1 Consumer app (public chatbot)</span><div class="pbar-track"><div class="pbar-fill" style="width:18%;background:#ea8b16;"></div></div><strong>Least owned</strong></div>
            <div class="pbar-row"><span>2 Enterprise SaaS GenAI</span><div class="pbar-track"><div class="pbar-fill" style="width:32%;background:#ea8b16;"></div></div><strong>Low-moderate</strong></div>
            <div class="pbar-row"><span>3 Build on pre-trained FM (Bedrock+RAG)</span><div class="pbar-track"><div class="pbar-fill" style="width:52%;background:#ea8b16;"></div></div><strong>Shared</strong></div>
            <div class="pbar-row"><span>4 Fine-tune an FM</span><div class="pbar-track"><div class="pbar-fill" style="width:76%;background:#ea8b16;"></div></div><strong>High</strong></div>
            <div class="pbar-row"><span>5 Build &amp; train your own</span><div class="pbar-track"><div class="pbar-fill" style="width:100%;background:#ea8b16;"></div></div><strong>You own most</strong></div>
          </div>
        </section>

        <!-- SECTION 9: HOW TO ANSWER EXAM QUESTIONS -->
        <section class="pdf-sheet" id="sec-9">
          <div class="sec-banner sec-blue">
            <span class="sec-badge" style="background:#ea8b16;">9</span>
            <div class="sec-banner-text">
              <h3>How to answer exam questions</h3>
              <p>The 4-step method and the clue-word cheat sheet</p>
            </div>
          </div>
          <div class="four-cards">
            <div class="mini-card mc-blue"><div class="mc-head">1 REAL TASK</div><div class="mc-body">Extract text? Understand text? Analyse image? Build GenAI? Train? Govern? Skip AI?</div></div>
            <div class="mini-card mc-purple"><div class="mc-head">2 WRONG LAYER</div><div class="mc-body">Wrong options are often a NEARBY service (Textract reads; Comprehend understands).</div></div>
            <div class="mini-card mc-orange"><div class="mc-head">3 CONSTRAINTS</div><div class="mc-body">Cost, latency, privacy, compliance, explainability, effort—often in the LAST 1–2 lines.</div></div>
            <div class="mini-card mc-teal"><div class="mc-head">4 MANAGED ANSWER</div><div class="mc-body">AWS prefers the managed service that fits directly without extra custom work.</div></div>
          </div>
          <h4 class="pdf-h4">Clue words &rarr; likely answer (cheat sheet)</h4>
          <div class="table-wrap"><table class="pdf-table">
            <thead><tr><th>If you see&hellip;</th><th>Think&hellip;</th></tr></thead>
            <tbody>
              <tr><td>Use company documents with an FM</td><td><strong>RAG / Bedrock Knowledge Bases</strong></td></tr>
              <tr><td>Reduce hallucination</td><td><strong>RAG, grounding, Guardrails, human review</strong></td></tr>
              <tr><td>Build a GenAI app, many FMs, one API</td><td><strong>Amazon Bedrock</strong></td></tr>
              <tr><td>Train or deploy your own ML model, full lifecycle</td><td><strong>SageMaker AI</strong></td></tr>
              <tr><td>No-code ML for analysts | Pre-trained quick start</td><td><strong>SageMaker Canvas | SageMaker JumpStart</strong></td></tr>
              <tr><td>Detect bias / explain predictions | Governance docs</td><td><strong>SageMaker Clarify | SageMaker Model Cards</strong></td></tr>
              <tr><td>Block harmful topics, mask PII in a GenAI app</td><td><strong>Bedrock Guardrails</strong></td></tr>
              <tr><td>Read scanned forms, invoices, tables</td><td><strong>Textract</strong></td></tr>
              <tr><td>Sentiment, entities, key phrases in text</td><td><strong>Comprehend</strong></td></tr>
              <tr><td>Objects, faces, unsafe images or video</td><td><strong>Rekognition</strong></td></tr>
              <tr><td>Speech to text | Text to speech | Translate</td><td><strong>Transcribe | Polly | Translate</strong></td></tr>
              <tr><td>Chatbot or voice bot</td><td><strong>Lex</strong></td></tr>
              <tr><td>Enterprise search | Recommendations</td><td><strong>Kendra | Personalize</strong></td></tr>
              <tr><td>A human reviews AI output</td><td><strong>Amazon A2I</strong></td></tr>
              <tr><td>Find PII in S3 | Who made API call | Compliance evidence</td><td><strong>Macie | CloudTrail | Audit Manager</strong></td></tr>
              <tr><td>Deterministic task, simple rules</td><td><strong>Not AI. Use normal code.</strong></td></tr>
              <tr><td>Must explain decisions</td><td><strong>Simpler, explainable model</strong></td></tr>
              <tr><td>Cheap and fast for one task</td><td><strong>Smaller model or distillation</strong></td></tr>
              <tr><td>Rare, unpredictable traffic | Huge nightly job</td><td><strong>Serverless | Batch inference</strong></td></tr>
            </tbody>
          </table></div>
        </section>

        <!-- SECTION 10: PLAN & INTERACTIVE SELF-TEST -->
        <section class="pdf-sheet" id="sec-10">
          <div class="sec-banner sec-orange">
            <span class="sec-badge" style="background:#0f294a;">10</span>
            <div class="sec-banner-text">
              <h3>Exam-day checklist &amp; interactive quick self-test</h3>
              <p>Final readiness check before your exam</p>
            </div>
          </div>

          <div class="selftest-head">
            <h4 class="pdf-h4" style="margin:0;">Quick self-test (click any row to reveal answer)</h4>
            <button class="btn btn-secondary btn-sm" id="toggleAllSelfTestBtn">Show All Answers</button>
          </div>
          <div class="table-wrap" style="margin-top:0.65rem;">
            <table class="pdf-table selftest-table">
              <thead><tr><th>Question</th><th>Answer (Click to reveal)</th></tr></thead>
              <tbody id="pdfSelfTestBody">
                ${SELF_TEST_ITEMS.map((item, idx) => `
                  <tr class="selftest-row" data-st-idx="${idx}">
                    <td>${item.q}</td>
                    <td>
                      <button class="btn btn-ghost btn-xs st-reveal-btn" type="button">Reveal Answer</button>
                      <span class="st-answer hidden"><strong>${item.a}</strong></span>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>

          <div class="callout callout-remember" style="margin-top:1rem;">
            <strong>REMEMBER</strong> Five ideas to keep: (1) Know the AI and GenAI vocabulary cold. (2) Know what each AWS AI service actually does. (3) Think like AWS: managed usually beats custom. (4) AI is not always the answer. (5) Study the <em>why</em> behind each answer, not just the correct option.
          </div>
        </section>
      </article>
    `;

    // Wire interactive self-test & CTAs
    const stRows = Array.from(root.querySelectorAll(".selftest-row"));
    let allShown = false;
    const toggleAllBtn = document.getElementById("toggleAllSelfTestBtn");

    function setRowRevealed(row, show) {
      row.querySelector(".st-answer").classList.toggle("hidden", !show);
      row.querySelector(".st-reveal-btn").textContent = show ? "Hide" : "Reveal Answer";
    }

    stRows.forEach((row) => {
      row.addEventListener("click", () => {
        const isHidden = row.querySelector(".st-answer").classList.contains("hidden");
        setRowRevealed(row, isHidden);
      });
    });

    toggleAllBtn.addEventListener("click", () => {
      allShown = !allShown;
      stRows.forEach((r) => setRowRevealed(r, allShown));
      toggleAllBtn.textContent = allShown ? "Hide All Answers" : "Show All Answers";
    });

    const toDrill = document.getElementById("guideToDrillBtn");
    if (toDrill && window.onGuideNavigate) {
      toDrill.addEventListener("click", () => window.onGuideNavigate("drill"));
    }
    const toExam = document.getElementById("guideToExamBtn");
    if (toExam && window.onGuideNavigate) {
      toExam.addEventListener("click", () => window.onGuideNavigate("exam"));
    }
    const toUdemy = document.getElementById("guideToUdemyBtn");
    if (toUdemy && window.onGuideNavigate) {
      toUdemy.addEventListener("click", () => window.onGuideNavigate("udemy"));
    }
  };
})();
