import {
  Badge,
  Button,
  Card,
  Grid,
  Group,
  // Progress,
  Stack,
  Tabs,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useNavigate, useParams } from "react-router-dom";
import ProjectOverviewTab from "../tabs/ProjectOverviewTab";
import MembersTab from "../tabs/MembersTab";
import {
  IconCalendar,
  IconCheckFilled,
  IconChecklist,
  IconEdit,
  IconTrash,
  IconUsers,
} from "@tabler/icons-react";
import TasksTab from "../tabs/TasksTab";
import ActivityTab from "../tabs/ActivityTab";
import { useDisclosure } from "@mantine/hooks";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import ProjectFormModal from "../components/ProjectFormModal";
import { useProject } from "../hooks/useProject";
import type { UpdateProjectPayload } from "../types/project.types";
import { useEffect } from "react";
import { useAppDispatch } from "../../../app/store/hooks";
import { setCurrentProject } from "../../../app/store/slices/projectSlice";

export default function ProjectDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { getProject, updateProject, deleteProject } = useProject(id);
  const { data, isLoading, isError } = getProject;
  useEffect(() => {
    const project = data?.data;
    if(!project) return;
    dispatch(setCurrentProject(project));
  },[data]);
  const project = data?.data;

  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);

  const handleDeleteProject = () => {
    if (!project) return;

    deleteProject.mutate(project.id, {
      onSuccess: () => {
        closeDelete();
        navigate("/projects");
      },
    });
  };

  return (
    <>
      {isLoading && <Text>Loading project...</Text>}
      {isError && <Text c="red">Unable to load project.</Text>}
      {!project && !isLoading && !isError && <Text>Project not found.</Text>}
      {project && (
        <>
          <ProjectFormModal
            opened={editOpened}
            onClose={closeEdit}
            mode="edit"
            initialValues={{
              name: project.name,
              key: project.key,
              description: project.description,
              status: project.status,
              start_date: project.start_date,
              end_date: project.end_date,
            }}
            onSubmit={(payload) => {
              if (!id) return;

              updateProject.mutate({
                id,
                data: payload as UpdateProjectPayload,
              });
            }}
          />

          <DeleteConfirmationModal
            opened={deleteOpened}
            onClose={closeDelete}
            title="Delete Project"
            message={`Are you sure you want to delete "${project.name}"?`}
            onConfirm={handleDeleteProject}
          />
          <Stack>
            <Group justify="space-between">
              <div>
                <Title order={2}>{project.name}</Title>

                <Text c="dimmed">
                  {project.key} • {project.description}
                </Text>
              </div>

              <Group>
                <Badge color="green">Active</Badge>

                <Button
                  variant="light"
                  leftSection={<IconEdit size={16} />}
                  onClick={openEdit}
                >
                  Edit
                </Button>

                <Button
                  color="red"
                  variant="light"
                  leftSection={<IconTrash size={16} />}
                  onClick={openDelete}
                >
                  Delete
                </Button>
              </Group>
            </Group>

            <Grid>
              <Grid.Col span={{ base: 12, md: 3 }}>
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
                        {project.completedTaskCount}/{project.taskCount}
                      </Text>
                    </div>
                  </Group>
                </Card>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 3 }}>
                <Card withBorder>
                  <Group>
                    <ThemeIcon size="lg" variant="light">
                      <IconCheckFilled size={18} />
                    </ThemeIcon>

                    <div>
                      <Text size="sm" c="dimmed">
                        Completed Tasks
                      </Text>

                      <Text fw={700}>{project.completedTaskCount}</Text>
                    </div>
                  </Group>
                </Card>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 3 }}>
                <Card withBorder>
                  <Group>
                    <ThemeIcon size="lg" variant="light">
                      <IconUsers size={18} />
                    </ThemeIcon>

                    <div>
                      <Text size="sm" c="dimmed">
                        Team Members
                      </Text>

                      <Text fw={700}>{project.memberCount}</Text>
                    </div>
                  </Group>
                </Card>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 3 }}>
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
              </Grid.Col>
            </Grid>

            <Card withBorder>
              <Group justify="space-between" mb="sm">
                <Text fw={500}>Project Progress</Text>

                {/* <Text>{project.progress}%</Text> */}
              </Group>

              {/* <Progress value={project.progress} size="lg" /> */}
            </Card>
            <Tabs defaultValue="overview">
              <Tabs.List>
                <Tabs.Tab value="overview">Overview</Tabs.Tab>
                <Tabs.Tab value="tasks">Tasks</Tabs.Tab>
                <Tabs.Tab value="members">Members</Tabs.Tab>
                <Tabs.Tab value="activity">Activity</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="overview">
                <ProjectOverviewTab />
              </Tabs.Panel>
              <Tabs.Panel value="members">
                <MembersTab />
              </Tabs.Panel>
              <Tabs.Panel value="tasks">
                <TasksTab />
              </Tabs.Panel>
              <Tabs.Panel value="activity">
                <ActivityTab />
              </Tabs.Panel>
            </Tabs>
          </Stack>
        </>
      )}
    </>
  );
}
