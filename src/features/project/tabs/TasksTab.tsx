import { useMemo, useState } from "react";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconEdit, IconPlus, IconSearch, IconTrash } from "@tabler/icons-react";

import { projectTasks } from "../mock/task.mock"; 
import { projectMembers } from "../mock/member.mock";
import { useDisclosure } from "@mantine/hooks";
import TaskFormModal from "../components/TaskFormModal";
import type { ProjectTask } from "../types/task.types";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

const STATUS_CONFIG = {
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
  done: {
    label: "Done",
    color: "green",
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

export default function TasksTab() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [task, setSelectedTask] = useState<ProjectTask | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [editOpened, {open: openEdit, close: closeEdit}] = useDisclosure(false);
  const [addOpened, {open: openAdd, close: closeAdd}] = useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] = useDisclosure(false);

  const handleEdit = (task: ProjectTask) => {
    console.log(task)
    setSelectedTask(task);
    openEdit();
  }

  const filteredTasks = useMemo(() => {
    return projectTasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = !status || task.status === status;

      const matchesPriority = !priority || task.priority === priority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [search, status, priority]);

  const handleDeleteClick = (task: ProjectTask) => {
    setSelectedTask(task);
    openDelete();
    
  }

  const handleDeleteTask = (id: number) => {
    console.log("Deleting Task :"+ id);
  }

  return (
    <>
      <TaskFormModal opened={addOpened} onClose={closeAdd} mode="create" />
      {task && (
        <TaskFormModal
          opened={editOpened}
          onClose={closeEdit}
          mode="edit"
          initialValues={task}
        />
      )}

      <DeleteConfirmationModal
        opened={deleteOpened}
        onClose={closeDelete}
        title="Delete Task"
        message="Are you sure?"
        onConfirm={() => {
          if(task){
            handleDeleteTask(task.id)
          }
        }}
      />
      
      <Stack mt={10}>
        <Group justify="space-between">
          <Title order={4}>Tasks</Title>

          <Button leftSection={<IconPlus size={16} />} onClick={openAdd}>
            Add Task
          </Button>
        </Group>

        <Card withBorder>
          <Group grow>
            <TextInput
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
            />

            <Select
              placeholder="Status"
              data={[
                {
                  value: "todo",
                  label: "Todo",
                },
                {
                  value: "in_progress",
                  label: "In Progress",
                },
                {
                  value: "review",
                  label: "Review",
                },
                {
                  value: "done",
                  label: "Done",
                },
              ]}
              value={status}
              onChange={setStatus}
              clearable
            />

            <Select
              placeholder="Priority"
              data={[
                {
                  value: "low",
                  label: "Low",
                },
                {
                  value: "medium",
                  label: "Medium",
                },
                {
                  value: "high",
                  label: "High",
                },
                {
                  value: "critical",
                  label: "Critical",
                },
              ]}
              value={priority}
              onChange={setPriority}
              clearable
            />
          </Group>
        </Card>

        <Card withBorder p={0}>
          <Table striped highlightOnHover verticalSpacing="md">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Task</Table.Th>
                <Table.Th>Assignee</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Priority</Table.Th>
                <Table.Th>Due Date</Table.Th>
                <Table.Th>Workload</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {filteredTasks.map((task) => {
                const assignee = projectMembers.find(
                  (m) => m.id === task.assigneeId,
                );

                return (
                  <Table.Tr key={task.id}>
                    <Table.Td>
                      <div>
                        <Text fw={500}>{task.title}</Text>

                        <Text size="sm" c="dimmed">
                          {task.description}
                        </Text>
                      </div>
                    </Table.Td>

                    <Table.Td>{assignee?.name}</Table.Td>

                    <Table.Td>
                      <Badge color={STATUS_CONFIG[task.status].color}>
                        {STATUS_CONFIG[task.status].label}
                      </Badge>
                    </Table.Td>

                    <Table.Td>
                      <Badge color={PRIORITY_CONFIG[task.priority].color}>
                        {PRIORITY_CONFIG[task.priority].label}
                      </Badge>
                    </Table.Td>

                    <Table.Td>{task.dueDate}</Table.Td>

                    <Table.Td>{task.workload}h</Table.Td>

                    <Table.Td>
                      <Group gap="xs">
                        <ActionIcon
                          variant="light"
                          onClick={() => {
                            handleEdit(task);
                          }}
                        >
                          <IconEdit size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="light"
                          onClick={() => {
                            handleDeleteClick(task);
                          }}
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
      </Stack>
    </>
  );
}
