<script setup lang="ts">
import { useClipboard } from '@vueuse/core';
import { z } from 'zod';

import { useEditorialMotion } from '~/utils/motion/presets';

import type { FormSubmitEvent } from '@nuxt/ui';

defineOptions({
  name: 'ContactForm',
});

type SubjectValue = 'engineering-role' | 'project-collaboration' | 'consulting-inquiry' | 'general';

interface ContactApiResponse {
  ok: boolean;
  referenceId?: string;
  receivedAt: string;
  messageId?: string;
}

const subjectOptions: Array<{ value: SubjectValue; label: string; description: string }> = [
  {
    value: 'engineering-role',
    label: 'Software Engineering Role / Opportunity',
    description: 'Full-time, contract, or engineering team opportunities',
  },
  {
    value: 'project-collaboration',
    label: 'Technical Collaboration / Open Source',
    description: 'Joint builds, systems research, or open-source work',
  },
  {
    value: 'consulting-inquiry',
    label: 'System / Web Development Inquiry',
    description: 'Backend APIs, web platforms, or IoT integrations',
  },
  {
    value: 'general',
    label: 'General Technical Question',
    description: 'Questions on published articles or architecture notes',
  },
];

const contextNotes = [
  {
    index: '01',
    title: 'Scope & Problem Statement',
    detail: 'Role responsibilities, engineering team focus, or the core technical problem you are solving.',
  },
  {
    index: '02',
    title: 'Stack & Timeline',
    detail: 'Target architecture, hardware or cloud environment, expected start window, or delivery milestones.',
  },
  {
    index: '03',
    title: 'Reference Material',
    detail: 'Links to public repositories, RFCs, product specs, or existing systems for quick review.',
  },
];

const schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  subject: z.enum([
    'engineering-role',
    'project-collaboration',
    'consulting-inquiry',
    'general',
  ]),
  organization: z.string().trim().max(120).optional(),
  message: z.string().trim().min(20, 'Please include at least 20 characters so I have enough context.'),
  website: z.string().max(0).optional(),
});

type ContactSchema = z.output<typeof schema>;

const DRAFT_KEY = 'portfolio-contact-draft';

const state = reactive<ContactSchema>({
  name: '',
  email: '',
  subject: 'engineering-role',
  organization: '',
  message: '',
  website: '',
});

const turnstileToken = ref('');
const turnstileReady = ref(false);
const turnstileRef = useTemplateRef<{ reset?: () => void }>('turnstileRef');
const isSubmitting = ref(false);
const submittedSuccess = ref(false);
const submittedEmail = ref('');
const referenceId = ref('');
const serverError = ref<string | null>(null);

const toast = useToast();
const { copy, copied } = useClipboard();
const { fadeUp } = useEditorialMotion();

const messageLength = computed(() => state.message.trim().length);

if (import.meta.client) {
  onMounted(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ContactSchema>;
        if (parsed.name)
          state.name = parsed.name;
        if (parsed.email)
          state.email = parsed.email;
        if (parsed.subject)
          state.subject = parsed.subject;
        if (parsed.organization)
          state.organization = parsed.organization;
        if (parsed.message)
          state.message = parsed.message;
      }
    } catch {}

    setTimeout(() => {
      turnstileReady.value = true;
    }, 1200);
  });

  watch(
    () => ({
      name: state.name,
      email: state.email,
      subject: state.subject,
      organization: state.organization ?? '',
      message: state.message,
    }),
    (val) => {
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(val));
      } catch {}
    },
    { deep: true },
  );
}

async function copyReference() {
  if (!referenceId.value)
    return;
  await copy(referenceId.value);
  toast.add({
    title: 'Reference ID copied',
    description: referenceId.value,
    icon: 'i-lucide-check',
    color: 'primary',
    duration: 2200,
  });
}

