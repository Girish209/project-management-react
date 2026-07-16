import { Button, Group, Modal, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { departmentOptions, designationOptions, roleOptions, teamOptions } from "../mock/employee-filter.mock";
import {DateInput} from "@mantine/dates";
import { z } from "zod";
import { zod4Resolver } from "mantine-form-zod-resolver";

interface EmployeeFormModalProps {
    opened: boolean;
    onClose: () => void;
    mode: "create" | "edit";
    initialValues?: {
        firstName: string;
        lastName: string;
        email: string;
        phone?: string;
        employeeId?: string,
        department: string;
        designation: string;
        role: string;
        team: string;
        joiningDate: string;
    }
}


export const employeeSchema = z.object({
  firstName: z.string().trim().min(2, "First name must be at least 2 characters").max(50, "First name cannot exceed 50 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters").max(50, "Last name cannot exceed 50 characters"),
  email: z.email("Invalid email address"),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number").optional().or(z.literal("")),
  employeeId: z.string().trim().max(20, "Employee ID cannot exceed 20 characters").optional().or(z.literal("")),
  department: z.string().min(1, "Department is required"),
  designation: z.string().min(1, "Designation is required"),
  role: z.string().min(1, "Role is required"),
  team: z.string().min(1, "Team is required"),
  joiningDate: z.string().min(1, "Joining date is required"),
});

export default function AddEmployeeFormModal({
    opened,
    onClose,
    mode,
    initialValues
}: EmployeeFormModalProps){

    const form = useForm({
        initialValues: {
            firstName: initialValues?.firstName,
            lastName: initialValues?.lastName,
            email: initialValues?.email,
            phone: initialValues?.phone,
            employeeId: initialValues?.employeeId,
            department: initialValues?.department,
            designation: initialValues?.designation,
            role: initialValues?.role,
            team: initialValues?.team,
            joiningDate: initialValues?.joiningDate
        },
        validate: zod4Resolver(employeeSchema)
    });

    const handleSubmit = (values: typeof form.values) => {
        console.log(values);
        onClose();
    }

    return (
      <>
        <Modal
          opened={opened}
          onClose={onClose}
          title={mode === "create" ? "Add New Employee" : "Edit Employee"}
          size="lg"
        >
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
              <Group justify="center" grow>
                <TextInput
                  label="First Name"
                  required
                  {...form.getInputProps("firstName")}
                />
                <TextInput
                  label="Last Name"
                  required
                  {...form.getInputProps("lastName")}
                />
              </Group>
              <TextInput
                label="Email"
                required
                {...form.getInputProps("email")}
              />
              <TextInput label="Phone" {...form.getInputProps("phone")} />
              <TextInput
                label="Employee Id"
                {...form.getInputProps("employeeId")}
              />
              <Group grow>
                <Select
                  placeholder="select department"
                  label="Department"
                  data={departmentOptions}
                  clearable
                  {...form.getInputProps("department")}
                />
                <Select
                  placeholder="select designation"
                  label="Designation"
                  data={designationOptions}
                  clearable
                  {...form.getInputProps("designation")}
                />
              </Group>
              <Group grow>
                <Select
                  placeholder="select Role"
                  label="Role"
                  data={roleOptions}
                  clearable
                  {...form.getInputProps("role")}
                />
                <Select
                  placeholder="select Team"
                  label="Team"
                  data={teamOptions}
                  clearable
                  {...form.getInputProps("team")}
                />
              </Group>
              <DateInput
                label="Joining Date"
                placeholder="select joining date"
                minDate={new Date()}
                {...form.getInputProps("joiningDate")}
              />
              <Button type="submit">Submit</Button>
            </Stack>
          </form>
        </Modal>
      </>
    );
}