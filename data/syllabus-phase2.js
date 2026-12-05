// Phase 2: Research & Explorations Syllabus
// Focused on the user's selected research domains:
// 1. Research Core & Mathematical Foundations
// 2. AI, Machine Learning, Deep Learning, NLP & Computer Vision
// 3. Cybersecurity, Privacy, Cryptography & Adversarial AI Security

const topic = (id, subject, title, tier, track, estMinutes, summary, prompt, extraResources) => ({
  id,
  phase: "phase2",
  subject,
  title,
  tier, // "essential" | "next" | "advanced"
  track, // "research-core" | "ai-research" | "sec-research"
  estMinutes,
  summary,
  prompt,
  resources: extraResources,
  extraResources,
});

export const PHASE2_SUBJECTS = [
  ["Research methodology & rigor", "Reading papers, finding gaps, reproducible experiments and writing"],
  ["Math for AI & cryptography", "Linear algebra, optimization, information theory and number theory"],
  ["Deep learning & computer vision", "Optimization dynamics, CNNs, Vision Transformers and representation learning"],
  ["NLP, Transformers & LLMs", "Attention mechanics, pretraining, fine-tuning, RAG and alignment"],
  ["Cryptography & systems security", "Provable security, modern crypto primitives, binary/web & protocol security"],
  ["Privacy & adversarial AI security", "Differential privacy, federated learning, adversarial ML and LLM safety"],
];

