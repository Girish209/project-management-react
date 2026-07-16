import {
  Button,
  Card,
  Divider,
  Group,
  Stack,
  Switch,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconBell, IconMail, IconDeviceDesktop } from "@tabler/icons-react";

export default function SettingNotificationsTab() {
  const form = useForm({
    initialValues: {
      taskAssigned: true,
      projectCreated: true,
      weeklyReport: true,
      mentions: true,

      browserNotifications: true,
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack mt="lg" gap="lg">
        {/* Email Notifications */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconMail size={18} />
            </ThemeIcon>

            <Title order={4}>Email Notifications</Title>
          </Group>

          <Stack>
            <Switch
              label="Task Assigned"
              description="Receive an email when a task is assigned to you."
              {...form.getInputProps("taskAssigned", {
                type: "checkbox",
              })}
            />

            <Switch
              label="Project Created"
              description="Notify when a new project is created."
              {...form.getInputProps("projectCreated", {
                type: "checkbox",
              })}
            />

            <Switch
              label="Weekly Report"
              description="Receive weekly project summary."
              {...form.getInputProps("weeklyReport", {
                type: "checkbox",
              })}
            />

            <Switch
              label="Mentions"
              description="Receive emails when someone mentions you."
              {...form.getInputProps("mentions", {
                type: "checkbox",
              })}
            />
          </Stack>
        </Card>

        {/* Browser Notifications */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconDeviceDesktop size={18} />
            </ThemeIcon>

            <Title order={4}>Browser Notifications</Title>
          </Group>

          <Switch
            label="Enable Browser Notifications"
            description="Receive instant browser alerts."
            {...form.getInputProps("browserNotifications", {
              type: "checkbox",
            })}
          />
        </Card>

        {/* Future */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconBell size={18} />
            </ThemeIcon>

            <Title order={4}>Integrations</Title>
          </Group>

          <Divider mb="md" />

          <Text fw={500}>Slack Notifications</Text>

          <Text size="sm" c="dimmed">
            Coming Soon
          </Text>
        </Card>

        <Group justify="flex-end">
          <Button type="submit">Save Changes</Button>
        </Group>
      </Stack>
    </form>
  );
}
