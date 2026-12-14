<script setup lang="ts">
import { reactive, ref } from 'vue';

/* ─────────── CONTENT ─────────── */
const content = {
  hero: {
    eyebrow: 'Arup Group',
    title: 'Contact us',
    lede: `Whether you have a project in mind, a question about our work, or a role
      you're interested in, we'd like to hear from you. Most messages get a reply
      within two working days.`
  },
  channels: {
    heading: 'How to reach us.',
    items: [
      {
        title: 'New business',
        text: 'Starting a project or inviting us to tender? Talk to our business development team.',
        email: 'business@arup.example',
        label: 'business@arup.example'
      },
      {
        title: 'General enquiries',
        text: 'Questions about the firm, our history, or a specific project.',
        email: 'enquiries@arup.example',
        label: 'enquiries@arup.example'
      },
      {
        title: 'Media & press',
        text: 'Interviews, statements, and image requests for journalists.',
        email: 'press@arup.example',
        label: 'press@arup.example'
      },
      {
        title: 'Careers',
        text: 'Applications, graduate programmes, and early-careers questions.',
        href: '/careers',
        label: 'Visit the careers portal'
      }
    ]
  },
  form: {
    heading: 'Send us a message.',
    intro: `Fill in the form and we'll route your message to the right team.
      Fields marked with an asterisk are required.`,
    topics: [
      'New business enquiry',
      'General question',
      'Media & press',
      'Careers',
      'Something else'
    ]
  },
  offices: {
    heading: 'Our offices.',
    intro: `We work from more than 90 offices worldwide. These are our largest hubs —
      for a full list, see the locations page.`,
    items: [
      { city: 'London', role: 'Global headquarters', address: '8 Fitzroy Street, London W1T 4BQ' },
      { city: 'New York', role: 'Americas hub', address: '77 Water Street, New York, NY 10005' },
      { city: 'Hong Kong', role: 'East Asia hub', address: 'Level 11, Festival Walk, Kowloon Tong' },
      { city: 'Sydney', role: 'Australasia hub', address: 'Level 10, 201 Kent Street, Sydney NSW 2000' },
      { city: 'Singapore', role: 'Southeast Asia hub', address: '2 International Business Park, #03-22' },
      { city: 'Amsterdam', role: 'Europe hub', address: 'Naritaweg 118, 1043 CA Amsterdam' }
    ]
  },
  faq: {
    heading: 'Before you write.',
    items: [
      {
        q: 'How quickly will I hear back?',
        a: `Most enquiries get a reply within two working days. If it's urgent,
          call the London office directly.`
      },
      {
        q: 'Can I send a CV speculatively?',
        a: `Yes — but the careers portal is faster, because it routes your CV to
          the right team automatically.`
      },
      {
        q: 'Do you take unsolicited project proposals?',
        a: `We do, but they're reviewed by our business development team rather
          than through this form. Use the new business channel above.`
      }
    ]
  }
};

/* ─────────── FORM STATE ─────────── */
interface ContactForm {
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  consent?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const form = reactive<ContactForm>({
  name: '',
  email: '',
  company: '',
  topic: '',
  message: '',
  consent: false
});

const errors = reactive<FormErrors>({});
const status = ref<SubmitStatus>('idle');

/* ─────────── VALIDATION ─────────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clearError(field: keyof FormErrors) {
  if (errors[field]) delete errors[field];
}

function validate(): boolean {
  (Object.keys(errors) as (keyof FormErrors)[]).forEach((k) => delete errors[k]);

  if (!form.name.trim()) {
    errors.name = 'Please tell us your name.';
  }

  if (!form.email.trim()) {
    errors.email = 'Please add an email address so we can reply.';
  } else if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }

  if (!form.topic) {
    errors.topic = 'Choose a topic so we can route your message.';
  }

  if (!form.message.trim()) {
    errors.message = 'Let us know how we can help.';
  } else if (form.message.trim().length < 20) {
    errors.message = 'A little more detail helps — 20 characters minimum.';
  }

  if (!form.consent) {
    errors.consent = "Please confirm you're happy for us to reply.";
  }

  return Object.keys(errors).length === 0;
}

/* ─────────── SUBMIT ─────────── */
async function handleSubmit() {
  if (status.value === 'submitting') return;
  status.value = 'idle';

  if (!validate()) return;

  status.value = 'submitting';

  try {
    // TODO: replace with your real API call, e.g.
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) });
    await new Promise((resolve) => setTimeout(resolve, 1200));

    status.value = 'success';
    form.name = '';
    form.email = '';
    form.company = '';
    form.topic = '';
    form.message = '';
    form.consent = false;
  } catch {
    status.value = 'error';
  }
}
</script>

