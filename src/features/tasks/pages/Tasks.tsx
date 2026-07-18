import { useEffect, useMemo, useState } from "react";
import { Button, Group, SegmentedControl, Stack, Text, Title } from "@mantine/core";
import { IconLayoutKanban, IconList, IconPlus } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import TaskFilters from "../components/TaskFilters";
import TaskTable from "../components/TaskTable";
import TaskKanban from "../components/TaskKanban";
import TaskFormModal from "../components/TaskFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import TaskDetailsDrawer from "../components/TaskDetailsDrawer";
import { projectTasks } from "../mock/tasks.mock";
import type { Task } from "../types/task.types";

const PER_PAGE = 6;

export default function Tasks() {
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [project, setProject] = useState<string | null>(null);
  const [assignee, setAssignee] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [createOpened, { open: openCreate, close: closeCreate }] = useDisclosure(false);
  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] = useDisclosure(false);
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] = useDisclosure(false);

  const filteredTasks = useMemo(() => {
    return projectTasks.filter((task) => {
      const matchesSearch = 
        task.title.toLowerCase().includes(search.toLowerCase()) || 
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesProject = !project || task.projectId?.toString() === project;
      const matchesAssignee = !assignee || task.assigneeId.toString() === assignee;
      const matchesPriority = !priority || task.priority === priority;
      const matchesStatus = !status || task.status === status;

      return (
        matchesSearch &&
        matchesProject &&
        matchesAssignee &&
        matchesPriority &&
        matchesStatus
      );
    });
  }, [search, project, assignee, priority, status]);

  const paginatedTasks = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filteredTasks.slice(start, start + PER_PAGE);
  }, [filteredTasks, page]);

  useEffect(() => {
    setPage(1);
  }, [search, project, assignee, priority, status]);

  const handleEdit = (task: Task) => {
    setSelectedTask(task);
    openEdit();
  };

  const handleDeleteClick = (task: Task) => {
    setSelectedTask(task);
    openDelete();
  };

  const handleDelete = () => {
    console.log(selectedTask);
    closeDelete();
  };

  const handleView = (task: Task) => {
    setSelectedTask(task);
    openDrawer();
  };

  return (
    <>
      <TaskFormModal
        opened={createOpened}
        onClose={closeCreate}
        mode="create"
      />
      {selectedTask && (
        <TaskFormModal
          opened={editOpened}
          onClose={closeEdit}
          mode="edit"
          initialValues={{
            title: selectedTask.title,
            description: selectedTask.description,
            projectId: selectedTask.projectId.toString(),
            assigneeId: selectedTask.assigneeId.toString(),
            priority: selectedTask.priority,
            status: selectedTask.status,
            dueDate: new Date(selectedTask.dueDate),
            // workload: selectedTask.workload,
          }}
        />
      )}
      <DeleteConfirmationModal
        opened={deleteOpened}
        onClose={closeDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onConfirm={handleDelete}
      />
      {selectedTask && (
        <TaskDetailsDrawer
          opened={drawerOpened}
          onClose={closeDrawer}
          task={selectedTask}
        />
      )}

      <Stack>
        <Group justify="space-between">
          <div>
            <Title>Tasks</Title>
            <Text c="dimmed">Manage all organization tasks.</Text>
          </div>

          <Button leftSection={<IconPlus size={16} />} onClick={openCreate}>
            Create Task
          </Button>
        </Group>

        <Group justify="space-between">
          <TaskFilters
            search={search}
            setSearch={setSearch}
            project={project}
            setProject={setProject}
            assignee={assignee}
            setAssignee={setAssignee}
            priority={priority}
            setPriority={setPriority}
            status={status}
            setStatus={setStatus}
          />

          <SegmentedControl
            value={view}
            onChange={setView}
            data={[
              {
                value: "list",
                label: (
                  <Group gap={4}>
                    <IconList size={16} />
                    List
                  </Group>
                ),
              },
              {
                value: "kanban",
                label: (
                  <Group gap={3} wrap="nowrap">
                    <IconLayoutKanban size={16} />
                    <span>Kanban</span>
                  </Group>
                ),
              },
            ]}
          />
        </Group>

        {view === "list" ? (
          <TaskTable
            tasks={paginatedTasks}
            page={page}
            totalPages={Math.ceil(filteredTasks.length / PER_PAGE)}
            onPageChange={setPage}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        ) : (
          <TaskKanban tasks={filteredTasks} onView={handleView} />
        )}
      </Stack>
    </>
  );
}
