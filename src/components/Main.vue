<script setup lang="ts">
import { ref } from 'vue';

const content = {
  brand: 'Arup Group',
  tagline: 'Engineering a more sustainable world — together.',
  intro: {
    heading: 'Where bold ideas meet engineering excellence.',
    body: `For over 75 years, we've partnered with clients across the globe to design,
      engineer, and deliver projects that shape how people live, move, and build.
      From resilient infrastructure to low-carbon buildings, our work begins with
      a simple question: how can this be better for the world?`
  },
  mission: {
    heading: 'We are engineering a more sustainable world.',
    body: `Sustainability isn't a feature we add at the end — it's the lens we design
      through from day one. Every project is measured not just by what it delivers,
      but by what it leaves behind: cleaner air, lower emissions, stronger communities,
      and infrastructure built to last generations.`
  },
  video: {
    caption: 'See our work in motion.',
    subcaption: `A two-minute look at how our teams turn ambitious sustainability goals
      into built reality — from master planning to structural engineering.`,
    poster: '/images/hero-poster.jpg',
    src: '/videos/showcase.mp4'
  },
  approach: {
    heading: 'Designing with nature from the start.',
    body: `The most resilient solutions are the ones that work with natural systems
      rather than against them. We bring ecologists, engineers, and urban planners
      to the table at the very first sketch — mapping water flows, sunlight, wind,
      and biodiversity before a single line is drawn.`,
    pillars: [
      {
        title: 'Climate-resilient design',
        text: 'Infrastructure that adapts to a changing climate instead of breaking under it.'
      },
      {
        title: 'Biodiversity net gain',
        text: 'Every site we touch leaves more habitat than it started with.'
      },
      {
        title: 'Whole-life carbon reduction',
        text: 'Embodied and operational carbon measured from concept through demolition.'
      }
    ]
  }
};

const videoFailed = ref(false);
</script>

<template>
  <main class="page">
    <!-- ─────────── HERO ─────────── -->
    <section class="hero">
      <p class="eyebrow">{{ content.brand }}</p>
      <h1 class="hero__title">{{ content.tagline }}</h1>
      <p class="hero__intro-heading">{{ content.intro.heading }}</p>
      <p class="hero__intro-body">{{ content.intro.body }}</p>
    </section>

    <!-- ─────────── MISSION ─────────── -->
    <section class="mission">
      <blockquote class="mission__quote">
        <p class="mission__heading">{{ content.mission.heading }}</p>
        <p class="mission__body">{{ content.mission.body }}</p>
      </blockquote>
    </section>

    <!-- ─────────── VIDEO ─────────── -->
    <section class="video-section">
      <div class="video-section__copy">
        <h2 class="section-heading">{{ content.video.caption }}</h2>
        <p class="section-body">{{ content.video.subcaption }}</p>
      </div>

      <div class="video-section__player">
        <video
          v-if="!videoFailed"
          controls
          muted
          loop
          playsinline
          :poster="content.video.poster"
          aria-label="Arup project showcase"
          @error="videoFailed = true"
        >
          <source :src="content.video.src" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div v-else class="video-fallback">
          <p>Video unavailable. Add <code>{{ content.video.src }}</code> to your public folder.</p>
        </div>
      </div>
    </section>

    <!-- ─────────── APPROACH ─────────── -->
    <section class="approach">
      <div class="approach__copy">
        <h2 class="section-heading">{{ content.approach.heading }}</h2>
        <p class="section-body">{{ content.approach.body }}</p>
      </div>

      <ul class="approach__grid">
        <li
          v-for="pillar in content.approach.pillars"
          :key="pillar.title"
          class="pillar"
        >
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <p class="pillar__text">{{ pillar.text }}</p>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
/* ─────────── THEME ─────────── */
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

.section-body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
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
  margin: 0 0 2rem;
  max-width: 18ch;
}

.hero__intro-heading {
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  font-weight: 600;
  color: var(--ink);
  margin: 0 0 0.75rem;
}

.hero__intro-body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

/* ─────────── MISSION ─────────── */
.mission {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.mission__quote {
  margin: 0;
  padding: 2.5rem 2.5rem 2.5rem 3rem;
  background: var(--surface);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
  position: relative;
}

.mission__quote::before {
  content: '“';
  position: absolute;
  top: 0.5rem;
  left: 1rem;
  font-size: 5rem;
  line-height: 1;
  color: var(--accent);
  opacity: 0.15;
  font-family: Georgia, serif;
}

.mission__heading {
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
  margin: 0 0 1rem;
}

.mission__body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  margin: 0;
  max-width: 72ch;
}

/* ─────────── VIDEO ─────────── */
.video-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.video-section__player video,
.video-fallback {
  width: 100%;
  border-radius: var(--radius);
  display: block;
  background: #000;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.video-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-align: center;
  padding: 1rem;
  font-size: 0.9rem;
}

.video-fallback code {
  background: rgba(255, 255, 255, 0.15);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
}

/* ─────────── APPROACH ─────────── */
.approach {
  padding: 5rem 0 6rem;
}

.approach__copy {
  margin-bottom: 3rem;
}

.approach__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.pillar {
  padding: 1.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.pillar:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.pillar__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.5rem;
}

.pillar__text {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 820px) {
  .video-section {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .hero {
    padding: 4rem 0 3rem;
  }

  .mission,
  .video-section,
  .approach {
    padding-top: 3.5rem;
    padding-bottom: 3.5rem;
  }
}
</style>