<template>
  <main class="page">
    <!-- ─────────── HERO ─────────── -->
    <section class="hero">
      <p class="eyebrow">{{ content.hero.eyebrow }}</p>
      <h1 class="hero__title">{{ content.hero.title }}</h1>
      <p class="hero__lede">{{ content.hero.lede }}</p>
    </section>

    <!-- ─────────── QUICK CHANNELS ─────────── -->
    <section class="channels">
      <h2 class="section-heading">{{ content.channels.heading }}</h2>
      <ul class="channels__grid">
        <li
          v-for="channel in content.channels.items"
          :key="channel.title"
          class="channel-card"
        >
          <h3 class="channel-card__title">{{ channel.title }}</h3>
          <p class="channel-card__text">{{ channel.text }}</p>
          <a
            v-if="channel.href"
            class="channel-card__link"
            :href="channel.href"
          >
            {{ channel.label }} <span aria-hidden="true">→</span>
          </a>
          <a
            v-else
            class="channel-card__link"
            :href="`mailto:${channel.email}`"
          >
            {{ channel.label }} <span aria-hidden="true">→</span>
          </a>
        </li>
      </ul>
    </section>

    <!-- ─────────── FORM ─────────── -->
    <section class="form-section">
      <div class="form-section__copy">
        <h2 class="section-heading">{{ content.form.heading }}</h2>
        <p class="section-body">{{ content.form.intro }}</p>

        <div
          v-if="status === 'success'"
          class="status status--success"
          role="status"
          aria-live="polite"
        >
          <strong>Message sent.</strong> Thanks — we'll be in touch within two working days.
        </div>

        <div
          v-if="status === 'error'"
          class="status status--error"
          role="alert"
        >
          <strong>Something went wrong.</strong> Please try again, or email
          <a href="mailto:enquiries@arup.example">enquiries@arup.example</a>.
        </div>
      </div>

      <form class="contact-form" novalidate @submit.prevent="handleSubmit">
        <!-- Name -->
        <div class="field">
          <label class="field__label" for="contact-name">
            Full name <span class="required" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            autocomplete="name"
            :aria-invalid="!!errors.name"
            :aria-describedby="errors.name ? 'contact-name-error' : undefined"
            @input="clearError('name')"
          />
          <p v-if="errors.name" id="contact-name-error" class="field__error">
            {{ errors.name }}
          </p>
        </div>

        <!-- Email -->
        <div class="field">
          <label class="field__label" for="contact-email">
            Email <span class="required" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            :aria-invalid="!!errors.email"
            :aria-describedby="errors.email ? 'contact-email-error' : undefined"
            @input="clearError('email')"
          />
          <p v-if="errors.email" id="contact-email-error" class="field__error">
            {{ errors.email }}
          </p>
        </div>

        <!-- Company -->
        <div class="field">
          <label class="field__label" for="contact-company">
            Company <span class="field__optional">(optional)</span>
          </label>
          <input
            id="contact-company"
            v-model="form.company"
            type="text"
            autocomplete="organization"
          />
        </div>

        <!-- Topic -->
        <div class="field">
          <label class="field__label" for="contact-topic">
            Topic <span class="required" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-topic"
            v-model="form.topic"
            :aria-invalid="!!errors.topic"
            :aria-describedby="errors.topic ? 'contact-topic-error' : undefined"
            @change="clearError('topic')"
          >
            <option value="" disabled>Choose a topic…</option>
            <option
              v-for="topic in content.form.topics"
              :key="topic"
              :value="topic"
            >
              {{ topic }}
            </option>
          </select>
          <p v-if="errors.topic" id="contact-topic-error" class="field__error">
            {{ errors.topic }}
          </p>
        </div>

        <!-- Message -->
        <div class="field field--full">
          <label class="field__label" for="contact-message">
            Message <span class="required" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            rows="6"
            :aria-invalid="!!errors.message"
            :aria-describedby="errors.message ? 'contact-message-error' : 'contact-message-hint'"
            @input="clearError('message')"
          ></textarea>
          <p
            v-if="!errors.message"
            id="contact-message-hint"
            class="field__hint"
          >
            A sentence or two about your project or question is plenty.
          </p>
          <p v-else id="contact-message-error" class="field__error">
            {{ errors.message }}
          </p>
        </div>

        <!-- Consent -->
        <div class="field field--full">
          <label class="checkbox">
            <input
              v-model="form.consent"
              type="checkbox"
              :aria-invalid="!!errors.consent"
              :aria-describedby="errors.consent ? 'contact-consent-error' : undefined"
              @change="clearError('consent')"
            />
            <span>
              I'm happy for Arup to reply to this message.
              <span class="required" aria-hidden="true">*</span>
            </span>
          </label>
          <p v-if="errors.consent" id="contact-consent-error" class="field__error">
            {{ errors.consent }}
          </p>
        </div>

        <!-- Submit -->
        <div class="field field--full form-actions">
          <button
            type="submit"
            class="submit-button"
            :disabled="status === 'submitting'"
          >
            <span v-if="status === 'submitting'">Sending…</span>
            <span v-else>Send message</span>
            <span v-if="status !== 'submitting'" aria-hidden="true">→</span>
          </button>
          <p class="form-actions__note">
            We'll only use your details to reply to this message.
          </p>
        </div>
      </form>
    </section>

    <!-- ─────────── OFFICES ─────────── -->
    <section class="offices">
      <h2 class="section-heading">{{ content.offices.heading }}</h2>
      <p class="section-body offices__intro">{{ content.offices.intro }}</p>

      <ul class="offices__grid">
        <li
          v-for="office in content.offices.items"
          :key="office.city"
          class="office"
        >
          <h3 class="office__city">{{ office.city }}</h3>
          <p class="office__role">{{ office.role }}</p>
          <p class="office__address">{{ office.address }}</p>
        </li>
      </ul>
    </section>

    <!-- ─────────── FAQ ─────────── -->
    <section class="faq">
      <h2 class="section-heading">{{ content.faq.heading }}</h2>

      <div class="faq__list">
        <details
          v-for="item in content.faq.items"
          :key="item.q"
          class="faq__item"
        >
          <summary class="faq__question">{{ item.q }}</summary>
          <p class="faq__answer">{{ item.a }}</p>
        </details>
      </div>
    </section>
  </main>
