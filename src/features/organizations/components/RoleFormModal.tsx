import { Button, Modal, Select, Stack, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import z from "zod";

interface RoleFormModalProps {
    opened: boolean;
    onClose: () => void;
    mode: "create" | "edit";
    initialValues?: {
        name: string;
        description: string;
        color: string;
        isSystem: boolean;
    }
}

const schema = z.object({
  name: z.string().min(3, "Team name is required").max(255, "Team name should be less than 255 characters"),
  description: z.string(),
  color: z.string().min(3, "Color code is required"),
  isSystem: z.boolean()
});

export default function RoleFormModal({
    opened,
    onClose,
    mode,
    initialValues
} : RoleFormModalProps){

    const form = useForm({
        initialValues: {
            name: initialValues?.name,
            description: initialValues?.description,
            color: initialValues?.color,
            isSystem: initialValues?.isSystem
        },
        validate: zod4Resolver(schema)
    });

    const handleSubmit = (values: typeof form.values) => {
        console.log(values);
    }

    return (
      <>
        <Modal
          opened={opened}
          onClose={onClose}
          title={mode === "create" ? "Add New Role" : "Edit Role"}
          size="lg"
        >
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
              <TextInput
                label="Role Name"
                required
                {...form.getInputProps("name")}
              />
              <Textarea
                label="Role Description"
                required
                {...form.getInputProps("description")}
              />
              <TextInput
                label="Role Color"
                required
                {...form.getInputProps("name")}
              />
              <Select
                placeholder="Is system"
                label="Is system role?"
                data={[
                  {
                    value: true,
                    label: "Yes",
                  },
                  {
                    value: false,
                    label: "No",
                  },
                ]}
                clearable
                {...form.getInputProps("isSystem")}
              />
              <Button type="submit">Submit</Button>
            </Stack>
          </form>
        </Modal>
      </>
    );
}