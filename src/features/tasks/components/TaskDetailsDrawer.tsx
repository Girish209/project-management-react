import { Badge, Divider, Drawer, Group, Stack, Tabs, Text, Title } from "@mantine/core";
import type { Task, TaskStatus } from "../types/task.types";

interface TaskDetailsDrawerProps {
  opened: boolean;
  onClose: () => void;
  task: Task;
}

const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string }> = {
  todo: {
    label: "Todo",
    color: "gray",
  },
  in_progress: {
    label: "In Progress",
    color: "blue",
  },
  review: {
    label: "Review",
    color: "yellow",
  },
  completed: {
    label: "Completed",
    color: "green",
  },
  blocked: {
    label: "Blocked",
    color: "red",
  },
} as const;

const PRIORITY_CONFIG = {
  low: {
    label: "Low",
    color: "gray",
  },
  medium: {
    label: "Medium",
    color: "yellow",
  },
  high: {
    label: "High",
    color: "orange",
  },
  critical: {
    label: "Critical",
    color: "red",
  },
} as const;

export default function TaskDetailsDrawer({
  opened,
  onClose,
  task,
}: TaskDetailsDrawerProps) {
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="xl"
      title={<Title order={3}>Task Details</Title>}
    >
      <Stack>
        <Group justify="space-between">
          <Title order={2}>{task.title}</Title>

          <Badge color={PRIORITY_CONFIG[task.priority].color}>
            {PRIORITY_CONFIG[task.priority].label}
          </Badge>
        </Group>

        <Tabs defaultValue="overview">
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="activity">Activity</Tabs.Tab>
            <Tabs.Tab value="comments">Comments</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="overview" pt="md">
            <Stack>
              <Group justify="space-between">
                <Text fw={600}>Project</Text>
                <Text>{task.project}</Text>
              </Group>

              <Divider />

              <Group justify="space-between">
                <Text fw={600}>Assignee</Text>
                <Text>{task.assignee}</Text>
              </Group>

              <Divider />

              <Group justify="space-between">
                <Text fw={600}>Status</Text>

                <Badge color={STATUS_CONFIG[task.status].color}>
                  {STATUS_CONFIG[task.status].label}
                </Badge>
              </Group>

              <Divider />

              <Group justify="space-between">
                <Text fw={600}>Priority</Text>

                <Badge color={PRIORITY_CONFIG[task.priority].color}>
                  {PRIORITY_CONFIG[task.priority].label}
                </Badge>
              </Group>

              <Divider />

              <Group justify="space-between">
                <Text fw={600}>Due Date</Text>
                <Text>{task.dueDate}</Text>
              </Group>

              <Divider />

              <Group justify="space-between">
                <Text fw={600}>Estimated Hours</Text>
                {/* <Text>{task.workload} hrs</Text> */}
              </Group>

              <Divider />

              <Stack gap={4}>
                <Text fw={600}>Description</Text>

                <Text c="dimmed">{task.description}</Text>
              </Stack>
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="activity" pt="md">
            <Stack>
              <Text fw={500}>Task Created</Text>

              <Text size="sm" c="dimmed">
                John Doe created this task.
              </Text>

              <Divider />

              <Text fw={500}>Status Updated</Text>

              <Text size="sm" c="dimmed">
                Sarah changed status to Review.
              </Text>

              <Divider />

              <Text fw={500}>Assigned</Text>

              <Text size="sm" c="dimmed">
                Assigned to Rahul Sharma.
              </Text>
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="comments" pt="md">
            <Stack>
              <Text fw={500}>John Doe</Text>

              <Text c="dimmed">Please complete before Friday.</Text>

              <Divider />

              <Text fw={500}>Sarah Wilson</Text>

              <Text c="dimmed">UI is ready. Waiting for API.</Text>
            </Stack>
          </Tabs.Panel>
        </Tabs>
      </Stack>
    </Drawer>
  );
}
