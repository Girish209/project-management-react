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
import { zod4Resolver } from "mantine-form-zod-resolver";
import type {
  CreateProjectPayload,
  ProjectStatus,
  UpdateProjectPayload,
} from "../types/project.types";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../../../shared/validations/project.validation";

interface ProjectFormModalProps {
  opened: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialValues?: {
    name: string;
    key: string;
    description: string;
    start_date?: string;
    end_date?: string;
    owner_member_id?: string;
    status?: ProjectStatus | string;
  };
  onSubmit?: (values: CreateProjectPayload | UpdateProjectPayload) => void;
}

export default function ProjectFormModal({
  opened,
  onClose,
  mode,
  initialValues,
  onSubmit,
}: ProjectFormModalProps) {
  const form = useForm({
    initialValues: {
      name: initialValues?.name ?? "",
      key: initialValues?.key ?? "",
      description: initialValues?.description ?? "",
      start_date: initialValues?.start_date ?? "",
      end_date: initialValues?.end_date ?? "",
      owner_member_id: initialValues?.owner_member_id ?? "",
      status: (initialValues?.status as ProjectStatus) ?? "planning",
    },
    validate: zod4Resolver(
      mode === "create" ? createProjectSchema : updateProjectSchema,
    ),
  });

  const handleSubmit = (values: typeof form.values) => {
    const payload = {
      name: values.name,
      key: values.key,
      description: values.description || null,
      start_date: values.start_date,
      end_date: values.end_date,
      owner_member_id: values.owner_member_id || null,
      ...(mode === "edit" ? { status: values.status } : {}),
    } as CreateProjectPayload | UpdateProjectPayload;

    onSubmit?.(payload);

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

          <Group grow>
            <TextInput
              label="Start Date"
              type="date"
              {...form.getInputProps("start_date")}
            />
            <TextInput
              label="End Date"
              type="date"
              {...form.getInputProps("end_date")}
            />
          </Group>

          <TextInput
            label="Owner Member ID"
            placeholder="Optional member UUID"
            {...form.getInputProps("owner_member_id")}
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
