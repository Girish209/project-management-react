import {
  Avatar,
  Button,
  Card,
  FileButton,
  Group,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";

export default function SettingGeneralTab() {
  const [logo, setLogo] = useState<File | null>(null);

  const form = useForm({
    initialValues: {
      organizationName: "Project Management Inc.",
      organizationSlug: "project-management",
      industry: "Software Development",
      companySize: "11-50 Employees",
      website: "https://projectmanagement.com",
      timezone: "Asia/Kolkata",
      language: "English",
      dateFormat: "DD/MM/YYYY",
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log("General Settings", values);
    console.log("Logo", logo);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack mt="lg" gap="lg">
        {/* Branding */}
        <Card withBorder>
          <Stack>
            <Title order={4}>Branding</Title>

            <Group align="flex-start">
              <Avatar
                size={80}
                radius="md"
                src={logo ? URL.createObjectURL(logo) : null}
              >
                PM
              </Avatar>

              <Stack gap="xs">
                <Text fw={500}>Organization Logo</Text>

                <FileButton onChange={setLogo} accept="image/png,image/jpeg">
                  {(props) => (
                    <Button variant="light" {...props}>
                      Change Logo
                    </Button>
                  )}
                </FileButton>

                <Text size="xs" c="dimmed">
                  PNG, JPG up to 5MB
                </Text>
              </Stack>
            </Group>
          </Stack>
        </Card>

        {/* Organization */}
        <Card withBorder>
          <Stack>
            <Title order={4}>Organization</Title>

            <SimpleGrid cols={{ base: 1, md: 2 }}>
              <TextInput
                label="Organization Name"
                placeholder="Organization Name"
                {...form.getInputProps("organizationName")}
              />

              <TextInput
                label="Organization Slug"
                placeholder="organization-slug"
                {...form.getInputProps("organizationSlug")}
              />

              <Select
                label="Industry"
                data={[
                  "Software Development",
                  "Finance",
                  "Healthcare",
                  "Education",
                  "E-Commerce",
                  "Manufacturing",
                ]}
                {...form.getInputProps("industry")}
              />

              <Select
                label="Company Size"
                data={[
                  "1-10 Employees",
                  "11-50 Employees",
                  "51-200 Employees",
                  "201-500 Employees",
                  "500+ Employees",
                ]}
                {...form.getInputProps("companySize")}
              />

              <TextInput
                label="Website"
                placeholder="https://example.com"
                {...form.getInputProps("website")}
              />
            </SimpleGrid>
          </Stack>
        </Card>

        {/* Localization */}
        <Card withBorder>
          <Stack>
            <Title order={4}>Localization</Title>

            <SimpleGrid cols={{ base: 1, md: 3 }}>
              <Select
                label="Timezone"
                data={[
                  "Asia/Kolkata",
                  "Asia/Dubai",
                  "Europe/London",
                  "America/New_York",
                  "Asia/Singapore",
                ]}
                {...form.getInputProps("timezone")}
              />

              <Select
                label="Language"
                data={["English", "Hindi", "German", "French", "Spanish"]}
                {...form.getInputProps("language")}
              />

              <Select
                label="Date Format"
                data={["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]}
                {...form.getInputProps("dateFormat")}
              />
            </SimpleGrid>
          </Stack>
        </Card>

        <Group justify="flex-end">
          <Button type="submit">Save Changes</Button>
        </Group>
      </Stack>
    </form>
  );
}
