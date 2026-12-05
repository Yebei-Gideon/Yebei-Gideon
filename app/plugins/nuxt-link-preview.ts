import { defineNuxtLink } from '#app';
import { defineComponent, h } from 'vue';

const BaseNuxtLink = defineNuxtLink({
  componentName: 'BaseNuxtLink',
});

const PreviewNuxtLink = defineComponent({
  name: 'NuxtLink',
  inheritAttrs: false,
  props: {
    to: {
      type: [String, Object],
      default: undefined,
    },
    href: {
      type: [String, Object],
      default: undefined,
    },
    preview: {
      type: Boolean,
      default: true,
    },
  },
  setup(props, { attrs, slots }) {
    return () => {
      const target = props.to ?? props.href;
      const isExternal = typeof target === 'string' && /^https?:\/\//i.test(target);

      if (isExternal) {
        return h(
          'a',
          {
            'target': '_blank',
            'rel': 'noopener noreferrer',
            ...attrs,
            'href': target,
            'data-preview': props.preview ? undefined : 'false',
          },
          slots.default?.(),
        );
      }

      return h(
        BaseNuxtLink,
        {
          ...attrs,
          to: props.to,
          href: props.href,
        },
        slots,
      );
    };
  },
});

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('NuxtLink', PreviewNuxtLink);
});
