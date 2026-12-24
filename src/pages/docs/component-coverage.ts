const familyRoutes = [
  {
    match: /accordion|collapsible/u,
    route: '/docs/components/accordion-and-collapsible',
  },
  { match: /alert-dialog/u, route: '/docs/components/alert-dialog' },
  {
    match: /alert|badge|empty|skeleton|spinner|stat/u,
    route: '/docs/components/alert-badge-empty-skeleton-spinner-and-stat',
  },
  { match: /avatar|item/u, route: '/docs/components/avatar-and-item' },
  {
    match: /breadcrumb|pagination/u,
    route: '/docs/components/breadcrumb-and-pagination',
  },
  {
    match: /button-group|button/u,
    route: '/docs/components/button-and-button-group',
  },
  {
    match: /calendar|date-picker/u,
    route: '/docs/components/calendar-and-date-picker',
  },
  { match: /checkbox/u, route: '/docs/components/checkbox' },
  {
    match: /combobox|command/u,
    route: '/docs/components/combobox-and-command',
  },
  {
    match: /context-menu|dropdown|menu(?!bar)/u,
    route: '/docs/components/menu-dropdown-and-context-menu',
  },
  { match: /data-table/u, route: '/docs/components/data-table' },
  { match: /dialog/u, route: '/docs/components/dialog' },
  { match: /drawer|sheet/u, route: '/docs/components/drawer-and-sheet' },
  {
    match: /field|form|input-group|label/u,
    route: '/docs/components/form-label-field-and-input-group',
  },
  {
    match: /focus|dismissable/u,
    route: '/docs/components/focus-and-dismissal',
  },
  { match: /hover-card/u, route: '/docs/components/hover-card' },
  {
    match: /input-otp|native-select/u,
    route: '/docs/components/native-select-and-input-otp',
  },
  { match: /input/u, route: '/docs/components/input' },
  { match: /menubar/u, route: '/docs/components/menubar' },
  { match: /motion/u, route: '/docs/components/motion' },
  {
    match: /navigation-menu|navbar/u,
    route: '/docs/components/navbar-and-navigation-menu',
  },
  { match: /popover/u, route: '/docs/components/popover' },
  { match: /progress-circle|progress/u, route: '/docs/components/progress' },
  { match: /radio-group/u, route: '/docs/components/radio-group' },
  { match: /scroll-area/u, route: '/docs/components/scroll-area' },
  { match: /select/u, route: '/docs/components/select' },
  { match: /sidebar/u, route: '/docs/components/sidebar' },
  { match: /slider/u, route: '/docs/components/slider' },
  { match: /sonner|toast/u, route: '/docs/components/toast-and-sonner' },
  { match: /switch/u, route: '/docs/components/switch' },
  { match: /table/u, route: '/docs/components/table' },
  { match: /tabs/u, route: '/docs/components/tabs' },
  { match: /textarea/u, route: '/docs/components/textarea' },
  { match: /toggle/u, route: '/docs/components/toggle-family' },
  { match: /tooltip/u, route: '/docs/components/tooltip' },
  { match: /virtual-list/u, route: '/docs/components/virtual-list' },
  { match: /virtual-table/u, route: '/docs/components/virtual-table' },
  {
    match: /portal|layer|overlay-host/u,
    route: '/docs/components/portals-and-layers',
  },
  { match: /collection/u, route: '/docs/components/collections' },
  {
    match: /aria|visually-hidden|ref/u,
    route: '/docs/components/aria-and-ref-utilities',
  },
] as const;

export function componentGuideRoute(
  importName: string
): `/docs${string}` | undefined {
  if (importName === '@askrjs/ui' || importName === '@askrjs/themes/components')
    return '/docs/components';
  if (
    importName === '@askrjs/themes' ||
    importName.endsWith('/default') ||
    importName.endsWith('/presets') ||
    importName.endsWith('/theme') ||
    importName.endsWith('/direction')
  )
    return '/docs/components/theme-tokens-modes-and-direction';
  const subpath = importName.split('/').slice(2).join('/');
  const family = familyRoutes.find((candidate) =>
    candidate.match.test(subpath)
  );
  return (
    family?.route ??
    (importName.startsWith('@askrjs/themes/')
      ? '/docs/components/advanced-layout'
      : undefined)
  );
}
