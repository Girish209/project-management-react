import { Card, Grid, Text, Title } from "@mantine/core";



export default function Dashboard() {
  return (
    <>
      <Title mb="lg">Dashboard</Title>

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
              Active Tasks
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
