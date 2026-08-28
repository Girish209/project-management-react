import {
  Avatar,
  Card,
  Grid,
  Group,
//   Progress,
//   SimpleGrid,
  Stack,
  Text,
//   ThemeIcon,
  Title,
} from "@mantine/core";
// import { IconCalendar, IconChecklist, IconUsers } from "@tabler/icons-react";
// import { projectDetails } from "../mock/project.mock";
import { projectMembers } from "../mock/member.mock";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store/store";

export default function ProjectOverviewTab() {
  const projectDetails = useSelector(
    (state: RootState) => state.project.selectedProject,
  );
  return (
    <Stack gap="lg" mt={10}>
      {/* About */}
      <Card withBorder>
        <Title order={4} mb="md">
          About Project
        </Title>

        <Text c="dimmed">{projectDetails?.description}</Text>
      </Card>

      {/* Stats */}
      {/* <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
        <Card withBorder>
          <Group>
            <ThemeIcon size="lg" variant="light">
              <IconChecklist size={18} />
            </ThemeIcon>

            <div>
              <Text size="sm" c="dimmed">
                Tasks
              </Text>

              <Text fw={700}>
                {projectDetails.completedTaskCount}/{projectDetails.taskCount}
              </Text>
            </div>
          </Group>
        </Card>

        <Card withBorder>
          <Group>
            <ThemeIcon size="lg" variant="light">
              <IconUsers size={18} />
            </ThemeIcon>

            <div>
              <Text size="sm" c="dimmed">
                Team Members
              </Text>

              <Text fw={700}>{projectDetails.memberCount}</Text>
            </div>
          </Group>
        </Card>

        <Card withBorder>
          <Group>
            <ThemeIcon size="lg" variant="light">
              <IconCalendar size={18} />
            </ThemeIcon>

            <div>
              <Text size="sm" c="dimmed">
                Duration
              </Text>

              <Text fw={700}>Jun 2026 - Sep 2026</Text>
            </div>
          </Group>
        </Card>
      </SimpleGrid> */}

      {/* Progress */}
      {/* <Card withBorder>
        <Group justify="space-between" mb="xs">
          <Title order={5}>Project Progress</Title>

          <Text fw={600}>{projectDetails.progress}%</Text>
        </Group>

        <Progress value={projectDetails.progress} size="lg" radius="xl" />
      </Card> */}

      {/* Timeline */}
      <Card withBorder>
        <Title order={4} mb="md">
          Timeline
        </Title>

        <Grid>
          <Grid.Col span={6}>
            <Text size="sm" c="dimmed">
              Start Date
            </Text>

            <Text fw={500}>{projectDetails?.start_date}</Text>
          </Grid.Col>

          <Grid.Col span={6}>
            <Text size="sm" c="dimmed">
              End Date
            </Text>

            <Text fw={500}>{projectDetails?.end_date}</Text>
          </Grid.Col>
        </Grid>
      </Card>

      {/* Team */}
      <Card withBorder>
        <Title order={4} mb="md">
          Team Members
        </Title>

        <Group>
          {projectMembers.map((member) => (
            <Avatar key={member.id} name={member.name} radius="xl" />
          ))}
        </Group>

        <Text mt="md" size="sm" c="dimmed">
          {projectMembers.length} team members working on this project.
        </Text>
      </Card>
    </Stack>
  );
}
