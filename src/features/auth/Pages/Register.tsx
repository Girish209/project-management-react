import {
  Anchor,
  Button,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { type RegisterFormData, registerSchema } from "../../../shared/validations/auth.validation";
import { Link } from "react-router-dom";
import { zod4Resolver } from "mantine-form-zod-resolver";

const Register = () => {
  const form = useForm<RegisterFormData>({
    initialValues:{
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    validate: zod4Resolver(registerSchema)
  });

  const handleSubmit = (values: RegisterFormData) => {
    console.log(values)
  }
  return (
    <Stack justify="center" align="center" h="100%" p="xl">
      <Paper maw={450} w="100%" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <div>
              <Title order={2}>Create Your Account</Title>

              <Text c="dimmed" mt={4}>
                Sign up to Start your Journey
              </Text>
            </div>

            <TextInput
              label="First Name"
              placeholder="John"
              required
              {...form.getInputProps("firstName")}
            />
            <TextInput
              label="Last Name"
              placeholder="Doe"
              required
              {...form.getInputProps("lastName")}
            />
            <TextInput
              label="Email"
              placeholder="john@example.com"
              required
              {...form.getInputProps("email")}
            />

            <PasswordInput
              label="Password"
              placeholder="Enter password"
              required
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label="Confirm Password"
              placeholder="Confirm password"
              required
              {...form.getInputProps("confirmPassword")}
            />

            <Button type="submit" fullWidth size="md">
              Create Account
            </Button>

            <Text ta="center" size="sm">
              Already have an account?{" "}
              <Anchor component={Link} to="/">
                Sign In
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Stack>
  );
};

export default Register;