export const PHASE2_TOPICS = [
  // 1. Research Methodology & Rigor (research-core)
  topic(
    "res-paper-reading",
    "Research methodology & rigor",
    "Three-pass paper reading & literature synthesis",
    "essential",
    "research-core",
    75,
    "Read papers in three passes (bird's-eye, grasp claims/figures, deep re-derivation) and maintain a structured claim-evidence matrix.",
    "Explain what you check in Pass 1 vs Pass 3 of Keshav's method, and write three questions that expose a paper's hidden assumptions.",
    [
      ["Keshav · How to Read a Paper (CCR)", "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf"],
      ["Semantic Scholar Research Discovery", "https://www.semanticscholar.org/"],
      ["Connected Papers · Citation Graphs", "https://www.connectedpapers.com/"],
    ]
  ),
  topic(
    "res-problem-formulation",
    "Research methodology & rigor",
    "Finding research gaps & formulating hypotheses",
    "essential",
    "research-core",
    90,
    "Turn limitations in recent top-tier papers (NeurIPS/ICLR/ACL/CVPR/IEEE S&P/USENIX) into falsifiable research hypotheses.",
    "Take a known limitation of a baseline method and frame a concrete, falsifiable hypothesis plus the minimal experiment that could disprove it.",
    [
      ["arXiv CS · Machine Learning (cs.LG)", "https://arxiv.org/list/cs.LG/recent"],
      ["arXiv CS · Cryptography & Security (cs.CR)", "https://arxiv.org/list/cs.CR/recent"],
      ["Papers With Code · State of the Art", "https://paperswithcode.com/"],
    ]
  ),
  topic(
    "res-reproducibility",
    "Research methodology & rigor",
    "Experimental rigor, ablations & statistical validity",
    "essential",
    "research-core",
    90,
    "Control random seeds, isolate hyperparameters, run fair baselines, design component ablations, and report variance/confidence intervals.",
    "A new architecture beats a baseline by 0.8% on a single seed with tuned learning rate. List three threats to validity and how to fix the protocol.",
    [
      ["NeurIPS Paper Checklist & Reproducibility Guidelines", "https://neurips.cc/public/guides/PaperChecklist"],
      ["PyTorch Reproducibility Guide", "https://pytorch.org/docs/stable/notes/randomness.html"],
    ]
  ),
  topic(
    "res-scientific-writing",
    "Research methodology & rigor",
    "Technical paper structure, figures & peer review",
    "next",
    "research-core",
    80,
    "Write clear abstracts, problem statements, threat/system models, self-contained figure captions, and constructive rebuttals.",
    "Outline the five-sentence structure of a strong CS research abstract and explain what belongs in Limitations vs Future Work.",
    [
      ["Simon Peyton Jones · How to Write a Great Research Paper", "https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper/"],
      ["Overleaf · LaTeX Documentation", "https://www.overleaf.com/learn"],
    ]
  ),

  // 2. Math for AI & Cryptography (research-core)
  topic(
    "res-linear-algebra",
    "Math for AI & cryptography",
    "Matrix decompositions, SVD & low-rank structure",
    "essential",
    "research-core",
    95,
    "Vector norms, orthogonal projections, eigenvalues, singular value decomposition (SVD), and low-rank approximations used in PCA and LoRA.",
    "Explain why truncating the smallest singular values in SVD gives the best rank-k Frobenius approximation, and connect it to LoRA adapters.",
    [
      ["Mathematics for Machine Learning (Deisenroth et al.)", "https://mml-book.github.io/"],
      ["MIT 18.06 Linear Algebra (Strang)", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"],
    ]
  ),
  topic(
    "res-info-opt",
    "Math for AI & cryptography",
    "Gradients, convexity, entropy & KL divergence",
    "essential",
    "research-core",
    95,
    "Jacobians, chain rule in tensor graphs, cross-entropy, KL divergence, maximum likelihood, and Lagrangian duality.",
    "Show why minimizing cross-entropy against a fixed target distribution is equivalent to minimizing KL divergence, and explain why KL is asymmetric.",
    [
      ["Deep Learning Book · Part I: Applied Math", "https://www.deeplearningbook.org/"],
      ["Stanford CS229 Lecture Notes", "https://cs229.stanford.edu/main_notes.pdf"],
    ]
  ),
  topic(
    "res-number-theory-lattices",
    "Math for AI & cryptography",
    "Modular arithmetic, finite fields & hardness assumptions",
    "next",
    "sec-research",
    95,
    "Groups, finite fields GF(p)/GF(2^n), discrete logarithms, Diffie–Hellman, and an intuition for post-quantum lattice hardness (LWE).",
    "Explain why modular exponentiation is fast in the forward direction via repeated squaring while computing discrete logarithms is assumed hard.",
    [
      ["Boneh & Shoup · Graduate Course in Applied Cryptography", "https://toc.cryptobook.us/"],
      ["MIT 6.042J · Number Theory Readings", "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/"],
    ]
  ),

  // 3. Deep Learning & Computer Vision (ai-research)
  topic(
    "res-dl-training",
    "Deep learning & computer vision",
    "Backpropagation, normalization & optimizer dynamics",
    "essential",
    "ai-research",
    105,
    "Autograd mechanics, weight initialization, BatchNorm vs LayerNorm/RMSNorm, residual highways, SGD momentum, AdamW, and cosine schedules.",
    "Explain why deep networks without residual connections or careful initialization suffer from vanishing/exploding gradients, and how LayerNorm differs from BatchNorm.",
    [
      ["Stanford CS231n · Deep Learning for CV Notes", "https://cs231n.github.io/"],
      ["PyTorch Tutorials · Autograd & Optimization", "https://pytorch.org/tutorials/beginner/basics/intro.html"],
    ]
  ),
  topic(
    "res-cv-backbones",
    "Deep learning & computer vision",
    "CNNs, ResNets & Vision Transformers (ViT)",
    "essential",
    "ai-research",
    105,
    "Inductive biases of convolutions (translation equivariance, locality) vs patch-tokenized Vision Transformers, plus detection/segmentation heads.",
    "Compare the inductive bias and sample efficiency of a ResNet with a Vision Transformer when training on a small medical or satellite dataset.",
    [
      ["Stanford CS231n · Convolutional & Vision Architectures", "https://cs231n.stanford.edu/"],
      ["Hugging Face · Computer Vision Course", "https://huggingface.co/learn/computer-vision-course/unit0/welcome/welcome"],
    ]
  ),
  topic(
    "res-ssl-multimodal",
    "Deep learning & computer vision",
    "Self-supervised & vision-language representation learning",
    "next",
    "ai-research",
    105,
    "Contrastive learning (SimCLR/InfoNCE), masked autoencoders (MAE), and dual-encoder vision-language alignment (CLIP) for zero-shot transfer.",
    "Write the intuition of the InfoNCE contrastive loss: what happens if batch size is tiny or negative samples are false negatives?",
    [
      ["Lil'Log · Contrastive Representation Learning", "https://lilianweng.github.io/posts/2021-05-31-contrastive/"],
      ["arXiv · Computer Vision & Pattern Recognition (cs.CV)", "https://arxiv.org/list/cs.CV/recent"],
    ]
  ),
  topic(
    "res-generative-diffusion",
    "Deep learning & computer vision",
    "VAEs, flow matching & denoising diffusion models",
    "advanced",
    "ai-research",
    120,
    "Latent variable models, ELBO, forward noise schedules, reverse denoising score matching, and classifier-free guidance.",
    "Contrast the Evidence Lower Bound (ELBO) in a VAE with the iterative noise-prediction objective used in DDPMs.",
    [
      ["Lil'Log · What are Diffusion Models?", "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/"],
      ["Hugging Face · Diffusion Models Course", "https://huggingface.co/learn/diffusion-course/unit0/1"],
    ]
  ),
  topic(
    "res-efficient-dl",
    "Deep learning & computer vision",
    "Quantization, pruning, distillation & calibration",
    "next",
    "ai-research",
    95,
    "Knowledge distillation, INT8/INT4 post-training quantization, KV-cache memory bottlenecks, and probability calibration (ECE).",
    "Explain how temperature scaling improves confidence calibration without changing a classifier's top-1 accuracy.",
    [
      ["MIT 6.5940 · TinyML and Efficient Deep Learning", "https://hanlab.mit.edu/courses/2024-fall-65940"],
      ["Distill.pub · Visual ML Research Articles", "https://distill.pub/"],
    ]
  ),

  // 4. NLP, Transformers & LLMs (ai-research)
  topic(
    "res-transformers-attention",
    "NLP, Transformers & LLMs",
    "Scaled dot-product attention, positional encodings & Transformers",
    "essential",
    "ai-research",
    105,
    "Subword tokenization (BPE), causal vs bidirectional self-attention, multi-head/grouped-query attention, RoPE, and O(L^2) sequence scaling.",
    "Explain why dot-product attention divides by sqrt(d_k), what causal masking prevents during autoregressive training, and why sequence length is memory-bound.",
    [
      ["Stanford CS224N · NLP with Deep Learning", "https://web.stanford.edu/class/cs224n/"],
      ["Harvard NLP · The Annotated Transformer", "https://nlp.seas.harvard.edu/annotated-transformer/"],
    ]
  ),
  topic(
    "res-llm-adaptation",
    "NLP, Transformers & LLMs",
    "Pretraining, instruction tuning & parameter-efficient fine-tuning (LoRA)",
    "essential",
    "ai-research",
    105,
    "Next-token pretraining vs supervised fine-tuning (SFT), low-rank adaptation (LoRA/QLoRA), catastrophic forgetting, and low-resource NLP (e.g., Bangla NLP).",
    "Calculate the parameter savings of LoRA with rank r << d on a d x d projection matrix, and explain why freezing base weights reduces forgetting.",
    [
      ["Hugging Face · LLM Course", "https://huggingface.co/learn/llm-course/chapter1/1"],
      ["arXiv · Computation and Language (cs.CL)", "https://arxiv.org/list/cs.CL/recent"],
    ]
  ),
  topic(
    "res-rag-hallucination",
    "NLP, Transformers & LLMs",
    "Retrieval-augmented generation (RAG), grounding & evaluation",
    "next",
    "ai-research",
    95,
    "Dense/sparse retrieval, chunking, reranking, faithfulness vs answer relevance evaluation, and diagnosing LLM hallucinations.",
    "Distinguish an intrinsic hallucination (contradicting retrieved context) from an extrinsic hallucination, and design an evaluation metric for grounded QA.",
    [
      ["Stanford CS324 · Large Language Models", "https://stanford-cs324.github.io/winter2022/"],
      ["ACL Anthology · NLP Research Archive", "https://aclanthology.org/"],
    ]
  ),
  topic(
    "res-alignment-agents",
    "NLP, Transformers & LLMs",
    "Preference alignment (RLHF / DPO) & reasoning benchmarks",
    "advanced",
    "ai-research",
    110,
    "Reward modeling, PPO vs Direct Preference Optimization (DPO), benchmark contamination, and test-time reasoning evaluation.",
    "Explain how DPO optimizes policy probabilities directly from preference pairs without fitting a separate reward model.",
    [
      ["Hugging Face · Preference Tuning & Alignment", "https://huggingface.co/learn/llm-course/chapter12/1"],
      ["Lil'Log · RLHF & Alignment Overview", "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/"],
    ]
  ),

  // 5. Cryptography & Systems Security (sec-research)
  topic(
    "res-threat-modeling",
    "Cryptography & systems security",
    "Threat modeling, security games & trust boundaries",
    "essential",
    "sec-research",
    85,
    "Define system assets, adversary capabilities, trust assumptions, attack surfaces (STRIDE), and formal game-based security definitions.",
    "Write an explicit threat model for an end-to-end encrypted messaging app: what can a malicious relay server observe vs tamper with?",
    [
      ["MIT 6.858 · Computer Systems Security Lectures", "https://css.csail.mit.edu/6.858/2024/schedule.html"],
      ["OWASP Threat Modeling Guide", "https://owasp.org/www-community/Threat_Modeling"],
    ]
  ),
  topic(
    "res-symmetric-crypto",
    "Cryptography & systems security",
    "Provable security,IND-CPA/CCA & authenticated encryption (AEAD)",
    "essential",
    "sec-research",
    105,
    "Pseudorandom functions (PRFs), semantic security, why ECB/unauthenticated CBC fail, nonce misuse, and AES-GCM / ChaCha20-Poly1305.",
    "Explain why encryption without integrity (IND-CPA alone) can fail against chosen-ciphertext padding-oracle attacks, and how AEAD prevents it.",
    [
      ["Boneh & Shoup · Applied Cryptography Book", "https://toc.cryptobook.us/"],
      ["Cryptopals Crypto Challenges", "https://cryptopals.com/"],
    ]
  ),
  topic(
    "res-public-key-zkp",
    "Cryptography & systems security",
    "Public-key cryptography, signatures, ECC & Zero-Knowledge Proofs",
    "next",
    "sec-research",
    110,
    "RSA/ECDSA/Ed25519 signatures, key exchange (ECDHE), forward secrecy, commitment schemes, and completeness/soundness/zero-knowledge of ZKPs.",
    "Define forward secrecy in key exchange, and state the three core properties (completeness, soundness, zero-knowledge) of an interactive proof.",
    [
      ["Boneh & Shoup · Public-Key & Signatures Chapters", "https://toc.cryptobook.us/"],
      ["Berkeley ZK Proofs MOOC (zk-learning)", "https://zk-learning.org/"],
    ]
  ),
  topic(
    "res-memory-systems-sec",
    "Cryptography & systems security",
    "Memory safety, sandboxing & systems vulnerability research",
    "essential",
    "sec-research",
    100,
    "Stack/heap memory corruption, use-after-free, ASLR/DEP/CFI mitigations, privilege separation, fuzzing, and side-channel leakage.",
    "Explain how Address Space Layout Randomization (ASLR) and non-executable stacks work together, and how an information disclosure bug weakens ASLR.",
    [
      ["MIT 6.858 · Buffer Overflows, Isolation & Fuzzing", "https://css.csail.mit.edu/6.858/2024/schedule.html"],
      ["Google Project Zero Blog", "https://googleprojectzero.blogspot.com/"],
    ]
  ),
  topic(
    "res-web-protocol-sec",
    "Cryptography & systems security",
    "Web/API security, OAuth2/OIDC & TLS 1.3 protocol analysis",
    "next",
    "sec-research",
    95,
    "CSRF/XSS/SSRF/SQLi root causes, SameSite/CSP defenses, OAuth 2.0 PKCE flows, PKI certificate transparency, and TLS 1.3 1-RTT handshake.",
    "Trace what prevents an authorization-code interception attack in OAuth 2.0 with PKCE, and explain why TLS 1.3 removed static RSA key transport.",
    [
      ["PortSwigger · Web Security Academy", "https://portswigger.net/web-security"],
      ["Cloudflare · Illustrated TLS 1.3 Connection", "https://tls13.xargs.org/"],
    ]
  ),
  topic(
    "res-network-intrusion",
    "Cryptography & systems security",
    "Network security measurement, DNS/BGP trust & anomaly detection",
    "advanced",
    "sec-research",
    95,
    "DNSSEC/DoH, BGP hijacking & RPKI, encrypted traffic metadata analysis, and false-positive base-rate traps in intrusion detection.",
    "Using Bayes' theorem, explain why an intrusion detector with 99% true-positive and 1% false-positive rate still produces mostly false alarms when attacks are rare.",
    [
      ["USENIX Security Symposium Open-Access Papers", "https://www.usenix.org/conferences/byname/108"],
      ["ACM CCS / IEEE S&P Top Security Venues (DBLP)", "https://dblp.org/db/conf/sp/index.html"],
    ]
  ),

  // 6. Privacy & Adversarial AI Security (Bridges AI/ML + Cybersecurity/Privacy!)
  topic(
    "res-differential-privacy",
    "Privacy & adversarial AI security",
    "Anonymization failures & Differential Privacy (DP-SGD)",
    "essential",
    "sec-research",
    100,
    "Linkage/re-identification attacks on k-anonymity, formal (epsilon, delta)-differential privacy, sensitivity, Laplace/Gaussian mechanisms, and DP-SGD.",
    "Explain why stripping names and IDs fails against linkage attacks, and state intuitively what (epsilon, delta)-differential privacy guarantees about a single person's record.",
    [
      ["Dwork & Roth · Algorithmic Foundations of Differential Privacy", "https://www.cis.upenn.edu/~aaroth/Papers/privacybook.pdf"],
      ["Programming Differential Privacy (Open Textbook)", "https://programming-dp.com/"],
    ]
  ),
  topic(
    "res-privacy-attacks",
    "Privacy & adversarial AI security",
    "Membership inference, data extraction & federated learning",
    "next",
    "sec-research",
    100,
    "Audit ML models for training-data memorization, membership inference, gradient inversion in federated learning, and secure aggregation.",
    "Describe how an attacker uses prediction confidence loss to test whether a specific patient record was in a model's training set.",
    [
      ["NIST · Privacy-Enhancing Cryptography & AI Privacy", "https://csrc.nist.gov/projects/pec"],
      ["arXiv · Privacy & ML Security Papers (cs.CR)", "https://arxiv.org/list/cs.CR/recent"],
    ]
  ),
  topic(
    "res-pet-crypto",
    "Privacy & adversarial AI security",
    "Homomorphic encryption (HE) & Secure Multiparty Computation (MPC)",
    "advanced",
    "sec-research",
    115,
    "Compute over encrypted or secret-shared data (Shamir secret sharing, garbled circuits, additive/leveled HE) for privacy-preserving analytics and inference.",
    "Compare the communication vs computation bottlenecks of MPC (secret sharing) and Fully Homomorphic Encryption for private neural inference.",
    [
      ["Awesome PETs & MPC Reading List · Evans/Rosulek", "https://securecomputation.org/"],
      ["HomomorphicEncryption.org Standards", "https://homomorphicencryption.org/"],
    ]
  ),
  topic(
    "res-adversarial-ml",
    "Privacy & adversarial AI security",
    "Evasion attacks (FGSM/PGD), certified robustness & adversarial training",
    "essential",
    "ai-research",
    105,
    "Lp-bounded adversarial examples, white-box vs black-box transferability, PGD adversarial training, and randomized smoothing.",
    "Write the sign-gradient update of FGSM and explain why gradient masking can make a defense look robust under weak attacks while failing under adaptive attacks.",
    [
      ["Adversarial Robustness — Theory and Practice (Kolter & Madry)", "https://adversarial-ml-tutorial.org/"],
      ["RobustBench · Adversarial ML Leaderboard", "https://robustbench.github.io/"],
    ]
  ),
  topic(
    "res-poisoning-backdoors",
    "Privacy & adversarial AI security",
    "Data poisoning, trojan backdoors & model stealing",
    "next",
    "sec-research",
    95,
    "Clean-label poisoning, trigger-activated neural backdoors in vision/NLP checkpoints, model extraction via API queries, and provenance/watermarking.",
    "Contrast an untargeted availability poisoning attack with a backdoor trojan attack that preserves high clean test accuracy.",
    [
      ["NIST AI 100-2 · Adversarial Machine Learning Taxonomy", "https://csrc.nist.gov/pubs/ai/100/2/e2023/final"],
      ["IEEE SaTML · Secure and Trustworthy ML", "https://satml.org/"],
    ]
  ),
  topic(
    "res-llm-security",
    "Privacy & adversarial AI security",
    "Prompt injection, jailbreaks & agentic AI guardrails",
    "essential",
    "sec-research",
    95,
    "Direct vs indirect prompt injection in tool-using LLMs/RAG, data exfiltration vectors, privilege separation for AI agents, and red-teaming.",
    "Explain why indirect prompt injection in untrusted web/RAG documents violates the instruction-data boundary when an LLM has tool-execution privileges.",
    [
      ["OWASP Top 10 for Large Language Model Applications", "https://genai.owasp.org/llm-top-10/"],
      ["NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"],
    ]
  ),
];
