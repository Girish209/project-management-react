import { ActionIcon, Avatar, Badge, Card, Group, Pagination, Table, Text } from "@mantine/core";
import { IconEye, IconEdit, IconTrash } from "@tabler/icons-react";
import type { Task, TaskStatus } from "../types/task.types";
import { projectMembers } from "../mock/member.mock";
import { projectDetails } from "../mock/project.mock";

interface TaskTableProps {
  tasks: Task[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; color: string }
> = {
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
};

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
};

export default function TaskTable({
  tasks,
  page,
  totalPages,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}: TaskTableProps) {
  return (
    <>
      <Card withBorder p={0}>
        <Table striped highlightOnHover verticalSpacing="md">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Task</Table.Th>
              <Table.Th>Project</Table.Th>
              <Table.Th>Assignee</Table.Th>
              <Table.Th>Priority</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Due Date</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {tasks.map((task) => {
              const assignee = projectMembers.find(
                (member) => member.id === task.assigneeId,
              );
              return (
                <Table.Tr key={task.id}>
                  <Table.Td>
                    <div>
                      <Text fw={600}>{task.title}</Text>

                      <Text size="sm" c="dimmed">
                        {task.description}
                      </Text>
                    </div>
                  </Table.Td>

                  <Table.Td>{projectDetails.name}</Table.Td>

                  <Table.Td>
                    <Group gap="xs">
                      <Avatar radius="xl">{assignee?.name.charAt(0)}</Avatar>

                      <Text>{assignee?.name}</Text>
                    </Group>
                  </Table.Td>

                  <Table.Td>
                    <Badge color={PRIORITY_CONFIG[task.priority].color}>
                      {PRIORITY_CONFIG[task.priority].label}
                    </Badge>
                  </Table.Td>

                  <Table.Td>
                    <Badge color={STATUS_CONFIG[task.status].color}>
                      {STATUS_CONFIG[task.status].label}
                    </Badge>
                  </Table.Td>

                  <Table.Td>{task.dueDate}</Table.Td>

                  <Table.Td>
                    <Group gap={4}>
                      <ActionIcon
                        variant="light"
                        color="blue"
                        onClick={() => onView(task)}
                      >
                        <IconEye size={16} />
                      </ActionIcon>

                      <ActionIcon
                        variant="light"
                        color="yellow"
                        onClick={() => onEdit(task)}
                      >
                        <IconEdit size={16} />
                      </ActionIcon>

                      <ActionIcon
                        variant="light"
                        color="red"
                        onClick={() => onDelete(task)}
                      >
                        <IconTrash size={16} />
                      </ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              );
            })}
          </Table.Tbody>
        </Table>
      </Card>

      <Group justify="flex-end">
        <Pagination value={page} onChange={onPageChange} total={totalPages} />
      </Group>
    </>
  );
}
