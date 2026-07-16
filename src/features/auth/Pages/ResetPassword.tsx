import {
  Anchor,
  Button,
  Paper,
  PasswordInput,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { Link } from "react-router-dom";
import { useForm } from "@mantine/form";
import {
  resetPasswordSchema,
  type ResetPasswordSchema,
} from "../../../shared/validations/auth.validation";

import { zod4Resolver } from "mantine-form-zod-resolver";

const ResetPassword = () => {
  const form = useForm<ResetPasswordSchema>({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validate: zod4Resolver(resetPasswordSchema)
  });
  const handleSubmit = (values: ResetPasswordSchema) => {
    console.log(values);
  }
  return (
    <>
      <Stack justify="center" align="center" h="100%" p="xl">
        <Paper maw={450} w="100%" p="xl" radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
              <div>
                <Title order={2}>Set New Password</Title>

                <Text c="dimmed" mt={4}>
                  Ensure the new password is atleast 12 characters long and
                  includes numbers
                </Text>
              </div>
              <PasswordInput
                label="New Password"
                placeholder="New password"
                required
                {...form.getInputProps("password")}
              />
              <PasswordInput
                label="Confirm new Password"
                placeholder="Confirm new password"
                required
                {...form.getInputProps("confirmPassword")}
              />

              <Button type="submit" fullWidth size="md">
                Reset Password
              </Button>

              <Text ta="center" size="sm">
                <Anchor component={Link} to="/">
                  Back to login
                </Anchor>
              </Text>
            </Stack>
          </form>
        </Paper>
      </Stack>
    </>
  );
};

export default ResetPassword;