async function onSubmit(event: FormSubmitEvent<ContactSchema>) {
  serverError.value = null;

  if (!turnstileToken.value) {
    serverError.value = 'Please complete the security verification check before sending.';
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await $fetch<ContactApiResponse>('/api/contact', {
      method: 'POST',
      body: {
        ...event.data,
        turnstileToken: turnstileToken.value,
      },
    });

    submittedEmail.value = event.data.email;
    referenceId.value = response.referenceId ?? '';
    submittedSuccess.value = true;

    if (import.meta.client) {
      sessionStorage.removeItem(DRAFT_KEY);
    }

    toast.add({
      title: 'Message dispatched',
      description: response.referenceId
        ? `Confirmation receipt sent (${response.referenceId}).`
        : 'Confirmation receipt sent to your inbox.',
      icon: 'i-lucide-check',
      color: 'primary',
      duration: 4500,
    });
  } catch (err: unknown) {
    const fetchErr = err as { data?: { statusMessage?: string }; statusMessage?: string };
    serverError.value = fetchErr?.data?.statusMessage || fetchErr?.statusMessage || 'Unable to send your message right now. Please try again.';
    turnstileToken.value = '';
    turnstileRef.value?.reset?.();
  } finally {
    isSubmitting.value = false;
  }
}

function resetForm() {
  state.name = '';
  state.email = '';
  state.subject = 'engineering-role';
  state.organization = '';
  state.message = '';
  state.website = '';
  turnstileToken.value = '';
  referenceId.value = '';
  serverError.value = null;
  submittedSuccess.value = false;
  turnstileRef.value?.reset?.();
}
</script>

