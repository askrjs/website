import { state } from '@askrjs/askr';
import {
  Block,
  Button,
  Field,
  FieldError,
  FieldHint,
  FieldLabel,
  Input,
  Text,
} from '@askrjs/themes/components';

export function DiscountCode() {
  const [code, setCode] = state('');
  const [result, setResult] = state<'idle' | 'applied' | 'invalid'>('idle');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setResult(
          code().trim().toUpperCase() === 'WELCOME' ? 'applied' : 'invalid'
        );
      }}
    >
      <Block direction="column" gap="sm">
        <Field invalid={result() === 'invalid'}>
          <FieldLabel htmlFor="discount">Discount code</FieldLabel>
          <Input
            id="discount"
            value={code()}
            aria-invalid={result() === 'invalid'}
            aria-describedby="discount-hint"
            onInput={(event) => {
              setCode((event.target as HTMLInputElement).value);
              setResult('idle');
            }}
          />
          <FieldHint id="discount-hint">Try WELCOME for 10% off.</FieldHint>
        </Field>
        {result() === 'invalid' && (
          <FieldError role="alert">Check the code and try again.</FieldError>
        )}
        <Block direction="row" align="center" justify="between" gap="sm" wrap>
          <Text weight="semibold" aria-live="polite">
            {result() === 'applied' ? 'Total $45 · $5 saved' : 'Total $50'}
          </Text>
          <Button type="submit" disabled={!code().trim()}>
            Apply code
          </Button>
        </Block>
      </Block>
    </form>
  );
}
