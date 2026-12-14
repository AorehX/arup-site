<script setup lang="ts">
import { ref } from 'vue';

const content = {
  hero: {
    eyebrow: 'Arup Group',
    title: 'About Arup',
    lede: `A collective of designers, engineers, planners, and consultants working in
      over 140 countries. We're independent, employee-owned, and driven by a single
      purpose: to shape a better world.`
  },
  who: {
    heading: 'Who we are.',
    paragraphs: [
      `Arup is a global collective of designers, consultants, and technical experts
        dedicated to sustainable development. Founded in 1946 by Sir Ove Arup, we've
        grown into a firm of over 18,000 people across more than 140 countries — and we
        remain owned in trust for our employees, which means we answer to our people
        and our projects, not to shareholders.`,
      `We work across the built environment: buildings, transport, energy, water, and
        cities. Some of our most recognisable projects — the Sydney Opera House, the
        Centre Pompidou, the Bird's Nest stadium in Beijing — began as questions no one
        had answered before. That's still how we like to work.`
    ]
  },
  story: {
    heading: 'Our story.',
    subheading: 'Nearly eighty years of asking better questions.',
    timeline: [
      { year: '1946', text: 'Sir Ove Arup founds the firm in London with a simple philosophy: total design, where engineers and architects work as one.' },
      { year: '1957–1973', text: 'The Sydney Opera House. A structural puzzle nobody thought could be built, and the project that put Arup on the world map.' },
      { year: '1970s', text: 'The Centre Pompidou in Paris proves that "inside-out" architecture can be beautiful and buildable.' },
      { year: '1976', text: 'The firm becomes employee-owned through the Ove Arup Partnership Trust — a structure that still protects our independence today.' },
      { year: '2008', text: 'The Bird\'s Nest stadium opens for the Beijing Olympics, a 42,000-tonne steel lattice designed to look weightless.' },
      { year: 'Today', text: 'Over 18,000 people, 140+ countries, and a portfolio spanning climate-resilient cities, net-zero buildings, and the energy transition.' }
    ]
  },
  values: {
    heading: 'What we believe.',
    items: [
      {
        title: 'Sustainable by default',
        text: `Not a bolt-on service, not a badge. Every project is assessed for its
          whole-life carbon, its impact on habitat, and its resilience to a changing
          climate — from the first sketch.`
      },
      {
        title: 'Independent by design',
        text: `Because we're employee-owned, we can tell clients what they need to hear
          rather than what protects a quarterly result. That independence is our
          competitive advantage.`
      },
      {
        title: 'Total design',
        text: `Ove Arup's founding idea: the best buildings and infrastructure come from
          engineers, architects, and specialists solving problems together from day one,
          not handing drawings back and forth.`
      }
    ]
  },
  howWeWork: {
    heading: 'How we work.',
    body: `We start with the problem, not the solution. That means spending time on site,
      in the community, and with the people who'll actually use what we build. We model
      before we commit, prototype before we specify, and measure the outcome long after
      handover. It's slower at the start and faster everywhere else.`
  },
  stats: {
    heading: 'Where we are.',
    items: [
      { value: '18,000+', label: 'people worldwide' },
      { value: '140+', label: 'countries with active projects' },
      { value: '90+', label: 'offices across six continents' },
      { value: '1946', label: 'independent and employee-owned ever since' }
    ]
  },
  cta: {
    heading: 'Build your career with us.',
    body: `We hire engineers, designers, planners, data scientists, and everything in
      between — and we're looking for people who'd rather ask a better question than
      accept an easy answer.`,
    buttonLabel: 'Explore open roles',
    buttonHref: '/careers'
  }
};

const videoFailed = ref(false); // reserved if an about video is added later
</script>

