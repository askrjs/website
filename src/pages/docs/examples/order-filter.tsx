import { state } from '@askrjs/askr';
import { For } from '@askrjs/askr/control';
import {
  Badge,
  Block,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Text,
} from '@askrjs/themes/components';

const orders = [
  { id: '1042', name: 'Linen shirt', status: 'Packed' },
  { id: '1043', name: 'Canvas tote', status: 'Shipped' },
  { id: '1044', name: 'Silk scarf', status: 'Packed' },
];

export function OrderFilter() {
  const [status, setStatus] = state('All orders');
  const visible = orders.filter(
    (order) => status() === 'All orders' || order.status === status()
  );

  return (
    <Block direction="column" gap="md">
      <Block direction="row" align="center" justify="between" gap="sm" wrap>
        <Text weight="semibold" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'order' : 'orders'}
        </Text>
        <Select value={status()} onValueChange={setStatus}>
          <SelectTrigger aria-label="Filter orders by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All orders">All orders</SelectItem>
            <SelectItem value="Packed">Packed</SelectItem>
            <SelectItem value="Shipped">Shipped</SelectItem>
          </SelectContent>
        </Select>
      </Block>
      <For each={visible} by={(order) => order.id}>
        {(order) => (
          <Block direction="row" gap="sm" align="center" justify="between">
            <Text size="sm">
              #{order.id} · {order.name}
            </Text>
            <Badge variant={order.status === 'Packed' ? 'warning' : 'success'}>
              {order.status}
            </Badge>
          </Block>
        )}
      </For>
    </Block>
  );
}
