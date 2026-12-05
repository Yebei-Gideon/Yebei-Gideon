import {
  defineCollection,
  defineContentConfig,
} from '@nuxt/content';
import { z } from 'zod';

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',

      schema: z.object({
        // Identity
        title: z.string().min(3),
        description: z.string().min(20),
        slug: z.string().min(2),

        // Publication & Lifecycle
        visibility: z.enum([
          'published',
          'draft',
          'archived',
        ]).default('draft'),

        status: z.enum([
          'completed',
          'in-progress',
          'experimental',
          'archived',
        ]),

        featured: z.boolean().default(false),
        featuredOrder: z.number().int().nonnegative().optional(),

        // Classification
        category: z.enum([
          'web-development',
          'backend',
          'embedded-systems',
          'iot',
          'cybersecurity',
          'open-source',
          'software-development',
          'other',
        ]),

        type: z.enum([
          'personal',
          'professional',
          'open-source',
          'academic',
          'experimental',
        ]),

        tags: z.array(z.string()).default([]),

        // Dates
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        publishedAt: z.string(),
        updatedAt: z.string().optional(),

        // Professional Context
        role: z.string(),
        domain: z.string().optional(),
        team: z.string().optional(),
        collaborators: z.array(z.string()).default([]),

        // Media
        cover: z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
        gallery: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        ).default([]),

        // Structured Engineering Sections (rendered conditionally when populated)
        architecture: z.object({
          summary: z.string().optional(),
          diagramSrc: z.string().optional(),
          diagramAlt: z.string().optional(),
          diagramCaption: z.string().optional(),
          layers: z.array(
            z.object({
              layer: z.string(),
              component: z.string(),
              responsibilities: z.string(),
            }),
          ).default([]),
        }).optional(),

        technologies: z.array(
          z.object({
            name: z.string(),
            category: z.enum([
              'language',
              'frontend',
              'backend',
              'database',
              'embedded',
              'infrastructure',
              'security',
              'tooling',
              'other',
            ]),
            primary: z.boolean().default(false),
          }),
        ),
        features: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
            status: z.enum([
              'implemented',
              'partial',
              'planned',
            ]),
            icon: z.string().optional(),
          }),
        ).default([]),
        challenges: z.array(
          z.object({
            title: z.string(),
            problem: z.string(),
            approach: z.string(),
            tradeOffs: z.string().optional(),
            outcome: z.string(),
            improvement: z.string().optional(),
          }),
        ).default([]),

        outcomes: z.object({
          implemented: z.array(z.string()).default([]),
          limitations: z.array(z.string()).default([]),
          lessons: z.array(z.string()).default([]),
          nextSteps: z.array(z.string()).default([]),
        }).optional(),

        // External Resources & Taxonomy Relations
        links: z.array(
          z.object({
            label: z.string(),
            url: z.string().url(),
            type: z.enum([
              'live',
              'github',
              'documentation',
              'demo',
              'article',
              'other',
            ]),
          }),
        ).default([]),
        relatedProjects: z.array(z.string()).default([]),

        // Optional Display Metadata
        duration: z.string().optional(),
        client: z.string().optional(),
        location: z.string().optional(),

        // SEO
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional(),
          image: z.string().optional(),
          keywords: z.array(z.string()).default([]),
        }).optional(),
      }),
    }),

    blogs: defineCollection({
      type: 'page',
      source: 'blogs/**/*.md',
      schema: z.object({
        // Identity & Classification
        title: z.string().min(3),
        description: z.string().min(10),
        articleType: z.enum([
          'article',
          'insight',
          'guide',
          'tutorial',
          'case-study',
          'engineering-note',
        ]).default('article'),
        category: z.string().min(2),
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        pinned: z.number().int().optional(),
        visibility: z.enum(['draft', 'published', 'archived']).default('draft'),

        // Author Metadata (Verified defaults)
        author: z.string().default('Yebei Gideon'),
        authorRole: z.string().optional().default('Full-Stack & Systems Engineer'),
        authorAvatar: z.string().optional(),
        authorUrl: z.string().url().optional(),

        // Publishing Metadata
        publishedAt: z.string().optional(),
        updatedAt: z.string().optional(),
        readingTime: z.number().int().positive().optional(),
        language: z.string().default('en'),

        // Structured Cover & Gallery Images
        cover: z.object({
          src: z.string(),
          alt: z.string(),
          width: z.number().int().positive().optional(),
          height: z.number().int().positive().optional(),
          caption: z.string().optional(),
          credit: z.string().optional(),
        }).optional(),

        // Editorial Metadata
        difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
        estimatedTime: z.string().optional(),
        prerequisites: z.array(z.string()).default([]),
        keyTakeaways: z.array(z.string()).default([]),
        relatedArticles: z.array(z.string()).default([]),
        relatedProjects: z.array(z.string()).default([]),
        externalResources: z.array(
          z.object({
            title: z.string(),
            url: z.string().url(),
          }),
        ).default([]),

        // SEO Overrides
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional(),
          ogImage: z.string().optional(),
          canonicalUrl: z.string().url().optional(),
          noindex: z.boolean().optional(),
        }).optional(),
      }),
    }),

    experience: defineCollection({
      type: 'page',
      source: 'experience/**/*.md',
      schema: z.object({
        // Identity
        title: z.string().min(2),
        organization: z.string().min(2),
        description: z.string().min(10),
        type: z.enum([
          'professional',
          'leadership',
          'open-source',
          'freelance',
          'internship',
          'academic',
          'technical-engagement',
        ]).default('professional'),
        visibility: z.enum(['draft', 'published', 'archived']).default('draft'),
        hasDetailPage: z.boolean().default(false),

        // Role
        role: z.string().min(2),
        employmentType: z.enum([
          'full-time',
          'part-time',
          'contract',
          'internship',
          'freelance',
          'volunteer',
          'community',
          'academic',
          'other',
        ]).optional(),
        location: z.string().optional(),
        workMode: z.enum([
          'onsite',
          'remote',
          'hybrid',
          'not-applicable',
        ]).optional(),

        // Dates (Optional & Honest)
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        current: z.boolean().default(false),
        datePrecision: z.enum(['day', 'month', 'year']).default('month'),

        // Organization Details
        organizationName: z.string().optional(),
        organizationWebsite: z.string().url().optional(),
        organizationLogo: z.string().optional(),
        organizationDescription: z.string().optional(),
        organizationLocation: z.string().optional(),

        // Responsibilities & Contributions (All strictly optional)
        responsibilities: z.array(z.string()).default([]),
        contributions: z.array(z.string()).default([]),
        achievements: z.array(z.string()).default([]),
        technologies: z.array(z.string()).default([]),
        skills: z.array(z.string()).default([]),
        projects: z.array(z.string()).default([]),
        externalLinks: z.array(
          z.object({
            label: z.string(),
            url: z.string().url(),
          }),
        ).default([]),

        // Ordering & Relations
        featured: z.boolean().default(false),
        sortOrder: z.number().int().default(100),
        category: z.string().optional(),
        relatedExperience: z.array(z.string()).default([]),
        relatedProjects: z.array(z.string()).default([]),

        // SEO Overrides
        seo: z.object({
          title: z.string().optional(),
          description: z.string().optional(),
          image: z.string().optional(),
        }).optional(),
      }).superRefine((data, ctx) => {
        if (data.current && data.endDate) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['endDate'],
            message: 'A current role cannot have an endDate.',
          });
        }
        if (data.startDate && data.endDate) {
          const start = new Date(data.startDate).getTime();
          const end = new Date(data.endDate).getTime();
          if (!Number.isNaN(start) && !Number.isNaN(end) && end < start) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['endDate'],
              message: 'endDate cannot be earlier than startDate.',
            });
          }
        }
      }),
    }),

    resume: defineCollection({
      type: 'data',
      source: 'resume/*.yml',
      schema: z.object({
        name: z.string(),
        headline: z.string(),
        summary: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        location: z.string().optional(),
        website: z.string().url(),
        pdfFilename: z.string().default('Gideon-Yebei-Resume.pdf'),
        socialLinks: z.array(
          z.object({
            label: z.string(),
            handle: z.string(),
            url: z.string().url(),
          }),
        ),
        education: z.array(
          z.object({
            institution: z.string(),
            program: z.string(),
            period: z.string().optional(),
            location: z.string().optional(),
            statusNote: z.string().optional(),
            logo: z.string().optional(),
            icon: z.string().optional(),
            summary: z.string().optional(),
            activities: z.string().optional(),
            details: z.array(z.string()).default([]),
            skills: z.array(z.string()).default([]),
            credentials: z.array(
              z.object({
                title: z.string(),
                issuer: z.string().optional(),
                url: z.string().url().optional(),
              }),
            ).default([]),
          }),
        ),
        skillGroups: z.array(
          z.object({
            category: z.string(),
            context: z.string().optional(),
            items: z.array(z.string()),
          }),
        ),
        // Reference slugs from your existing collections so data stays synchronized
        featuredExperienceSlugs: z.array(z.string()).default([]),
        featuredLeadershipSlugs: z.array(z.string()).default([]),
        featuredProjectSlugs: z.array(z.string()).default([]),
        // Fallback entries only if a record does not yet exist in experience collection
        fallbackExperience: z.array(
          z.object({
            slug: z.string(),
            organization: z.string(),
            organizationUrl: z.string().url().optional(),
            organizationLogo: z.string().optional(),
            role: z.string(),
            employmentType: z.string().optional(),
            period: z.string().optional(),
            duration: z.string().optional(),
            location: z.string().optional(),
            workMode: z.string().optional(),
            summary: z.string(),
            highlights: z.array(z.string()).default([]),
            technologies: z.array(z.string()).default([]),
          }),
        ).default([]),
        fallbackLeadership: z.array(
          z.object({
            slug: z.string(),
            organization: z.string(),
            organizationUrl: z.string().url().optional(),
            role: z.string(),
            period: z.string().optional(),
            summary: z.string(),
            highlights: z.array(z.string()).default([]),
            technologies: z.array(z.string()).default([]),
          }),
        ).default([]),
        optionalSections: z.object({
          languages: z.array(z.string()).optional().default([]),
          availability: z.array(z.string()).optional().default([]),
          interests: z.array(z.string()).optional().default([]),
          community: z.array(z.string()).optional().default([]),
          certifications: z.array(z.string()).optional().default([]),
        }).optional(),
        sectionOrder: z.array(
          z.enum([
            'summary',
            'skills',
            'experience',
            'leadership',
            'projects',
            'education',
            'additional',
          ]),
        ).default([
          'summary',
          'skills',
          'experience',
          'leadership',
          'projects',
          'education',
          'additional',
        ]),
        showSections: z.object({
          summary: z.boolean().default(true),
          skills: z.boolean().default(true),
          experience: z.boolean().default(true),
          leadership: z.boolean().default(true),
          projects: z.boolean().default(true),
          education: z.boolean().default(true),
          additional: z.boolean().default(true),
        }).default({
          summary: true,
          skills: true,
          experience: true,
          leadership: true,
          projects: true,
          education: true,
          additional: true,
        }),
      }),
    }),
  },
});