</template>

<style scoped>
/* ─────────── THEME (matches Main.vue / About.vue) ─────────── */
.page {
  --ink: #0f1720;
  --ink-soft: #3b4754;
  --muted: #6b7785;
  --accent: #c8102e;
  --accent-dark: #a50d25;
  --surface: #f7f8fa;
  --line: #e4e7eb;
  --error: #b42318;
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
  margin: 0 0 1.5rem;
  max-width: 18ch;
}

.hero__lede {
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  color: var(--ink-soft);
  max-width: 62ch;
  margin: 0;
}

/* ─────────── CHANNELS ─────────── */
.channels {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.channels__grid {
  list-style: none;
  padding: 0;
  margin: 2rem 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.channel-card {
  display: flex;
  flex-direction: column;
  padding: 1.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.channel-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 28px -16px rgba(15, 23, 32, 0.35);
}

.channel-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.5rem;
}

.channel-card__text {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0 0 1.25rem;
  flex: 1;
}

.channel-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  word-break: break-word;
}

.channel-card__link:hover {
  text-decoration: underline;
}

.channel-card__link:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
  border-radius: 4px;
}

/* ─────────── FORM SECTION ─────────── */
.form-section {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 3.5rem;
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.form-section__copy {
  position: sticky;
  top: 2rem;
  align-self: start;
}

.status {
  margin-top: 1.75rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius);
  font-size: 0.95rem;
  line-height: 1.5;
}

