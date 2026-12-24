import { state } from '@askrjs/askr';
import { Button } from '@askrjs/themes/components';

export function CartCounter() {
  const [count, setCount] = state(0);
  return (
    <Button onPress={() => setCount(count() + 1)}>
      Add to cart ({count()})
    </Button>
  );
}
