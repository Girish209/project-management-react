import {
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";

interface ProjectFormModalProps {
  opened: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialValues?: {
    name: string;
    key: string;
    description: string;
    status: string;
  };
}

export default function ProjectFormModal({
  opened,
  onClose,
  mode,
  initialValues,
}: ProjectFormModalProps) {
  const form = useForm({
    initialValues: {
      name: initialValues?.name || "",
      key: initialValues?.key || "",
      description: initialValues?.description || "",
      status: initialValues?.status || "planning",
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);

    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={mode === "create" ? "Create Project" : "Edit Project"}
      size="lg"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Project Name"
            placeholder="Project Management System"
            {...form.getInputProps("name")}
          />

          <TextInput
            label="Project Key"
            placeholder="PMS"
            {...form.getInputProps("key")}
          />

          <Textarea
            label="Description"
            minRows={4}
            {...form.getInputProps("description")}
          />

          <Select
            label="Status"
            data={[
              {
                value: "planning",
                label: "Planning",
              },
              {
                value: "active",
                label: "Active",
              },
              {
                value: "on_hold",
                label: "On Hold",
              },
              {
                value: "completed",
                label: "Completed",
              },
            ]}
            {...form.getInputProps("status")}
          />

          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">
              {mode === "create" ? "Create" : "Save Changes"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
