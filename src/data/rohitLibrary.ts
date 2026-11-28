import type {Collection, Resource, Tag} from '../types/library';

export const PROFILE_AVATAR = '/src/assets/images/profile_avatar_1795791009230.jpg';

const INITIAL_TAGS_DATA: Tag[] = [
  {
    "id": "tag_rohit_design_system",
    "name": "design-system",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_components",
    "name": "web-components",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_material",
    "name": "material",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_app",
    "name": "ai-app",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mindmap",
    "name": "mindmap",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_vercel",
    "name": "vercel",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ui_ux",
    "name": "ui-ux",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_skills",
    "name": "ai-skills",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design",
    "name": "design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_pkm",
    "name": "pkm",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_obsidian",
    "name": "obsidian",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_tools",
    "name": "ai-tools",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_notebooklm",
    "name": "notebooklm",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_ready",
    "name": "ai-ready",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_tokens",
    "name": "tokens",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ui_library",
    "name": "ui-library",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_webkit",
    "name": "webkit",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_components",
    "name": "components",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_framer",
    "name": "framer",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_design",
    "name": "web-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_inspiration",
    "name": "inspiration",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_systems_thinking",
    "name": "systems-thinking",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_case_study",
    "name": "case-study",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ux_audit",
    "name": "ux-audit",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_heuristics",
    "name": "heuristics",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_coding",
    "name": "ai-coding",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_claude_code",
    "name": "claude-code",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_claude_md",
    "name": "claude-md",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_workflow",
    "name": "workflow",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_cybersecurity",
    "name": "cybersecurity",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_creation",
    "name": "web-creation",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_plugins",
    "name": "plugins",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_security",
    "name": "security",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_app_building",
    "name": "app-building",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_connectors",
    "name": "connectors",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mcp",
    "name": "mcp",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_saas",
    "name": "saas",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_founders",
    "name": "founders",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mvp",
    "name": "mvp",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_vibe_coding",
    "name": "vibe-coding",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_promo_video",
    "name": "promo-video",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_tooling",
    "name": "tooling",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_github",
    "name": "github",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_creative_web",
    "name": "creative-web",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_music",
    "name": "music",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_api",
    "name": "api",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_scraping",
    "name": "web-scraping",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_3d",
    "name": "3d",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_gemini",
    "name": "gemini",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_animation",
    "name": "animation",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_microinteractions",
    "name": "microinteractions",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_software_engineering",
    "name": "software-engineering",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_addy_osmani",
    "name": "addy-osmani",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_study_tool",
    "name": "study-tool",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_github_pages",
    "name": "github-pages",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_tech",
    "name": "tech",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_illustration",
    "name": "illustration",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_isometric",
    "name": "isometric",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_graphrag",
    "name": "graphrag",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_llm",
    "name": "llm",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_branding",
    "name": "branding",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_identity",
    "name": "identity",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_critique",
    "name": "critique",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_logo_design",
    "name": "logo-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_figma",
    "name": "figma",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_process",
    "name": "design-process",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_portfolio",
    "name": "portfolio",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_craft",
    "name": "design-craft",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_kits",
    "name": "design-kits",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_open_source",
    "name": "open-source",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_packaging",
    "name": "packaging",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_domains",
    "name": "domains",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_dns",
    "name": "dns",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_dev",
    "name": "web-dev",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_flashcards",
    "name": "flashcards",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ui_design",
    "name": "ui-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_game_design",
    "name": "game-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_creative_dev",
    "name": "creative-dev",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_app_design",
    "name": "app-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_craft",
    "name": "craft",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_product",
    "name": "product",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ux",
    "name": "ux",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_studio",
    "name": "design-studio",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_workflow",
    "name": "ai-workflow",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mobile_dev",
    "name": "mobile-dev",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_local_ai",
    "name": "local-ai",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_motion_design",
    "name": "motion-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_atomic_design",
    "name": "atomic-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_interaction_design",
    "name": "interaction-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_design",
    "name": "ai-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_dashboard",
    "name": "dashboard",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_taste",
    "name": "design-taste",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mobile_ui",
    "name": "mobile-ui",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ux_rules",
    "name": "ux-rules",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_health_app",
    "name": "health-app",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_shadcn",
    "name": "shadcn",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_brand_tokens",
    "name": "brand-tokens",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_civic_tech",
    "name": "civic-tech",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_reverse_engineering",
    "name": "reverse-engineering",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_frontend",
    "name": "frontend",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_course",
    "name": "design-course",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_indie_hacking",
    "name": "indie-hacking",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ai_agents",
    "name": "ai-agents",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_apple_hig",
    "name": "apple-hig",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ios",
    "name": "ios",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_app_tools",
    "name": "app-tools",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_react",
    "name": "react",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_tailwind",
    "name": "tailwind",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_srs",
    "name": "srs",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_visual_hierarchy",
    "name": "visual-hierarchy",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_polish",
    "name": "polish",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_checklist",
    "name": "checklist",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_google_flow",
    "name": "google-flow",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_web_game",
    "name": "web-game",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_webcam_ai",
    "name": "webcam-ai",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_npm",
    "name": "npm",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ux_patterns",
    "name": "ux-patterns",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_mobile_testing",
    "name": "mobile-testing",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_liquid_glass",
    "name": "liquid-glass",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_css",
    "name": "css",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_karpathy",
    "name": "karpathy",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_icons",
    "name": "icons",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_firecrawl",
    "name": "firecrawl",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_app_ui",
    "name": "app-ui",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ui_breakdown",
    "name": "ui-breakdown",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_avatar",
    "name": "avatar",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_svg",
    "name": "svg",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_design_tool",
    "name": "design-tool",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_ux_design",
    "name": "ux-design",
    "createdAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "tag_rohit_pastel_ui",
    "name": "pastel-ui",
    "createdAt": "2026-11-28T12:01:08.754Z"
  }
];

const INITIAL_COLLECTIONS_DATA: Collection[] = [
  {
    "id": "col_rohit_design_systems",
    "name": "Design Systems & UI Kits",
    "description": "Design systems, React/Tailwind component libraries, animated icon sets, microinteractions, and UI skills.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "col_rohit_design_inspo",
    "name": "Design & Brand Inspiration",
    "description": "Website design showcases, brand identity critiques, Figma references, and portfolio inspiration.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "col_rohit_web_creations",
    "name": "Web Creations & Tech Projects",
    "description": "Deployed web apps, AI prototypes, UX case studies, and developer GitHub repositories.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "col_rohit_youtube",
    "name": "YouTube · Design & AI Dev",
    "description": "YouTube videos and Shorts on UI libraries, design systems, AI UI/UX workflows, and coding tools.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "col_rohit_ig_design",
    "name": "Instagram · UI/UX & Design Reels",
    "description": "Instagram Reels covering UI polish, motion laws, Liquid Glass, branding, logos, and design systems.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "col_rohit_ig_ai_dev",
    "name": "Instagram · AI Coding & Tools",
    "description": "Instagram Reels on AI coding plugins, MCP registries, web scraping, and app-building workflows.",
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  }
];

