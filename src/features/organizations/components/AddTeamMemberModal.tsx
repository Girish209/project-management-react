import { useMemo } from "react";
import { Button, Group, Modal, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import { organizationEmployees } from "../mock/employee.mock";
import z from "zod";
import { zod4Resolver } from "mantine-form-zod-resolver";

interface AddTeamMemberModalProps {
  opened: boolean;
  onClose: () => void;
  existingMembers: number[];
}

const schema = z.object({
    employeeId: z.string().min(1, "Please select an employee"),
    
});

export default function AddTeamMemberModal({
  opened,
  onClose,
  existingMembers,
}: AddTeamMemberModalProps) {
  const form = useForm({
    initialValues: {
      employeeId: "",
      responsibility: "",
    },
    validate: zod4Resolver(schema)
  });

  const availableEmployees = useMemo(() => {
    return organizationEmployees
      .filter((employee) => !existingMembers.includes(employee.id))
      .map((employee) => ({
        value: employee.id.toString(),
        label: `${employee.firstName} ${employee.lastName}`,
      }));
  }, [existingMembers]);

  const handleEmployeeChange = (value: string | null) => {
    form.setFieldValue("employeeId", value ?? "");

    const employee = organizationEmployees.find((e) => e.id === Number(value));

    if (employee) {
      form.setFieldValue("responsibility", employee.designation);
    }
  };

  const handleSubmit = (values: typeof form.values) => {
    console.log(values);

    form.reset();

    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Add Team Member"
      centered
      size="md"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <Select
            label="Employee"
            placeholder="Search Employee"
            searchable
            required
            data={availableEmployees}
            value={form.values.employeeId}
            onChange={handleEmployeeChange}
          />

          <TextInput
            label="Team responsibility"
            placeholder="Enter responsibility"
            required
            {...form.getInputProps("responsibility")}
          />

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit">Add Member</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
