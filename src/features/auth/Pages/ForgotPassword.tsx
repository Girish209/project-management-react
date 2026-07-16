import {
  Anchor,
  Button,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { Link } from "react-router-dom";
import { useForm } from "@mantine/form";
import { forgotPasswordSchema, type ForgotPasswordSchema } from "../../../shared/validations/auth.validation";
import { zod4Resolver } from "mantine-form-zod-resolver";

const ForgotPassword = () => {
  const form = useForm<ForgotPasswordSchema>({
    initialValues:{
      email: ""
    },
    validate:zod4Resolver(forgotPasswordSchema)
  });
  const handleSubmit = (values : ForgotPasswordSchema) => {
    console.log(values)
  }
  return (
    <>
      <Stack justify="center" align="center" h="100%" p="xl">
        <Paper maw={450} w="100%" p="xl" radius="md">
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
              <div>
                <Title order={2}>Reset Your Password</Title>

                <Text c="dimmed" mt={4}>
                  Enter your email to receive a reset Link
                </Text>
              </div>
              <TextInput
                label="Email"
                placeholder="john@example.com"
                required
                {...form.getInputProps("email")}
              />

              <Button type="submit" fullWidth size="md">
                Send Reset Link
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

export default ForgotPassword;
