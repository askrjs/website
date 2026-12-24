import { state } from '@askrjs/askr';
import type { JSX } from '@askrjs/askr/jsx-runtime';
import { ArchiveIcon, ListFilterIcon } from '@askrjs/lucide';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Calendar,
  Combobox,
  ComboboxInput,
  ComboboxList,
  ComboboxOption,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  RadioGroup,
  RadioGroupItem,
  Toast,
  ToastDescription,
  ToastHost,
  ToastTitle,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@askrjs/themes/components';
import { ProjectCard } from './examples/project-card';
import { ProjectSettings } from './examples/project-settings';
import { OrderSummary } from './examples/order-summary';
import { OrderFilter } from './examples/order-filter';
import { OrderDetails } from './examples/order-details';
import { SeatEstimate } from './examples/seat-estimate';
import { Notifications } from './examples/notifications';
import { CartQuantity } from './examples/cart-quantity';
import { DiscountCode } from './examples/discount-code';
import type { ThemedExampleName } from './themed-examples';
import type { ComponentDemoDefinition } from './types';

export const themedPreviews: Record<ThemedExampleName, () => JSX.Element> = {
  'project-card': ProjectCard,
  'project-settings': ProjectSettings,
  'order-summary': OrderSummary,
  'order-filter': OrderFilter,
  'order-details': OrderDetails,
  'seat-estimate': SeatEstimate,
  'cart-quantity': CartQuantity,
  'discount-code': DiscountCode,
  notifications: Notifications,
};

function DemoFrame({ children }: { children: any }) {
  return <div class="component-demo__surface">{children}</div>;
}

function ComboboxDemo() {
  const value = state('maya');
  return (
    <DemoFrame>
      <Combobox value={value()} onValueChange={value.set}>
        <ComboboxInput
          aria-label="Project owner"
          placeholder="Choose an owner"
        />
        <ComboboxList>
          <ComboboxOption value="maya">Maya</ComboboxOption>
          <ComboboxOption value="leo">Leo</ComboboxOption>
          <ComboboxOption value="sam">Sam</ComboboxOption>
        </ComboboxList>
      </Combobox>
    </DemoFrame>
  );
}
function AccordionDemo() {
  return (
    <DemoFrame>
      <Accordion type="single" collapsible>
        <AccordionItem value="billing">
          <AccordionTrigger>How billing works</AccordionTrigger>
          <AccordionContent>
            Usage is calculated per workspace.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="access">
          <AccordionTrigger>Who can access the project?</AccordionTrigger>
          <AccordionContent>
            Workspace members can be assigned roles.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </DemoFrame>
  );
}
function CalendarDemo() {
  return (
    <DemoFrame>
      <Calendar aria-label="Project calendar" />
    </DemoFrame>
  );
}
function RadioDemo() {
  const value = state('team');
  return (
    <DemoFrame>
      <RadioGroup value={value()} onValueChange={value.set} aria-label="Plan">
        <RadioGroupItem value="team">Team</RadioGroupItem>
        <RadioGroupItem value="business">Business</RadioGroupItem>
      </RadioGroup>
    </DemoFrame>
  );
}
function PopoverDemo() {
  return (
    <DemoFrame>
      <Popover>
        <PopoverTrigger data-variant="ghost">
          <ListFilterIcon aria-hidden="true" />
          Filters
        </PopoverTrigger>
        <PopoverContent>Filter projects by status.</PopoverContent>
      </Popover>
    </DemoFrame>
  );
}
function TooltipDemo() {
  return (
    <DemoFrame>
      <Tooltip>
        <TooltipTrigger class="btn btn-outline" aria-label="Archive project">
          <ArchiveIcon aria-hidden="true" />
          Archive
        </TooltipTrigger>
        <TooltipContent>Move this project to the archive.</TooltipContent>
      </Tooltip>
    </DemoFrame>
  );
}
function MenuDemo() {
  return (
    <DemoFrame>
      <Dropdown>
        <DropdownTrigger aria-label="Project actions">Actions</DropdownTrigger>
        <DropdownContent>
          <DropdownItem onSelect={() => {}}>Archive</DropdownItem>
          <DropdownItem onSelect={() => {}}>Duplicate</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </DemoFrame>
  );
}
function ToastDemo() {
  const open = state(true);
  return (
    <DemoFrame>
      <ToastHost>
        <Toast open={open()} onOpenChange={open.set}>
          <ToastTitle>Project saved</ToastTitle>
          <ToastDescription>Your changes are now visible.</ToastDescription>
        </Toast>
      </ToastHost>
    </DemoFrame>
  );
}

function defineDemo(
  title: string,
  description: string,
  component: (props: any) => any
): ComponentDemoDefinition {
  return {
    title,
    description,
    component,
    load: () => Promise.resolve({ default: component }),
  };
}

const demos: Record<string, ComponentDemoDefinition> = {
  Dialog: defineDemo(
    'Try Dialog',
    'Open and dismiss a modal while focus stays managed.',
    ProjectSettings
  ),
  Select: defineDemo(
    'Try Select',
    'Choose an option with keyboard navigation.',
    OrderFilter
  ),
  'Combobox and Command': defineDemo(
    'Try Combobox',
    'Filter and select an owner from a searchable list.',
    ComboboxDemo
  ),
  Tabs: defineDemo(
    'Try Tabs',
    'Switch between panels without losing the active tab.',
    OrderSummary
  ),
  'Accordion and Collapsible': defineDemo(
    'Try Accordion',
    'Expand one panel at a time and inspect its state.',
    AccordionDemo
  ),
  Switch: defineDemo('Try Switch', 'Toggle a boolean setting.', Notifications),
  Slider: defineDemo(
    'Try Slider',
    'Adjust a value with pointer or keyboard input.',
    SeatEstimate
  ),
  Checkbox: defineDemo(
    'Try Checkbox',
    'Toggle an independent option.',
    Notifications
  ),
  'Calendar and Date Picker': defineDemo(
    'Try Calendar',
    'Browse a calendar surface for date selection.',
    CalendarDemo
  ),
  'Radio Group': defineDemo(
    'Try Radio Group',
    'Choose exactly one option from a group.',
    RadioDemo
  ),
  Popover: defineDemo(
    'Try Popover',
    'Open contextual content anchored to a trigger.',
    PopoverDemo
  ),
  Tooltip: defineDemo(
    'Try Tooltip',
    'Reveal supporting text from an accessible trigger.',
    TooltipDemo
  ),
  'Menu, Dropdown, and Context Menu': defineDemo(
    'Try Menu',
    'Open actions and select an item.',
    MenuDemo
  ),
  'Toast and Toaster': defineDemo(
    'Try Toast',
    'Dismiss transient feedback from the viewport.',
    ToastDemo
  ),
};

export function componentDemoFor(
  title: string
): ComponentDemoDefinition | undefined {
  return demos[title];
}
export const componentDemoTitles = Object.freeze(Object.keys(demos));
