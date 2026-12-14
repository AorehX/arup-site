<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const searchTerm = ref('');
const searchOpen = ref(false);
const mobileMenuOpen = ref(false);
const searchInput = ref<HTMLInputElement | null>(null);
const mobileSearchInput = ref<HTMLInputElement | null>(null);

const links = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Workers', to: '/workers' },
   { label: 'Contact us', to: '/contact' },
  { label: 'About', to: '/about' },
];

/* Sync search box with /workers?q=... */
watch(
  () => route.query.q,
  (q) => {
    if (typeof q === 'string' && q !== searchTerm.value) {
      searchTerm.value = q;
    }
  },
  { immediate: true }
);

/* Close mobile menu on route change */
watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false;
  }
);

/* Lock body scroll + Escape key while mobile menu is open */
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false;
  }
}

watch(mobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    requestAnimationFrame(() => mobileSearchInput.value?.blur());
  }
});

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});

function submitSearch() {
  const term = searchTerm.value.trim();
  if (!term) return;
  router.push({ path: '/workers', query: { q: term } });
  searchOpen.value = false;
  mobileMenuOpen.value = false;
  searchInput.value?.blur();
  mobileSearchInput.value?.blur();
}

function openSearch() {
  searchOpen.value = true;
  requestAnimationFrame(() => searchInput.value?.focus());
}

function clearSearch() {
  searchTerm.value = '';
  searchInput.value?.focus();
}
</script>

<template>
  <nav class="nav">
    <!-- ─────────── LOGO ─────────── -->
    <RouterLink to="/" class="nav__logo" aria-label="Arup Group — home">
       <svg class="nav__logo-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#c8102e" />
        <path
          d="M9 23L16 9l7 14h-3.2l-1.4-3h-4.8l-1.4 3H9zm5.9-5.6h2.2L16 14.4l-1.1 3z"
          fill="#fff"
        />
       </svg>
      <span class="nav__logo-text">Arup</span>
    </RouterLink>

    <!-- ─────────── DESKTOP LINKS ─────────── -->
    <ul class="nav__links">
      <li v-for="link in links" :key="link.to">
        <RouterLink
          :to="link.to"
          class="nav__link"
          active-class="nav__link--active"
        >
          {{ link.label }}
        </RouterLink>
      </li>
    </ul>

    <!-- ─────────── DESKTOP SEARCH ─────────── -->
    <div class="nav__search" :class="{ 'nav__search--open': searchOpen }">
      <form class="search" role="search" @submit.prevent="submitSearch">
        <button
          type="button"
          class="search__toggle"
          :aria-label="searchOpen ? 'Close search' : 'Open search'"
          :aria-expanded="searchOpen"
          @click="searchOpen ? (searchOpen = false) : openSearch()"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>

        <input
          ref="searchInput"
          v-model="searchTerm"
          type="search"
          class="search__input"
          placeholder="Search people…"
          aria-label="Search people"
          @focus="searchOpen = true"
        />

        <button
          v-if="searchTerm"
          type="button"
          class="search__clear"
          aria-label="Clear search"
          @click="clearSearch"
        >
          ×
        </button>

        <button
          type="submit"
          class="search__submit"
          :disabled="!searchTerm.trim()"
        >
          Search
        </button>
      </form>
    </div>

    <!-- ─────────── HAMBURGER ─────────── -->
    <button
      type="button"
      class="nav__burger"
      :aria-expanded="mobileMenuOpen"
      aria-controls="mobile-drawer"
      aria-label="Toggle navigation menu"
      @click="mobileMenuOpen = !mobileMenuOpen"
    >
      <span class="burger-line burger-line--top" :class="{ 'is-open': mobileMenuOpen }"></span>
      <span class="burger-line burger-line--mid" :class="{ 'is-open': mobileMenuOpen }"></span>
      <span class="burger-line burger-line--bot" :class="{ 'is-open': mobileMenuOpen }"></span>
    </button>
  </nav>

  <!-- ─────────── MOBILE DRAWER (Teleported to body so filters/stacking don't trap it) ─────────── -->
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="mobileMenuOpen"
        class="drawer-overlay"
        aria-hidden="true"
        @click="mobileMenuOpen = false"
      ></div>
    </Transition>

    <aside
      id="mobile-drawer"
      class="drawer"
      :class="{ 'drawer--open': mobileMenuOpen }"
      :aria-hidden="!mobileMenuOpen"
    >
      <div class="drawer__header">
        <RouterLink
          to="/"
          class="nav__logo"
          aria-label="Arup Group — home"
          @click="mobileMenuOpen = false"
        >
          <svg class="nav__logo-mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#c8102e" />
            <path
              d="M9 23L16 9l7 14h-3.2l-1.4-3h-4.8l-1.4 3H9zm5.9-5.6h2.2L16 14.4l-1.1 3z"
              fill="#fff"
            />
          </svg>
          <span class="nav__logo-text">Arup</span>
        </RouterLink>

        <button
          type="button"
          class="drawer__close"
          aria-label="Close menu"
          @click="mobileMenuOpen = false"
        >
          ×
        </button>
      </div>

      <form class="drawer__search" role="search" @submit.prevent="submitSearch">
        <input
          ref="mobileSearchInput"
          v-model="searchTerm"
          type="search"
          class="drawer__search-input"
          placeholder="Search people…"
          aria-label="Search people"
        />
        <button type="submit" class="drawer__search-submit" :disabled="!searchTerm.trim()">
          Search
        </button>
      </form>

      <ul class="drawer__links">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="drawer__link"
            active-class="drawer__link--active"
            @click="mobileMenuOpen = false"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </aside>
  </Teleport>
</template>

<style scoped>
.nav {
  --ink: #0f1720;
  --ink-soft: #3b4754;
  --muted: #6b7785;
  --accent: #c8102e;
  --surface: #f7f8fa;
  --line: #e4e7eb;

  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 0.9rem 1.5rem;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: saturate(180%) blur(8px);
  border-bottom: 1px solid var(--line);
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

/* ─────────── LOGO ─────────── */
.nav__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: var(--ink);
  font-weight: 800;
  letter-spacing: -0.02em;
  flex-shrink: 0;
}

.nav__logo-mark {
  width: 2rem;
  height: 2rem;
  display: block;
}

.nav__logo-text {
  font-size: 1.1rem;
}

/* ─────────── DESKTOP LINKS ─────────── */
.nav__links {
  display: flex;
  gap: 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
  align-items: center;
}

.nav__link {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--ink-soft);
  text-decoration: none;
  padding: 0.35rem 0;
  position: relative;
  transition: color 0.15s ease;
  white-space: nowrap;
}

