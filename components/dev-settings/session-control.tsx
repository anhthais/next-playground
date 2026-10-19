import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectItem } from '@/components/ui/select';
import { selectDemoUserAction } from '@/features/account/actions/select-demo-user';

const identities = [
  { value: 'shopper', label: 'Demo shopper' },
  { value: 'admin', label: 'Demo admin' },
] as const;

export function SessionControl() {
  return (
    <form action={selectDemoUserAction}>
      <Label
        className="sr-only"
        htmlFor="demo-user"
      >
        Demo identity
      </Label>
      <Select
        aria-label="Demo identity"
        name="user"
        defaultSelectedKey="admin"
        className="w-full"
      >
        {identities.map((identity) => (
          <SelectItem
            key={identity.value}
            id={identity.value}
          >
            {identity.label}
          </SelectItem>
        ))}
      </Select>
      <Button
        variant="outline"
        type="submit"
      >
        Switch demo user
      </Button>
      <p className="text-xs text-muted-foreground">Demo-only identity switcher</p>
    </form>
  );
}
