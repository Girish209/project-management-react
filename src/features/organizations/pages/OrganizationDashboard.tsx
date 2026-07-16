import { Card, Grid, Text, Title } from "@mantine/core";

export default function OrganizationDashboard() {
  return (
    <>
      <Title mb="lg">Organization Dashboard</Title>
      <Grid>
        <Grid.Col span={3}>
          <Card withBorder shadow="sm">
            <Text size="sm" c="dimmed">
              Total Projects
            </Text>

            <Text size="xl" fw={700}>
              12
            </Text>
          </Card>
        </Grid.Col>

        <Grid.Col span={3}>
          <Card withBorder shadow="sm">
            <Text size="sm" c="dimmed">
              Members
            </Text>

            <Text size="xl" fw={700}>
              45
            </Text>
          </Card>
        </Grid.Col>
        <Grid.Col span={3}>
          <Card withBorder shadow="sm">
            <Text size="sm" c="dimmed">
              Storage
            </Text>

            <Text size="xl" fw={700}>
              45
            </Text>
          </Card>
        </Grid.Col>
      </Grid>
    </>
  );
}
