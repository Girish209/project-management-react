import { useEffect } from "react";
import { Button, Group, Modal, NumberInput, Select, Stack, Textarea, TextInput } from "@mantine/core";
import { DatePickerInput, type DateValue } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { projectOptions } from "../mock/filter.mock";
import { employeeOptions } from "../mock/filter.mock";
import { priorityOptions, statusOptions } from "../mock/filter.mock";

interface TaskFormValues {
  title: string;
  description: string;
  projectId: string;
  assigneeId: string;
  priority: string;
  status: string;
  dueDate: DateValue | null;
//   workload: number;
}

interface TaskFormModalProps {
  opened: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialValues?: TaskFormValues;
}

export default function TaskFormModal({
  opened,
  onClose,
  mode,
  initialValues,
}: TaskFormModalProps) {
  const form = useForm<TaskFormValues>({
    initialValues: {
      title: "",
      description: "",
      projectId: "",
      assigneeId: "",
      priority: "medium",
      status: "todo",
      dueDate: null,
    //   workload: 8,
    },
  });

  useEffect(() => {
    if (mode === "edit" && initialValues) {
      form.setValues(initialValues);
    }

    if (mode === "create") {
      form.reset();
    }
  }, [mode, initialValues]);

  const handleSubmit = (values: TaskFormValues) => {
    console.log(values);
    onClose();
    form.reset();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="lg"
      title={mode === "create" ? "Create Task" : "Edit Task"}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Task Title"
            withAsterisk
            {...form.getInputProps("title")}
          />
          <Textarea
            label="Description"
            minRows={4}
            autosize
            {...form.getInputProps("description")}
          />
          <Group grow>
            <Select
              label="Project"
              withAsterisk
              searchable
              data={projectOptions}
              {...form.getInputProps("projectId")}
            />
            <Select
              label="Assignee"
              withAsterisk
              searchable
              data={employeeOptions}
              {...form.getInputProps("assigneeId")}
            />
          </Group>

          <Group grow>
            <Select
              label="Priority"
              data={priorityOptions}
              {...form.getInputProps("priority")}
            />

            <Select
              label="Status"
              data={statusOptions}
              {...form.getInputProps("status")}
            />
          </Group>

          <Group grow>
            <DatePickerInput
              label="Due Date"
              placeholder="Select date"
              minDate={new Date()}
              value={form.values.dueDate}
              onChange={(value) => form.setFieldValue("dueDate", value)}
              valueFormat="DD MMM YYYY"
            />

            <NumberInput
              label="Estimated Hours"
              min={1}
              max={200}
              {...form.getInputProps("workload")}
            />
          </Group>

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">
              {mode === "create" ? "Create Task" : "Save Changes"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
