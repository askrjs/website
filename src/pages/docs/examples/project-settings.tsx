import { state } from '@askrjs/askr';
import {
  Block,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
  Text,
} from '@askrjs/themes/components';

export function ProjectSettings() {
  const [name, setName] = state('Spring collection');
  const [draft, setDraft] = state(name());
  const [open, setOpen] = state(false);

  return (
    <Block direction="row" align="center" justify="between" gap="md" wrap>
      <Text weight="semibold" aria-live="polite">
        {name()}
      </Text>
      <Dialog
        open={open()}
        onOpenChange={(next) => {
          if (next) setDraft(name());
          setOpen(next);
        }}
      >
        <DialogTrigger asChild>
          <Button variant="outline">Rename project</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>
            Everyone on your team will see this name.
          </DialogDescription>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft().trim()) return;
              setName(draft().trim());
              setOpen(false);
            }}
          >
            <Block direction="column" gap="md">
              <Field>
                <FieldLabel htmlFor="project-name">Project name</FieldLabel>
                <Input
                  id="project-name"
                  value={draft()}
                  onInput={(event) =>
                    setDraft((event.target as HTMLInputElement).value)
                  }
                  required
                />
              </Field>
              <Block direction="row" justify="end" gap="sm">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={!draft().trim()}
                >
                  Save changes
                </Button>
              </Block>
            </Block>
          </form>
        </DialogContent>
      </Dialog>
    </Block>
  );
}
