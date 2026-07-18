import {
  Badge,
  Group,
  Paper,
  Progress,
  Stack,
  Text,
  Title,
} from "@mantine/core";

interface ProjectProgress {
  id: number;
  name: string;
  progress: number;
  status: "active" | "completed" | "planning";
}

interface ProjectProgressCardProps {
  projects: ProjectProgress[];
}

export default function ProjectProgressCard({
  projects,
}: ProjectProgressCardProps) {
  return (
    <Paper withBorder radius="md" p="lg" h="100%">
      <Title order={4} mb="lg">
        Project Progress
      </Title>

      <Stack gap="lg">
        {projects.map((project) => (
          <div key={project.id}>
            <Group justify="space-between" mb={6}>
              <Text fw={500}>{project.name}</Text>

              <Badge
                color={
                  project.status === "completed"
                    ? "green"
                    : project.status === "active"
                      ? "blue"
                      : "gray"
                }
                variant="light"
              >
                {project.status}
              </Badge>
            </Group>

            <Progress value={project.progress} radius="xl" size="lg" />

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
