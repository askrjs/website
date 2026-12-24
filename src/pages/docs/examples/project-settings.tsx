import { derive, state } from '@askrjs/askr';
import {
  Block,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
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
  const canSave = derive(() => draft().trim().length > 0);

  return (
    <Dialog
      open={open()}
      onOpenChange={(next) => {
        if (next) setDraft(name());
        setOpen(next);
      }}
    >
      <Block direction="row" align="center" justify="between" gap="md" wrap>
        <Text weight="semibold" aria-live="polite">
          {name()}
        </Text>
        <DialogTrigger class="btn btn-outline">Rename project</DialogTrigger>
      </Block>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent style={{ width: 'min(28rem, 100%)' }}>
          <DialogTitle>Rename project</DialogTitle>
          <DialogDescription>
            Everyone on your team will see this name.
          </DialogDescription>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const next = draft().trim();
              if (!next) return;
              setName(next);
              setOpen(false);
            }}
          >
            <Block direction="column" gap="md">
              <Field>
                <FieldLabel htmlFor="project-name">Project name</FieldLabel>
                <Input
                  id="project-name"
                  value={() => draft()}
                  onInput={(event) =>
                    setDraft((event.target as HTMLInputElement).value)
                  }
                  required
                />
              </Field>
              <Block direction="row" justify="end" gap="sm">
                <DialogClose>Cancel</DialogClose>
                <Button type="submit" variant="primary" disabled={!canSave()}>
                  Save changes
                </Button>
              </Block>
            </Block>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
