import {
  Badge,
  Button,
  Card,
  Checkbox,
  Divider,
  Group,
  Select,
  Stack,
  Switch,
  Table,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconClock,
  IconLock,
  IconShieldCheck,
  IconDeviceDesktop,
} from "@tabler/icons-react";
import { useForm } from "@mantine/form";

export default function SettingSecurityTab() {
  const form = useForm({
    initialValues: {
      minLength: true,
      requireNumber: true,
      requireSpecialCharacter: true,
      requireUppercase: true,

      sessionTimeout: "30 Minutes",

      emailLogin: true,
      googleLogin: true,
      microsoftLogin: false,

      twoFactor: false,
    },
  });

  const sessions = [
    {
      device: "Windows 11 • Chrome",
      location: "Hyderabad, India",
      lastActive: "2 minutes ago",
      current: true,
    },
    {
      device: "MacBook Pro • Safari",
      location: "Bengaluru, India",
      lastActive: "Yesterday",
      current: false,
    },
  ];

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack mt="lg" gap="lg">
        {/* Password Policy */}
        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconLock size={18} />
            </ThemeIcon>

            <Title order={4}>Password Policy</Title>
          </Group>

          <Stack gap="sm">
            <Checkbox
              label="Minimum 8 Characters"
              {...form.getInputProps("minLength", {
                type: "checkbox",
              })}
            />

            <Checkbox
              label="Require Number"
              {...form.getInputProps("requireNumber", {
                type: "checkbox",
              })}
            />

            <Checkbox
              label="Require Special Character"
              {...form.getInputProps("requireSpecialCharacter", {
                type: "checkbox",
              })}
            />

            <Checkbox
              label="Require Uppercase Letter"
              {...form.getInputProps("requireUppercase", {
                type: "checkbox",
              })}
            />
          </Stack>
        </Card>

        {/* Session */}
        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconClock size={18} />
            </ThemeIcon>

            <Title order={4}>Session Settings</Title>
          </Group>

          <Select
            label="Session Timeout"
            data={["15 Minutes", "30 Minutes", "1 Hour", "2 Hours", "Never"]}
            {...form.getInputProps("sessionTimeout")}
          />
        </Card>

        {/* Authentication */}
        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconShieldCheck size={18} />
            </ThemeIcon>

            <Title order={4}>Authentication</Title>
          </Group>

          <Stack>
            <Switch
              label="Enable Email Login"
              {...form.getInputProps("emailLogin", {
                type: "checkbox",
              })}
            />

            <Switch
              label="Enable Google Login"
              {...form.getInputProps("googleLogin", {
                type: "checkbox",
              })}
            />

            <Switch
              label="Enable Microsoft Login"
              {...form.getInputProps("microsoftLogin", {
                type: "checkbox",
              })}
            />

            <Divider my="sm" />

            <Group justify="space-between">
              <div>
                <Text fw={500}>Two Factor Authentication</Text>

                <Text size="sm" c="dimmed">
                  Coming Soon
                </Text>
              </div>

              <Badge color="gray">Coming Soon</Badge>
            </Group>
          </Stack>
        </Card>

        {/* Active Sessions */}
        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconDeviceDesktop size={18} />
            </ThemeIcon>

            <Title order={4}>Active Sessions</Title>
          </Group>

          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Device</Table.Th>
                <Table.Th>Location</Table.Th>
                <Table.Th>Last Active</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {sessions.map((session, index) => (
                <Table.Tr key={index}>
                  <Table.Td>{session.device}</Table.Td>

                  <Table.Td>{session.location}</Table.Td>

                  <Table.Td>{session.lastActive}</Table.Td>

                  <Table.Td>
                    {session.current ? (
                      <Badge color="green">Current</Badge>
                    ) : (
                      <Button size="xs" color="red" variant="light">
                        Revoke
                      </Button>
                    )}
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Card>

        <Group justify="flex-end">
          <Button type="submit">Save Changes</Button>
        </Group>
      </Stack>
    </form>
  );
}
