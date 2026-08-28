import {
  Anchor,
  Button,
  Checkbox,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import {
  type LoginFormData,
  loginSchema,
} from "../../../shared/validations/auth.validation";

export default function Login() {
  const { loginMutation } = useAuth();

  const form = useForm<LoginFormData>({
    initialValues: {
      email: "",
      password: "",
    },
    validate: zod4Resolver(loginSchema),
  });

  const handleSubmit = (values: LoginFormData) => {
    loginMutation.mutate(values);
  };

  return (
    <Stack justify="center" align="center" h="100%" p="xl">
      <Paper maw={450} w="100%" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Title order={2}>Welcome Back</Title>

            <Text c="dimmed">Sign in to access your workspace</Text>

            <TextInput
              label="Email"
              placeholder="john@example.com"
              {...form.getInputProps("email")}
            />

            <PasswordInput
              label="Password"
              placeholder="Password"
              {...form.getInputProps("password")}
            />

            <Anchor component={Link} to="/forgot-password" ta="right" size="sm">
              Forgot password?
            </Anchor>

            <Checkbox label="Remember me" />

            <Button type="submit" size="md" loading={loginMutation.isPending}>
              Sign In
            </Button>

            <Text ta="center" size="sm">
              Don&apos;t have an account?{" "}
              <Anchor component={Link} to="/register">
                Create account
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Stack>
  );
}
