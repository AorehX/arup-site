<script setup lang="ts">
const year = new Date().getFullYear();

const content = {
  brand: {
    name: 'Arup Group',
    tagline: 'Engineering a more sustainable world — together.',
    note: 'Independent and employee-owned since 1946.'
  },
  columns: [
    {
      heading: 'Explore',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Careers', href: '/careers' }
      ]
    },
    {
      heading: 'What we do',
      links: [
        { label: 'Buildings', href: '/expertise/buildings' },
        { label: 'Transport', href: '/expertise/transport' },
        { label: 'Energy', href: '/expertise/energy' },
        { label: 'Water', href: '/expertise/water' },
        { label: 'Cities & planning', href: '/expertise/cities' },
        { label: 'Digital', href: '/expertise/digital' }
      ]
    },
    {
      heading: 'Legal',
      links: [
        { label: 'Privacy notice', href: '/legal/privacy' },
        { label: 'Cookie policy', href: '/legal/cookies' },
        { label: 'Terms of use', href: '/legal/terms' },
        { label: 'Modern slavery statement', href: '/legal/modern-slavery' },
        { label: 'Accessibility', href: '/legal/accessibility' }
      ]
    }
  ],
  contact: {
    heading: 'Get in touch',
    email: 'enquiries@arup.example',
    phone: '+44 20 7636 1531',
    phoneHref: '+442076361531',
    address: '8 Fitzroy Street, London W1T 4BQ'
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', short: 'in' },
    { label: 'Instagram', href: 'https://www.instagram.com', short: 'ig' },
    { label: 'YouTube', href: 'https://www.youtube.com', short: 'yt' }
  ]
};
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <!-- ─────────── TOP: BRAND + LINK COLUMNS ─────────── -->
      <div class="footer__top">
        <!-- Brand -->
        <div class="brand">
          <p class="brand__name">{{ content.brand.name }}</p>
          <p class="brand__tagline">{{ content.brand.tagline }}</p>
          <p class="brand__note">{{ content.brand.note }}</p>
        </div>

        <!-- Link columns -->
        <nav class="columns" aria-label="Footer">
          <div
            v-for="column in content.columns"
            :key="column.heading"
            class="column"
          >
            <h2 class="column__heading">{{ column.heading }}</h2>
            <ul class="column__list">
              <li
                v-for="link in column.links"
                :key="link.label"
              >
                <a class="column__link" :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>

          <!-- Contact column -->
          <div class="column">
            <h2 class="column__heading">{{ content.contact.heading }}</h2>
            <ul class="column__list">
              <li>
                <a
                  class="column__link"
                  :href="`mailto:${content.contact.email}`"
                >
                  {{ content.contact.email }}
                </a>
              </li>
              <li>
                <a
                  class="column__link"
                  :href="`tel:${content.contact.phoneHref}`"
                >
                  {{ content.contact.phone }}
                </a>
              </li>
              <li>
                <span class="column__static">{{ content.contact.address }}</span>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <!-- ─────────── BOTTOM: SOCIAL + COPYRIGHT ─────────── -->
      <div class="footer__bottom">
        <p class="copyright">
          &copy; {{ year }} {{ content.brand.name }}. All rights reserved.
          <span class="copyright__note">
            {{ content.brand.name }} is an employee-owned trust.
          </span>
        </p>

        <ul class="social" aria-label="Social media">
          <li
            v-for="item in content.social"
            :key="item.label"
          >
            <a
              class="social__link"
              :href="item.href"
              :aria-label="item.label"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ item.short }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* ─────────── THEME (matches Main.vue / About.vue / Contactus.vue) ─────────── */
.footer {
  --ink: #0f1720;
  --ink-soft: #3b4754;
  --muted: #6b7785;
  --accent: #c8102e;
  --line: #e4e7eb;
  --footer-bg: #0f1720;
  --footer-ink: #e9ecf1;
  --footer-muted: #9aa5b3;

  margin-top: 6rem;
  background: var(--footer-bg);
  color: var(--footer-ink);
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  line-height: 1.6;
}

.footer__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 4rem 1.5rem 2rem;
}

/* ─────────── TOP ─────────── */
.footer__top {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 3fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

/* Brand */
.brand__name {
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
  margin: 0 0 0.75rem;
}

.brand__tagline {
  font-size: 0.95rem;
  color: var(--footer-ink);
  margin: 0 0 0.75rem;
  max-width: 28ch;
}

.brand__note {
  font-size: 0.85rem;
  color: var(--footer-muted);
  margin: 0;
  max-width: 28ch;
}

/* Columns */
.columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
}

.column__heading {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--footer-muted);
  margin: 0 0 1rem;
}

.column__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.column__link {
  font-size: 0.92rem;
  color: var(--footer-ink);
  text-decoration: none;
  transition: color 0.15s ease;
  word-break: break-word;
}

.column__link:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.column__link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
  border-radius: 3px;
}

.column__static {
  font-size: 0.92rem;
  color: var(--footer-muted);
  display: block;
  max-width: 24ch;
}

/* ─────────── BOTTOM ─────────── */
.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 2rem;
}

.copyright {
  font-size: 0.85rem;
  color: var(--footer-muted);
  margin: 0;
}

.copyright__note {
  display: block;
  margin-top: 0.35rem;
}

/* Social */
.social {
  list-style: none;
  display: flex;
  gap: 0.6rem;
  padding: 0;
  margin: 0;
}

.social__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--footer-ink);
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.social__link:hover {
  background: var(--accent);
  color: #fff;
  transform: translateY(-2px);
}

.social__link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 820px) {
  .footer {
    margin-top: 4rem;
  }

  .footer__inner {
    padding: 3rem 1.5rem 1.75rem;
  }

  .footer__top {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    padding-bottom: 2.5rem;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
