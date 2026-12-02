export default defineAppConfig({
  ui: {
    colors: {
      primary: 'jade',
      secondary: 'amberforge',
      accent: 'cobalt',
      neutral: 'obsidian',
      info: 'sky',
      success: 'jade',
      warning: 'amberforge',
      error: 'rose',
    },

    header: {
      slots: {
        root: 'bg-default/90 backdrop-blur-md border-b border-default sticky top-0 z-50',
        container: 'flex items-center justify-between gap-3 h-(--ui-header-height)',
        title: 'font-display font-bold tracking-tight text-highlighted',
        body: 'bg-default border-b border-default rounded-none',
      },
    },

    footer: {
      slots: {
        root: 'bg-default border-t border-default',
        top: 'border-b border-default',
        bottom: 'border-t border-default',
      },
    },

    button: {
      slots: {
        base: 'rounded-none font-medium tracking-tight transition-all duration-150 cursor-pointer',
      },
      defaultVariants: {
        size: 'md',
        color: 'primary',
      },
    },

    badge: {
      slots: {
        base: 'rounded-none font-mono uppercase tracking-wider text-[11px]',
      },
      defaultVariants: {
        variant: 'subtle',
        size: 'sm',
      },
    },

    card: {
      slots: {
        root: 'rounded-none bg-default ring-1 ring-default transition-colors duration-200',
        header: 'p-4 sm:px-6 border-b border-default',
        body: 'p-4 sm:p-6',
        footer: 'p-4 sm:px-6 border-t border-default',
      },
    },

    input: {
      slots: {
        base: 'rounded-none bg-default',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    textarea: {
      slots: {
        base: 'rounded-none bg-default',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    select: {
      slots: {
        base: 'rounded-none bg-default',
        content: 'rounded-none bg-elevated ring-1 ring-default',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    modal: {
      slots: {
        content: 'rounded-none bg-elevated ring-1 ring-default',
        header: 'border-b border-default',
        title: 'font-display font-semibold text-highlighted',
        footer: 'border-t border-default',
      },
    },

    slideover: {
      slots: {
        content: 'rounded-none bg-elevated ring-1 ring-default',
        header: 'border-b border-default',
        title: 'font-display font-semibold text-highlighted',
        footer: 'border-t border-default',
      },
    },

    tabs: {
      slots: {
        list: 'rounded-none bg-muted p-1 border border-default',
        indicator: 'rounded-none',
        trigger: 'rounded-none font-mono text-xs uppercase tracking-wider',
      },
    },

    accordion: {
      slots: {
        item: 'border-b border-default',
        trigger: 'font-display font-medium text-highlighted',
      },
    },

    tooltip: {
      slots: {
        content: 'rounded-none font-mono text-xs bg-elevated ring-1 ring-default',
      },
    },

    alert: {
      slots: {
        root: 'rounded-none ring-1',
      },
      defaultVariants: {
        variant: 'subtle',
      },
    },

    separator: {
      slots: {
        border: 'border-default',
      },
    },
  },
});
