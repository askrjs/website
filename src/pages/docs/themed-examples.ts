import { exampleSource } from '../example-source';

const examples = {
  'project-card': 'Project progress',
  'project-settings': 'Rename a project',
  'order-filter': 'Filter orders by status',
  'order-summary': 'Order summary',
  'order-details': 'Expandable order details',
  notifications: 'Email preferences',
  'seat-estimate': 'Monthly team cost',
  'cart-quantity': 'Adjust a cart quantity',
  'discount-code': 'Apply a discount code',
} as const;

export type ThemedExampleName = keyof typeof examples;

const pageExamples: Readonly<Record<string, readonly ThemedExampleName[]>> = {
  '/docs/components': ['project-card', 'order-filter', 'project-settings'],
  '/docs/components/card': ['project-card', 'project-settings'],
  '/docs/components/button-and-button-group': ['cart-quantity', 'project-card'],
  '/docs/components/dialog': ['project-settings'],
  '/docs/components/input': ['discount-code', 'project-settings'],
  '/docs/components/form-label-field-and-input-group': [
    'discount-code',
    'project-settings',
  ],
  '/docs/components/select': ['order-filter'],
  '/docs/components/switch': ['notifications'],
  '/docs/components/checkbox': ['notifications'],
  '/docs/components/controlled-state': ['notifications', 'seat-estimate'],
  '/docs/components/slider': ['seat-estimate'],
  '/docs/components/tabs': ['order-summary'],
  '/docs/components/motion': ['order-details'],
  '/docs/components/progress': ['project-card'],
  '/docs/components/theme-tokens-modes-and-direction': [
    'project-card',
    'order-summary',
  ],
};

export function themedExamplesFor(route: string) {
  return (pageExamples[route] ?? []).map((name) => {
    const code = exampleSource(`./docs/examples/${name}.tsx`);
    return { name, title: examples[name], code };
  });
}
