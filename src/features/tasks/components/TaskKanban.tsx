import { Badge, Card, Group, ScrollArea, Stack, Text, Title } from "@mantine/core";
import type { Task } from "../types/task.types";

const COLUMNS = [
  {
    id: "todo",
    title: "Todo",
    color: "gray",
  },
  {
    id: "in_progress",
    title: "In Progress",
    color: "blue",
  },
  {
    id: "review",
    title: "Review",
    color: "yellow",
  },
  {
    id: "done",
    title: "Done",
    color: "green",
  },
] as const;

const PRIORITY_COLORS = {
  low: "gray",
  medium: "yellow",
  high: "orange",
  critical: "red",
};

interface TaskKanbanProps {
  tasks: Task[];
  onView: (task: Task) => void;
}

export default function TaskKanban({ tasks, onView }: TaskKanbanProps) {
  return (
    <ScrollArea>
      <Group align="flex-start" wrap="nowrap">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);
          return (
            <Stack key={column.id} w={320}>
              <Group justify="space-between">
                <Title order={4}>{column.title}</Title>

                <Badge color={column.color}>{columnTasks.length}</Badge>
              </Group>

              {columnTasks.map((task) => (
                <Card
                  key={task.id}
                  withBorder
                  shadow="sm"
                  onClick={() => onView(task)}
                >
                  <Stack gap="xs">
                    <Text fw={600}>{task.title}</Text>

                    <Text size="sm" c="dimmed">
                      {task.description}
                    </Text>

                    <Group justify="space-between">
                      <Badge color={PRIORITY_COLORS[task.priority]}>
                        {task.priority}
                      </Badge>

                      <Text size="xs" c="dimmed">
                        {task.dueDate}
                      </Text>
                    </Group>
                  </Stack>
                </Card>
              ))}
            </Stack>
          );
        })}
      </Group>
    </ScrollArea>
  );
}
