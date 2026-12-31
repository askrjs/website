import { state } from '@askrjs/askr';
import { Button } from '@askrjs/themes/components';
import { AskrCat } from '../askr-cat';

export function WakeAskr() {
  const [awake, setAwake] = state(false);
  const toggle = () => setAwake(!awake());

  // prettier-ignore
  const label = () =>
    awake()
      ? 'Sleepytime'
      : 'Hello, Cat!';

  return (
    <>
      <AskrCat awake={awake()} />
      <Button onPress={toggle}>{label()}</Button>
    </>
  );
}
