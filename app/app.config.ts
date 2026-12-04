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
        root: 'bg-transparent border-b border-default sticky top-0 z-50 transition-colors duration-200',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 h-(--ui-header-height)',
        left: 'flex items-center gap-3',
        center: 'hidden lg:flex items-center',
        right: 'flex items-center gap-2',
        title: 'font-display font-bold tracking-tight text-highlighted',
        toggle: 'rounded-none border border-default',
        content: 'surface-chrome border-l border-default rounded-none',
        header: 'bg-transparent border-b border-default px-4 h-(--ui-header-height) flex items-center justify-between',
        body: 'p-4 sm:p-6 bg-transparent rounded-none',
      },
    },

    footer: {
      slots: {
        root: 'bg-transparent border-t border-default transition-colors duration-200',
        top: 'border-b border-default bg-transparent',
        bottom: 'bg-transparent',
        container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6',
        left: 'flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-4',
        center: 'flex items-center justify-center',
        right: 'flex flex-wrap items-center justify-center lg:justify-end gap-1.5',
      },
    },

    footerColumns: {
      slots: {
        root: 'grid grid-cols-2 sm:grid-cols-3 gap-8',
        label: 'font-mono text-[11px] uppercase tracking-widest text-highlighted font-semibold pb-2 border-b border-default',
        list: 'mt-3.5 space-y-1',
        item: 'relative',
        link: 'group font-mono text-xs uppercase tracking-wider py-1.5 text-muted hover:text-highlighted data-[active]:text-primary data-[active]:font-semibold transition-colors inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        linkLeadingIcon: 'size-3.5 shrink-0',
        linkLabel: 'truncate',
        linkLabelExternalIcon: 'size-3 text-muted group-hover:text-primary',
      },
    },

    navigationMenu: {
      slots: {
        list: 'gap-1',
        link: 'font-mono text-xs uppercase tracking-wider rounded-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        linkLeadingIcon: 'size-3.5 shrink-0',
        content: 'surface-chrome rounded-none border border-default shadow-lg',
        viewport: 'surface-chrome rounded-none border border-default',
      },
    },

    slideover: {
      slots: {
        overlay: 'bg-default/65 backdrop-blur-xs',
        content: 'rounded-none surface-chrome ring-1 ring-default',
        header: 'border-b border-default bg-transparent',
        title: 'font-display font-semibold text-highlighted',
        body: 'bg-transparent',
        footer: 'border-t border-default bg-transparent',
      },
    },

    drawer: {
      slots: {
        overlay: 'bg-default/65 backdrop-blur-xs',
        content: 'rounded-none surface-chrome ring-1 ring-default',
        handle: 'rounded-none bg-accented',
        header: 'border-b border-default bg-transparent',
        title: 'font-display font-semibold text-highlighted',
        body: 'bg-transparent',
        footer: 'border-t border-default bg-transparent',
      },
    },

    modal: {
      slots: {
        overlay: 'bg-default/65 backdrop-blur-xs',
        content: 'rounded-none surface-chrome ring-1 ring-default',
        header: 'border-b border-default bg-transparent',
        title: 'font-display font-semibold text-highlighted',
        description: 'text-sm text-muted',
        body: 'bg-transparent',
        footer: 'border-t border-default bg-transparent',
      },
    },

    popover: {
      slots: {
        content: 'rounded-none surface-chrome ring-1 ring-default shadow-lg',
      },
    },

    dropdownMenu: {
      slots: {
        content: 'rounded-none surface-chrome ring-1 ring-default shadow-lg p-1',
        group: 'p-0.5',
        label: 'font-mono text-[10px] uppercase tracking-widest text-muted px-2 py-1.5',
        item: 'rounded-none font-mono text-xs',
        separator: 'bg-border my-1',
      },
    },

    commandPalette: {
      slots: {
        root: 'rounded-none surface-chrome',
        input: 'border-b border-default font-mono text-xs',
        group: 'p-1.5',
        label: 'font-mono text-[10px] uppercase tracking-widest text-muted',
        item: 'rounded-none font-mono text-xs',
      },
    },

    card: {
      slots: {
        root: 'rounded-none surface-panel ring-1 ring-default transition-colors duration-200',
        header: 'p-4 sm:px-6 border-b border-default',
        body: 'p-4 sm:p-6',
        footer: 'p-4 sm:px-6 border-t border-default',
      },
    },

    button: {
      slots: {
        base: 'rounded-none font-mono text-xs uppercase tracking-wider font-medium transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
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

    input: {
      slots: {
        base: 'rounded-none bg-default/80 text-highlighted placeholder:text-dimmed transition-colors',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    textarea: {
      slots: {
        base: 'rounded-none bg-default/80 text-highlighted placeholder:text-dimmed transition-colors',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    select: {
      slots: {
        base: 'rounded-none bg-default/80 text-highlighted transition-colors',
        content: 'rounded-none surface-chrome ring-1 ring-default shadow-lg',
        item: 'rounded-none font-mono text-xs',
      },
      defaultVariants: {
        size: 'md',
        variant: 'outline',
      },
    },

    checkbox: {
      slots: {
        base: 'rounded-none',
        label: 'text-sm text-default',
      },
    },

    switch: {
      slots: {
        base: 'rounded-none',
        thumb: 'rounded-none',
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
        trigger: 'font-display font-medium text-highlighted hover:text-primary transition-colors',
        body: 'text-sm text-muted',
      },
    },

    alert: {
      slots: {
        root: 'rounded-none ring-1',
        title: 'font-display font-semibold',
        description: 'text-sm',
      },
      defaultVariants: {
        variant: 'subtle',
      },
    },

    table: {
      slots: {
        root: 'border border-default bg-default/40',
        thead: 'bg-muted border-b border-default',
        th: 'font-mono text-[11px] uppercase tracking-wider text-highlighted',
        tr: 'border-b border-default hover:bg-muted/50 transition-colors',
        td: 'text-sm text-default',
      },
    },

    breadcrumb: {
      slots: {
        list: 'gap-1.5',
        link: 'font-mono text-xs uppercase tracking-wider text-muted hover:text-primary transition-colors',
        separatorIcon: 'size-3.5 text-dimmed',
      },
    },

    pagination: {
      slots: {
        list: 'gap-1',
        item: 'rounded-none font-mono text-xs',
        first: 'rounded-none',
        prev: 'rounded-none',
        next: 'rounded-none',
        last: 'rounded-none',
      },
    },

    tooltip: {
      slots: {
        content: 'rounded-none font-mono text-xs surface-chrome ring-1 ring-default text-highlighted',
      },
    },

    toast: {
      slots: {
        root: 'rounded-none surface-chrome ring-1 ring-default',
        title: 'font-display font-semibold text-highlighted',
        description: 'text-xs text-muted',
      },
    },

    skeleton: {
      base: 'rounded-none bg-elevated',
    },

    separator: {
      slots: {
        border: 'border-default',
      },
    },
  },
});
