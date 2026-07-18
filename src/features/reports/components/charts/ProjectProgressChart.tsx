import {
  Badge,
  Group,
  Paper,
  Progress,
  Stack,
  Text,
} from "@mantine/core";

const projects = [
  {
    id: 1,
    name: "Project Management System",
    progress: 65,
    status: "Active",
  },
  {
    id: 2,
    name: "CRM System",
    progress: 45,
    status: "Active",
  },
  {
    id: 3,
    name: "HR Management",
    progress: 92,
    status: "Completed",
  },
  {
    id: 4,
    name: "Inventory System",
    progress: 20,
    status: "Planning",
  },
];

export default function ProjectProgressChart() {
  return (
    <Paper p="md" withBorder radius="md" h="100%">
      <Stack gap="lg">
        {projects.map((project) => (
          <div key={project.id}>
            <Group justify="space-between" mb={4}>
              <Text fw={500}>{project.name}</Text>

              <Badge
                color={
                  project.status === "Completed"
                    ? "green"
                    : project.status === "Active"
                      ? "blue"
                      : "gray"
                }
              >
                {project.status}
              </Badge>
            </Group>

            <Progress value={project.progress} />

            <Group justify="space-between" mt={4}>
              <Text size="xs" c="dimmed">
                {project.progress}% Complete
              </Text>
            </Group>
          </div>
        ))}
      </Stack>
    </Paper>
  );
}
