import {
  Badge,
  Button,
  Card,
  Divider,
  Group,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconCrown,
  IconDatabase,
  IconUsers,
  IconCalendar,
  IconCreditCard,
} from "@tabler/icons-react";

export default function SettingBillingTab() {
  const billing = {
    currentPlan: "Professional",
    status: "Active",
    renewalDate: "30 September 2026",
    nextInvoice: "₹1,499",
    storageUsed: 6.8,
    storageLimit: 20,
    usersUsed: 18,
    userLimit: 25,
  };

  const storagePercentage = (billing.storageUsed / billing.storageLimit) * 100;

  const usersPercentage = (billing.usersUsed / billing.userLimit) * 100;

  return (
    <Stack mt='lg' gap="lg">
      {/* Current Plan */}
      <Card withBorder>
        <Group justify="space-between">
          <Group>
            <ThemeIcon size={48} radius="xl" variant="light">
              <IconCrown size={24} />
            </ThemeIcon>

            <div>
              <Title order={4}>{billing.currentPlan}</Title>

              <Text size="sm" c="dimmed">
                Your current subscription plan
              </Text>
            </div>
          </Group>

          <Badge color="green" size="lg">
            {billing.status}
          </Badge>
        </Group>
      </Card>

      {/* Billing Details */}
      <Card withBorder>
        <Title order={4} mb="lg">
          Subscription Details
        </Title>

        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Group align="flex-start">
            <ThemeIcon variant="light">
              <IconCalendar size={18} />
            </ThemeIcon>

            <div>
              <Text fw={500}>Renewal Date</Text>

              <Text c="dimmed">{billing.renewalDate}</Text>
            </div>
          </Group>

          <Group align="flex-start">
            <ThemeIcon variant="light">
              <IconCreditCard size={18} />
            </ThemeIcon>

            <div>
              <Text fw={500}>Next Invoice</Text>

              <Text c="dimmed">{billing.nextInvoice}</Text>
            </div>
          </Group>
        </SimpleGrid>
      </Card>

      {/* Usage */}
      <Card withBorder>
        <Title order={4} mb="lg">
          Resource Usage
        </Title>

        <Stack gap="xl">
          <div>
            <Group justify="space-between" mb={6}>
              <Group gap="xs">
                <IconDatabase size={18} />

                <Text fw={500}>Storage Used</Text>
              </Group>

              <Text size="sm">
                {billing.storageUsed} GB / {billing.storageLimit} GB
              </Text>
            </Group>

            <Progress value={storagePercentage} size="lg" radius="xl" />
          </div>

          <Divider />

          <div>
            <Group justify="space-between" mb={6}>
              <Group gap="xs">
                <IconUsers size={18} />

                <Text fw={500}>Users Used</Text>
              </Group>

              <Text size="sm">
                {billing.usersUsed} / {billing.userLimit}
              </Text>
            </Group>

            <Progress value={usersPercentage} size="lg" radius="xl" />
          </div>
        </Stack>
      </Card>

      {/* Upgrade */}
      <Card withBorder>
        <Group justify="space-between">
          <div>
            <Title order={4}>Need More Resources?</Title>

            <Text c="dimmed" mt={4}>
              Upgrade your plan to unlock more users, storage and premium
              features.
            </Text>
          </div>

          <Button size="md">Upgrade Plan</Button>
        </Group>
      </Card>
    </Stack>
  );
}
