export const FEATURES = {
  figmaLibrary: true,
};

export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  isNew?: boolean;
  external?: boolean;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface NavSection {
  title: string;
  items?: NavItem[];
  groups?: NavGroup[];
}

export const navigation: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/" },
      { title: "Design Principles", href: "/principles" },
      { title: "Installation", href: "/installation" },
    ],
  },
  {
    title: "Foundations",
    groups: [
      {
        title: "Visual",
        items: [
          { title: "Accessibility", href: "/foundations/accessibility" },
          { title: "Color", href: "/foundations/color" },
          { title: "Contrast", href: "/foundations/contrast" },
          { title: "Typography", href: "/foundations/typography" },
          { title: "Icons", href: "/foundations/icons" },
          { title: "Spacing", href: "/foundations/spacing" },
          { title: "Border Radius", href: "/foundations/border-radius" },
          { title: "Shadows", href: "/foundations/shadows" },
          { title: "Glass", href: "/foundations/glass" },
          { title: "Spatial Computing", href: "/foundations/spatial-computing" },
        ],
      },
      {
        title: "Motion & Interaction",
        items: [
          { title: "Motion", href: "/foundations/motion" },
          { title: "Interaction", href: "/foundations/interaction" },
          { title: "Gestures", href: "/foundations/gestures" },
          { title: "Haptics", href: "/foundations/haptics" },
          { title: "Keyboard Shortcuts", href: "/foundations/keyboard-shortcuts" },
        ],
      },
      {
        title: "Content",
        items: [
          { title: "Writing", href: "/foundations/writing" },
          { title: "Data Visualisation", href: "/foundations/data-viz" },
          { title: "Charting", href: "/foundations/charting" },
        ],
      },
      {
        title: "Layout & States",
        items: [
          { title: "Desktop Layout", href: "/foundations/desktop-layout" },
          { title: "Empty States", href: "/foundations/empty-states" },
          { title: "Loading States", href: "/foundations/loading-states" },
          { title: "AI Agent Standards", href: "/foundations/ai-agents" },
          { title: "Density System", href: "/foundations/density" },
          { title: "Responsive Grid", href: "/foundations/grid" },
        ],
      },
      {
        title: "Internationalisation",
        items: [
          { title: "RTL & i18n", href: "/foundations/rtl" },
        ],
      },
      {
        title: "Accessibility",
        items: [
          { title: "Forced Colors", href: "/foundations/forced-colors" },
          { title: "Component Lifecycle", href: "/foundations/lifecycle" },
        ],
      },
    ],
  },
  {
    title: "Components",
    groups: [
      {
        title: "Actions",
        items: [
          { title: "Button", href: "/components/button", badge: "Gold Standard" },
          { title: "Split Button", href: "/components/split-button" },
          { title: "Segmented Button", href: "/components/segmented-button" },
          { title: "Toggle", href: "/components/toggle" },
          { title: "Chip", href: "/components/chip" },
        ],
      },
      {
        title: "Inputs",
        items: [
          { title: "Input", href: "/components/input" },
          { title: "Textarea", href: "/components/textarea" },
          { title: "Prompt Input", href: "/components/prompt-input" },
          { title: "OTP / PIN", href: "/components/otp" },
          { title: "Select", href: "/components/select" },
          { title: "Checkbox", href: "/components/checkbox" },
          { title: "Radio", href: "/components/radio" },
          { title: "Switch", href: "/components/switch" },
          { title: "Slider", href: "/components/slider" },
          { title: "Combobox", href: "/components/combobox" },
          { title: "Date & Time Picker", href: "/components/date-time-pickers" },
          { title: "Date Range Picker", href: "/components/date-range-picker" },
          { title: "File Upload", href: "/components/file-upload" },
          { title: "Label", href: "/components/label" },
          { title: "Form Controls", href: "/components/form-controls" },
        ],
      },
      {
        title: "Overlays",
        items: [
          { title: "Modal", href: "/components/modal" },
          { title: "Tooltip", href: "/components/tooltip" },
          { title: "Popover", href: "/components/popover" },
          { title: "Dropdown Menu", href: "/components/dropdown-menu" },
          { title: "Snackbar", href: "/components/snackbar" },
          { title: "Bottom Sheet", href: "/components/bottom-sheet" },
          { title: "Context Menu", href: "/components/context-menu" },
          { title: "Feature Gate", href: "/components/feature-gate" },
          { title: "Command Palette", href: "/components/command-palette" },
          { title: "Drawer", href: "/components/drawer" },
        ],
      },
      {
        title: "Navigation",
        items: [
          { title: "Navigation", href: "/components/navigation" },
          { title: "Navigation Menu", href: "/components/navigation-menu" },
          { title: "Menubar", href: "/components/menubar" },
          { title: "Tabs", href: "/components/tabs" },
          { title: "Bottom Tab Bar", href: "/components/bottom-tab-bar" },
          { title: "Breadcrumb", href: "/components/breadcrumb" },
          { title: "Carousel", href: "/components/carousel" },
        ],
      },
      {
        title: "Display",
        items: [
          { title: "Card", href: "/components/card" },
          { title: "Badge", href: "/components/badge" },
          { title: "Avatar", href: "/components/avatar" },
          { title: "Brand Logo", href: "/components/brand-logo" },
          { title: "Table", href: "/components/table" },
          { title: "Description List", href: "/components/description-list", badge: "New" },
          { title: "Data Grid", href: "/components/data-grid" },
          { title: "Progress Bar", href: "/components/progress-bar" },
          { title: "KPI Tile", href: "/components/kpi-tile" },
          { title: "Gauge", href: "/components/gauge" },
          { title: "Color Picker", href: "/components/color-picker" },
          { title: "Skeleton", href: "/components/skeleton" },
          { title: "Spinner", href: "/components/spinner" },
          { title: "Divider", href: "/components/divider" },
          { title: "Code Block", href: "/components/code-block" },
          { title: "Streaming Text", href: "/components/streaming-text" },
          { title: "Chat Message", href: "/components/chat-message" },
        ],
      },
      {
        title: "Layout",
        items: [
          { title: "Layout Primitives", href: "/components/layout-primitives" },
          { title: "Collapsible", href: "/components/collapsible" },
          { title: "Pagination", href: "/components/pagination" },
          { title: "Cover Art", href: "/components/cover-art" },
          { title: "Image Crop", href: "/components/image-crop" },
          { title: "Sidebar", href: "/components/sidebar" },
        ],
      },
    ],
  },
  {
    title: "Patterns",
    groups: [
      {
        title: "Composition",
        items: [
          { title: "Master Detail", href: "/patterns/master-detail" },
          { title: "Navbar", href: "/patterns/navbar" },
          { title: "Form", href: "/patterns/form" },
          { title: "Form Layout", href: "/forms/layout" },
          { title: "Form Validation", href: "/forms/validation" },
          { title: "Settings", href: "/patterns/settings" },
          { title: "Wizard", href: "/patterns/wizard" },
        ],
      },
      {
        title: "Mobile",
        items: [
          { title: "Onboarding", href: "/patterns/onboarding" },
          { title: "Mobile Navigation", href: "/patterns/mobile-navigation" },
          { title: "Mobile Widgets", href: "/patterns/mobile-widgets" },
          { title: "Live Activities", href: "/patterns/live-activities" },
          { title: "Map Overlays", href: "/patterns/map-overlays" },
          { title: "CarPlay Templates", href: "/patterns/carplay" },
          { title: "Mobile Time Logging", href: "/patterns/mobile-time-logging" },
          { title: "Voice Memo & Dictation", href: "/patterns/voice-memo" },
          { title: "Interview Email Parser", href: "/patterns/interview-parser" },
          { title: "Document Assembler", href: "/patterns/document-assembler" },
          { title: "Interview Prep Hub", href: "/patterns/interview-prep" },
          { title: "Ghost Employer Tracking", href: "/patterns/ghost-employer" },
          { title: "Barcode Scanner", href: "/patterns/barcode-scanner" },
          { title: "Batch Capture Review", href: "/patterns/batch-capture-review" },
          { title: "Game Overlays", href: "/patterns/game-overlays" },
          { title: "GTD Task Inbox", href: "/patterns/task-inbox" },
        ],
      },
      {
        title: "Data & Analytics",
        items: [
          { title: "Kanban Board", href: "/patterns/kanban" },
          { title: "Gantt / Timeline", href: "/patterns/gantt" },
          { title: "Analytics Dashboard", href: "/patterns/analytics-dashboard" },
          { title: "Burn Trajectory", href: "/patterns/burn-trajectory" },
          { title: "Goal & Streak", href: "/patterns/goal-streak" },
          { title: "Team Capacity Grid", href: "/patterns/team-capacity" },
          { title: "Capacity & Runway", href: "/patterns/capacity-runway" },
          { title: "Alluvial / Sankey Flow", href: "/patterns/alluvial-chart" },
          { title: "Pricing Table", href: "/components/pricing" },
        ],
      },
      {
        title: "Workflow",
        items: [
          { title: "Activity Feed", href: "/patterns/activity-feed" },
          { title: "Journey Timeline", href: "/patterns/journey-timeline" },
          { title: "Review Sweep", href: "/patterns/review-sweep" },
          { title: "Community Report & Confirm", href: "/patterns/community-reports" },
          { title: "Decaying Status", href: "/patterns/decaying-status" },
          { title: "Score Explainer", href: "/patterns/score-explainer" },
          { title: "Fit Check", href: "/patterns/fit-check", badge: "New" },
          { title: "Sync Status", href: "/patterns/sync-status" },
          { title: "Inline Live Check", href: "/patterns/live-check" },
          { title: "Rating Prompt Moments", href: "/patterns/rating-prompt" },
          { title: "Multi-select & Bulk Actions", href: "/patterns/multi-select" },
          { title: "Data Entry", href: "/patterns/data-entry" },
          { title: "Drag and Drop", href: "/patterns/drag-drop" },
          { title: "Import / Export", href: "/patterns/import-export" },
          { title: "Integration Settings", href: "/patterns/integration-settings" },
          { title: "Paywall / Upsell", href: "/patterns/paywall" },
        ],
      },
      {
        title: "Finance & Analytics",
        items: [
          { title: "Compensation Breakdown", href: "/patterns/compensation" },
          { title: "Strategic Insights", href: "/patterns/strategic-insights" },
        ],
      },
      {
        title: "Communication",
        items: [
          { title: "Notifications · Mobile", href: "/notifications/mobile" },
          { title: "Notifications · Desktop", href: "/notifications/desktop" },
          { title: "Chat & Conversation", href: "/patterns/chat" },
          { title: "Collaboration & Sharing", href: "/patterns/collaboration" },
          { title: "Share Card", href: "/patterns/share-card" },
          { title: "Record Handoff", href: "/patterns/record-handoff", badge: "New" },
          { title: "Media Player", href: "/patterns/media-player" },
        ],
      },
    ],
  },
  {
    title: "How-tos",
    items: [
      { title: "All how-tos", href: "/how-tos" },
      { title: "Design for dark mode", href: "/how-tos/dark-mode" },
      { title: "Ensure colour is accessible", href: "/how-tos/colour-contrast" },
      { title: "Write clear interface copy", href: "/how-tos/write-for-interfaces" },
      { title: "Visualise data accessibly", href: "/how-tos/data-visualisation" },
      { title: "Design an onboarding flow", href: "/how-tos/onboarding-flow" },
      { title: "Wire Sitka's ThemeManager in SwiftUI", href: "/how-tos/swift-theme-manager" },
    ],
  },
  {
    title: "Resources",
    groups: [
      {
        title: "Libraries",
        items: [
          { title: "Overview", href: "/libraries" },
          { title: "React · Next.js", href: "/libraries/react" },
          { title: "React · Vite", href: "/libraries/vite" },
          { title: "Storybook", href: "/libraries/storybook" },
          { title: "Tokens Only", href: "/libraries/tokens" },
          { title: "iOS · SwiftUI", href: "/libraries/ios" },
          { title: "macOS · SwiftUI", href: "/libraries/macos" },
          { title: "React Native", href: "/libraries/react-native" },
          { title: "Android · Compose", href: "/libraries/android" },
          ...(FEATURES.figmaLibrary ? [{ title: "Figma", href: "/libraries/figma" }] : []),
        ],
      },
      {
        title: "Tokens & Tools",
        items: [
          { title: "Design Tokens", href: "/tokens" },
          { title: "Token Export", href: "/tokens/export" },
          { title: "Theme Customizer", href: "/tools/theme-customizer" },
          { title: "ESLint Plugin", href: "/tools/eslint-plugin" },
        ],
      },
    ],
  },
  {
    title: "About",
    items: [
      { title: "Changelog", href: "/changelog" },
      { title: "License", href: "/license" },
      { title: "Status", href: "/status" },
    ],
  },
];

export const allSearchableItems = navigation.flatMap((section) => {
  if (section.groups) {
    return section.groups.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        section: section.title,
        group: group.title,
      }))
    );
  }
  return (section.items ?? []).map((item) => ({
    ...item,
    section: section.title,
  }));
});
