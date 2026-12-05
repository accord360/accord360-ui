import { Button, Card, CardBody, CardHeader, ConsoleShell, FormField, NavGroup, NavItem, PageHeader, Select, StatusBadge, TextField, ThemeRoot } from '@accord360/ui';
import '@accord360/ui/theme.css';

/** Application-owned routing and data belong outside this shared library. */
export function ExampleConsole() {
  return (
    <ThemeRoot theme="system">
      <ConsoleShell brand={<a href="/">Example360</a>} header="Team workspace"
        navigation={<NavGroup label="Workspace"><NavItem href="/overview" active>Overview</NavItem><NavItem href="/settings">Settings</NavItem></NavGroup>}
        headerActions={<Button variant="secondary">Account</Button>}>
        <PageHeader title="Workspace settings" description="Shared components, application-owned behavior." />
        <Card><CardHeader><h2>Connection <StatusBadge tone="success">Connected</StatusBadge></h2></CardHeader>
          <CardBody><form style={{ display: 'grid', gap: '1rem', maxWidth: '32rem' }}>
            <FormField label="Display name" hint="Shown to members of your workspace."><TextField name="displayName" autoComplete="organization" required /></FormField>
            <FormField label="Region"><Select name="region" defaultValue="eu"><option value="eu">Europe</option><option value="us">United States</option></Select></FormField>
            <Button type="submit">Save settings</Button>
          </form></CardBody>
        </Card>
      </ConsoleShell>
    </ThemeRoot>
  );
}
