---
permalink: /
title: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<div class="hero-section">
  <canvas id="particles-canvas"></canvas>
  <div class="typewriter-container">
    <h1 class="typewriter-heading" data-typewriter="Hello, I'm Ziyi Feng 👋" data-typewriter-speed="80" data-typewriter-delay="400"></h1>
  </div>
  <p class="hero-subtitle reveal-on-scroll">Undergraduate in Information Security at USTB · LLM Researcher · AI Enthusiast</p>
</div>

<!-- Stats Counter Bar -->
<div class="stats-bar reveal-on-scroll">
  <div class="stat-item">
    <span class="stat-number"><span class="counter" data-counter-target="4">0</span>+</span>
    <span class="stat-label">Research Projects</span>
  </div>
  <div class="stat-item">
    <span class="stat-number"><span class="counter" data-counter-target="10">0</span>+</span>
    <span class="stat-label">Competition Awards</span>
  </div>
  <div class="stat-item">
    <span class="stat-number"><span class="counter" data-counter-target="3">0</span></span>
    <span class="stat-label">Papers Submitted</span>
  </div>
  <div class="stat-item">
    <span class="stat-number"><span class="counter" data-counter-target="{{ site.data.cv.awards.size }}">0</span></span>
    <span class="stat-label">Honors &amp; Awards</span>
  </div>
</div>

<div class="reveal-on-scroll" markdown="1">

