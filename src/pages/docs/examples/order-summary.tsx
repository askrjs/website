import { state } from '@askrjs/askr';
import {
  Badge,
  Block,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
} from '@askrjs/themes/components';

export function OrderSummary() {
  const [tab, setTab] = state('items');
  const items = tab() === 'items';

  function moveFocus(event: KeyboardEvent) {
    const key = event.key;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    const next =
      key === 'Home' || (key !== 'End' && !items) ? 'items' : 'delivery';
    setTab(next);
    document.querySelector<HTMLButtonElement>(`#${next}-tab`)?.focus();
  }

  return (
    <Block direction="column" gap="sm">
      <TabsList role="tablist" aria-label="Order #1042" onKeyDown={moveFocus}>
        <TabsTrigger
          class="btn btn-ghost"
          role="tab"
          id="items-tab"
          aria-controls="items-panel"
          aria-selected={items}
          data-active={items ? 'true' : 'false'}
          tabIndex={items ? 0 : -1}
          onClick={() => setTab('items')}
        >
          Items
        </TabsTrigger>
        <TabsTrigger
          class="btn btn-ghost"
          role="tab"
          id="delivery-tab"
          aria-controls="delivery-panel"
          aria-selected={!items}
          data-active={items ? 'false' : 'true'}
          tabIndex={items ? -1 : 0}
          onClick={() => setTab('delivery')}
        >
          Delivery
        </TabsTrigger>
      </TabsList>
      <TabsContent
        role="tabpanel"
        id="items-panel"
        aria-labelledby="items-tab"
        hidden={!items}
        tabIndex={0}
      >
        <Block direction="row" justify="between" gap="sm" wrap>
          <Text>Linen shirt · Medium</Text>
          <Text weight="semibold">$48</Text>
        </Block>
      </TabsContent>
      <TabsContent
        role="tabpanel"
        id="delivery-panel"
        aria-labelledby="delivery-tab"
        hidden={items}
        tabIndex={0}
      >
        <Block direction="row" align="center" justify="between" gap="sm" wrap>
          <Text>Ships in two business days</Text>
          <Badge variant="warning">Packed</Badge>
        </Block>
      </TabsContent>
    </Block>
  );
}
