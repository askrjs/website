import { state } from '@askrjs/askr';
import { Button } from '@askrjs/themes/components';
import { AskrCat } from '../askr-cat';

export function WakeAskr() {
  const [awake, setAwake] = state(false);
  const toggle = () => setAwake(!awake());

  return (
    <>
      <AskrCat awake={awake()} />
      <Button onPress={toggle}>{awake() ? 'Sleepytime' : 'Hello, Cat!'}</Button>
    </>
  );
}
