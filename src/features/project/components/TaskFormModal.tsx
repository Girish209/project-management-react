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
import type { ProjectTask } from "../types/task.types";
import { useEffect } from "react";

interface TaskFormModalProps {
  opened: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialValues?: ProjectTask;
}

export default function TaskFormModal({
    opened,
    onClose,
    mode,
    initialValues
}:TaskFormModalProps){
    const form = useForm({
      initialValues: {
        title: initialValues?.title,
        description: initialValues?.description,
        assigneeId: initialValues?.assigneeId,
        status: initialValues?.status,
        priority: initialValues?.priority,
        dueDate: initialValues?.dueDate,
        workload: initialValues?.workload,
      },
    });

    useEffect(() => {
      if (initialValues) {
        form.setValues({
          title: initialValues.title,
          description: initialValues.description,
          priority: initialValues.priority,
          status: initialValues.status,
          assigneeId: initialValues.assigneeId,
          dueDate: initialValues.dueDate,
          workload: initialValues.workload,
        });
      }
    }, [initialValues]);

    const handleSubmit = (values: typeof form.values) => {
        console.log(values);
    }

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
              label="Task Name"
              placeholder="Login Page ui"
              {...form.getInputProps("title")}
            />

            <Textarea
              label="Description"
              minRows={4}
              {...form.getInputProps("description")}
            />

            <TextInput
              label="Task Description"
              placeholder="description..."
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