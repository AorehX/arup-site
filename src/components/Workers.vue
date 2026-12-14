<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

/* ─────────── DATA POOLS ─────────── */
const firstNames = [
  'Olivia', 'Liam', 'Emma', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
  'Isabella', 'Lucas', 'Mia', 'Oliver', 'Charlotte', 'Elijah', 'Amelia',
  'James', 'Harper', 'Benjamin', 'Evelyn', 'Alexander', 'Aria', 'Sebastian',
  'Chloe', 'Jack', 'Priya', 'Arjun', 'Wei', 'Mei', 'Fatima', 'Omar', 'Yuki',
  'Hiroshi', 'Aisha', 'Kwame', 'Sofia', 'Mateo', 'Lena', 'Lars', 'Ingrid', 'Ravi'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Patel', 'Shah', 'Chen', 'Wang',
  'Kim', 'Park', 'Nguyen', 'Tanaka', 'Singh', 'Khan', 'Okafor', 'Silva',
  'Rossi', 'Müller', 'Johansson', 'Novak'
];

const roles = [
  'Structural Engineer', 'Civil Engineer', 'Building Services Engineer',
  'Transport Planner', 'Sustainability Consultant', 'Acoustic Engineer',
  'Fire Engineer', 'Geotechnical Engineer', 'Urban Designer',
  'Data Scientist', 'Mechanical Engineer', 'Electrical Engineer',
  'Environmental Consultant', 'Project Manager', 'BIM Specialist'
];

const departments = [
  'Buildings', 'Transport', 'Energy', 'Water', 'Cities & Planning', 'Digital'
] as const;

const locations = [
  'London', 'New York', 'Hong Kong', 'Sydney', 'Singapore',
  'Amsterdam', 'Berlin', 'Mumbai', 'Dubai', 'San Francisco'
] as const;

const departmentColors: Record<string, string> = {
  'Buildings': '#3b82f6',
  'Transport': '#f59e0b',
  'Energy': '#10b981',
  'Water': '#06b6d4',
  'Cities & Planning': '#8b5cf6',
  'Digital': '#ec4899'
};

/* ─────────── TYPES ─────────── */
interface Worker {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  location: string;
  email: string;
  color: string;
}

/* ─────────── SEEDED RNG (stable across visits) ─────────── */
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function generateWorkers(count: number): Worker[] {
  const rng = makeRng(42);
  // FIX 1: Added the '!' to tell TS this will always return a valid T
  const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)]!;

  const workers: Worker[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const role = pick(roles);
    const department = pick(departments);
    const location = pick(locations);
    const slug = lastName.toLowerCase().replace(/[^a-z]/g, '');
    const email = `${firstName.toLowerCase()}.${slug}@arup.example`;

    workers.push({
      id: `worker-${i}`,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      initials: `${firstName[0]}${lastName[0]}`.toUpperCase(),
      role,
      department,
      location,
      email,
      // FIX 2: Added a fallback color in case TS thinks the department string isn't a valid key
      color: departmentColors[department] || '#6b7785'
    });
  }
  return workers;
}

const WORKERS: Worker[] = generateWorkers(48);

/* ─────────── ROUTE + FILTER STATE ─────────── */
const route = useRoute();
const router = useRouter();

const search = ref('');
const activeDepartment = ref('');
const activeLocation = ref('');

// Read from URL (deep-link from nav-bar search)
watch(
  () => route.query,
  (q) => {
    const qs = typeof q.q === 'string' ? q.q : '';
    const qd = typeof q.dept === 'string' ? q.dept : '';
    const ql = typeof q.loc === 'string' ? q.loc : '';
    if (qs !== search.value) search.value = qs;
    if (qd !== activeDepartment.value) activeDepartment.value = qd;
    if (ql !== activeLocation.value) activeLocation.value = ql;
  },
  { immediate: true, deep: true }
);

// Write local changes back to URL (debounced, replace to avoid history spam)
let urlTimer: ReturnType<typeof setTimeout> | undefined;
function syncUrl() {
  clearTimeout(urlTimer);
  urlTimer = setTimeout(() => {
    const next: Record<string, string> = {};
    if (search.value) next.q = search.value;
    if (activeDepartment.value) next.dept = activeDepartment.value;
    if (activeLocation.value) next.loc = activeLocation.value;
    router.replace({ query: next });
  }, 250);
}

