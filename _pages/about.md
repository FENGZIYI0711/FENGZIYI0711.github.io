---
layout: profile
permalink: /
title: "About"
redirect_from:
  - /about/
  - /about.html
---

{% assign cv = site.data.cv %}
<div class="home">
  <section class="hero" id="about" aria-labelledby="name">
    <div class="wrap intro">
      <div class="portrait">
        <svg class="waves" aria-hidden="true" viewBox="0 0 960 440" fill="none">
          <defs>
            <linearGradient id="fade">
              <stop offset=".215" stop-color="currentColor" stop-opacity="0"/>
              <stop offset=".35" stop-color="currentColor" stop-opacity=".6"/>
              <stop offset=".7" stop-color="currentColor"/>
              <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <g stroke="url(#fade)" stroke-width=".9">
            {% for i in (0..36) %}
            <path d="M0 {{ i | times: 3 | plus: 185 }} C180 {{ i | times: -5 | plus: 450 }} 220 {{ i | times: 7 | plus: 10 }} 455 {{ i | times: 3 | plus: 169 }} S720 {{ i | times: -10 | plus: 450 }} 960 {{ i | times: 6 | plus: 18 }}"/>
            {% endfor %}
          </g>
        </svg>
        <img src="{{ site.baseurl }}/images/profile-720.webp" width="720" height="1009" alt="Ziyi Feng" fetchpriority="high">
      </div>
      <div class="identity">
        <h1 id="name">Ziyi Feng <span lang="zh-Hans">冯子贻</span></h1>
        <p class="lead">I study <strong>AI systems</strong>, with a focus on distributed training and optimization for <strong>multimodal large language models</strong>.</p>
      </div>
      <div class="bio">
        <p>I’m an undergraduate in the Information Security Elite Program at the <a href="https://www.ustb.edu.cn/">University of Science and Technology Beijing</a>. In 2027, I’ll join the <a href="https://ai.ruc.edu.cn/GSAI_HOME/index.htm">Gaoling School of Artificial Intelligence</a> at Renmin University of China as a direct-entry Ph.D. student.</p>
        <div class="actions">
          <a class="primary" href="mailto:{{ cv.basics.email }}">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Email
          </a>
          <a href="{{ cv.basics.profiles.first.url }}">
            <svg aria-hidden="true" viewBox="0 0 24 24" style="stroke:none;fill:currentColor"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.17c-3.23.71-3.91-1.37-3.91-1.37-.52-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.26.73-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.19-3.12-.12-.3-.51-1.48.11-3.08 0 0 .98-.31 3.19 1.19a11 11 0 0 1 5.8 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.6.24 2.78.12 3.08.74.81 1.19 1.85 1.19 3.12 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.06.79 2.16v3.18c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>GitHub
          </a>
          <a href="{{ site.baseurl }}/cv/">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8zM14 2v6h6M8 13h8m-8 4h6"/></svg>View CV
          </a>
        </div>
      </div>
    </div>
  </section>

  <div class="wrap">
    <section id="research" class="block">
      <h2>Research Interests</h2>
      <div class="topics">
        <article>
          <svg class="diagram" aria-hidden="true" viewBox="0 0 66 54">
            <path fill="var(--tint)" d="M4 36 33 22 62 36 33 51Z"/><path fill="var(--paper)" d="M4 27 33 13 62 27 33 42Z"/>
            <path fill="var(--tint)" d="M4 18 33 4 62 18 33 33Z"/>
            <path d="m19 18 14-7 14 7-14 7zM26 15l14 7M26 22l14-7"/>
          </svg>
          <h3>AI Systems</h3>
          <p>Distributed training, GPU load balancing, and pipeline scheduling for large models.</p>
        </article>
        <article>
          <svg class="diagram" aria-hidden="true" viewBox="0 0 66 54">
            <rect x="4" y="5" width="29" height="23" rx="3" fill="var(--tint)"/><circle cx="24" cy="12" r="2"/>
            <path d="m5 23 9-10 8 9 4-4 6 7M40 12h10v11M16 34v7h10"/>
            <rect x="32" y="24" width="29" height="24" rx="3" fill="var(--paper)"/><path d="M39 31h15M39 36h15M39 41h9"/>
          </svg>
          <h3>Multimodal LLMs</h3>
          <p>Optimizing distributed training for multimodal LLMs through efficient sequence packing.</p>
        </article>
        <article>
          <svg class="diagram" aria-hidden="true" viewBox="0 0 66 54">
            <path d="M10 13 32 6 55 27 32 48 10 13 32 27 55 27 32 6 10 41 32 48V6M10 41l22-14"/>
            <g fill="var(--tint)"><circle cx="10" cy="13" r="5"/><circle cx="10" cy="41" r="5"/><circle cx="32" cy="6" r="4.5"/><circle cx="32" cy="27" r="5"/><circle cx="32" cy="48" r="4.5"/><circle cx="55" cy="27" r="6"/></g>
          </svg>
          <h3>Learning &amp; Evaluation</h3>
          <p>Efficient Transformer training, long-context LLM evaluation and alignment, and medical AI.</p>
        </article>
      </div>
    </section>

    <section class="block projects">
      <div class="heading"><h2>Research Experience</h2><span>4+ projects · 3 papers submitted</span></div>
      {% for paper in cv.submissions %}
      <article>
        <div class="meta">Submitted to the {{ paper.venue | escape }}</div>
        <h3>{{ paper.title | escape }}</h3>
        <p>{{ paper.summary | escape }}</p>
        <p>{{ paper.results | escape }}</p>
      </article>
      {% endfor %}
      <article>
        <div class="meta">Submitted to NeurIPS 2026</div>
        <h3>Direct Feedback Alignment in Vision Transformers</h3>
        <p class="byline">Visiting Student, WICA Lab, Westlake University · Prof. Haibin Ling (IEEE Fellow) · Sep 2025 – Present</p>
        <p>I replaced backpropagation in Vision Transformer MLP layers with Direct Feedback Alignment (DFA). This reduced memory use and improved training speed while maintaining image classification accuracy.</p>
      </article>
      <article>
        <div class="meta">Review submitted to TPAMI 2026</div>
        <h3>LLM-as-a-Judge for Long-Context Language Models</h3>
        <p class="byline">Individual Project, USTB · Dr. Bowen Xing · Nov 2025 – Present</p>
        <p>I developed a framework for evaluating how models use long contexts and explain their decisions. It examines whether judgments stay consistent as the model switches between scoring, refereeing, auditing, and coaching.</p>
      </article>
      <article>
        <div class="meta">Medical AI</div>
        <h3>Data Alignment and Fine-Tuning for Medical LLMs</h3>
        <p class="byline">Core Member, USTB · Dr. Bowen Xing · Mar – Jun 2025</p>
        <p>I used LLMs to extract medical indicators from unstructured records and standardized their values for analysis.</p>
      </article>
    </section>

    <section id="education" class="block">
      <h2>Education</h2>
      <div class="records">
        <div><div><h3>Renmin University of China (RUC)</h3><p>Gaoling School of Artificial Intelligence · Direct-Entry Ph.D. Program</p></div><span>Starting in 2027</span></div>
        <div><div><h3>University of Science and Technology Beijing (USTB)</h3><p><a href="https://gcsxy.ustb.edu.cn/">National College for Excellent Engineers</a> · B.S. in Information Security (Elite Program)</p></div><span>Sep 2023 – Present</span></div>
      </div>
    </section>

    <section id="honors" class="block">
      <div class="heading"><h2>Honors &amp; Awards</h2><span>{{ cv.awards.size }} distinctions</span></div>
      <div class="records">
        {% for award in cv.awards %}
        <div><div>{{ award.title | escape }}</div><span>{{ award.date | escape }}</span></div>
        {% endfor %}
      </div>
    </section>

    <section class="block">
      <div class="heading"><h2>Competitions</h2><span>10+ awards</span></div>
      <div class="records">
        <div><div>National College Students’ Career Planning Competition <p>Gold Award · Beijing Municipal Level</p></div><span>2025–2026</span></div>
        <div><div>Mathematical Contest in Modeling (MCM/ICM)<p>Honorable Mention · International</p></div><span>2025</span></div>
        <div><div>China Undergraduate Mathematical Contest in Modeling (CUMCM)<p>Second Prize · Beijing Division</p></div><span>2025</span></div>
        <div><div>National Undergraduate Statistical Modeling Contest<p>Third Prize · Beijing Division</p></div><span>2025</span></div>
        <div><div>18th Software System Security Contest<p>Third Prize · North China Division</p></div><span>2024–2025</span></div>
      </div>
    </section>

    <section class="block" id="skills">
      <h2>Skills</h2>
      <p>Python · C++ · LaTeX · Verilog · English (CET-6, fluent)</p>
    </section>
  </div>
</div>