.nav__link:hover {
  color: var(--ink);
}

.nav__link--active {
  color: var(--ink);
  font-weight: 600;
}

.nav__link--active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--accent);
  border-radius: 2px;
}

.nav__link:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
  border-radius: 3px;
}

/* ─────────── DESKTOP SEARCH ─────────── */
.nav__search {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.search {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(200, 16, 46, 0.12);
}

.search__toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 50%;
  color: var(--muted);
  cursor: pointer;
  flex-shrink: 0;
}

.search__toggle:hover {
  color: var(--ink);
}

.search__toggle:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

.search__input {
  width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 0.9rem;
  color: var(--ink);
  transition: width 0.2s ease, padding 0.2s ease;
}

.nav__search--open .search__input,
.search:focus-within .search__input {
  width: 12rem;
  padding: 0.35rem 0.25rem;
}

.search__input::-webkit-search-cancel-button {
  display: none;
}

.search__clear {
  width: 1.5rem;
  height: 1.5rem;
  font-size: 1.1rem;
  line-height: 1;
  color: var(--muted);
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.search__clear:hover {
  color: var(--ink);
  background: var(--line);
}

.search__submit {
  padding: 0.45rem 0.95rem;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0;
  transform: translateX(-4px);
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease, background 0.2s ease;
}

.nav__search--open .search__submit,
.search:focus-within .search__submit {
  opacity: 1;
  transform: translateX(0);
  pointer-events: auto;
}

.search__submit:hover:not(:disabled) {
  background: #a50d25;
}

.search__submit:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ─────────── HAMBURGER ─────────── */
.nav__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 2.4rem;
  height: 2.4rem;
  padding: 0.45rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
}

.burger-line {
  display: block;
  height: 2px;
  width: 100%;
  background: var(--ink);
  border-radius: 2px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

/* 3 bars: 2px + gap 5px + 2px + gap 5px + 2px
   Center-to-center distance top↔mid and mid↔bot = 7px */
.burger-line--top.is-open {
  transform: translateY(7px) rotate(45deg);
}

.burger-line--mid.is-open {
  opacity: 0;
}

.burger-line--bot.is-open {
  transform: translateY(-7px) rotate(-45deg);
}

.nav__burger:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}

/* ─────────── TELEPORTED MOBILE DRAWER ─────────── */
.drawer-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(15, 23, 32, 0.45);
  backdrop-filter: blur(2px);
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  width: min(330px, 86vw);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 1.5rem 2rem;
  background: #fff;
  color: #0f1720;
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  box-shadow: -16px 0 40px -20px rgba(15, 23, 32, 0.45);
  transform: translateX(100%);
  transition: transform 0.25s ease;
  overflow-y: auto;
}

.drawer--open {
  transform: translateX(0);
}

.drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e4e7eb;
}

.drawer__close {
  width: 2.1rem;
  height: 2.1rem;
  font-size: 1.5rem;
  line-height: 1;
  color: #3b4754;
  background: #f7f8fa;
  border: 1px solid #e4e7eb;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.drawer__close:hover {
  color: #0f1720;
  background: #e4e7eb;
}

.drawer__close:focus-visible {
  outline: 3px solid #0f1720;
  outline-offset: 2px;
}

.drawer__search {
  display: flex;
  gap: 0.4rem;
  padding: 0.3rem;
  background: #f7f8fa;
  border: 1px solid #e4e7eb;
  border-radius: 10px;
}

.drawer__search:focus-within {
  border-color: #c8102e;
  box-shadow: 0 0 0 3px rgba(200, 16, 46, 0.12);
}

.drawer__search-input {
  flex: 1;
  min-width: 0;
  padding: 0.5rem 0.65rem;
  font: inherit;
  font-size: 0.9rem;
  color: #0f1720;
  background: #fff;
  border: 1px solid #e4e7eb;
  border-radius: 7px;
  outline: none;
}

.drawer__search-submit {
  padding: 0.5rem 0.9rem;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: #fff;
  background: #c8102e;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  flex-shrink: 0;
}

.drawer__search-submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.drawer__links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}

.drawer__link {
  display: block;
  padding: 0.85rem 0;
  font-size: 1rem;
  font-weight: 500;
  color: #3b4754;
  text-decoration: none;
  border-bottom: 1px solid #e4e7eb;
  transition: color 0.15s ease;
}

.drawer__link:hover {
  color: #0f1720;
}

.drawer__link--active {
  color: #c8102e;
  font-weight: 700;
}

.drawer__link:focus-visible {
  outline: 3px solid #0f1720;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Fade transition for overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 900px) {
  .nav__links,
  .nav__search {
    display: none;
  }

  .nav__burger {
    display: flex;
  }
}
</style>