watch([search, activeDepartment, activeLocation], syncUrl);

/* ─────────── FILTERING ─────────── */
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return WORKERS.filter((w) => {
    if (activeDepartment.value && w.department !== activeDepartment.value) return false;
    if (activeLocation.value && w.location !== activeLocation.value) return false;
    if (!q) return true;
    const haystack = `${w.name} ${w.role} ${w.department} ${w.location} ${w.email}`.toLowerCase();
    return haystack.includes(q);
  });
});

const hasFilters = computed(
  () => !!search.value || !!activeDepartment.value || !!activeLocation.value
);

/* ─────────── ACTIONS ─────────── */
function toggleDepartment(d: string) {
  activeDepartment.value = activeDepartment.value === d ? '' : d;
}

function toggleLocation(l: string) {
  activeLocation.value = activeLocation.value === l ? '' : l;
}

function resetAll() {
  search.value = '';
  activeDepartment.value = '';
  activeLocation.value = '';
}
</script>

<template>
  <main class="page">
    <!-- ─────────── HERO ─────────── -->
    <section class="hero">
      <p class="eyebrow">Arup Group</p>
      <h1 class="hero__title">Our people</h1>
      <p class="hero__lede">
        Meet some of the engineers, designers, planners, and consultants who make up
        Arup. Search by name, role, department, or city.
      </p>
    </section>

    <!-- ─────────── SEARCH + FILTERS (STICKY) ─────────── -->
    <section class="controls" :class="{ 'controls--stuck': hasFilters }">
      <div class="search-bar">
        <svg class="search-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <input
          v-model="search"
          type="search"
          class="search-bar__input"
          placeholder="Search by name, role, department, or city…"
          aria-label="Search people"
        />
        <button
          v-if="search"
          class="search-bar__clear"
          type="button"
          aria-label="Clear search"
          @click="search = ''"
        >
          ×
        </button>
      </div>

      <div class="filter-row">
        <span class="filter-row__label">Department</span>
        <div class="chips">
          <button
            v-for="d in departments"
            :key="d"
            type="button"
            class="chip"
            :class="{ 'chip--active': activeDepartment === d }"
            :aria-pressed="activeDepartment === d"
            @click="toggleDepartment(d)"
          >
            {{ d }}
          </button>
        </div>
      </div>

      <div class="filter-row">
        <span class="filter-row__label">Location</span>
        <div class="chips">
          <button
            v-for="l in locations"
            :key="l"
            type="button"
            class="chip"
            :class="{ 'chip--active': activeLocation === l }"
            :aria-pressed="activeLocation === l"
            @click="toggleLocation(l)"
          >
            {{ l }}
          </button>
        </div>
      </div>
    </section>

    <!-- ─────────── RESULTS ─────────── -->
    <section class="results">
      <div class="results__meta">
        <p class="results__count">
          <strong>{{ filtered.length }}</strong>
          {{ filtered.length === 1 ? 'person' : 'people' }}
          <span v-if="hasFilters" class="results__filtered">match your filters</span>
        </p>
        <button
          v-if="hasFilters"
          type="button"
          class="results__reset"
          @click="resetAll"
        >
          Clear all filters
        </button>
      </div>

      <ul v-if="filtered.length" class="workers-grid">
        <li
          v-for="w in filtered"
          :key="w.id"
          class="worker-card"
        >
          <div
            class="worker-card__avatar"
            :style="{ backgroundColor: w.color }"
            aria-hidden="true"
          >
            {{ w.initials }}
          </div>
          <h2 class="worker-card__name">{{ w.name }}</h2>
          <p class="worker-card__role">{{ w.role }}</p>
          <dl class="worker-card__meta">
            <div>
              <dt>Department</dt>
              <dd>{{ w.department }}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{{ w.location }}</dd>
            </div>
          </dl>
          <a class="worker-card__email" :href="`mailto:${w.email}`">
            {{ w.email }}
          </a>
        </li>
      </ul>

      <div v-else class="empty">
        <p class="empty__title">
          No people found<span v-if="search"> for “{{ search }}”</span>.
        </p>
        <p class="empty__hint">
          Try a broader term, or clear the filters below.
        </p>
        <button type="button" class="empty__action" @click="resetAll">
          Clear all filters
        </button>
      </div>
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