I am **Ziyi Feng**, an undergraduate student in the **Information Security Elite Program** at the [University of Science and Technology Beijing (USTB)](https://www.ustb.edu.cn) (Project 211).

In **2027**, I will join the [Gaoling School of Artificial Intelligence](https://ai.ruc.edu.cn/GSAI_HOME/index.htm) at **Renmin University of China (RUC)** as a direct-entry Ph.D. student.

</div>

## 🎓 Education
{: .reveal-on-scroll}

<div class="reveal-on-scroll" markdown="1">

**Renmin University of China (RUC)** — Beijing, China<br>
*Gaoling School of Artificial Intelligence, Direct-Entry Ph.D. Program*<br>
Starting in 2027

**University of Science and Technology Beijing (USTB)** — Beijing, China  
*[National College For Excellent Engineers USTB](https://gcsxy.ustb.edu.cn/), B.S. in Information Security (Elite Program)*  
September 2023 – Present

</div>

## 🔬 Research Interests
{: .reveal-on-scroll}

<div class="reveal-on-scroll" markdown="1">

My research focuses on **large language models (LLMs)** and **neural network architectures**, with particular emphasis on:

- ♟️ **Efficient training mechanisms** for Transformer architectures (e.g., Direct Feedback Alignment)
- 🤖 **Evaluation and alignment** of long-context language models (LLM-as-a-Judge)
- 🩻 **Medical AI** and data fine-tuning for domain-specific applications

</div>

## 🧪 Research Experience
{: .reveal-on-scroll}

<div class="timeline reveal-on-scroll">
  {% for paper in site.data.cv.submissions %}
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3 class="timeline-title">{{ paper.title | escape }}</h3>
      <div class="timeline-meta">
        <span class="timeline-role">Submitted to the {{ paper.venue | escape }}</span>
      </div>
      <ul>
        <li>{{ paper.summary | escape }}</li>
        <li>{{ paper.results | escape }}</li>
      </ul>
    </div>
  </div>
  {% endfor %}

  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3 class="timeline-title">DFA Mechanism in Neural Networks applied to Transformer Architectures</h3>
      <div class="timeline-meta">
        <span class="timeline-role">Visiting Student, WICA Lab, Westlake University</span>
        <span class="timeline-supervisor">Supervisor: Prof. Haibin Ling (IEEE Fellow)</span>
        <span class="timeline-date">September 2025 – Present</span>
      </div>
      <ul>
        <li>Modified the MLP module in Vision Transformer (ViT) architectures by replacing standard Backpropagation (BP) with Direct Feedback Alignment (DFA).</li>
        <li>Improved model training speed and reduced memory footprint while maintaining accuracy for image classification tasks.</li>
        <li>📄 <strong>Publication:</strong> Paper submitted to <em>NeurIPS 2026</em>.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3 class="timeline-title">Research on LLM-as-a-Judge in Large Context Language Models</h3>
      <div class="timeline-meta">
        <span class="timeline-role">Individual Project, USTB</span>
        <span class="timeline-supervisor">Supervisor: Dr. Bowen Xing</span>
        <span class="timeline-date">November 2025 – Present</span>
      </div>
      <ul>
        <li>Introduced functional roles (Scorer, Referee, Auditor, Coach) to evaluate system defects in long-context reasoning, consistency, and explainability.</li>
        <li>Proposed a unified analysis framework for long-text evaluation focusing on context modeling and decision consistency.</li>
        <li>📄 <strong>Publication:</strong> Review paper submitted to <em>TPAMI 2026</em>.</li>
      </ul>
    </div>
  </div>

  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <h3 class="timeline-title">Medical Large Language Model Data Alignment & Fine-tuning</h3>
      <div class="timeline-meta">
        <span class="timeline-role">Core Member, USTB</span>
        <span class="timeline-supervisor">Supervisor: Dr. Bowen Xing</span>
        <span class="timeline-date">March 2025 – June 2025</span>
      </div>
      <ul>
        <li>Used LLM APIs to clean and process unstructured patient data, utilizing NLP to extract medical indicators.</li>
        <li>Standardized medical values into fixed formats, improving data readability and efficiency for medical information management.</li>
      </ul>
    </div>
  </div>
</div>

## 🏆 Competition Experience
{: .reveal-on-scroll}

<div class="reveal-on-scroll" markdown="1">

- **Mathematical Contest in Modeling (MCM/ICM)** — Honorable Mention (International), 2025
- **National College Students' Career Planning Competition** — Gold Award (Beijing Municipal Level), 2025–2026
- **China Undergraduate Mathematical Contest in Modeling (CUMCM)** — Second Prize (Beijing Division), 2025
- **National Undergraduate Statistical Modeling Contest** — Third Prize (Beijing Division), 2025
- **The 18th Software System Security Contest** — Third Prize (North China Division), 2024–2025

</div>

## 🥇 Honors & Awards
{: .reveal-on-scroll}

<div class="reveal-on-scroll" markdown="1">

{% for award in site.data.cv.awards %}- {{ award.title }}, {{ award.date }}
{% endfor %}

</div>

## 💻 Skills
{: .reveal-on-scroll}

<div class="reveal-on-scroll">

<div class="skill-bar">
  <span class="skill-label">Python</span>
  <div class="skill-track">
    <div class="skill-fill" data-width="92%"></div>
  </div>
  <span class="skill-percent">92%</span>
</div>

<div class="skill-bar">
  <span class="skill-label">C++</span>
  <div class="skill-track">
    <div class="skill-fill" data-width="80%"></div>
  </div>
  <span class="skill-percent">80%</span>
</div>

<div class="skill-bar">
  <span class="skill-label">LaTeX</span>
  <div class="skill-track">
    <div class="skill-fill" data-width="85%"></div>
  </div>
  <span class="skill-percent">85%</span>
</div>

<div class="skill-bar">
  <span class="skill-label">Verilog</span>
  <div class="skill-track">
    <div class="skill-fill" data-width="65%"></div>
  </div>
  <span class="skill-percent">65%</span>
</div>

<div class="skill-bar">
  <span class="skill-label">English (CET-6)</span>
  <div class="skill-track">
    <div class="skill-fill" data-width="88%"></div>
  </div>
  <span class="skill-percent">Fluent</span>
</div>

</div>

## 📧 Contact
{: .reveal-on-scroll}

<div class="reveal-on-scroll" markdown="1">

Feel free to reach out to me at [fengziyi0711@outlook.com](mailto:fengziyi0711@outlook.com).

</div>
