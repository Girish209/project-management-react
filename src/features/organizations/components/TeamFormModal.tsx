import { useEffect } from "react";
import {
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
// import { DateInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { z } from "zod";

import { departmentOptions } from "../mock/employee-filter.mock";
import { organizationEmployees } from "../mock/employee.mock";
import type { Team } from "../types/team.types";

interface TeamFormModalProps {
  opened: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  team?: Team;
}

const schema = z.object({
  name: z.string().min(3, "Team name is required"),
  description: z.string().min(10, "Description is required"),
  department: z.string().min(1, "Department is required"),
  teamLeadId: z.string().min(1, "Select a team lead"),
  status: z.string().min(1),
//   createdAt: z.date(),
});

export default function TeamFormModal({
  opened,
  onClose,
  mode,
  team,
}: TeamFormModalProps) {
  const form = useForm({
    initialValues: {
      name: "",
      description: "",
      department: "",
      teamLeadId: "",
      status: "active",
      createdAt: new Date(),
    },
    validate: zod4Resolver(schema),
  });

  useEffect(() => {
    if (mode === "edit" && team) {
      form.setValues({
        name: team.name,
        description: team.description,
        department: team.department,
        teamLeadId: String(team.teamLeadId),
        status: team.status,
        createdAt: new Date(team.createdAt),
      });
    }

    if (mode === "create") {
      form.reset();
    }
  }, [team, mode]);

  const employeeOptions = organizationEmployees.map((employee) => ({
    value: String(employee.id),
    label: `${employee.firstName} ${employee.lastName}`,
  }));

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);

    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      size="lg"
      title={mode === "create" ? "Create Team" : "Edit Team"}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Team Name"
            withAsterisk
            {...form.getInputProps("name")}
          />

          <Textarea
            label="Description"
            minRows={3}
            withAsterisk
            {...form.getInputProps("description")}
          />

          <Group grow>
            <Select
              label="Department"
              data={departmentOptions}
              withAsterisk
              searchable
              {...form.getInputProps("department")}
            />

            <Select
              label="Team Lead"
              data={employeeOptions}
              searchable
              withAsterisk
              {...form.getInputProps("teamLeadId")}
            />
          </Group>

          <Group grow>
            <Select
              label="Status"
              data={[
                {
                  value: "active",
                  label: "Active",
                },
                {
                  value: "inactive",
                  label: "Inactive",
                },
              ]}
              {...form.getInputProps("status")}
            />

            {/* <DateInput
              label="Created Date"
              valueFormat="DD MMM YYYY"
              {...form.getInputProps("createdAt")}
            /> */}
          </Group>

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">
              {mode === "create" ? "Create Team" : "Update Team"}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