/* ─────────── HERO ─────────── */
.hero {
  padding: 6rem 0 3rem;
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

/* ─────────── CONTROLS (STICKY) ─────────── */
.controls {
  position: sticky;
  top: 0;
  z-index: 5;
  margin: 2rem 0 0;
  padding: 1.25rem 0;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: saturate(180%) blur(8px);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.controls--stuck {
  box-shadow: 0 8px 24px -18px rgba(15, 23, 32, 0.4);
}

/* Search bar */
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.65rem 1rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 999px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.search-bar:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(200, 16, 46, 0.12);
}

.search-bar__icon {
  width: 1.15rem;
  height: 1.15rem;
  color: var(--muted);
  flex-shrink: 0;
}

.search-bar__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 0.95rem;
  color: var(--ink);
  padding: 0.2rem 0;
}

.search-bar__input::-webkit-search-cancel-button {
  display: none;
}

.search-bar__clear {
  flex-shrink: 0;
  width: 1.6rem;
  height: 1.6rem;
  font-size: 1.2rem;
  line-height: 1;
  color: var(--muted);
  background: var(--surface);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.search-bar__clear:hover {
  color: var(--ink);
  background: var(--line);
}

.search-bar__clear:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

/* Filter rows */
.filter-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.9rem;
  flex-wrap: wrap;
}

.filter-row:first-of-type {
  margin-top: 1rem;
}

.filter-row__label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
  min-width: 6.5rem;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.chip {
  padding: 0.35rem 0.85rem;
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
  color: #fff;
}

.chip:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

/* ─────────── RESULTS ─────────── */
.results {
  padding: 2.5rem 0 6rem;
}

.results__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.results__count {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0;
}

.results__count strong {
  color: var(--ink);
  font-weight: 700;
}

.results__filtered {
  color: var(--muted);
  margin-left: 0.35rem;
}

.results__reset {
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
  background: none;
  border: none;
  padding: 0.25rem 0;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.results__reset:hover {
  color: var(--accent-dark);
}

.results__reset:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
  border-radius: 3px;
}

/* Workers grid */
.workers-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.25rem;
}

.worker-card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.worker-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.worker-card__avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  margin-bottom: 1rem;
}

.worker-card__name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.25rem;
  letter-spacing: -0.01em;
}

.worker-card__role {
  font-size: 0.9rem;
  color: var(--ink-soft);
  margin: 0 0 1rem;
}

.worker-card__meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin: 0 0 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--line);
}

.worker-card__meta dt {
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin: 0 0 0.15rem;
}

.worker-card__meta dd {
  font-size: 0.88rem;
  color: var(--ink);
  margin: 0;
  word-break: break-word;
}

.worker-card__email {
  font-size: 0.82rem;
  color: var(--accent);
  text-decoration: none;
  word-break: break-all;
  margin-top: auto;
  padding-top: 0.5rem;
}

.worker-card__email:hover {
  text-decoration: underline;
}

.worker-card__email:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
  border-radius: 3px;
}

/* Empty state */
.empty {
  padding: 4rem 1.5rem;
  background: var(--surface);
  border: 1px dashed var(--line);
  border-radius: var(--radius);
  text-align: center;
}

.empty__title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.5rem;
}

.empty__hint {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0 0 1.5rem;
}

.empty__action {
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  padding: 0.7rem 1.4rem;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.empty__action:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
}

.empty__action:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 820px) {
  .hero {
    padding: 4rem 0 2rem;
  }

  .controls {
    margin-top: 1.5rem;
    padding: 1rem 0;
  }

  .filter-row__label {
    min-width: 100%;
  }

  .results {
    padding: 2rem 0 4rem;
  }
}
</style>
