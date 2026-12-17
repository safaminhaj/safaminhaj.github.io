// Project details shown by the View project buttons.
// Update the entries here when adding or editing projects.
const projects = {
  "software": {
    "label": "Software engineering · XIT Solutions",
    "title": "Full-stack applications",
    "body": "<p>Developed full-stack applications at <strong>XIT Solutions</strong>, progressing from intern to software engineer.</p><p>Work included a sales analysis application for financial budgeting and forecasting, and an insurance claims application.</p><p>The development stack included <strong>Java, React, TypeScript, and PostgreSQL</strong>, alongside AWS, Azure, Redux, and Docker across the applications.</p>"
  },
  "mev": {
    "label": "Master’s thesis · Manuscript in preparation",
    "title": "Explainable sandwich MEV risk scoring",
    "body": "<p>An end-to-end machine learning system for Ethereum DEX swaps, developed during my M.Sc. at Khalifa University under the supervision of <strong>Dr. Davor Svetinovic</strong>.</p><p>The pipeline brings together Dune Analytics, Alchemy JSON-RPC, and ZeroMEV data; 100+ domain-specific features; and temporal controls to prevent look-ahead leakage. The XGBoost classifier achieved <strong>0.95 PR-AUC and 0.98 ROC-AUC</strong> in the reported thesis evaluation.</p><p>I used DeFi market microstructure to decide what to measure at the swap level. I engineered features that put each trade in context, including its size relative to pool liquidity, estimated price impact, recent trading activity in the pool, route complexity, and the trader’s slippage limits where available. To understand which signals helped identify historical sandwich victims, I added feature groups incrementally and evaluated each model on the same held-out time period. Reserve and liquidity features produced the largest gain in PR-AUC.</p><p>Transaction-level SHAP explanations feed an evidence-weighted routing policy alongside calibrated scores and an AMM feasibility simulation. An explanation-only LLM layer communicates the policy’s decision.</p><p><strong>Manuscript in preparation:</strong> “From Detection to Mitigation: Explainable Sandwich MEV Risk Scoring for Ethereum DEX Swaps,” with Shraddha M. Naik and Davor Svetinovic. A public paper link is not yet available.</p>"
  },
  "scitutor": {
    "label": "Language models · Efficient adaptation",
    "title": "SciTutor: a science tutoring chatbot",
    "body": "<p>Fine-tuned <strong>OLMo-2-1124-7B-Instruct</strong> on 13,679 SciQ question–answer pairs using QLoRA: 4-bit NF4 quantization, rank 16, and 0.115% trainable parameters.</p><p>The project achieved <strong>1.00 mode adherence and 0.88 groundedness</strong> in its evaluation, using consumer-grade GPU hardware. It explores parameter-efficient adaptation for grounded science tutoring.</p>"
  },
  "rag": {
    "label": "Language models · Retrieval & evaluation",
    "title": "Academic knowledge discovery with RAG",
    "body": "<p>Built a retrieval-augmented Q&A system over Khalifa University computer science research papers.</p><p>Systematically evaluated <strong>13 retrieval configurations</strong>, including sparse, dense, hybrid, and routed approaches, using RAGAS across 48 questions.</p><p>The best configuration achieved a <strong>0.917 paper hit rate</strong>, compared with 0.224 for the no-RAG baseline in the project evaluation.</p>"
  },
  "privacy": {
    "label": "Federated learning · Privacy",
    "title": "Time-adaptive heterogeneous differential privacy",
    "body": "<p>Designed a time-adaptive, per-client differential privacy mechanism on <strong>FedProx</strong> for non-IID federated learning.</p><p>The project reported <strong>73.91% accuracy</strong>, compared with 54.89% for uniform differential privacy and 68.85% for baseline FedProx, under its experimental setup.</p><p>The central question: how can privacy allocation adapt to differences between clients and changes over training?</p>",
    "url": "https://github.com/safaminhaj/Federated-Learning--time-adaptive-Heterogenous-Differential-Privacy"
  },
  "traffic": {
    "label": "Reinforcement learning · Intelligent transport",
    "title": "Smart traffic light control in Abu Dhabi",
    "body": "<p>Built a PyTorch DQN traffic-signal controller in <strong>CityFlow</strong> for a real Abu Dhabi intersection.</p><p>The project explored DQN and PPO policies. In the project evaluation, the PPO agent achieved approximately <strong>60% lower congestion than the baseline DQN</strong>.</p><p>This work connects reinforcement learning with the practical constraints of urban traffic control.</p>",
    "url": "https://github.com/safaminhaj/rl-traffic-control"
  }
};

// Open and close project details using the browser's accessible dialog element.
const dialog = document.querySelector('#project-dialog');
const dialogLabel = document.querySelector('#dialog-label');
const dialogTitle = document.querySelector('#dialog-title');
const dialogBody = document.querySelector('#dialog-body');
const dialogLink = document.querySelector('#dialog-link');

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    dialogLabel.textContent = project.label;
    dialogTitle.textContent = project.title;
    dialogBody.innerHTML = project.body;
    dialogLink.hidden = !project.url;

    if (project.url) {
      dialogLink.href = project.url;
    } else {
      dialogLink.removeAttribute('href');
    }

    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => {
  dialog.close();
});

dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left
    || event.clientX > bounds.right
    || event.clientY < bounds.top
    || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});

// Filter the project cards without navigating away from the homepage.
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });

    let count = 0;
    document.querySelectorAll('[data-category]').forEach((card) => {
      card.hidden = button.dataset.filter !== 'all'
        && card.dataset.category !== button.dataset.filter;
      if (!card.hidden) count++;
    });

    document.querySelector('#project-count').textContent =
      `Showing ${count} ${count === 1 ? 'project' : 'projects'}`;
  });
});

// Mobile navigation.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('nav');

function closeNavigation() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeNavigation();
    menuButton.focus();
  }
});

// Contact button. If clipboard access is unavailable, display the email instead.
const emailAddress = 'safaminhaj11@gmail.com';
const copyEmailButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');

copyEmailButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress);
    copyEmailButton.textContent = 'Email copied ✓';
    copyStatus.textContent = 'Email address copied to clipboard';
    setTimeout(() => {
      copyEmailButton.textContent = 'Copy email address ⧉';
    }, 2500);
  } catch {
    copyEmailButton.textContent = emailAddress;
    copyStatus.textContent = `Email address: ${emailAddress}`;
  }
});

// Highlight the navigation item for the section currently in view.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    });
  }, {
    rootMargin: '-15% 0px -50% 0px',
    threshold: 0
  });

  document.querySelectorAll('section[id]').forEach((section) => {
    observer.observe(section);
  });
}
