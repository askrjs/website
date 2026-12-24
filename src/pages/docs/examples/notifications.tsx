import { state } from '@askrjs/askr';
import {
  Block,
  Checkbox,
  FieldLabel,
  Switch,
  Text,
} from '@askrjs/themes/components';

export function Notifications() {
  const [enabled, setEnabled] = state(true);
  const [weekly, setWeekly] = state(false);

  return (
    <Block direction="column" gap="md">
      <Block direction="row" gap="sm" align="center" justify="between">
        <FieldLabel htmlFor="orders-email">Order updates</FieldLabel>
        <Switch
          id="orders-email"
          checked={enabled()}
          onCheckedChange={setEnabled}
        />
      </Block>
      <Block direction="row" gap="sm" align="center">
        <Checkbox
          id="weekly-summary"
          disabled={!enabled()}
          checked={weekly()}
          onCheckedChange={setWeekly}
        />
        <FieldLabel htmlFor="weekly-summary">Send a weekly summary</FieldLabel>
      </Block>
      <Text tone="muted" size="sm" aria-live="polite">
        {enabled()
          ? weekly()
            ? 'Every Monday'
            : 'After each order'
          : 'Emails paused'}
      </Text>
    </Block>
  );
}