<template>
  <section
    v-motion="fadeUp(120)"
    aria-labelledby="contact-form-heading"
    class="pt-8 sm:pt-10 md:pt-12"
  >
    <div class="border-y border-x-0 sm:border border-default bg-transparent text-left">
      <div class="px-4 py-5 sm:px-8 sm:py-7 md:px-10 border-b border-default flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div class="max-w-2xl space-y-1.5">
          <p class="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-primary font-medium">
            02 // Message Dispatch
          </p>
          <h2
            id="contact-form-heading"
            class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-highlighted leading-tight"
          >
            {{ submittedSuccess ? 'Transmission Confirmed' : 'Send a Direct Note' }}
          </h2>
        </div>

        <div class="max-w-md space-y-2 lg:text-left">
          <p class="text-sm text-muted leading-relaxed">
            Drafts are saved locally in your session until sent. All required fields are marked with an asterisk.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-default">
        <div class="lg:col-span-8 px-4 py-6 sm:p-8 md:p-10">
          <div
            v-if="submittedSuccess"
            v-motion="fadeUp(0)"
            role="status"
            aria-live="polite"
            class="space-y-6"
          >
            <div class="border border-primary/50 p-5 sm:p-6 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                  <UIcon
                    name="i-lucide-check-circle-2"
                    class="size-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Message Received</span>
                </div>

                <div
                  v-if="referenceId"
                  class="flex items-center gap-2"
                >
                  <span class="font-mono text-xs text-muted">
                    REF // <span class="text-highlighted font-semibold">{{ referenceId }}</span>
                  </span>
                  <UButton
                    type="button"
                    :color="copied ? 'primary' : 'neutral'"
                    variant="outline"
                    size="xs"
                    :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                    aria-label="Copy reference ID"
                    class="rounded-none font-mono text-[10px] uppercase tracking-wider"
                    @click="copyReference"
                  >
                    {{ copied ? 'Copied' : 'Copy' }}
                  </UButton>
                </div>
              </div>

              <div class="space-y-1.5">
                <p class="text-sm text-highlighted font-medium">
                  Your note has been logged and an automated confirmation receipt was sent to
                  <span class="font-mono text-xs text-primary">{{ submittedEmail }}</span>.
                </p>
                <p class="text-sm text-muted leading-relaxed">
                  I review incoming messages regularly and will reply directly within 24 to 48 hours (EAT / UTC+3).
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <UButton
                type="button"
                color="neutral"
                variant="outline"
                size="md"
                icon="i-lucide-rotate-ccw"
                class="rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                @click="resetForm"
              >
                Send Another Message
              </UButton>
              <UButton
                to="/projects"
                color="primary"
                variant="outline"
                size="md"
                icon="i-lucide-arrow-right"
                trailing
                class="rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Explore Projects
              </UButton>
            </div>
          </div>

          <UForm
            v-else
            :schema="schema"
            :state="state"
            class="space-y-6"
            @submit="onSubmit"
          >
            <div
              class="hidden"
              aria-hidden="true"
            >
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="state.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              >
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <UFormField
                label="Your Name"
                name="name"
                required
              >
                <UInput
                  v-model="state.name"
                  placeholder="Jane Doe"
                  autocomplete="name"
                  icon="i-lucide-user"
                  :ui="{ base: 'rounded-none bg-transparent' }"
                  class="w-full"
                />
              </UFormField>

              <UFormField
                label="Email Address"
                name="email"
                required
              >
                <UInput
                  v-model="state.email"
                  type="email"
                  placeholder="jane@organization.com"
                  autocomplete="email"
                  icon="i-lucide-mail"
                  :ui="{ base: 'rounded-none bg-transparent' }"
                  class="w-full"
                />
              </UFormField>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <UFormField
                label="Inquiry Topic"
                name="subject"
                required
              >
                <USelect
                  v-model="state.subject"
                  :items="subjectOptions"
                  value-key="value"
                  label-key="label"
                  icon="i-lucide-layers"
                  :ui="{ base: 'rounded-none bg-transparent' }"
                  class="w-full"
                />
              </UFormField>

              <UFormField
                label="Organization / Team"
                name="organization"
                hint="Optional"
              >
                <UInput
                  v-model="state.organization"
                  placeholder="Company, lab, or project name"
                  autocomplete="organization"
                  icon="i-lucide-building-2"
                  :ui="{ base: 'rounded-none bg-transparent' }"
                  class="w-full"
                />
              </UFormField>
            </div>

            <UFormField
              label="Message"
              name="message"
              required
            >
              <template #hint>
                <span
                  class="font-mono text-[11px]"
                  :class="messageLength >= 20 ? 'text-primary' : 'text-muted'"
                >
                  {{ messageLength }} / 20 min chars
                </span>
              </template>

              <UTextarea
                v-model="state.message"
                :rows="6"
                placeholder="Describe the role, project scope, technical context, or question..."
                :ui="{ base: 'rounded-none bg-transparent' }"
                class="w-full"
              />
            </UFormField>

            <div class="space-y-3">
              <div class="min-h-16.25">
                <NuxtTurnstile
                  v-if="turnstileReady"
                  ref="turnstileRef"
                  v-model="turnstileToken"
                />
              </div>

              <div
                v-if="serverError"
                v-motion="fadeUp(0)"
                role="alert"
                class="border border-error/60 px-4 py-3 flex items-start gap-2.5 text-xs font-mono text-error"
              >
                <UIcon
                  name="i-lucide-alert-circle"
                  class="size-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{{ serverError }}</span>
              </div>
            </div>

            <div class="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-default">
              <p class="font-mono text-[11px] text-muted flex items-center gap-1.5">
                <UIcon
                  name="i-lucide-shield-check"
                  class="size-3.5 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>Protected by Cloudflare Turnstile. No third-party tracking.</span>
              </p>

              <UButton
                type="submit"
                color="primary"
                variant="solid"
                size="md"
                :loading="isSubmitting"
                :disabled="isSubmitting"
                icon="i-lucide-send"
                class="w-full sm:w-auto justify-center rounded-none font-mono text-xs uppercase tracking-wider min-h-10 px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {{ isSubmitting ? 'Sending...' : 'Send Message' }}
              </UButton>
            </div>
          </UForm>
        </div>

        <aside
          aria-label="Helpful context to include"
          class="lg:col-span-4 flex flex-col justify-between"
        >
          <div>
            <div class="px-4 py-4 sm:px-8 border-b border-default flex items-center justify-between gap-2">
              <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-highlighted">
                Helpful Context to Include
              </span>
              <span class="font-mono text-[10px] text-muted">
                {{ String(contextNotes.length).padStart(2, '0') }}
              </span>
            </div>

            <ol class="divide-y divide-default">
              <li
                v-for="item in contextNotes"
                :key="item.index"
                class="px-4 py-5 sm:px-8 sm:py-6 space-y-1.5"
              >
                <p class="font-mono text-xs font-semibold text-primary">
                  {{ item.index }} // {{ item.title }}
                </p>
                <p class="text-xs sm:text-sm text-muted leading-relaxed">
                  {{ item.detail }}
                </p>
              </li>
            </ol>
          </div>

          <div class="px-4 py-5 sm:px-8 border-t border-default space-y-2.5">
            <p class="font-mono text-[10px] uppercase tracking-wider text-muted">
              Looking for Credentials?
            </p>
            <NuxtLink
              to="/resume"
              class="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>View Full Resume</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
