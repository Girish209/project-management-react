import { Avatar, Badge, Group, Progress, Table, Text } from "@mantine/core";
// import type { Task } from "../../types/task.types";
import type { ProjectTask } from "../../project/types/task.types";

interface TaskReportTableProps {
  tasks: ProjectTask[];
}

const statusColors = {
  todo: "gray",
  in_progress: "blue",
  review: "yellow",
  done: "green",
} as const;

const priorityColors = {
  low: "green",
  medium: "blue",
  high: "orange",
  critical: "red",
} as const;

const progressMap = {
  todo: 0,
  in_progress: 50,
  review: 80,
  done: 100,
} as const;

export default function TaskReportTable({ tasks }: TaskReportTableProps) {
  return (
    <Table striped highlightOnHover verticalSpacing="md">
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Task</Table.Th>
          <Table.Th>Project</Table.Th>
          <Table.Th>Assignee</Table.Th>
          <Table.Th>Priority</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Due Date</Table.Th>
          <Table.Th>Workload</Table.Th>
          <Table.Th>Progress</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {tasks.map((task) => (
          <Table.Tr key={task.id}>
            {/* Task */}

            <Table.Td>
              <Text fw={500}>{task.title}</Text>

              <Text size="xs" c="dimmed">
                {task.description}
              </Text>
            </Table.Td>

            {/* Project */}

            <Table.Td>{task.title}</Table.Td>

            {/* Assignee */}

            <Table.Td>
              <Group gap="xs">
                <Avatar size="sm">{task.assigneeId}</Avatar>

                <Text size="sm">{task.assigneeId}</Text>
              </Group>
            </Table.Td>

            {/* Priority */}

            <Table.Td>
              <Badge color={priorityColors[task.priority]} variant="light">
                {task.priority.replace("_", " ")}
              </Badge>
            </Table.Td>

            {/* Status */}

            <Table.Td>
              <Badge color={statusColors[task.status]} variant="light">
                {task.status.replace("_", " ")}
              </Badge>
            </Table.Td>

            {/* Due Date */}

            <Table.Td>{task.dueDate}</Table.Td>

            {/* Workload */}

            <Table.Td>{task.workload} hrs</Table.Td>

            {/* Progress */}

            <Table.Td miw={170}>
              <Group gap="xs">
                <Progress
                  flex={1}
                  radius="xl"
                  value={progressMap[task.status]}
                />

                <Text size="xs" fw={600}>
                  {progressMap[task.status]}%
                </Text>
              </Group>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
