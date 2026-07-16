import {
  Badge,
  Button,
  Card,
  Grid,
  Group,
  Progress,
  Stack,
  Tabs,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useParams } from "react-router-dom";
import ProjectOverviewTab from "../tabs/ProjectOverviewTab";
import MembersTab from "../tabs/MembersTab";
import { IconCalendar, IconCheckFilled, IconChecklist, IconEdit, IconTrash, IconUsers } from "@tabler/icons-react";
import TasksTab from "../tabs/TasksTab";
import ActivityTab from "../tabs/ActivityTab";
import { useDisclosure } from "@mantine/hooks";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import ProjectFormModal from "../components/ProjectFormModal";

export default function ProjectDetails() {
  const { id } = useParams();

  // Replace with actual API/dummy data lookup
  const project = {
    id: Number(id),
    name: "Project Management System",
    key: "PMS",
    description: "Internal project management platform",
    status: "active",
    progress: 65,
    memberCount: 5,
    taskCount: 40,
    completedTaskCount: 26,
  };

  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] = useDisclosure(false);

  const handleDeleteProject = () => {
    console.log("Deleting project:", project.id);

    closeDelete();
  };

  return (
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

            <Text>{project.progress}%</Text>
          </Group>

          <Progress value={project.progress} size="lg" />
        </Card>
        <Tabs defaultValue="tasks">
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
  );
}
