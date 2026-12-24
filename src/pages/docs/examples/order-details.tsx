import { state } from '@askrjs/askr';
import { Block, Button, Text } from '@askrjs/themes/components';
import { Motion } from '@askrjs/themes/motion';

export function OrderDetails() {
  const [open, setOpen] = state(false);

  return (
    <Block direction="column" gap="sm">
      <Block direction="row" align="center" justify="between" gap="sm" wrap>
        <Text weight="semibold">Order #1042</Text>
        <Button
          variant="outline"
          aria-expanded={open()}
          onPress={() => setOpen(!open())}
        >
          {open() ? 'Hide details' : 'Show details'}
        </Button>
      </Block>
      <Motion present={open()} effect="collapse">
        <Text>Linen shirt · Medium · $48</Text>
        <Text tone="muted" size="sm">
          Ships in two business days.
        </Text>
      </Motion>
    </Block>
  );
}
