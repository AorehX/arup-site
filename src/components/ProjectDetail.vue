<script setup lang="ts">
import { computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from '../data/projects';

const route = useRoute();

const project = computed(() =>
  projects.find((p) => p.id === route.params.id)
);

const related = computed(() => {
  const current = project.value;
  if (!current) return [];
  const sameSector = projects.filter(
    (p) => p.id !== current.id && p.sector === current.sector
  );
  if (sameSector.length >= 2) return sameSector.slice(0, 3);
  const others = projects.filter(
    (p) => p.id !== current.id && !sameSector.some((s) => s.id === p.id)
  );
  return [...sameSector, ...others].slice(0, 3);
});

watch(
  () => project.value,
  (p) => {
    document.title = p
      ? `${p.title} — Arup Group`
      : 'Project not found — Arup Group';
  },
  { immediate: true }
);
</script>

<template>
  <main class="page">
    <!-- ─────────── NOT FOUND ─────────── -->
    <section v-if="!project" class="notfound">
      <p class="eyebrow">404</p>
      <h1 class="notfound__title">Project not found.</h1>
      <p class="notfound__lede">
        We couldn't find that project. It may have been renamed or removed.
      </p>
      <RouterLink to="/projects" class="btn btn--primary">
        View all projects <span aria-hidden="true">→</span>
      </RouterLink>
    </section>

    <!-- ─────────── DETAIL ─────────── -->
    <template v-else>
      <!-- Breadcrumb -->
      <nav class="crumbs" aria-label="Breadcrumb">
        <RouterLink to="/projects" class="crumbs__link">Projects</RouterLink>
        <span class="crumbs__sep" aria-hidden="true">/</span>
        <span class="crumbs__current">{{ project.title }}</span>
      </nav>

      <!-- Hero -->
      <section class="hero">
        <div class="hero__meta">
          <span class="pill">{{ project.sector }}</span>
          <span
            class="status"
            :class="{ 'status--active': project.status === 'In progress' }"
          >
            {{ project.status }}
          </span>
        </div>

        <h1 class="hero__title">{{ project.title }}</h1>
        <p class="hero__tagline">{{ project.tagline }}</p>

        <p class="hero__submeta">
          {{ project.location }} · {{ project.year }}
          <template v-if="project.client">
            · Client: {{ project.client }}
          </template>
        </p>
      </section>

      <!-- Body -->
      <section class="body">
        <div class="body__main">
          <h2 class="section-heading">Overview</h2>
          <div class="prose">
            <p v-for="(para, i) in project.overview" :key="i">{{ para }}</p>
          </div>

          <h2 class="section-heading section-heading--spaced">Our role</h2>
          <p class="section-body">{{ project.role }}</p>

          <h2 class="section-heading section-heading--spaced">Services</h2>
          <ul class="services">
            <li
              v-for="service in project.services"
              :key="service"
              class="services__item"
            >
              {{ service }}
            </li>
          </ul>
        </div>

        <aside class="body__aside">
          <div class="facts">
            <p class="facts__highlight">{{ project.highlight }}</p>
            <dl class="facts__list">
              <div
                v-for="fact in project.facts"
                :key="fact.label"
                class="facts__row"
              >
                <dt class="facts__label">{{ fact.label }}</dt>
                <dd class="facts__value">{{ fact.value }}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      <!-- Related -->
      <section v-if="related.length" class="related">
        <h2 class="section-heading">More projects</h2>
        <ul class="related__grid">
          <li v-for="p in related" :key="p.id" class="related-card">
            <RouterLink :to="`/projects/${p.id}`" class="related-card__link">
              <span class="related-card__sector">{{ p.sector }}</span>
              <h3 class="related-card__title">{{ p.title }}</h3>
              <p class="related-card__meta">{{ p.location }} · {{ p.year }}</p>
              <span class="related-card__cta">
                View project <span aria-hidden="true">→</span>
              </span>
            </RouterLink>
          </li>
        </ul>
      </section>

      <!-- CTA -->
      <section class="cta">
        <h2 class="cta__heading">Have a project like this?</h2>
        <p class="cta__body">
          Tell us what you're working on — we reply within two working days.
        </p>
        <RouterLink to="/contact" class="btn btn--primary">
          Get in touch <span aria-hidden="true">→</span>
        </RouterLink>
      </section>
    </template>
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

/* ─────────── SHARED ─────────── */
.section-heading {
  font-size: clamp(1.35rem, 2.5vw, 1.6rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.75rem;
  color: var(--ink);
}

.section-heading--spaced {
  margin-top: 2.5rem;
}

.section-body {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
  margin: 0 0 1.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1.5rem;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.btn--primary {
  color: #fff;
  background: var(--accent);
}

.btn--primary:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
}

.btn--primary:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

/* ─────────── NOT FOUND ─────────── */
.notfound {
  padding: 6rem 0;
}

.notfound__title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 1rem;
}

.notfound__lede {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 52ch;
  margin: 0 0 2rem;
}

/* ─────────── BREADCRUMB ─────────── */
.crumbs {
  padding: 1.5rem 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.crumbs__link {
  color: var(--ink-soft);
  text-decoration: none;
}

.crumbs__link:hover {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.crumbs__link:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
  border-radius: 3px;
}

.crumbs__sep {
  margin: 0 0.5rem;
  color: var(--line);
}

.crumbs__current {
  color: var(--ink);
  font-weight: 500;
}

/* ─────────── HERO ─────────── */
.hero {
  padding: 1rem 0 3rem;
  border-bottom: 1px solid var(--line);
}

.hero__meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.pill {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #fff;
  background: var(--accent);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
}

.status {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--muted);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.status::before {
  content: '';
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--muted);
}

.status--active {
  color: var(--accent);
}

.status--active::before {
  background: var(--accent);
}

.hero__title {
  font-size: clamp(2.25rem, 6vw, 3.75rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 800;
  margin: 0 0 1rem;
  max-width: 18ch;
}

.hero__tagline {
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  color: var(--ink-soft);
  margin: 0 0 1.25rem;
  max-width: 55ch;
}

.hero__submeta {
  font-size: 0.9rem;
  color: var(--muted);
  margin: 0;
}

/* ─────────── BODY (two-column) ─────────── */
.body {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 3.5rem;
  padding: 4rem 0;
  border-bottom: 1px solid var(--line);
  align-items: start;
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

/* Services list */
.services {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.services__item {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--ink-soft);
  background: var(--surface);
  border: 1px solid var(--line);
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
}

/* Facts card */
.body__aside {
  position: sticky;
  top: 5rem;
}

.facts {
  padding: 1.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
}

.facts__highlight {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--line);
}

.facts__list {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.facts__row {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.facts__label {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.facts__value {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ink);
  margin: 0;
}

/* ─────────── RELATED ─────────── */
.related {
  padding: 4rem 0;
  border-bottom: 1px solid var(--line);
}

.related__grid {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.related-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.related-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.related-card__link {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  gap: 0.4rem;
  height: 100%;
}

.related-card__link:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: -3px;
  border-radius: var(--radius);
}

.related-card__sector {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent);
}

.related-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
  letter-spacing: -0.01em;
}

.related-card__meta {
  font-size: 0.82rem;
  color: var(--muted);
  margin: 0 0 0.75rem;
}

.related-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--ink);
  margin-top: auto;
  transition: color 0.15s ease;
}

.related-card:hover .related-card__cta {
  color: var(--accent);
}

/* ─────────── CTA ─────────── */
.cta {
  padding: 5rem 0 6rem;
  text-align: center;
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

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 900px) {
  .body {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 3rem 0;
  }

  .body__aside {
    position: static;
  }
}

@media (max-width: 820px) {
  .hero { padding: 1rem 0 2.5rem; }
  .related { padding: 3rem 0; }
  .cta { padding: 3.5rem 0 4rem; }
}
</style>
