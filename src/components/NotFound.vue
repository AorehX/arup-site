<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<template>
  <main class="page">
    <section class="notfound">
      <p class="notfound__code">404</p>
      <h1 class="notfound__title">Page not found.</h1>
      <p class="notfound__lede">
        The page you're looking for has moved, been removed, or never existed.
        Let's get you back on track.
      </p>

      <div class="notfound__actions">
        <button class="btn btn--primary" @click="router.push('/')">
          Back to home <span aria-hidden="true">→</span>
        </button>
        <button class="btn btn--ghost" @click="router.push('/workers')">
          Search our people
        </button>
      </div>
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

.notfound {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 6rem 0;
}

.notfound__code {
  font-size: clamp(4rem, 12vw, 8rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  color: var(--accent);
  opacity: 0.18;
  line-height: 1;
  margin: 0 0 1rem;
}

.notfound__title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 1rem;
  max-width: 18ch;
}

.notfound__lede {
  font-size: 1.05rem;
  color: var(--ink-soft);
  max-width: 52ch;
  margin: 0 0 2.5rem;
}

.notfound__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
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
  border: none;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.btn--primary {
  color: #fff;
  background: var(--accent);
}

.btn--primary:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
}

.btn--ghost {
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line);
}

.btn--ghost:hover {
  border-color: var(--ink);
  transform: translateY(-2px);
}

.btn:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

@media (max-width: 820px) {
  .notfound {
    padding: 4rem 0;
  }
}
</style>
