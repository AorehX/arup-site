<script setup lang="ts">
const services = [
  {
    id: 'buildings',
    title: 'Buildings',
    description: 'Structural, MEP, façade, and fire engineering for landmarks and everyday places alike.',
    tags: ['Structural', 'MEP', 'Façade', 'Fire safety']
  },
  {
    id: 'transport',
    title: 'Transport',
    description: 'Rail, aviation, highways, and mobility systems that move people safely and sustainably.',
    tags: ['Rail', 'Aviation', 'Highways', 'Mobility']
  },
  {
    id: 'energy',
    title: 'Energy',
    description: 'From renewables to grid resilience — engineering the transition to a low-carbon future.',
    tags: ['Renewables', 'Grid', 'Nuclear', 'Hydrogen']
  },
  {
    id: 'water',
    title: 'Water',
    description: 'Flood resilience, water treatment, and coastal infrastructure built for a changing climate.',
    tags: ['Flood resilience', 'Treatment', 'Coastal', 'Utilities']
  },
  {
    id: 'cities',
    title: 'Cities & planning',
    description: 'Master planning and urban design that puts people, nature, and resilience first.',
    tags: ['Master planning', 'Urban design', 'Climate adaptation']
  },
  {
    id: 'digital',
    title: 'Digital',
    description: 'Data, modelling, and digital twins that make complex projects measurable and predictable.',
    tags: ['BIM', 'Digital twins', 'Data science', 'AI']
  }
];
</script>

<template>
  <main class="page">
    <!-- ─────────── HERO ─────────── -->
    <section class="hero">
      <p class="eyebrow">Arup Group</p>
      <h1 class="hero__title">What we do</h1>
      <p class="hero__lede">
        Six connected disciplines, one integrated team. We bring engineers, designers,
        and specialists together from the first sketch so every project is greater
        than the sum of its parts.
      </p>
    </section>

    <!-- ─────────── SERVICE CARDS ─────────── -->
    <section class="services">
      <ul class="services__grid">
        <li
          v-for="service in services"
          :key="service.id"
          class="service-card"
        >
          <h2 class="service-card__title">{{ service.title }}</h2>
          <p class="service-card__description">{{ service.description }}</p>
          <ul class="service-card__tags" aria-label="Capabilities">
            <li
              v-for="tag in service.tags"
              :key="tag"
              class="service-card__tag"
            >
              {{ tag }}
            </li>
          </ul>
        </li>
      </ul>
    </section>

    <!-- ─────────── CTA ─────────── -->
    <section class="cta">
      <h2 class="cta__heading">Have a project in mind?</h2>
      <p class="cta__body">
        Tell us what you're working on. Most enquiries get a reply within two working days.
      </p>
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

.services {
  padding: 4rem 0;
  border-bottom: 1px solid var(--line);
}

.services__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.25rem;
}

.service-card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.service-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.service-card__title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.6rem;
  letter-spacing: -0.01em;
}

.service-card__description {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0 0 1.25rem;
  flex: 1;
}

.service-card__tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0;
  margin: 0;
}

.service-card__tag {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ink-soft);
  background: var(--surface);
  border: 1px solid var(--line);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
}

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

.cta__button:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

@media (max-width: 820px) {
  .hero {
    padding: 4rem 0 2.5rem;
  }
  .services {
    padding: 3rem 0;
  }
  .cta {
    padding: 3.5rem 0 4rem;
  }
}
</style>
