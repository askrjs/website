import { state } from '@askrjs/askr';
import { MinusIcon, PlusIcon } from '@askrjs/lucide';
import { Block, Button, ButtonGroup, Text } from '@askrjs/themes/components';

export function CartQuantity() {
  const [quantity, setQuantity] = state(1);

  return (
    <Block direction="row" align="center" justify="between" gap="md" wrap>
      <Block direction="column" gap="xs">
        <Text weight="semibold">Canvas tote</Text>
        <Text tone="muted" size="sm" aria-live="polite">
          {quantity()} × $18 · ${quantity() * 18}
        </Text>
      </Block>
      <ButtonGroup attached aria-label="Quantity">
        <Button
          variant="outline"
          size="icon"
          aria-label="Remove one tote"
          disabled={quantity() === 1}
          onPress={() => setQuantity((value) => value - 1)}
        >
          <MinusIcon aria-hidden="true" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Add one tote"
          onPress={() => setQuantity((value) => value + 1)}
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      </ButtonGroup>
    </Block>
  );
}
