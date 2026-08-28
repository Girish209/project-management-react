import { Button, Paper, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
// import { useNavigate } from "react-router-dom";
import {
  organizationRegisterSchema,
  type organizationRegisterData,
} from "../../../shared/validations/organization.validations";
import { useOrganization } from "../hooks/useOrganization";

interface OrganizationFormValues {
  name: string;
  slug: string;
  logo_path: string;
  timezone: string;
}

export default function OrganizationRegister() {
  // const navigate = useNavigate();
  const { registerOrganization } = useOrganization();

  const form = useForm<organizationRegisterData>({
    initialValues: {
      name: "",
      slug: "",
      logo_path: "",
      timezone: "UTC",
    },
    validate: zod4Resolver(organizationRegisterSchema),
  });

  const createSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const handleSubmit = (values: OrganizationFormValues) => {
    registerOrganization.mutate(values, {
      onError: (error) => {
        const fieldErrors = error.response?.data.errors;

        Object.entries(fieldErrors ?? {}).forEach(([field, messages]) => {
          form.setFieldError(field, messages[0] ?? "Invalid value");
        });
      },
    });
  };

  return (
    <Stack justify="center" align="center" h="100%" p="xl">
      <Paper maw={560} w="100%" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <div>
              <Title order={2}>Create Your Organization</Title>
              <Text c="dimmed" mt={4}>
                You&apos;re signed in, but you&apos;re not yet linked to an
                organization.
              </Text>
            </div>

            <TextInput
              label="Organization name"
              placeholder="Acme Studio"
              required
              {...form.getInputProps("name")}
              onBlur={(event) => {
                const name = event.currentTarget.value;
                form.setFieldValue("name", name);
                form.setFieldValue("slug", createSlug(name));
              }}
            />

            <TextInput
              label="Slug"
              placeholder="acme-studio"
              {...form.getInputProps("slug")}
            />

            <TextInput
              label="Logo path"
              placeholder="logos/acme-studio.png"
              {...form.getInputProps("logo_path")}
            />

            <TextInput
              label="Timezone"
              placeholder="UTC"
              {...form.getInputProps("timezone")}
            />

            <Button
              type="submit"
              fullWidth
              size="md"
              loading={registerOrganization.isPending}
            >
              Create Organization
            </Button>
          </Stack>
        </form>
      </Paper>
    </Stack>
  );
}
