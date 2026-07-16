import {
  Button,
  Card,
  ColorInput,
  Group,
  Radio,
  Select,
  Stack,
  Switch,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconPalette, IconLanguage, IconLayout } from "@tabler/icons-react";

export default function SettingAppearanceTab() {
  const form = useForm({
    initialValues: {
      theme: "system",
      primaryColor: "#228be6",
      compactMode: false,
      language: "English",
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack mt="lg" gap="lg">
        {/* Theme */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconPalette size={18} />
            </ThemeIcon>

            <Title order={4}>Theme</Title>
          </Group>

          <Radio.Group {...form.getInputProps("theme")}>
            <Stack gap="xs">
              <Radio value="light" label="Light" />

              <Radio value="dark" label="Dark" />

              <Radio value="system" label="System" />
            </Stack>
          </Radio.Group>
        </Card>

        {/* Branding */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconLayout size={18} />
            </ThemeIcon>

            <Title order={4}>Interface</Title>
          </Group>

          <Stack>
            <ColorInput
              label="Primary Color"
              {...form.getInputProps("primaryColor")}
            />

            <Switch
              label="Compact Mode"
              description="Reduce spacing throughout the application."
              {...form.getInputProps("compactMode", {
                type: "checkbox",
              })}
            />
          </Stack>
        </Card>

        {/* Language */}

        <Card withBorder>
          <Group mb="md">
            <ThemeIcon variant="light">
              <IconLanguage size={18} />
            </ThemeIcon>

            <Title order={4}>Language</Title>
          </Group>

          <Select
            label="Application Language"
            data={["English", "Hindi", "German", "French", "Spanish"]}
            {...form.getInputProps("language")}
          />
        </Card>

        <Group justify="flex-end">
          <Button type="submit">Save Changes</Button>
        </Group>
      </Stack>
    </form>
  );
}
