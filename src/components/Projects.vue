<script setup lang="ts">
import { computed, ref } from 'vue';
import { projects, sectors } from '../data/projects';

const activeSector = ref<string>('All');

const filtered = computed(() =>
  activeSector.value === 'All'
    ? projects
    : projects.filter((p) => p.sector === activeSector.value)
);
</script>

<template>
  <main class="page">
    <!-- HERO -->
    <section class="hero">
      <p class="eyebrow">Arup Group</p>
      <h1 class="hero__title">Our projects</h1>
      <p class="hero__lede">
        A selection of the work we're proud of — from landmark buildings to
        climate-resilient infrastructure.
      </p>
    </section>

    <!-- FILTER CHIPS -->
    <section class="filters">
      <span class="filters__label">Filter by sector</span>
      <div class="chips">
        <button
          v-for="sector in sectors"
          :key="sector"
          type="button"
          class="chip"
          :class="{ 'chip--active': activeSector === sector }"
          :aria-pressed="activeSector === sector"
          @click="activeSector = sector"
        >
          {{ sector }}
        </button>
      </div>
    </section>

    <!-- PROJECTS GRID -->
    <section class="projects">
      <p class="projects__count">
        <strong>{{ filtered.length }}</strong>
        {{ filtered.length === 1 ? 'project' : 'projects' }}
      </p>

      <ul class="projects__grid">
        <li v-for="project in filtered" :key="project.id" class="project-card">
          <RouterLink :to="`/projects/${project.id}`" class="project-card__link">
            <div class="project-card__banner">
              <span class="project-card__sector">{{ project.sector }}</span>
            </div>
            <div class="project-card__body">
              <h2 class="project-card__title">{{ project.title }}</h2>
              <p class="project-card__meta">{{ project.location }} · {{ project.year }}</p>
              <p class="project-card__description">{{ project.description }}</p>
              <p class="project-card__highlight">{{ project.highlight }}</p>
              <span class="project-card__cta">
                View project <span aria-hidden="true">→</span>
              </span>
            </div>
          </RouterLink>
        </li>
      </ul>
    </section>

    <!-- CTA -->
    <section class="cta">
      <h2 class="cta__heading">Want to work with us?</h2>
      <p class="cta__body">Tell us about your project — we reply within two working days.</p>
      <RouterLink to="/contact" class="cta__button">
        Get in touch <span aria-hidden="true">→</span>
      </RouterLink>
    </section>
  </main>
</template>

<style scoped>
.page {
  --ink: #0f1720;
  --ink-soft: #3b4754;
  --muted: #6b7785;
  --accent: #c8102e;
  --accent-dark: #a50d25;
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

.hero {
  padding: 6rem 0 3rem;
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
  margin: 0 0 1.25rem;
  max-width: 18ch;
}

.hero__lede {
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

.filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 2rem 0;
  border-bottom: 1px solid var(--line);
}

.filters__label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.chip {
  padding: 0.35rem 0.9rem;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--ink-soft);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.chip:hover {
  border-color: var(--ink-soft);
  color: var(--ink);
}

.chip--active {
  color: #fff;
  background: var(--accent);
  border-color: var(--accent);
}

.chip--active:hover {
  background: var(--accent-dark);
  border-color: var(--accent-dark);
}

.chip:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

.projects {
  padding: 2.5rem 0 4rem;
}

.projects__count {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0 0 1.5rem;
}

.projects__count strong {
  color: var(--ink);
}

.projects__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem;
}

.project-card {
  display: flex;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.project-card__link {
  display: flex;
  flex-direction: column;
  width: 100%;
  text-decoration: none;
  color: inherit;
}

.project-card__link:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: -3px;
  border-radius: var(--radius);
}

.project-card__banner {
  height: 7rem;
  background: linear-gradient(135deg, #0f1720 0%, #3b4754 100%);
  display: flex;
  align-items: flex-end;
  padding: 1rem;
}

.project-card__sector {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #fff;
  background: rgba(200, 16, 46, 0.9);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.project-card__body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-card__title {
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 0.35rem;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.project-card__meta {
  font-size: 0.82rem;
  color: var(--muted);
  margin: 0 0 0.85rem;
}

.project-card__description {
  font-size: 0.93rem;
  color: var(--ink-soft);
  margin: 0 0 1rem;
  flex: 1;
}

.project-card__highlight {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent);
  margin: 0 0 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--line);
}

.project-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ink);
  transition: color 0.15s ease;
}

.project-card:hover .project-card__cta {
  color: var(--accent);
}

.cta {
  padding: 5rem 0 6rem;
  text-align: center;
  border-top: 1px solid var(--line);
}

.cta__heading {
  font-size: clamp(1.6rem, 3.5vw, 2.25rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
}

.cta__body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 52ch;
  margin: 0 auto 2rem;
}

.cta__button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.6rem;
  color: #fff;
  background: var(--accent);
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.cta__button:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
}

@media (max-width: 820px) {
  .hero { padding: 4rem 0 2.5rem; }
  .filters { padding: 1.5rem 0; }
  .projects { padding: 2rem 0 3rem; }
  .cta { padding: 3.5rem 0 4rem; }
}
</style>
