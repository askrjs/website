import { state } from '@askrjs/askr';
import { CheckIcon, RotateCcwIcon } from '@askrjs/lucide';
import {
  Badge,
  Block,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  ProgressIndicator,
  Text,
} from '@askrjs/themes/components';

export function ProjectCard() {
  const [done, setDone] = state(false);
  const completed = done() ? 8 : 7;

  return (
    <Card variant="raised">
      <CardHeader>
        <Block direction="row" align="center" justify="between" gap="sm" wrap>
          <CardTitle>Spring collection</CardTitle>
          <Badge variant={done() ? 'success' : 'info'}>
            {done() ? 'Ready to launch' : 'In review'}
          </Badge>
        </Block>
        <CardDescription>Storefront redesign</CardDescription>
      </CardHeader>
      <CardContent>
        <Block direction="column" gap="sm">
          <Progress value={completed} max={8} aria-label="Tasks completed">
            <ProgressIndicator />
          </Progress>
          <Text size="sm" tone="muted" aria-live="polite">
            {completed} of 8 tasks complete
          </Text>
        </Block>
      </CardContent>
      <CardFooter>
        <Button
          variant={done() ? 'outline' : 'primary'}
          onPress={() => setDone((value) => !value)}
        >
          {done() ? (
            <RotateCcwIcon aria-hidden="true" />
          ) : (
            <CheckIcon aria-hidden="true" />
          )}
          {done() ? 'Reopen review' : 'Approve final photos'}
        </Button>
      </CardFooter>
    </Card>
  );
}
