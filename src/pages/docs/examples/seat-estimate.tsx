import { state } from '@askrjs/askr';
import {
  Block,
  Slider,
  SliderRange,
  SliderThumb,
  SliderTrack,
  Text,
} from '@askrjs/themes/components';

export function SeatEstimate() {
  const [seats, setSeats] = state(5);

  return (
    <Block direction="column" gap="md">
      <Block direction="row" align="center" justify="between" gap="sm">
        <Text id="seats-label">Team seats</Text>
        <Text weight="semibold" numeric="tabular">
          {seats()}
        </Text>
      </Block>
      <Slider
        min={1}
        max={25}
        step={1}
        value={seats()}
        onValueChange={setSeats}
      >
        <SliderTrack>
          <SliderRange />
        </SliderTrack>
        <SliderThumb aria-labelledby="seats-label" />
      </Slider>
      <Block direction="row" justify="between" align="center" gap="sm" wrap>
        <Text tone="muted" size="sm">
          $12 per seat
        </Text>
        <Text weight="semibold" numeric="tabular" aria-live="polite">
          ${seats() * 12} per month
        </Text>
      </Block>
    </Block>
  );
}