.status--success {
  background: #ecfdf3;
  border: 1px solid #abefc6;
  color: #067647;
}

.status--error {
  background: #fef3f2;
  border: 1px solid #fecdca;
  color: var(--error);
}

.status a {
  color: inherit;
  text-decoration: underline;
}

/* ─────────── FORM ─────────── */
.contact-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-content: start;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field--full {
  grid-column: 1 / -1;
}

.field__label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
}

.field__optional {
  font-weight: 400;
  color: var(--muted);
}

.required {
  color: var(--accent);
}

.field input[type='text'],
.field input[type='email'],
.field select,
.field textarea {
  width: 100%;
  padding: 0.7rem 0.85rem;
  font: inherit;
  font-size: 0.95rem;
  color: var(--ink);
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field textarea {
  resize: vertical;
  min-height: 8rem;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(200, 16, 46, 0.15);
}

.field input[aria-invalid='true'],
.field select[aria-invalid='true'],
.field textarea[aria-invalid='true'] {
  border-color: var(--error);
}

.field input[aria-invalid='true']:focus,
.field select[aria-invalid='true']:focus,
.field textarea[aria-invalid='true']:focus {
  box-shadow: 0 0 0 3px rgba(180, 35, 24, 0.15);
}

.field__hint {
  font-size: 0.82rem;
  color: var(--muted);
  margin: 0;
}

.field__error {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--error);
  margin: 0;
}

/* ─────────── CHECKBOX ─────────── */
.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.92rem;
  color: var(--ink-soft);
  cursor: pointer;
  line-height: 1.5;
}

.checkbox input {
  margin-top: 0.2rem;
  width: 1.05rem;
  height: 1.05rem;
  accent-color: var(--accent);
  flex-shrink: 0;
  cursor: pointer;
}

/* ─────────── ACTIONS ─────────── */
.form-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  padding-top: 0.5rem;
}

.submit-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.6rem;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.submit-button:hover:not(:disabled) {
  background: var(--accent-dark);
  transform: translateY(-2px);
}

.submit-button:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-actions__note {
  font-size: 0.82rem;
  color: var(--muted);
  margin: 0;
}

/* ─────────── OFFICES ─────────── */
.offices {
  padding: 5rem 0;
  border-bottom: 1px solid var(--line);
}

.offices__intro {
  margin-bottom: 2rem;
}

.offices__grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.office {
  padding-left: 1rem;
  border-left: 3px solid var(--accent);
}

.office__city {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.25rem;
}

.office__role {
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent);
  margin: 0 0 0.5rem;
}

.office__address {
  font-size: 0.9rem;
  color: var(--ink-soft);
  margin: 0;
}

/* ─────────── FAQ ─────────── */
.faq {
  padding: 5rem 0 6rem;
}

.faq__list {
  margin-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
  list-style: none;
}

.faq__question::-webkit-details-marker {
  display: none;
}

.faq__question::after {
  content: '+';
  font-size: 1.4rem;
  font-weight: 400;
  color: var(--accent);
  line-height: 1;
  transition: transform 0.2s ease;
}

.faq__item[open] .faq__question::after {
  transform: rotate(45deg);
}

.faq__question:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 3px;
  border-radius: 4px;
}

.faq__answer {
  font-size: 0.95rem;
  color: var(--ink-soft);
  margin: 0 0 1.5rem;
  max-width: 70ch;
}

/* ─────────── RESPONSIVE ─────────── */
@media (max-width: 900px) {
  .form-section {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .form-section__copy {
    position: static;
  }
}

@media (max-width: 820px) {
  .hero {
    padding: 4rem 0 3rem;
  }

  .channels,
  .form-section,
  .offices,
  .faq {
    padding-top: 3.5rem;
    padding-bottom: 3.5rem;
  }

  .contact-form {
    grid-template-columns: 1fr;
  }
}
</style>