const INITIAL_RESOURCES_DATA: Resource[] = [
  {
    "id": "res_rohit_178",
    "title": "Material Design Web Components — Quick Start",
    "description": "Material Design Web Components. Contribute to material-components/material-web development by creating an account on GitHub.",
    "originalUrl": "https://github.com/material-components/material-web/blob/main/docs/quick-start.md",
    "canonicalUrl": "https://github.com/material-components/material-web/blob/main/docs/quick-start.md",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://opengraph.githubassets.com/2857fc3f9396516fbc5c36bb1009805719054b5a0a00cf62ff02572e5427572f/material-components/material-web",
    "creator": "GitHub",
    "durationOrReadTime": "3 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_web_components",
      "tag_rohit_material"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_406",
    "title": "AI Mind-Map Agent | Critical Idea Explorer",
    "description": "An AI-powered mind-mapping system that structures, critically challenges, and iteratively refines complex problem spaces.",
    "originalUrl": "https://agent-mindmap-project.vercel.app/",
    "canonicalUrl": "https://agent-mindmap-project.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "agent-mindmap-project.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_ai_app",
      "tag_rohit_mindmap",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_496",
    "title": "3 Claude Design Skills You Should Know",
    "description": "3,798 likes, 0 comments - heyaastha.ai on June 7, 2026: \"I wish someone had told me these 3 Claude design skills earlier. #claude #design #ai #content\".",
    "originalUrl": "https://www.instagram.com/reel/DZSp_q5JpF2/",
    "canonicalUrl": "https://instagram.com/reel/DZSp_q5JpF2",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/719009874_18075923561451606_7984245935852808388_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Bvlze-bbSvMQ7kNvwEnjvDe&_nc_oc=AdrGLlevo7RPHnhVTcdF3hn9dkAdCiJcOdx3l1b_aqam0GgtAMgHZWNpj9yR2LR4Fq6axCv9wISYRHmOWG-EfT1t&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=tYvdo3zHSSDa71FkOFgYPg&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUOc7IoC-pGMzZjnSfu2N6KYrDk7b9P29ZG__uJdQRJSg&oe=6B1097B7",
    "creator": "Aastha Taneja (@heyaastha.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_ai_skills",
      "tag_rohit_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_500",
    "title": "NotebookLM + Obsidian (in under 1 minute)",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/Lt0Zuyy2Ecw",
    "canonicalUrl": "https://youtube.com/shorts/Lt0Zuyy2Ecw",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/Lt0Zuyy2Ecw/hqdefault.jpg",
    "creator": "Linking Your Thinking with Nick Milo",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_pkm",
      "tag_rohit_obsidian",
      "tag_rohit_ai_tools"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_512",
    "title": "NotebookLM is now bigger than Gemini",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/Nfe5OCLeD38",
    "canonicalUrl": "https://youtube.com/shorts/Nfe5OCLeD38",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/Nfe5OCLeD38/hqdefault.jpg",
    "creator": "Jeff Su",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_tools",
      "tag_rohit_notebooklm"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_513",
    "title": "Astryx Design System",
    "description": "An open source design system that is fully customizable and agent ready.",
    "originalUrl": "https://astryx.atmeta.com/",
    "canonicalUrl": "https://astryx.atmeta.com",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://astryx.atmeta.com/images/Astryx-Banner.png",
    "creator": "Astryx",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_ai_ready",
      "tag_rohit_tokens"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_536",
    "title": "Plug-n-Play WebKit-Safe UI Components",
    "description": "1,945 likes, 568 comments - archieauburn on August 29, 2026: \"Finally a plug-n-play solution that doesn’t break with WebKit, this dev is a blessing. I think all of the components look absolutely amazing, so I’ll def be using the library in my own projects. Com",
    "originalUrl": "https://www.instagram.com/reel/Dco0yUcxeUW/",
    "canonicalUrl": "https://instagram.com/reel/Dco0yUcxeUW",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t15.5256-10/787941094_2129128191342026_8360594753558872921_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=qFaFz2u-_KUQ7kNvwFm9ls2&_nc_oc=AdqjK1Yrltl7nLQWa1PUVu_CcW3D5DKYkF6WbJSKWajnhiVOcM6VR4VQRxNB7hv82PoQGF6qM49h5WE_r765zCH7&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=HuxOK_iDxa6akwDB0dZyVg&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXzZ7_rT-OyVQXTtztNzxjSXxhvQqOxJzQ2BwGUrmMh6w&oe=6B1082C1",
    "creator": "Archie Auburn (@archieauburn)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_webkit",
      "tag_rohit_components"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_744",
    "title": "AI Mind-Map Agent v2 | Critical Idea Explorer",
    "description": "An AI-powered mind-mapping system that structures, critically challenges, and iteratively refines complex problem spaces.",
    "originalUrl": "https://mindmap-2.vercel.app/",
    "canonicalUrl": "https://mindmap-2.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "mindmap-2.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_ai_app",
      "tag_rohit_mindmap",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_819",
    "title": "Rune — Framer Website Inspiration",
    "description": null,
    "originalUrl": "https://silly-midnight-764242.framer.app/",
    "canonicalUrl": "https://silly-midnight-764242.framer.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "silly-midnight-764242.framer.app",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_inspo",
    "tagIds": [
      "tag_rohit_framer",
      "tag_rohit_web_design",
      "tag_rohit_inspiration"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_832",
    "title": "Rohit Sai G — Systems Thinking Course Project",
    "description": "A systems-thinking exploration of a compact refrigeration system for transporting biological samples at below-freezing temperatures in high-ambient-temperature regions.",
    "originalUrl": "https://agent-mindmap-project.vercel.app/sem-1-module-1-course-project",
    "canonicalUrl": "https://agent-mindmap-project.vercel.app/sem-1-module-1-course-project",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "agent-mindmap-project.vercel.app",
    "durationOrReadTime": "8 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_systems_thinking",
      "tag_rohit_case_study",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_912",
    "title": "Pragmatic UX Product Critique — Rohit Sai G",
    "description": "Course hub for Pragmatic UX Product Critique: Heuristics to Audit Reporting by Rohit Sai G.",
    "originalUrl": "https://c6-sem-1-course-2.vercel.app/",
    "canonicalUrl": "https://c6-sem-1-course-2.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "c6-sem-1-course-2.vercel.app",
    "durationOrReadTime": "2 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_ux_audit",
      "tag_rohit_heuristics",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_999",
    "title": "DocIndia — Heuristic Evaluation · Part B",
    "description": "Heuristic evaluation of DocIndia",
    "originalUrl": "https://c6-sem-1-course-2.vercel.app/assignment-b/",
    "canonicalUrl": "https://c6-sem-1-course-2.vercel.app/assignment-b",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "c6-sem-1-course-2.vercel.app",
    "durationOrReadTime": "18 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_ux_audit",
      "tag_rohit_heuristics",
      "tag_rohit_case_study"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1016",
    "title": "Claude Code Pro Setup Details",
    "description": "5,237 likes, 28K comments - vikash.insta.7781 on October 7, 2026: \"Get Claude code Pro completely free for 1 year. Comment \"claude\" to get all details . . #aivideo #claude #foryoupage #virałreels\".",
    "originalUrl": "https://www.instagram.com/reel/DeMN1JhBEIU/",
    "canonicalUrl": "https://instagram.com/reel/DeMN1JhBEIU",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/835873755_18096161114339787_6948705323528335110_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=snxrlIY_9LoQ7kNvwHF2BNx&_nc_oc=AdriwwDBagquY_k7RH1uZGCPnk0OUZGrM0oejUtYe83yFY17rqhi2JSKcRT6Eogx7QhYQEF44Uf-JGE2kdWBUin2&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=zhyS7rJnlj_Ejz0lRqJLYQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXdxzw30xaCdnFe_Qpp3Dojkbn4_cf8SV4dzHawc19-IA&oe=6B1090E4",
    "creator": "Vikash Meena",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_claude_code"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1034",
    "title": "Haiku Helper & CLAUDE.md Workflow",
    "description": "4,144 likes, 9,222 comments - chenbuildsai on October 11, 2026: \"Comment \"LIMIT\" and I'll DM you the link to the skill: the Haiku 5.5 helper and the CLAUDE.md note, ready to paste. Follow so the DM lands 📩 👇 READ BELOW: on Opus, every task in Claude Code com",
    "originalUrl": "https://www.instagram.com/reel/DeXc5m1CCzt/",
    "canonicalUrl": "https://instagram.com/reel/DeXc5m1CCzt",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/845064989_1803075291012313_1776814608094651862_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=j66km488NIEQ7kNvwHDuTho&_nc_oc=Adqz3LZYYSpzLAcPMwxWtk9yr5KUYHuHVDIOWCf_O_ThXZumMQRcIbtJIHU23wy7flwzw1pLQQXva2T0WR29GIGh&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=t0z4MQ-qwsjbTpH1uMwwlQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWTHQf3fmf2sUflVnqVv_DRafctDUWZUtZMb85vZFVr5w&oe=6B10AE90",
    "creator": "@chenbuildsai",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_claude_md",
      "tag_rohit_workflow"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1185",
    "title": "Adaptive Intellect — Offensive Cybersecurity & Hands-On VAPT",
    "description": null,
    "originalUrl": "https://antigravity-test-rohitsaidev-2292.vercel.app/",
    "canonicalUrl": "https://antigravity-test-rohitsaidev-2292.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "antigravity-test-rohitsaidev-2292.vercel.app",
    "durationOrReadTime": "5 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_cybersecurity",
      "tag_rohit_web_creation",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1195",
    "title": "Claude expands capabilities with five top plugins for coding, security #AI #AITools #Cybersecurity",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/DLzpjVOx-Us",
    "canonicalUrl": "https://youtube.com/shorts/DLzpjVOx-Us",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/DLzpjVOx-Us/hqdefault.jpg",
    "creator": "Leo Marchetti",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_plugins",
      "tag_rohit_security"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1196",
    "title": "This Anthropic Hackathon Winner Just Released His Entire Claude Code Setup for Free - ECC",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/g3Mh8Hws-jo",
    "canonicalUrl": "https://youtube.com/shorts/g3Mh8Hws-jo",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/g3Mh8Hws-jo/hqdefault.jpg",
    "creator": "InsiderForce",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_claude_code",
      "tag_rohit_workflow"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1197",
    "title": "Clone & Build Apps with Claude",
    "description": "2,453 likes, 2,580 comments - opusjake on October 16, 2026: \"Comment “clone” and I’ll send you the link to clone any app with Claude so you never waste money on an overpriced subscription. The clone skill allows Claude to rebuild any type of web app or mobile ",
    "originalUrl": "https://www.instagram.com/reel/DelEX-8t6as/",
    "canonicalUrl": "https://instagram.com/reel/DelEX-8t6as",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/851111141_18136076131672059_491983209318741507_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=txeu0tMFG0sQ7kNvwEQ9Zei&_nc_oc=AdoUsx4VNUrnOOR3eJegiRU8UVIk2DyTfmI8jL4AVyPkDenQt2ud2qr-lX6ptzd91c6fOOlWOQucnpgZUInsWOtT&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=kekbT_8Qy4GhxXPXrdWhYQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUW_AnT_pXYFqNPRLrcaqcqmGMGZSHKsXAP7_QNhAWGxA&oe=6B109B7D",
    "creator": "Opus Jake (@opusjake)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_app_building"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1198",
    "title": "3 Essential Claude Connectors Setup",
    "description": "280 likes, 434 comments - opusjake on October 11, 2026: \"Comment “CONNECT” and I’ll send you the prompt to set up all 3 👇 Most people use Claude to answer questions. These connectors let you put it to work. 🔎 Context.dev: Pull website content and brand asset",
    "originalUrl": "https://www.instagram.com/reel/DeW8jLYtCUt/",
    "canonicalUrl": "https://instagram.com/reel/DeW8jLYtCUt",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/843104003_1097223083106696_2183004044571276129_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=fm587sPoZ30Q7kNvwGqUOst&_nc_oc=AdrzlQcs7gZyqfAF8o6jY-yf7Ajzi3JiYfK9hewKtxn0pbfm1cIAgRdDmdDbYfVZiMg5S8HP_eaT9Mh1Cj9q8zYn&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=s2ah9p_iPMb4_7e1dsAvNg&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVT7wQuWXi-Q-DJN88e7xA-6GT5j0ystcTbFfaWb3kISQ&oe=6B10A6FE",
    "creator": "Opus Jake (@opusjake)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_connectors",
      "tag_rohit_mcp"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1199",
    "title": "Design & UI/UX — AI Agent Skills",
    "description": "Design and UI/UX skills for AI coding agents: Impeccable, Taste Skill, UI/UX Pro Max, Frontend Design, Emil Kowalski's skills and Figma. Browse and install.",
    "originalUrl": "https://agenticskills.io/category/design",
    "canonicalUrl": "https://agenticskills.io/category/design",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "agenticskills.io",
    "durationOrReadTime": "5 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_ui_ux",
      "tag_rohit_ai_skills"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1200",
    "title": "Claude Skills for Product Builders",
    "description": "3,931 likes, 4,894 comments - buildwithai.club on October 12, 2026: \"Comment “founder” and I’ll send you the link your DM’s #aitools #claudeai #claude #claudeskills #aiproductivity\".",
    "originalUrl": "https://www.instagram.com/reel/DeZTJ4_KFMQ/",
    "canonicalUrl": "https://instagram.com/reel/DeZTJ4_KFMQ",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/847570148_18108853151198520_7707793221610639711_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=1flpcJlZFuYQ7kNvwFJBkkg&_nc_oc=Adot_JJAL_BDTppUlgfcUxSIULeMDhWSBsmZ_T8Z5TNPaSpOc64QHlcXsY30OL-mqA6jiBBotPDc5d70Z0FBiR30&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=TLj8buLEfaNZ9DEFyC0J0g&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQX7nBDKrckUqNIx0ikbbwP3FTjsocworV-wzf4hGOEAcg&oe=6B108442",
    "creator": "Build With AI (@buildwithai.club)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_skills",
      "tag_rohit_saas",
      "tag_rohit_founders"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1201",
    "title": "StallSetu — Web App",
    "description": null,
    "originalUrl": "https://stallsetu.vercel.app/",
    "canonicalUrl": "https://stallsetu.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "stallsetu.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_web_creation",
      "tag_rohit_mvp",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1204",
    "title": "4 Must-Have Claude Code Plugins",
    "description": "6,105 likes, 2,802 comments - ibraviz.ai on October 7, 2026: \"Comment “VIBE” and I’ll send you all four 🛠️ Before you vibe code another app with Claude Code, install these 4 plugins: 1. Ponytail makes Claude write the least code that actually works. In the au",
    "originalUrl": "https://www.instagram.com/reel/DeNSNdCMxWb/",
    "canonicalUrl": "https://instagram.com/reel/DeNSNdCMxWb",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/840309038_18132462346724611_3949447409055715268_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=KsTeIgrkxeoQ7kNvwGgoizY&_nc_oc=AdpbA93q_mJJzQRV1l8xqnnLWpIyy8Cd3f103eFYnzo9D-7w2ybsDc8mRNXeJOb3dVWrJg6kO6EVqnY-Ibw5nbHv&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=5lcp2YyS8W1WI7DcOkyQmw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWi6o3kOc26FBs5xa6-KRlCtK8Vy42bWbvhQUs9TsRCLA&oe=6B107C95",
    "creator": "Ibra AI (@ibraviz.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_plugins",
      "tag_rohit_vibe_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1205",
    "title": "Make a Promotional Video for Your SaaS Product",
    "description": "6,228 likes, 2,005 comments - codernormie on October 18, 2026: \"Make promotional video for your saas product #college #meme #ai\".",
    "originalUrl": "https://www.instagram.com/reel/DepIdSqBeIH/",
    "canonicalUrl": "https://instagram.com/reel/DepIdSqBeIH",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/851887669_2459922617871719_6948142479931720812_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=xYKcvn8ZbCIQ7kNvwFyjwxV&_nc_oc=AdqNWgHlkLVy170pVAK9rS15OxsaOEZ3gsQL3q5Xklh1NgbI1w8HbX9g54NbPaw6FtjgPNvqY5zN-3UER3bebLpl&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Vq0EUBITS42bwCRn55rIjw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXzlH7X_FHV6Dlk1msT7gGWvs1tiyu7-KCYKqSw93Xw5w&oe=6B108ACA",
    "creator": "Normie (@codernormie)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_saas",
      "tag_rohit_promo_video",
      "tag_rohit_ai_tools"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1206",
    "title": "This Free Tool Cuts Claude Code Token Usage by 49x on Large Codebases",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/ELsXhePjBxI",
    "canonicalUrl": "https://youtube.com/shorts/ELsXhePjBxI",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/ELsXhePjBxI/hqdefault.jpg",
    "creator": "InsiderForce",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_tokens",
      "tag_rohit_tooling"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1225",
    "title": "Graphify: Slash Token Usage in Large Codebases",
    "description": "23K likes, 13K comments - kayvon.ai on July 6, 2026: \"Follow me then comment “REPO” and I’ll DM you the GitHub link to Graphify, the free tool that slashes your Claude Code tokens by 70x 🤖⚡ A developer just dropped a free tool that kills the Claude Code token",
    "originalUrl": "https://www.instagram.com/reel/DaeHnQXR76N/",
    "canonicalUrl": "https://instagram.com/reel/DaeHnQXR76N",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/858402221_17919781119522037_7251052093984312416_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=NWF6hPExj74Q7kNvwHlIIHq&_nc_oc=AdqJZT7j6uAmevoplZWOvPlqOADIs07r-3dvjnBVk_dLRe_Tcf-uRZ7hKOIzn_odExaTPVDARMPPagmX6Gk8A_mf&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=b2VJsBdvlCZaLpu_aYLyuw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXPIa-1iWHVN_JwXLRVvFeNapcRFSEX7I33GLah592zzA&oe=6B107D84",
    "creator": "Kayvon Jafarzadeh (@kayvon.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_github",
      "tag_rohit_tokens",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1226",
    "title": "Riffle — Collaborative Web Music Studio",
    "description": "1,164 likes, 20 comments - riffledotstudio on October 6, 2026: \"come make music on the web with your people\".",
    "originalUrl": "https://www.instagram.com/p/DeJiOlqALtM/",
    "canonicalUrl": "https://instagram.com/p/DeJiOlqALtM",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/838090366_1135961485667025_7407599514814915491_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQUQuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=YCP6Hz9XhU4Q7kNvwHtBnK8&_nc_oc=AdrsHA5NgbK173SASBut5eR3DxggoOVbkvAbkQBWSE-bVcxrraEVxOFz3IEM6U1Zk73KUKYW8BcLcqg9lcVRAYRm&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=kSFlnHjoC9iCajtNNNZpEg&_nc_ss=7b70f&_nc_ct=RQosPBUKAAAA&oh=00_AQUqkLpdmVi_8XW6m5j5sTeTZIeyNF7epCzfYH3-lQGETw&oe=6B10A023",
    "creator": "Riffle (@riffledotstudio)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_web_creation",
      "tag_rohit_creative_web",
      "tag_rohit_music"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1228",
    "title": "This Free AI Tool Turns Any Website Into an Unlimited API",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/fDpuRX6yr08",
    "canonicalUrl": "https://youtube.com/shorts/fDpuRX6yr08",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/fDpuRX6yr08/hqdefault.jpg",
    "creator": "Nick Automates",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_tools",
      "tag_rohit_api",
      "tag_rohit_web_scraping"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1229",
    "title": "Google launches Gemini 4, their top AI for coding, finance, and 3D tasks #AI #AITools #TechNews",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/sH38crJMCYM",
    "canonicalUrl": "https://youtube.com/shorts/sH38crJMCYM",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/sH38crJMCYM/hqdefault.jpg",
    "creator": "Andrew Bishop",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_3d",
      "tag_rohit_gemini"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1255",
    "title": "Satisfying Receipt UI Animation",
    "description": "5,116 likes, 103 comments - dailyflutterui_2001 on October 20, 2026: \"This Receipt Animation is TOO SATISFYING 🤯 #flutterdeveloper #flutter #programming #coding\".",
    "originalUrl": "https://www.instagram.com/reel/Det3T7LJmXD/",
    "canonicalUrl": "https://instagram.com/reel/Det3T7LJmXD",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/857665205_18145689571540010_2031758509213735069_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=wXYQvT0uiMcQ7kNvwFcogtc&_nc_oc=Adpvbanq-L712JgUpf7mY9JG7K67W0Y_bmVa8weZFCKnMhHxqtt5JSVLyp1gEUKOBMwr8l5i3VPZQ9L4OFFOoaTR&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=2068U5XupFBTpExoig37dw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQX8JNHAktzP-vv4nFumrltTTNjOnnnDFnDjuakiB09eTA&oe=6B108786",
    "creator": "DailyFlutterUI",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_animation",
      "tag_rohit_microinteractions",
      "tag_rohit_ui_ux"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1257",
    "title": "Addy Osmani launches 24 AI skills for full software engineering workflows #AI #SoftwareEngineering",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/vwpr6NnCm2U",
    "canonicalUrl": "https://youtube.com/shorts/vwpr6NnCm2U",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/vwpr6NnCm2U/hqdefault.jpg",
    "creator": "Vlad @Joinee",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_skills",
      "tag_rohit_software_engineering",
      "tag_rohit_addy_osmani"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1317",
    "title": "Study Reader — OVGU",
    "description": null,
    "originalUrl": "https://anantha973.github.io/study-reader/",
    "canonicalUrl": "https://anantha973.github.io/study-reader",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "anantha973.github.io",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_study_tool",
      "tag_rohit_web_creation",
      "tag_rohit_github_pages"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1318",
    "title": "AI Workflow Link Share",
    "description": "4,854 likes, 2,628 comments - v.i.s.h.ai on October 27, 2026: \"Comment “🙌🏻” for the link\".",
    "originalUrl": "https://www.instagram.com/reel/De_s0cqSj0n/",
    "canonicalUrl": "https://instagram.com/reel/De_s0cqSj0n",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/870806293_1141741648509104_7271010205258480533_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=rcqzmYMDDv0Q7kNvwFXvOiT&_nc_oc=AdpF-e5nk0iUh5mjkniOPi_DCfMKfswI64rHm1rrz7rDm4gnobiYKuaoeJXWUK_F-2Ah7V3NC31kOkcKxWxOfxFF&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=h9LUwTj6OOtnS932Yo9t9g&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQV9ehXa7CfdtRpDW1NtBEmrZQ2aHxTVFkSv7uX7cZ-XrA&oe=6B107BE4",
    "creator": "Vishnu Vijayan (@v.i.s.h.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_tools",
      "tag_rohit_tech"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1319",
    "title": "Animated Isometric Illustrations AI Skill",
    "description": "OMG... WHAT KIND OF AI SKILL IS THIS, BRUH? 🤯 It lets you create stunning, animated isometric illustrations of literally ANYTHING.. Just install it: npx skills add kelvinkn17/skills@fun-isometric Then prompt your AI coding agent: /fun-isometric [anything you want] If you're a developer, designer, or AI vibe-coder, you",
    "originalUrl": "https://www.threads.com/share/BAbX702uCS/",
    "canonicalUrl": "https://threads.com/share/BAbX702uCS",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/870146663_1791868835426911_6818927017468603931_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=BIHzsNYi7qIQ7kNvwG9YfG5&_nc_oc=AdoiOfMR2cYHRR8uBgTzOBr9jtX0pvVh52xxOkzEUnu1eSXLa0uygZyjJ0vA3Hsqzy1BObWwEjvTE0O4kRu9IxWJ&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=itQQgrjNEKc9_WnH-YnVRg&_nc_ss=7b30f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWKxNl_wbawARd1Fdlq48HY0ZtxNg-uLjx-3pSX5tRGmA&oe=6B10AF95",
    "creator": "Threads",
    "durationOrReadTime": "3 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_inspo",
    "tagIds": [
      "tag_rohit_illustration",
      "tag_rohit_isometric",
      "tag_rohit_ai_skills"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1350",
    "title": "GitHub - anantha973/icu-copilot-llm-graphrag: On-premise ICU clinical Q&A using GraphRAG over PrimeKG + FAISS vector search over NIH/AHA guidelines, answered by",
    "description": "On-premise ICU clinical Q&A using GraphRAG over PrimeKG + FAISS vector search over NIH/AHA guidelines, answered by a local LLM (Gemma 4 / MedGemma) - anantha973/icu-copilot-llm-graphrag",
    "originalUrl": "https://github.com/anantha973/icu-copilot-llm-graphrag",
    "canonicalUrl": "https://github.com/anantha973/icu-copilot-llm-graphrag",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://opengraph.githubassets.com/2ef39359eb8593e87c0584048da7f3d5ef0a117c0b6b3fabf461000663fbca91/anantha973/icu-copilot-llm-graphrag",
    "creator": "GitHub",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_github",
      "tag_rohit_graphrag",
      "tag_rohit_llm"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1355",
    "title": "Brand New",
    "description": "Opinions on corporate and brand identity work",
    "originalUrl": "https://www.underconsideration.com/brandnew/",
    "canonicalUrl": "https://underconsideration.com/brandnew",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "UnderConsideration",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_inspo",
    "tagIds": [
      "tag_rohit_branding",
      "tag_rohit_identity",
      "tag_rohit_critique"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1360",
    "title": "What Makes a GOOD LOGO? 🤔 #logodesign #branding",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/6eUhysX0z5Q",
    "canonicalUrl": "https://youtube.com/shorts/6eUhysX0z5Q",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/6eUhysX0z5Q/hqdefault.jpg",
    "creator": "Edward Creates (edwardcreates)",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_logo_design",
      "tag_rohit_branding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1361",
    "title": "S&D / Process 2025 (Figma)",
    "description": "Created with Figma",
    "originalUrl": "https://www.figma.com/design/fSeQqlIw4aZpGrTs9LjDIY/S-D---Process-2025?node-id=1-3&t=5PQ9XBXZaD0xv0jb-1",
    "canonicalUrl": "https://figma.com/design/fSeQqlIw4aZpGrTs9LjDIY/S-D---Process-2025?node-id=1-3&t=5PQ9XBXZaD0xv0jb-1",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://www.figma.com/file/fSeQqlIw4aZpGrTs9LjDIY/thumbnail?ver=thumbnails%2F1c17e898-01fc-40dc-ba91-a45bd295072a&t=5PQ9XBXZaD0xv0jb-1",
    "creator": "figma.com",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_inspo",
    "tagIds": [
      "tag_rohit_figma",
      "tag_rohit_design_process",
      "tag_rohit_portfolio"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1363",
    "title": "AI Slop vs. Senior Designer",
    "description": "31K likes, 209 comments - griffinwooldridge1 on October 29, 2026: \"AI slop vs. senior designer\".",
    "originalUrl": "https://www.instagram.com/reel/DfGCFq_KBl7/",
    "canonicalUrl": "https://instagram.com/reel/DfGCFq_KBl7",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/872909567_18169645570480318_2701087952148896137_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=AGWLOLLG2yoQ7kNvwFgm3LY&_nc_oc=AdrhmxsHZbTtU2vWrlZ2fNckMwvBSlQNJ2L0igoQ-VsgNdEduRc42jotqHUWcJJGWm0DNO4jsqgncn5H6jegD4y5&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=T8OOED2UwtKjo7r8-RyJ4g&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUPnn5HTVrbjgMrSGpfpX7aHSd3L2ul15RrnNiGwwTVew&oe=6B107D34",
    "creator": "Griffin Wooldridge (@griffinwooldridge1)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_design_craft"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1364",
    "title": "Free Premium UI Libraries & Kits",
    "description": "975 likes, 903 comments - lukegarvai on October 29, 2026: \"Comment KITS and I’ll send you the link 👇 One of the most premium UI libraries I’ve come across, and it’s free. It’s called Kitchen. A cassette player with reels that turn, text that scrambles into pl",
    "originalUrl": "https://www.instagram.com/reel/DfF3UJQxqB2/",
    "canonicalUrl": "https://instagram.com/reel/DfF3UJQxqB2",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/874972647_18146485612667106_3079342631435754999_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=QWW3aOLvrI8Q7kNvwGd1Nms&_nc_oc=AdpUFZDqI1jFX54TLgCwrHeggkzphkmbdrxDTQBYKbCyASipNRNGd1NJsVpZZYQ1SfhWrwEOP8nO5pgaz17osjIN&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=HRgJQpWnoS_omssqpWq-ZQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWIPMAYFKbsjSCh0zIGH_G4RnfsnQqBfjzYuYwrux4Guw&oe=6B107DE8",
    "creator": "LukeGarvAI (@lukegarvai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_design_kits"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1381",
    "title": "Open-Source Product Design Skill by Elaya",
    "description": "5,250 likes, 2,227 comments - sully.omarr on November 1, 2026: \"Skills is a free, open-source Claude skill by Elaya (elayadesigns on X), a product designer with 8+ years of experience. Over 13,000 people have saved it on GitHub. Before Claude builds anything, ",
    "originalUrl": "https://www.instagram.com/reel/DfOJxegPQmA/",
    "canonicalUrl": "https://instagram.com/reel/DfOJxegPQmA",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/881716869_17910054444580423_908719056684347278_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=dZrrNpcMPfMQ7kNvwFiU1g7&_nc_oc=AdqGWxM69c5F2czwoHcGk5juNNi_GUtjIWaucsSm4s2hjVpumzYlbWQR248bvJ--3KpFCiEpGm1iZQCcHPny0BGZ&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=dFnF2cK6PUFkcmZnlpjoOQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVFyzUZZAjtZWVNRer1cEs45k0Hv44hOK6_cXhh_em3nw&oe=6B107E8B",
    "creator": "Sulaiman Omar (@sully.omarr)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_ai_skills",
      "tag_rohit_open_source"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1382",
    "title": "How to Create Portfolio Packaging Mockups",
    "description": "1,529 likes, 16 comments - malikshah.me on November 2, 2026: \"If your portfolio has no packaging, here's how you make one without a client or a print shop. Step 1. Don't draw the dieline yourself. diecutmaker.com is free. Pick a folding box, type your size (mi",
    "originalUrl": "https://www.instagram.com/reel/DfPwz7Rz2gu/",
    "canonicalUrl": "https://instagram.com/reel/DfPwz7Rz2gu",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/875432000_18472117516185821_7976507066569511750_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=UczhKR-y32MQ7kNvwGPsgxq&_nc_oc=AdoIpuSyP5MkGBscQmHbe5aBpP3rYN-PniNLufJhflQ7-Bt5pdErM-XJo329iJYn9u3MzRX7cUe5v7AUXXsqOEcQ&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=MOHmNMLz02Z33gTOKs-aKA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUR4XUiKG053PZ05yAAhS--LBhZXt5QzTnMJH3lDh078A&oe=6B109009",
    "creator": "Malik (@malikshah.me)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_portfolio",
      "tag_rohit_branding",
      "tag_rohit_packaging"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1383",
    "title": "Stageshow AI Skill for UI",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/QHj4JEAgRYQ",
    "canonicalUrl": "https://youtube.com/shorts/QHj4JEAgRYQ",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/QHj4JEAgRYQ/hqdefault.jpg",
    "creator": "Griffin Wooldridge",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_ai_skills"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1385",
    "title": "Logo Design Process Breakdown",
    "description": "8,326 likes, 158 comments - allanpeters on September 25, 2025: \"Here’s my logo design process for @epilogg . Save it for later. If you’d like more detail, check out my book Logos That Last. It’s available at most book stores in the world including Amazon, Barn",
    "originalUrl": "https://www.instagram.com/reel/DPCn1BAEokn/",
    "canonicalUrl": "https://instagram.com/reel/DPCn1BAEokn",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/554238888_18534677875061506_6352863170207246877_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=uVmRMvvJE88Q7kNvwFs11jD&_nc_oc=Adp0WR6k_iS_MhXyiSTfTER9hIFqkkxPwimN57EEKuYc-GhQxZv-CfWog9NNPuwIyf-pSj2_lwnClOI-_1mEw1yv&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=GYrxZiBGc_AttADkjDmyng&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVljHdDi9YGl6TqcZnUWS8_u5Of5qrbzJYMPCm9fRJ4fA&oe=6B108E00",
    "creator": "Allan Peters (@allanpeters)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_logo_design",
      "tag_rohit_branding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1416",
    "title": "3 DNS & Setup Steps After Buying a Domain",
    "description": "1,173 likes, 874 comments - suket.builds on November 6, 2026: \"Comment DOMAIN and I'll DM you the step-by-step guide, with every record to add. Just bought a domain? Do these 3 things first: 1. Keep your marketing site on the main domain and put your product o",
    "originalUrl": "https://www.instagram.com/reel/DfZoRMXAXZj/",
    "canonicalUrl": "https://instagram.com/reel/DfZoRMXAXZj",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/888458171_17998340423877063_4484537358498014235_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=u97AiDouEvYQ7kNvwGJKEkA&_nc_oc=AdosweC4R0Ti6YW0NyRta94kT9gvn9kPipe3fYQQhrh8s7i5pLTHaYzLqATGIXJsxz3_VOFo7Fi8xqhYmuFRUulP&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=g2GUuAdZrzJoN6itgg2a1g&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXrgFMa3oP9LZzGQfESwZtldUDC0luUGhrPdGvAGvvulw&oe=6B10ABDD",
    "creator": "Suket (@suket.builds)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_domains",
      "tag_rohit_dns",
      "tag_rohit_web_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1431",
    "title": "Wortschatz Studio · Deutsch lernen",
    "description": null,
    "originalUrl": "https://anantha973.github.io/german-flashcards/",
    "canonicalUrl": "https://anantha973.github.io/german-flashcards",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "anantha973.github.io",
    "durationOrReadTime": "2 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_flashcards",
      "tag_rohit_web_creation",
      "tag_rohit_ui_design"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1437",
    "title": "Turn Viral Clips Into Mini Web Games",
    "description": "76K likes, 144 comments - mister.rawwww on November 9, 2026: \"Turn viral clips into games 🎮 Ep.7 #meme #art #graphicdesign #illustration #gamedesign\".",
    "originalUrl": "https://www.instagram.com/reel/Dfh-u2yAmSk/",
    "canonicalUrl": "https://instagram.com/reel/Dfh-u2yAmSk",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/896201114_17998554474051518_6408702870410630755_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=xUHH1cRi2X4Q7kNvwHmCoBR&_nc_oc=AdoUK3uucJYTZ7dFIL2Akk4Rr9KV8V4J3WKSJGHoAvAH3yj6cDq2eerZFEd1BwrA5cdOLrSS881zgi2kWaomxFYA&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=NZYm72gSrLAZcJhhFq_ypQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXefU6CR9VPzcIoZXewjYiZETYzRzVsXgwWWRQ0h43rgg&oe=6B10B0F5",
    "creator": "Mr.Rawwww (@mister.rawwww)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_game_design",
      "tag_rohit_illustration",
      "tag_rohit_creative_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1440",
    "title": "How I Design Premium-Feeling Apps (Part 9/12)",
    "description": "948 likes, 39 comments - chris.raroque on November 10, 2026: \"PART 9/12 ✶ How I design PREMIUM feeling apps... Some people probably won’t like this, but a huge part of my design process this year has been making an INSANE number of variations with AI 😅 Someti",
    "originalUrl": "https://www.instagram.com/reel/Dfk6CK7ip5J/",
    "canonicalUrl": "https://instagram.com/reel/Dfk6CK7ip5J",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/902586177_2024494514900864_9088595659203718297_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Y1wQZqVTDpsQ7kNvwETGvms&_nc_oc=AdqKM2yGy76mJlPF0h1hMTh5iR-1NgvKvKLezZyiTS4Y_VUoge_qtO8jTbCcQCV9jBOFEdMC9qVZkIG7QeLS-6bP&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=nhPlqp9XG1D1W1Hdma5QiQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQwAAAA&oh=00_AQX1Yh7kUdki3bfABHSRYHvJe_FyDcItpMWRt1w6n_5WRw&oe=6B10839E",
    "creator": "Chris Raroque (@chris.raroque)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_app_design",
      "tag_rohit_ui_ux",
      "tag_rohit_craft"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1441",
    "title": "Launching an App: Feedback Boards",
    "description": "131 likes, 9 comments - ceciliakimdesign on November 9, 2026: \"launching my first app ✶ part 2: feedback boards This is part 2 of launching Nessie in 10 days, and today I set up a feedback board so I can stop guessing what to build next! In my last series I li",
    "originalUrl": "https://www.instagram.com/reel/DfiCTxSypyb/",
    "canonicalUrl": "https://instagram.com/reel/DfiCTxSypyb",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/893498615_2616411322118160_4283428086137446638_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=4ebqHfZ4_88Q7kNvwE4kSmy&_nc_oc=AdpwZhLsrsLTj1jFlnGU43moog1x_CGCa8zJ-DAlXcHiXfTh2ZYmutWzQa7vB6LoS1kWPrWs-8hBIOx09Aw8CuLG&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=vh6G4HLSTaizGE4AWq2TbQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQwAAAA&oh=00_AQWnRjT-5BZAlT_jhpODJP0TfNWqkw2F2dDeC5gBMq1-lg&oe=6B10AE46",
    "creator": "Cecilia Kim (@ceciliakimdesign)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_app_design",
      "tag_rohit_product",
      "tag_rohit_ux"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1445",
    "title": "AI Use Cases in a Design Studio",
    "description": "572 likes, 78 comments - shovel.studio on November 10, 2026: \"AI use cases in my design studio I have AI fatigue, I know how it looks, but people keep asking what use cases are, and I keep discovering some very useful workflows. It’s pretty obvious it’s not go",
    "originalUrl": "https://www.instagram.com/p/Dfk_xxpFcfk/?img_index=3",
    "canonicalUrl": "https://instagram.com/p/Dfk_xxpFcfk",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/902591739_18201828709390114_4003875368386274867_n.jpg?stp=c654.0.1964.1963a_dst-jpg_e35_s640x640_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=ZPYoX-At-94Q7kNvwGwRP4P&_nc_oc=AdrAz0EtPMNTfvsyUeh_J8n6k7hgVK4CLjs2ZgNM8ynLb4aNvVWED44DU15rAJbKcfXQRJ9QJ260W_J9I6pMsOG_&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Ve06fpoOMj5mOhnP2F-HdQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQIAAAA&oh=00_AQU9oKublfaLhfl1pIz2fNhZfCl1vCKzSvjRrGybJJgQAQ&oe=6B1080E3",
    "creator": "Blaze Smith (@shovel.studio)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_design_studio",
      "tag_rohit_ai_workflow"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1446",
    "title": "Building Mobile Apps with AI (Day 4)",
    "description": "546 likes, 431 comments - nels_ysng on November 6, 2026: \"Follow for Day 5! Comment “App” if you want my guides on how to build mobile apps with AI. This is Day 4 of building my dream wealth building app, Tiles. These are the essential tools and skills I’m usi",
    "originalUrl": "https://www.instagram.com/reel/DfagCXFuqNI/",
    "canonicalUrl": "https://instagram.com/reel/DfagCXFuqNI",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/883414129_1648421470156160_5955562630763636025_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=8B5xzLG0xO0Q7kNvwFICIlN&_nc_oc=Adp2rWCFb7g_847wokAO624EXQFXN-GLockYLVyKsIZFpYXOPajkHPqlggcg8t9mc_Vxuo1dBUGtzsaw9cKNNW_m&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=vUR7OrM5mBKHL4za8qc9lw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWoRNfhfL42q9XQ0lpyWQ82MYj6qX0u4mxpfh8MjqRn7g&oe=6B107F7E",
    "creator": "Nelson (@nels_ysng)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_mobile_dev",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1448",
    "title": "Kimi enables local AI model runs with impressive engineering feats and adoption #AI #MachineLearning",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/jM6UGKz87Bw",
    "canonicalUrl": "https://youtube.com/shorts/jM6UGKz87Bw",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/jM6UGKz87Bw/hqdefault.jpg",
    "creator": "Kathryn Petrillo",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_local_ai",
      "tag_rohit_llm"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1488",
    "title": "Single-Prompt Full Website Build",
    "description": "678 likes, 12 comments - vladojoinee on November 11, 2026: \"Claude Code built a fully functional website from a single prompt. This demonstrates the growing capabilities of AI to streamline web development through natural language instructions. #AI #WebDevelop",
    "originalUrl": "https://www.instagram.com/reel/DfnnPhTSct9/",
    "canonicalUrl": "https://instagram.com/reel/DfnnPhTSct9",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/901113444_18079025867572300_3826990151497804994_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Lwllqa4XzOYQ7kNvwF2I-51&_nc_oc=AdrFbXHTM8MTtAFWECq6OWvTmrHTHz8Yf8i9O4Z-NSBUFuBg_Cxy_9hmCGpsMnx_JlxKTlHtZOPOvuKg0xuSru-5&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=X-hLuzmAne7eRHuNRfIITA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVw__HW7_7LEesNu3FlKGn73LhxGXpPPWZIlw4N85BI9w&oe=6B10ABAA",
    "creator": "Vlad Dupliakin (@vladojoinee)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_web_creation",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1489",
    "title": "Benji SaaS Design & Repo Showcase",
    "description": "578 likes, 353 comments - sohail_systems on November 12, 2026: \"Comment Benji For Repo and Link\".",
    "originalUrl": "https://www.instagram.com/reel/Dfo9tTSsZiR/",
    "canonicalUrl": "https://instagram.com/reel/Dfo9tTSsZiR",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/902825587_1138636471883792_4163231039629727568_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=BvyGVN6nvRQQ7kNvwFthc5D&_nc_oc=Adqbw0QO1rPmI_kmKiBYFMYSi0EbKd5OPWbg5zN0YKTwHkTLacai8M2itA61BdZtOKEWwqu_jSJSBWO8dyaykJaw&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Xb-KgFXLhhaelG1rQ94bOg&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXTNrUlBISo4pLAPx_lGTAxFUCS_awSnrm9hYQnsYSttw&oe=6B107A07",
    "creator": "Sohail (@sohail_systems)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_saas",
      "tag_rohit_github",
      "tag_rohit_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1490",
    "title": "Motion & Design Law Definitions",
    "description": "13K likes, 9,204 comments - charles.unemployed on November 12, 2026: \"Sorry the text contrast is bad 😭 btw some design law definitions: - Squash & stretch: things squish on impact and stretch in motion, which gives them weight - Anticipation wind-up: a small ",
    "originalUrl": "https://www.instagram.com/reel/DfphRvFBx54/",
    "canonicalUrl": "https://instagram.com/reel/DfphRvFBx54",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/901452523_17923738218445919_488464090402059922_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=mJ910DrbtpUQ7kNvwF6nA3L&_nc_oc=AdqrqK7BvNnSN4cPmH4-s82kDf-zsEK8sXp2XiMwNG106K-CrQh_V26NGL_Dz0Heqa84drvcuU3_43W98-4w2fdR&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Mimrdyns4N3vExHQtj5Qpg&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQUINs8RtWhSbrYPQCA1i4V30_lthNOcNFHfDekInwHPmw&oe=6B1081C5",
    "creator": "Charles Liu (@charles.unemployed)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_animation",
      "tag_rohit_motion_design",
      "tag_rohit_ui_ux"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1491",
    "title": "Design Systems & Atomic Design Evolution",
    "description": "1,214 likes, 37 comments - itsdesignertom on November 12, 2026: \"2013: “Atomic design 🤯” 2016: “Design Systems Engineer” 2020: “No one reads this thing 😔” Now: I build them, but even I’m not reading them anymore. For software AND for video.\".",
    "originalUrl": "https://www.instagram.com/reel/DfpVfJetdd4/",
    "canonicalUrl": "https://instagram.com/reel/DfpVfJetdd4",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/901219273_18651910042009986_4192319149081156115_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=L1XL737JJoQQ7kNvwGQ0Bhk&_nc_oc=Adp6xbY5-5jnSfgaWZ3tn-MkCDl8loK3b5CzAynFBZwvMjUGbeM7XQbkJbN3BrU98ewMwhrNpoQTM4YX3G-D48oE&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=RtJ-NZ4YDnwyLRwT2-XDLw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQXeralzDN9KlsMVQH3IyEoa5JUw27ptkr6C3OGokhE_8w&oe=6B10AF7A",
    "creator": "Tommy Geoco (@itsdesignertom)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_atomic_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1492",
    "title": "Practical UI Techniques (Reward Early, Punish Late)",
    "description": "1,453 likes, 1,034 comments - charles.unemployed on November 11, 2026: \"A few more design techniques I use: - Reward early, punish late: progress shows up the second you type, but errors wait until you’re actually done, so it stops yelling at you - Inline vali",
    "originalUrl": "https://www.instagram.com/reel/Dfm33XyhRN3/",
    "canonicalUrl": "https://instagram.com/reel/Dfm33XyhRN3",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/901258927_17923577232445919_3688347085382850961_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=7tczVNPuCOMQ7kNvwFahwFp&_nc_oc=AdpdGTYvIgH4fkpbfdFqq02nJuLN-S4sW6AuRzJBCOdpKFldb8MU4ZEn5VZIAJp1kzv6nVlBpJpETRlc5WsIqb5r&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=jILHDmsqusKkw4CnJHfmyA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQU4FBLVaoOJTaRKq2tGg1yD5xgkH7gF2IGg1aKXmMAVmA&oe=6B10B0C9",
    "creator": "Charles Liu (@charles.unemployed)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_interaction_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1516",
    "title": "Copy Any Web Animation with Claude",
    "description": "964 likes, 673 comments - inspiri.flow on November 8, 2026: \"Follow and comment \"CLONE\" and I'll DM you the tool for free. Claude can now copy any animation it sees. reanimate is a free, open-source Claude Code skill that copies an animation frame by frame, th",
    "originalUrl": "https://www.instagram.com/reel/Dfpb2hWg2oQ/",
    "canonicalUrl": "https://instagram.com/reel/Dfpb2hWg2oQ",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/921864516_18644707690052559_2607074539199420301_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=cFrURfv9gaMQ7kNvwGBcYRd&_nc_oc=Adpo5gnFStEpMfqJWqD0JY8ahop5n-eNMkQLNIGVgsXzAnlgzMiA1v-DpNNJYIVXabi7PxsRnN9ax7ywc7PmoAnT&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Romzv5TwLFNpMPAZ7s8PTA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQwAAAA&oh=00_AQUKPmv6gHbnrJ--lU5x-GffRA_zjsb4XpOTT4OxSPz9Tg&oe=6B109C01",
    "creator": "Inspiriflow (@inspiri.flow)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_animation",
      "tag_rohit_web_dev",
      "tag_rohit_ai_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1517",
    "title": "Fixing Generic AI Dashboard Layouts",
    "description": "20K likes, 306 comments - buildwithomar on November 12, 2026: \"AI dashboards can all look the same. Dark purple gradients, glowing stat cards, a \"Welcome back\" banner nobody asked for. So I handed this slop dashboard to Fable 5.2 and fixed it one prompt at a t",
    "originalUrl": "https://www.instagram.com/reel/DfqWmHCmU9p/",
    "canonicalUrl": "https://instagram.com/reel/DfqWmHCmU9p",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/901376906_1646717786922098_5853557475580043613_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=fQmqI7UVvAUQ7kNvwGdTH7j&_nc_oc=Adp-lIHQ6PSqwWa7ABNvKnDhk6LpCFzN6NOs_t819QdIrrRx30pOesPdpIw6jQZb-eNZ4hFl7TRiiuUrGcLg_I0U&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=1jUneklgo1lz6iStAuwhiQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQU_zKb73f865sBpe3UU4TgUQM2h2d7lcT_dFwfnGOvgww&oe=6B10840A",
    "creator": "Omar Farook (@buildwithomar)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_dashboard",
      "tag_rohit_ui_ux",
      "tag_rohit_design_taste"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1519",
    "title": "Native App Design Rules & Thumb Test",
    "description": "769 likes, 492 comments - app.launchpad on November 13, 2026: \"Comment \"NATIVE\" to get the native app doc: every test, the rules to give Claude and the thumb test 📩 Claude built your mobile app like a website, and one swipe proves it. Wrapped websites can get",
    "originalUrl": "https://www.instagram.com/reel/DfsAokiKK7Y/",
    "canonicalUrl": "https://instagram.com/reel/DfsAokiKK7Y",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/903350011_2576404442847598_6248814923513478017_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=83qR6ab3cjQQ7kNvwFRrufE&_nc_oc=AdrDHjLhdaFYoVWGJE1lLznqrKwyH5ORTn3Ci-_VXIuzfoU2jBiaIHIHl1KHoUiqy_FJrVbHMRmZAwJAoSkV3ZST&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=-ZtLXHM_24Emhic3QCaevA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWNH7SgWVbSnPE61-JbQMHWRIaGJjwDLKQzfuGpqxhoUA&oe=6B1088DD",
    "creator": "Adi (@app.launchpad)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_mobile_ui",
      "tag_rohit_ux_rules"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1520",
    "title": "Creating design systems for gen Ai",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/LJisOufXrHk",
    "canonicalUrl": "https://youtube.com/shorts/LJisOufXrHk",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/LJisOufXrHk/hqdefault.jpg",
    "creator": "Tommy Geoco",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_ai_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1523",
    "title": "DoseTrack",
    "description": null,
    "originalUrl": "https://medtracker-zeta.vercel.app/",
    "canonicalUrl": "https://medtracker-zeta.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "medtracker-zeta.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_web_creation",
      "tag_rohit_health_app",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1531",
    "title": "Free DESIGN.md Files for Real Brands | shadcn.io",
    "description": "Free DESIGN.md files for real-world brands — colors, typography, and components for React, Next.js, and AI tools.",
    "originalUrl": "https://www.shadcn.io/design",
    "canonicalUrl": "https://shadcn.io/design",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://www.shadcn.io/design/opengraph-image-198z6x?3b50ddffca3b5a9f",
    "creator": "shadcn.io",
    "durationOrReadTime": "13 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_design_system",
      "tag_rohit_shadcn",
      "tag_rohit_brand_tokens"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1536",
    "title": "CARBON — Bhopal Civic Environmental Intelligence Platform",
    "description": "CARBON — Civic Environmental Intelligence and Combustion Risk Early-Warning Platform for Bhopal, Madhya Pradesh, India.",
    "originalUrl": "https://carbon-civic-intelligence.vercel.app/",
    "canonicalUrl": "https://carbon-civic-intelligence.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "carbon-civic-intelligence.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_civic_tech",
      "tag_rohit_dashboard",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1542",
    "title": "AI Can Reverse-Engineer Websites, Apps & Games",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/YUKqbe4EGkE",
    "canonicalUrl": "https://youtube.com/shorts/YUKqbe4EGkE",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/YUKqbe4EGkE/hqdefault.jpg",
    "creator": "Hareesh Katta",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_reverse_engineering",
      "tag_rohit_web_dev",
      "tag_rohit_ai_tools"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1543",
    "title": "5 UI Libraries That Make Claude Apps Look EXPENSIVE!",
    "description": null,
    "originalUrl": "https://youtu.be/K8Fwli2qd9A",
    "canonicalUrl": "https://youtube.com/watch?v=K8Fwli2qd9A",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/K8Fwli2qd9A/hqdefault.jpg",
    "creator": "Brendan Jowett",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_ai_design",
      "tag_rohit_frontend"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1544",
    "title": "Ultimate AI UI/UX Design Course (Claude Opus 5.5)",
    "description": null,
    "originalUrl": "https://youtu.be/FKDR5oLETzc",
    "canonicalUrl": "https://youtube.com/watch?v=FKDR5oLETzc",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/FKDR5oLETzc/hqdefault.jpg",
    "creator": "Brendan Jowett",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_design_course",
      "tag_rohit_ai_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1545",
    "title": "UI Libraries for Claude Code (Ban the AI Look)",
    "description": null,
    "originalUrl": "https://youtu.be/zsCGS-Yzjnw",
    "canonicalUrl": "https://youtube.com/watch?v=zsCGS-Yzjnw",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/zsCGS-Yzjnw/hqdefault.jpg",
    "creator": "Griffin Wooldridge",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_ai_design",
      "tag_rohit_frontend"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1547",
    "title": "This Free GitHub Repo Finds Your App's Security Holes",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/pm0LHz8kMgM",
    "canonicalUrl": "https://youtube.com/shorts/pm0LHz8kMgM",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/pm0LHz8kMgM/hqdefault.jpg",
    "creator": "Jack Roberts",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_security",
      "tag_rohit_github",
      "tag_rohit_web_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1548",
    "title": "I Asked Claude to Find Me Businesses That Already Make Money",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/f5NTXhJ90u0",
    "canonicalUrl": "https://youtube.com/shorts/f5NTXhJ90u0",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/f5NTXhJ90u0/hqdefault.jpg",
    "creator": "Jack Roberts",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_saas",
      "tag_rohit_indie_hacking",
      "tag_rohit_ai_tools"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1558",
    "title": "Reverse-Engineering Brand Identity & Web Style",
    "description": "461 likes, 975 comments - sourcetms on November 15, 2026: \"I reverse engineered Granola's entire brand identity and rebuilt it in my own style for distribute software. It took me about 2 hours. The full breakdown is on my site: what makes their brand good, how",
    "originalUrl": "https://www.instagram.com/reel/Dfwlr5jHFEm/",
    "canonicalUrl": "https://instagram.com/reel/Dfwlr5jHFEm",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/903426838_1142139188809859_5739336404844141970_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=vLCHEZk0LFkQ7kNvwF523MF&_nc_oc=AdqM1zF5r7na23oGqfKF26n47bRCZeaHZijScI7BgjI1KJEl4I2vUeeri3anMnhcFtkcw9-BFUol0DAuQLzJzqL0&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=0LfxfetNWZxAQ1HW0P9bVA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVnw-zr3WJ8Xmo8TY0Yu-Vs4WdfhVBNniRL6zsIfn-dkg&oe=6B10AFA7",
    "creator": "Thomas (@sourcetms)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_branding",
      "tag_rohit_reverse_engineering",
      "tag_rohit_web_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1568",
    "title": "GitHub - morluto/rea: Reverse engineer anything with agents, from app behavior down to native binaries.",
    "description": "Reverse engineer anything with agents, from app behavior down to native binaries. - morluto/rea",
    "originalUrl": "https://github.com/morluto/rea",
    "canonicalUrl": "https://github.com/morluto/rea",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://repository-images.githubusercontent.com/1209966933/1a3fef9a-be4b-41f4-8830-a94c0e8288cc",
    "creator": "GitHub",
    "durationOrReadTime": "9 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_github",
      "tag_rohit_reverse_engineering",
      "tag_rohit_ai_agents"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1569",
    "title": "Give Claude a Senior Designer’s Taste (3 FREE Skills)",
    "description": null,
    "originalUrl": "https://youtu.be/Bhc3CL-cQm0",
    "canonicalUrl": "https://youtube.com/watch?v=Bhc3CL-cQm0",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/Bhc3CL-cQm0/hqdefault.jpg",
    "creator": "UI Collective",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_design_taste",
      "tag_rohit_ai_skills"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1571",
    "title": "Animations Built with Apple Design Guidelines",
    "description": "3,203 likes, 7,299 comments - jesserurka on October 11, 2026: \"These animations were made with Apple design skills. Apple wrote down how it designs: 123 pages of guidelines, plus the talks its designers give at WWDC. Two people turned that into Claude skills. ",
    "originalUrl": "https://www.instagram.com/reel/DeW9hxyAMHi/",
    "canonicalUrl": "https://instagram.com/reel/DeW9hxyAMHi",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/846965019_18646146685055811_4452529223130627647_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=wwpktFe2hJwQ7kNvwF76qX7&_nc_oc=Adpqz1ygymF8j984Jh9OLlo__kJHfRtNkBQvG8qtXEr7osfhgwqTknFcrr59CbFWrlDiYHrGylN2UJOoLQuspBO3&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=FrTSocgZiqIb2OY1997i_w&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQW7aoHCZPHGUGTQ7wM92E1GjceOmuOcBEGusDVJBSI4IQ&oe=6B108CDD",
    "creator": "Jesse Rurka (@jesserurka)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_apple_hig",
      "tag_rohit_animation",
      "tag_rohit_design_system"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1573",
    "title": "5 Websites Every Vibe Coder Should Know (Motion Primitives)",
    "description": "2,880 likes, 109 comments - bendoescareer on November 16, 2026: \"Five websites every vibe coder should know: 1. Motion Primitives: animated components you can copy straight into your site. 2. Watermelon UI: free clean landing page layouts. 3. Coconut UI: ready",
    "originalUrl": "https://www.instagram.com/reel/Df0mrzht2q1/",
    "canonicalUrl": "https://instagram.com/reel/Df0mrzht2q1",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/915920177_18114491504201129_8531109509875528202_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=pq_OPmc9bnsQ7kNvwG-gSR_&_nc_oc=AdoRJ4M4khEFOEDOtlCZ_26iKvHKx_aY1CDRDReS5XJhgZzrzuSjrzwaZuZYUqyWbJITPhhD8MOST8vvPXEk9VS_&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=_wP0wj7GE8I8k9_1MjJQnw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQXMjFfwWi_wmSLY84o3I1TukvNYBp8w0saXpc7ozi4JNw&oe=6B107F34",
    "creator": "@bendoescareer",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_animation",
      "tag_rohit_web_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1574",
    "title": "Apple Continuity / Multi-Screen App Alternative",
    "description": "23K likes, 245 comments - dipen.ai on November 15, 2026: \"Trending : You don’t need to Buy Apple Duo for this App! 🤩 #AppleDuo #Iphone #App #exploremore #fypppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp\".",
    "originalUrl": "https://www.instagram.com/reel/Dfyfi5EPujB/",
    "canonicalUrl": "https://instagram.com/reel/Dfyfi5EPujB",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/907134056_18647316094024104_8127867025511419657_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=XDCBSE4rdWsQ7kNvwH4TTC2&_nc_oc=Adpqy5JIsFZDdQ27XF0aZbt-UDbP32y53w6TnGH97SFF25e4B3W73eOLEb5cRpPS5vNKvpsrUHNsB1_Q5JGsgu8W&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=HF97SK9Sy0Cr1IKfailXmw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQUX7-tN8nDhZ_Mbwm5ZZhf6wfilFWl81fdLEXj-ZOVC1w&oe=6B1098BB",
    "creator": "Dipen Valani (@dipen.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ios",
      "tag_rohit_app_tools"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1575",
    "title": "Introducing HeroUI v3",
    "description": "A ground-up rewrite for React and React Native. 75+ web components, 37 native components, Tailwind CSS v4, React Aria, compound architecture, and built for AI-assisted development.",
    "originalUrl": "https://heroui.com/en/docs/react/releases/v3-0-0",
    "canonicalUrl": "https://heroui.com/en/docs/react/releases/v3-0-0",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://heroui.com/og/react/releases/v3-0-0/image.png",
    "creator": "HeroUI",
    "durationOrReadTime": "20 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_react",
      "tag_rohit_tailwind"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1577",
    "title": "Achsoo — German Vocabulary & Grammar SRS",
    "description": "Responsive German Vocabulary & Grammar Flashcards web application with Spaced Repetition (SRS), native de-DE audio pronunciation, and grammatical breakdowns across A1–B1 levels.",
    "originalUrl": "https://achsoo-flashcards-app-nu.vercel.app/",
    "canonicalUrl": "https://achsoo-flashcards-app-nu.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "achsoo-flashcards-app-nu.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_flashcards",
      "tag_rohit_srs",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1584",
    "title": "UI/UX Quiz: Same Screen, Way Less Noise",
    "description": "1,186 likes, 8 comments - uxy.app on November 16, 2026: \"Same screen, way less noise 👀 Nothing on this screen is broken, but it still feels busy. First, the grey background: on grey, every block needs a card and a shadow to stand out. On white, space does tha",
    "originalUrl": "https://www.instagram.com/reel/Df0Zsofo1B5/",
    "canonicalUrl": "https://instagram.com/reel/Df0Zsofo1B5",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/902954589_1462499569185055_4447272258876930015_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=KEAg6hnRsDsQ7kNvwHhvSvS&_nc_oc=AdqQUgddNUq9AgRYwpDOG2lVy3V9FG8PWUTJYvvMESRNGNd4GI5FTFH0G9s5sBxVmeYouC74AZSW0oxX9O1IuNo0&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=jSfFkOJNQJe4tQbyVqw-2w&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXYwR4BxY1TPMk0ZO3lSMsId8gZo3veT0yEyyO_KtPneQ&oe=6B109B36",
    "creator": "Uxy (@uxy.app)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_visual_hierarchy"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1585",
    "title": "20 UI Polish Details for AI-Built Apps",
    "description": "797 likes, 13 comments - caleb_henry01 on November 2, 2026: \"Paste this into the chat where Claude built your app: \"Check this app for these 20 details. Add any that are missing and tell me what you changed. 1. Skeleton loaders instead of spinners 2. Optimisti",
    "originalUrl": "https://www.instagram.com/reel/DfQczY4FE9Z/",
    "canonicalUrl": "https://instagram.com/reel/DfQczY4FE9Z",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/887849567_18641702329007853_8160889117021392952_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=wBzC7YIqel8Q7kNvwESFVco&_nc_oc=AdqABzOdOmc4re2951U2ngErgWL3IYSboMCtAqsVRCsac4qiurzLxz4ZbHJBMJf6scLJN927vMO6Jy6S4pYLWEey&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=19lxP08IZEsOWVIAeLLlzw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQWWORnffjOes4VUgpA29nd4438Zrq9QU0Tp0fkFdiEAUg&oe=6B10A55E",
    "creator": "Caleb Henry (@caleb_henry01)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_ux",
      "tag_rohit_polish",
      "tag_rohit_checklist"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1586",
    "title": "Process Behind Building Handset with Google Flow",
    "description": "uthinhpham on November 18, 2026: \"ep. 2: the process behind building Handset with @googleflow 💛. Hope you have fun messing around with the tool or making your own 👀. the link is in my bio to try it out! #GooglePartner Features may vary by Google AI subscript",
    "originalUrl": "https://www.instagram.com/reel/Df5qctxJK8M/",
    "canonicalUrl": "https://instagram.com/reel/Df5qctxJK8M",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/915188618_1324200523137899_256489439943940994_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=reL9c9vqj9UQ7kNvwGI_0UA&_nc_oc=AdqJxYkF_QkK610ABCvJ_FvvQTGSSskACJ9YpTzN-wqkGZOA2S4K_dcGoRhCk7Hoycb1ahk_F5VeQVBGhwCnaz7z&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=Gk2zeGFMWK1WneJ0BwroYQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQwAAAA&oh=00_AQUbgwHzuT3oHH84jSV-5wJXww8LIQ173LYzbCod6zCJzQ&oe=6B109F09",
    "creator": "Uthinh Pham (@uthinhpham)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_app_building",
      "tag_rohit_google_flow"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1612",
    "title": "Tantrik vs Daanav: Demon Slayer",
    "description": "A first-person webcam hand-gesture combat game inspired by Indian dark fantasy folklore. Cast two-handed Tantrik mudras in real time to banish the Daanav.",
    "originalUrl": "https://demon-slayer-game-gamma.vercel.app/",
    "canonicalUrl": "https://demon-slayer-game-gamma.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "demon-slayer-game-gamma.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_web_game",
      "tag_rohit_webcam_ai",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1619",
    "title": "Cross-Platform Web & Mobile UI Library",
    "description": "3,119 likes, 59 comments - archieauburn on November 19, 2026: \"What’s cool is that it can easily be used for both web (through npm) and mobile (through zip or the GitHub release). It gives you all the instruments you can possibly need in an app, with a huge fi",
    "originalUrl": "https://www.instagram.com/reel/Df8THu_x3YJ/",
    "canonicalUrl": "https://instagram.com/reel/Df8THu_x3YJ",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/907182999_18138207772729103_3405049208328525201_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=ARka7wSKEX4Q7kNvwEYjJSJ&_nc_oc=AdpRKqKizZRMGprikIUk04I-TVECg7P3-we6E-2OMU5n4fYbHQyLqbSzCqCb6U2jmSJ_bwCw162EAKOp2Yg2IRPW&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=S2SsLOE8jdjD403ElybtpA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQUwbNztaijZOGiupqK1ckMSbh-sKndpno5qgOD6xMca1A&oe=6B108317",
    "creator": "Archie Auburn (@archieauburn)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_npm",
      "tag_rohit_mobile_ui"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1626",
    "title": "5 GitHub Libraries for Vibe Coding (Spark 3D)",
    "description": "1,380 likes, 267 comments - charles.unemployed on November 19, 2026: \"5 GitHub Libraries for Vibecoding: * Spark: renders real 3D scans in your browser and can dissolve them into dust. Use it for a hero scene that reveals itself as you scroll. * Canvas UI: sha",
    "originalUrl": "https://www.instagram.com/reel/Df7mTtgxcId/",
    "canonicalUrl": "https://instagram.com/reel/Df7mTtgxcId",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/907484507_17924723748445919_6525039118594140115_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=QrNsIR57qTgQ7kNvwGLTmDw&_nc_oc=AdqUzpRnYEQAcxRmdavvv31g55kuNcahYsAeE07atCvUp_ocVje2TlEsgvkSGeNqpKOsQ1iAB-IuHrD6H-1HFvGm&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=luS-6R73VkOvbJMoTs9mgQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQX3llR9asFJ4b0x9RM3lH-Lji-BkrlZjqsyr7MpHVep_A&oe=6B109F00",
    "creator": "Charles Liu (@charles.unemployed)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_github",
      "tag_rohit_3d",
      "tag_rohit_web_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1632",
    "title": "Shazam Personalised Clone",
    "description": "Adding ux patterns and fows according to my tates and requirements",
    "originalUrl": "https://personalised-shazam-clone.vercel.app/",
    "canonicalUrl": "https://personalised-shazam-clone.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "personalised-shazam-clone.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_ux_patterns",
      "tag_rohit_web_creation",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1638",
    "title": "Testing Local Web Apps on Mobile Devices",
    "description": "105 likes, 68 comments - jackroberts___ on November 20, 2026: \"Comment \"PHONE\" and I'll send you the link. Your app works on your laptop. Your users are on their phones. That gap is where bugs hide. Phone Use lets Claude Code use your real iPhone. It mirrors t",
    "originalUrl": "https://www.instagram.com/reel/Df97lzfCkVK/",
    "canonicalUrl": "https://instagram.com/reel/Df97lzfCkVK",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/914395050_1759921555104509_2122841186432530283_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=s9fIuqxWuJ4Q7kNvwERraDK&_nc_oc=AdqAKb0jgLQY5HgEwWCHK4mZWJdSyoendEyN46Hy8AIFPfW1SUjI4yLhkBncJXC5yZ6KfrSOgwS2MlQq_IE6rvuE&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=GGdq0QlUJ_rz0c5DSw-Ofw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQ4AAAA&oh=00_AQUaxs0UX1tTljEkDLd8tuvVQnx6cPNmva3Tt0jvsyqWRQ&oe=6B10989C",
    "creator": "Jack Roberts (@jackroberts___)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_mobile_testing",
      "tag_rohit_web_dev"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1639",
    "title": "Glisse: Apple Liquid Glass Rebuilt for the Web",
    "description": "7,121 likes, 2,582 comments - louis_rlee on November 3, 2026: \"This isn’t iOS. It’s a website. Glisse rebuilds Apple’s Liquid Glass for the web: → Drag the wallpaper and the glass bends the light behind it → Hold a slider or a switch and it lifts into a lens →",
    "originalUrl": "https://www.instagram.com/reel/DfS2zN8oPg-/",
    "canonicalUrl": "https://instagram.com/reel/DfS2zN8oPg-",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/887062147_17978350656145399_6231357398103299459_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=ZV3ZWF_UTN8Q7kNvwEP4We2&_nc_oc=AdoaT-dqFue2wXPoFLY6pLLBxEhEtPByLgo5oFtnxcZiJxguW2k8u2fXFGmJwh8AtkLpxTu0eEz3FTOfXh7-85xK&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=ynIRBxLpDU4VYeURidRNAw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXwCC-Dw76u8SCsPtUqgKB07hDttChETtqch-KWmtPoQw&oe=6B10A280",
    "creator": "Louis Raillé (@louis_rlee)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_liquid_glass",
      "tag_rohit_css",
      "tag_rohit_web_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1640",
    "title": "Andrej Karpathy Skills Repo",
    "description": "337 likes, 101 comments - buildwithai.club on November 10, 2026: \"This GitHub repo has 220,000+ stars, and it’s just one instruction file 🤯 It’s called Andrej Karpathy Skills. It’s built from Karpathy’s notes on where AI coding agents keep going wrong, and it",
    "originalUrl": "https://www.instagram.com/reel/Dfj8FeEK7hj/",
    "canonicalUrl": "https://instagram.com/reel/Dfj8FeEK7hj",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/893241338_18113680451198520_1588883769800806746_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=clro8jygeXAQ7kNvwHT8JCM&_nc_oc=AdoAqsH1cfhhZBouhdzdPUWJe18enEcFz0TCQHVGTrOI1egL4G16TKanZa8ZXLcotNrlP9JWShg83zeNgRhOXGZv&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=uZBoYh1u4rwz3kY0uCkmkA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVaxvhdxsBxnT0gyF7qSWfX_9SDNufF7v5zqcH8kPgt0g&oe=6B10974D",
    "creator": "Build With AI (@buildwithai.club)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_github",
      "tag_rohit_ai_coding",
      "tag_rohit_karpathy"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1641",
    "title": "5 Free Claude Skills to Start With",
    "description": "819 likes, 2,037 comments - artofthepossible.ai on November 10, 2026: \"Everybody's telling you to install Claude skills. These are the 5 I'd start with, and all of them are free. 1. Matt Pocock's engineering skills: a proper engineering process for anything yo",
    "originalUrl": "https://www.instagram.com/reel/Dfl5cRYgUOM/",
    "canonicalUrl": "https://instagram.com/reel/Dfl5cRYgUOM",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/902062177_18134160067855444_1082556947343975311_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=EcWJRTyQvpsQ7kNvwGOrERo&_nc_oc=AdpuxxYq_woH7U367846goQgooOY69OTWk5hkz8SpHU7rZaUpA3rnnzFtuQjHLo8LKc4ne7xaf0ttkjgxeRZm5KJ&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=W-N3w3J3YJr5tGZBG896CQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQwAAAA&oh=00_AQWXdoMIA_2YVRy4LGb2eOAb0wxbnPK81r5cJio-T9fKeg&oe=6B108642",
    "creator": "Richard Eve (@artofthepossible.ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_skills",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1642",
    "title": "7 UI Libraries to Make Websites Look Professional",
    "description": "163 likes, 36 comments - griffinwooldridge1 on November 20, 2026: \"Comment \"LIBRARIES\" and I'll send you all 7 links 👇 Before you ask Claude to make your website look more professional again, give it better components to work with. Bencho, Transitions.dev, Bo",
    "originalUrl": "https://www.instagram.com/reel/Df-iA28lvPl/",
    "canonicalUrl": "https://instagram.com/reel/Df-iA28lvPl",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/919571434_1010801734725588_7332681075449718354_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=oqGe0WmgcVwQ7kNvwG2uIeH&_nc_oc=AdrV226ZOjfNZGE0_eozeGkBQmfiCZcjMPRqZnr8LECwMVp2j37pdrS1X-ee5m4DB3X9oFEh4NPX_92KRx81vSL0&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=cNgj-NpdKSk1tEruxDtt8w&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUbJpi1HHsNF4RZdAXWekQfqWtUjn2vcbPJm28EA8nkfQ&oe=6B109A11",
    "creator": "Griffin Wooldridge (@griffinwooldridge1)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_web_design"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1643",
    "title": "ReUI MCP Registry Inside Your Coding Agent",
    "description": "27 likes, 1 comments - reui_io on November 16, 2026: \"The entire ReUI registry, inside your agent. The ReUI MCP gives your coding agent 19 tools and 4 slash commands to find, read and install real React blocks and components, so it stops writing generic UI. Li",
    "originalUrl": "https://www.instagram.com/reel/Dfzp1qSxGqT/",
    "canonicalUrl": "https://instagram.com/reel/Dfzp1qSxGqT",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/902601552_18095500943325384_4570379416721646614_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Vcr0vsc_dngQ7kNvwHHsG3a&_nc_oc=AdpBbMknmwSPIdt7JxOi4flUqeZjQUSj8PI_X5PM-Cgj4CA-adn5ocYeMYhbPsvYgLYsv6_Me3Dq5ZavNawDy4eH&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=jYBK0O0TLKUZ4TUbB1gRzQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVb5iwmJk60yAhuDnRHr7A4HkRoYsnh9CaIRPGQFsvb2g&oe=6B108835",
    "creator": "ReUI (@reui_io)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_mcp",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1644",
    "title": "AnimateIcons | 1,500 Free Animated React Icons",
    "description": "1,500 free, open source animated icons for React, Vue, Angular and plain JavaScript. Every animation is hand-crafted and tuned to feel smooth, and plays the same in every framework.",
    "originalUrl": "https://animateicons.in/",
    "canonicalUrl": "https://animateicons.in",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://animateicons.in/og.png",
    "creator": "AnimateIcons",
    "durationOrReadTime": "1 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_icons",
      "tag_rohit_animation",
      "tag_rohit_react"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1645",
    "title": "Icons - Animate UI",
    "description": "Animated icons for the icon libraries you already use. Each icon is a file in your project, added with the shadcn CLI, and animated by one small core from @animate-ui/react.",
    "originalUrl": "https://animate-ui.com/docs/icons",
    "canonicalUrl": "https://animate-ui.com/docs/icons",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://animate-ui.com/og/docs/icons/image.png?v=2",
    "creator": "Animate UI",
    "durationOrReadTime": "1 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_icons",
      "tag_rohit_animation",
      "tag_rohit_shadcn"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1650",
    "title": "30 Rules From 1,800 Hours of Building AI Apps",
    "description": "caleb_henry01 on November 19, 2026: \"1,800 hours of building apps with AI, cut down to 30 rules. The setup rules save you hours. The money rules (9 to 13) save you credits. The security four (19 to 22) keep your app from getting hacked, and they take about fiv",
    "originalUrl": "https://www.instagram.com/reel/Df8OTdxCkSR/",
    "canonicalUrl": "https://instagram.com/reel/Df8OTdxCkSR",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/912169755_18647470453007853_422732056661248269_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=qHeprxEy0HIQ7kNvwHf4A5u&_nc_oc=AdqTqm75FhTu6I92zOWPhCUNprTK5b4PGce1DmoExKnbaoHXFNyrBDkshQWr6nEu0GOF271YI4ZA-VpurSkGwJgu&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=E0b_1iPwqhlTuFfpUtR6Uw&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQUgd6qtBZkm7OEnoz-3rIQtfEyGUPOhevOV6IgMKdQBFQ&oe=6B108E4F",
    "creator": "Caleb Henry (@caleb_henry01)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_app_building"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1651",
    "title": "Firecrawl Setup for AI Coding Agents",
    "description": "49 likes, 72 comments - alextsoi_ai on November 21, 2026: \"comment \"SCRAPE\" for the link to the Firecrawl setup page 1. When you send Claude Code a link, it doesn't read the actual page, another AI skims it and Claude only gets a short summary 2. That's why it",
    "originalUrl": "https://www.instagram.com/reel/Df_wpCqGcCJ/",
    "canonicalUrl": "https://instagram.com/reel/Df_wpCqGcCJ",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/902954867_18127040137945966_4642257619060821931_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=JYsm6671YM4Q7kNvwH-L5p-&_nc_oc=Adrt89ArJb7RiMMFUbQl0AQtK6HiEU6ukLQlgAQD7_h3nGCnuXsQLy_5w8AuO5c2bvL9PX5yyV0tgKqWbO0v8VUZ&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=ZGTlTvJIymVvpH_Ml9Ru4Q&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVmOnpJY7YrFoqlTWmbF3f1QJOtQczA2C4d0t74bA1AiQ&oe=6B1085BD",
    "creator": "Alex Tsoi (@alextsoi_ai)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_web_scraping",
      "tag_rohit_firecrawl",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1652",
    "title": "5 Claude Code Plugins to Code Like a Senior Dev",
    "description": "4,685 likes, 4,627 comments - nick_saraev on October 15, 2026: \"Comment \"CLAUDE\" to get these 5 Claude Code plugins to code like a senior dev. If you want your Claude Code to code like a real senior dev, you need to install these 5 free plugins. First is Agent",
    "originalUrl": "https://www.instagram.com/reel/DehO64bvSkV/",
    "canonicalUrl": "https://instagram.com/reel/DehO64bvSkV",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/846927457_17938968183409053_1782585269428313781_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=mh-H68EpIlYQ7kNvwFoCmtt&_nc_oc=AdoiQefbXA2u8yY90a2a26eZZdgWEIfTV5vTQbJgUtUWjdckTlsJjHUvxVBi91PJ1BLFZ4Zu03NKvMGL4oL_WBW9&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=AA8HxeToXdDIUf1ayBX20g&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXCxmgDij7CmmKx85R8--jwCcnJLqoAXY6q_6vbf7gI6Q&oe=6B108FAA",
    "creator": "Nick Saraev (@nick_saraev)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_ai_dev",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_plugins"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1653",
    "title": "AI Skill for Exploring 6 Logo Directions",
    "description": "114 likes, 90 comments - griffinwooldridge1 on November 20, 2026: \"Comment \"LOGO\" and I'll send you the link to the skill 👇 Claude can explore six logo directions for your brand with one free skill. Arlan Marat's make-logo asks about your brand and a few logo",
    "originalUrl": "https://www.instagram.com/reel/Df-5JMMjKiw/",
    "canonicalUrl": "https://instagram.com/reel/Df-5JMMjKiw",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.71878-15/915036225_29230371633311808_8519844514160990017_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=8wpEyFjKMQAQ7kNvwEJ1nv7&_nc_oc=AdoKVO1rp_8khqCtzCM5nlr9ayPaWdRlodfveKGzn0m4OD9OREvh8h71fhZ0ar-UXZ8sczdyIqP7vpdx_RPxxHS8&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=ZrHbchsrKCWKLQCB5LevdA&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQVtUFGtkWmtjJjuI_MuxAn3VaR1Mfp3u2L6WVLm2rqo2g&oe=6B10AB5C",
    "creator": "Griffin Wooldridge (@griffinwooldridge1)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_logo_design",
      "tag_rohit_branding",
      "tag_rohit_ai_skills"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1655",
    "title": "Gemini 4 Neon Is Disgustingly Good (And CHEAP)",
    "description": null,
    "originalUrl": "https://youtu.be/ycF6TVRgawE",
    "canonicalUrl": "https://youtube.com/watch?v=ycF6TVRgawE",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/ycF6TVRgawE/hqdefault.jpg",
    "creator": "Chase AI",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_gemini",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1657",
    "title": "Gemini 4 Neon Is Here, And It’s a Beast!",
    "description": null,
    "originalUrl": "https://youtu.be/Q0ShBenKyqo",
    "canonicalUrl": "https://youtube.com/watch?v=Q0ShBenKyqo",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/Q0ShBenKyqo/hqdefault.jpg",
    "creator": "Prompt Engineering",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_gemini",
      "tag_rohit_ai_coding"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1681",
    "title": "App Breakdown Show — App UI Breakdowns",
    "description": null,
    "originalUrl": "https://www.youtube.com/@appbreakdownshow",
    "canonicalUrl": "https://youtube.com/@appbreakdownshow",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": null,
    "creator": "App Breakdown Show",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_app_ui",
      "tag_rohit_ui_breakdown",
      "tag_rohit_inspiration"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1683",
    "title": "Microinteraction Examples in CSS & JavaScript",
    "description": "Explore interactive UI microinteractions with live demos, timing notes, accessibility considerations, and copyable HTML, CSS, and JavaScript.",
    "originalUrl": "https://microinteractions.dev/",
    "canonicalUrl": "https://microinteractions.dev",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://microinteractions.dev/social-preview.png",
    "creator": "Microinteractions",
    "durationOrReadTime": "6 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_microinteractions",
      "tag_rohit_css",
      "tag_rohit_animation"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1684",
    "title": "Custom Avatar Builder (SVG / PNG / Animated GIF)",
    "description": "278 likes, 2 comments - tranmautritam on August 26, 2026: \"This shouldn't be free. Create your own avatar and export it as SVG, PNG, or animated GIF. Save it → oneworks.cloud/avatar\".",
    "originalUrl": "https://www.instagram.com/reel/DcgdcSAueU_/",
    "canonicalUrl": "https://instagram.com/reel/DcgdcSAueU_",
    "sourcePlatform": "instagram",
    "contentType": "reel",
    "thumbnailUrl": "https://scontent-ber1-1.cdninstagram.com/v/t51.82787-15/787244137_18624106249050335_4873066773234928196_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=k4BAR38JjqYQ7kNvwFaOoRb&_nc_oc=Adrbp4pOY4vX6WLPrSzhZnGjIdBccWh11XtHCvNxOoBaVogLgv1JulTMlYZRJqAZF-177ki6ugplJvumXDjzovJe&_nc_zt=23&_nc_ht=scontent-ber1-1.cdninstagram.com&_nc_gid=TM-coiZiNsztY7yeD4vJbQ&_nc_ss=7b70f&_nc_ct=RQosPBUKFQQAAAA&oh=00_AQXrMBshI6iYrwNuNgBAmbNGF2zv4FDwwcAfsCxuf9HP-Q&oe=6B109562",
    "creator": "Tran Mau Tri Tam (@tranmautritam)",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_ig_design",
    "tagIds": [
      "tag_rohit_avatar",
      "tag_rohit_svg",
      "tag_rohit_design_tool"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1700",
    "title": "React Components, Templates & Themes — 12,000+ Crafted UI | 21st",
    "description": "12,000+ hand-crafted React and Tailwind CSS components, templates, and shadcn themes by real design engineers. Preview live, install with one command — for you and your AI agent.",
    "originalUrl": "https://21st.dev/",
    "canonicalUrl": "https://21st.dev",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://21st.dev/opengraph-image.png",
    "creator": "21st",
    "durationOrReadTime": "4 min read",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_systems",
    "tagIds": [
      "tag_rohit_ui_library",
      "tag_rohit_react",
      "tag_rohit_components"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1704",
    "title": "Claude Can Now Build And Install Your App In One Click.",
    "description": "YouTube Short",
    "originalUrl": "https://youtube.com/shorts/BTBluda2pZI",
    "canonicalUrl": "https://youtube.com/shorts/BTBluda2pZI",
    "sourcePlatform": "youtube",
    "contentType": "video",
    "thumbnailUrl": "https://i.ytimg.com/vi/BTBluda2pZI/hqdefault.jpg",
    "creator": "Varun Mayya",
    "durationOrReadTime": "Short",
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_youtube",
    "tagIds": [
      "tag_rohit_ai_coding",
      "tag_rohit_app_building"
    ],
    "consumptionStatus": "unwatched",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1725",
    "title": "Aarav Sen — UX & Product Designer",
    "description": "Independent UX and product designer crafting thoughtful digital experiences, interfaces, and interactive systems.",
    "originalUrl": "https://rohitsai.ai.studio/",
    "canonicalUrl": "https://rohitsai.ai.studio",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": "https://aaravsen.design/src/assets/images/project_stallsync_cover_1795571337308.jpg",
    "creator": "Aarav Sen",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_design_inspo",
    "tagIds": [
      "tag_rohit_portfolio",
      "tag_rohit_ux_design",
      "tag_rohit_inspiration"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  },
  {
    "id": "res_rohit_1729",
    "title": "中文卡片 ♡ — Chinesisch Lernen",
    "description": "A cute, cosy pastel Mandarin Chinese learning flashcard app from German with vocabulary, character writing recall, and audio-only listening practice.",
    "originalUrl": "https://lingo-kitty-phi.vercel.app/",
    "canonicalUrl": "https://lingo-kitty-phi.vercel.app",
    "sourcePlatform": "web",
    "contentType": "blog",
    "thumbnailUrl": null,
    "creator": "lingo-kitty-phi.vercel.app",
    "durationOrReadTime": null,
    "metricLabel": null,
    "publicationDate": null,
    "collectionId": "col_rohit_web_creations",
    "tagIds": [
      "tag_rohit_flashcards",
      "tag_rohit_pastel_ui",
      "tag_rohit_vercel"
    ],
    "consumptionStatus": "unread",
    "isFavourite": false,
    "personalNotes": "",
    "isInbox": false,
    "isDemo": false,
    "createdAt": "2026-11-28T12:01:08.754Z",
    "updatedAt": "2026-11-28T12:01:08.754Z"
  }
];

export function createInitialTags(): Tag[] {
  return INITIAL_TAGS_DATA.map((t) => ({...t}));
}

export function createInitialCollections(): Collection[] {
  return INITIAL_COLLECTIONS_DATA.map((c) => ({...c}));
}

export function createInitialResources(): Resource[] {
  return INITIAL_RESOURCES_DATA.map((r) => ({...r, tagIds: [...r.tagIds]}));
}