<template>
  <main class="page">
    <!-- ─────────── HERO ─────────── -->
    <section class="hero">
      <p class="eyebrow">{{ content.hero.eyebrow }}</p>
      <h1 class="hero__title">{{ content.hero.title }}</h1>
      <p class="hero__lede">{{ content.hero.lede }}</p>
    </section>

    <!-- ─────────── WHO WE ARE ─────────── -->
    <section class="who">
      <h2 class="section-heading">{{ content.who.heading }}</h2>
      <div class="prose">
        <p v-for="(para, i) in content.who.paragraphs" :key="i">{{ para }}</p>
      </div>
    </section>

    <!-- ─────────── OUR STORY ─────────── -->
    <section class="story">
      <h2 class="section-heading">{{ content.story.heading }}</h2>
      <p class="section-subheading">{{ content.story.subheading }}</p>

      <ol class="timeline">
        <li
          v-for="entry in content.story.timeline"
          :key="entry.year"
          class="timeline__item"
        >
          <span class="timeline__year">{{ entry.year }}</span>
          <p class="timeline__text">{{ entry.text }}</p>
        </li>
      </ol>
    </section>

    <!-- ─────────── VALUES ─────────── -->
    <section class="values">
      <h2 class="section-heading">{{ content.values.heading }}</h2>
      <ul class="values__grid">
        <li
          v-for="item in content.values.items"
          :key="item.title"
          class="value-card"
        >
          <h3 class="value-card__title">{{ item.title }}</h3>
          <p class="value-card__text">{{ item.text }}</p>
        </li>
      </ul>
    </section>

    <!-- ─────────── HOW WE WORK ─────────── -->
    <section class="how">
      <div class="how__copy">
        <h2 class="section-heading">{{ content.howWeWork.heading }}</h2>
        <p class="section-body">{{ content.howWeWork.body }}</p>
      </div>
    </section>

    <!-- ─────────── STATS ─────────── -->
    <section class="stats">
      <h2 class="section-heading">{{ content.stats.heading }}</h2>
      <dl class="stats__grid">
        <div
          v-for="stat in content.stats.items"
          :key="stat.label"
          class="stat"
        >
          <dt class="stat__label">{{ stat.label }}</dt>
          <dd class="stat__value">{{ stat.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- ─────────── CAREERS CTA ─────────── -->
    <section class="cta">
      <h2 class="cta__heading">{{ content.cta.heading }}</h2>
      <p class="cta__body">{{ content.cta.body }}</p>
      <a class="cta__button" :href="content.cta.buttonHref">
        {{ content.cta.buttonLabel }}
        <span aria-hidden="true">→</span>
      </a>
    </section>
  </main>
</template>

<style scoped>
/* ─────────── THEME (matches Main.vue) ─────────── */
.page {
  --ink: #0f1720;
  --ink-soft: #3b4754;
  --muted: #6b7785;
  --accent: #c8102e;
  --surface: #f7f8fa;
  --line: #e4e7eb;
  --radius: 12px;

  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.5rem;
  color: var(--ink);
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  line-height: 1.6;
}

/* ─────────── SHARED ─────────── */
.section-heading {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.75rem;
  color: var(--ink);
}

.section-subheading {
  font-size: 1.05rem;
  color: var(--muted);
  margin: 0 0 2.5rem;
  max-width: 62ch;
}

.section-body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

.prose p {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 68ch;
  margin: 0 0 1.25rem;
}

.prose p:last-child {
  margin-bottom: 0;
}

/* ─────────── HERO ─────────── */
.hero {
  padding: 6rem 0 4rem;
  border-bottom: 1px solid var(--line);
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
  margin: 0 0 1.5rem;
}

.hero__title {
  font-size: clamp(2.25rem, 6vw, 4rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 800;
  margin: 0 0 1.5rem;
  max-width: 18ch;
}

.hero__lede {
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

/* ─────────── WHO ─────────── */
.who {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

/* ─────────── STORY / TIMELINE ─────────── */
.story {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.timeline {
  list-style: none;
  padding: 0;
  margin: 0;
  border-left: 2px solid var(--line);
}

.timeline__item {
  position: relative;
  padding: 0 0 2rem 2rem;
}

.timeline__item:last-child {
  padding-bottom: 0;
}

.timeline__item::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 0.5rem;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px var(--accent);
}

.timeline__year {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.35rem;
}

.timeline__text {
  font-size: 1rem;
  color: var(--ink-soft);
  margin: 0;
  max-width: 65ch;
}

/* ─────────── VALUES ─────────── */
.values {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.values__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.value-card {
  padding: 1.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.value-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.value-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.5rem;
}

.value-card__text {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0;
}

/* ─────────── HOW WE WORK ─────────── */
.how {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

/* ─────────── STATS ─────────── */
.stats {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  margin: 1rem 0 0;
}

.stat {
  display: flex;
  flex-direction: column-reverse;
  border-left: 3px solid var(--accent);
  padding-left: 1rem;
}

.stat__value {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--ink);
  margin: 0 0 0.25rem;
  line-height: 1;
}

.stat__label {
  font-size: 0.9rem;
  color: var(--muted);
  margin: 0;
}

/* ─────────── CTA ─────────── */
.cta {
  padding: 5rem 0 6rem;
  text-align: left;
}

.cta__heading {
  font-size: clamp(1.6rem, 3.5vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
  color: var(--ink);
}

.cta__body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 60ch;
  margin: 0 0 2rem;
}

.cta__button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.5rem;
  background: var(--accent);
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.cta__button:hover {
  background: #a50d25;
  transform: translateY(-2px);
}

.cta__button:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 820px) {
  .hero {
    padding: 4rem 0 3rem;
  }

  .who,
  .story,
  .values,
  .how,
  .stats,
  .cta {
    padding-top: 3.5rem;
    padding-bottom: 3.5rem;
  }
}
</style>
