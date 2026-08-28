import {
  ActionIcon,
  Alert,
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Flex,
  Grid,
  Group,
  Loader,
  Menu,
  Text,
  TextInput,
  Title,
  type BadgeProps,
} from "@mantine/core";
import {
  IconDeviceLaptop,
  IconFilter,
  IconMoon,
  IconPlus,
  IconSun,
} from "@tabler/icons-react";
// import { projects } from "../mock/project.mock";
import {
  type CreateProjectPayload,
  type Project,
  type ProjectStatus,
} from "../types/project.types";
import { Link } from "react-router-dom";
import { useDisclosure } from "@mantine/hooks";
import ProjectFormModal from "../components/ProjectFormModal";
import { useProject } from "../hooks/useProject";
import { useEffect } from "react";
import { useAppDispatch } from "../../../app/store/hooks";
import { clearCurrentProject } from "../../../app/store/slices/projectSlice";

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; color: BadgeProps["color"] }
> = {
  active: {
    label: "Active",
    color: "green",
  },
  completed: {
    label: "Completed",
    color: "blue",
  },
  on_hold: {
    label: "On Hold",
    color: "yellow",
  },
  archived: {
    label: "Archieved",
    color: "red",
  },
  planning: {
    label: "Planning",
    color: "cyan",
  },
};

export default function ProjectList() {
  const dispatch = useAppDispatch();
  const { getProjects, createProject } = useProject();
  const { data, isLoading, isError, error } = getProjects;

  useEffect(()=> {
    dispatch(clearCurrentProject());
  }, []);

  const projects = data?.data ?? [];
  const [addOpened, { open: openAdd, close: closeAdd }] = useDisclosure();
  return (
    <>
      <ProjectFormModal
        opened={addOpened}
        onClose={closeAdd}
        mode="create"
        onSubmit={(payload) =>
          createProject.mutate(payload as CreateProjectPayload)
        }
      />
      <Title mb="lg">Projects</Title>
      <Flex justify="end" align="center" gap={16} mr={20}>
        <TextInput placeholder="Search Projects"></TextInput>
        <Menu shadow="md" width={180}>
          <Menu.Target>
            <ActionIcon variant="subtle">
              <IconFilter />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Label>Filter by Status</Menu.Label>
            {/* <Menu.Label>By Status</Menu.Label> */}
            <Menu.Item leftSection={<IconSun size={16} />}>Active</Menu.Item>
            <Menu.Item leftSection={<IconMoon size={16} />}>On hold</Menu.Item>
            <Menu.Item leftSection={<IconMoon size={16} />}>
              Completed
            </Menu.Item>
            <Menu.Item leftSection={<IconMoon size={16} />}>Planning</Menu.Item>
            <Menu.Item leftSection={<IconDeviceLaptop size={16} />}>
              Archieved
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
        <Button
          variant="light"
          leftSection={<IconPlus size={16} />}
          onClick={openAdd}
        >
          Add
        </Button>
      </Flex>
      {isLoading && (
        <Center py="xl">
          <Loader aria-label="Loading projects" />
        </Center>
      )}

      {isError && (
        <Alert color="red" title="Unable to load projects" mb="md">
          {error instanceof Error ? error.message : "Please try again later."}
        </Alert>
      )}

      {!isLoading && !isError && (
        <Grid>
          {projects.map((project: Project) => (
            <Grid.Col key={project.id} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
              <Card
                withBorder
                shadow="sm"
                radius="md"
                p="lg"
                component={Link}
                to={`/projects/${project.id}`}
              >
                <Group justify="space-between" mb="xs">
                  <Text fw={600}>{project.name}</Text>

                  <Badge
                    color={
                      project.status === "active"
                        ? "green"
                        : project.status === "completed"
                          ? "blue"
                          : "gray"
                    }
                  >
                    {STATUS_CONFIG[project.status].label}
                  </Badge>
                </Group>

                <Text size="sm" c="dimmed" mb="md">
                  {project.key}
                </Text>

                <Text size="xs" c="dimmed" mb={4}>
                  Progress
                </Text>

                {/* <Progress value={project.progress} mb="md" /> */}

                <Group justify="space-between" mb="xs">
                  <Text size="sm">Tasks</Text>
                  <Text size="sm" fw={500}>
                    {project.completedTaskCount}/{project.taskCount}
                  </Text>
                </Group>

                <Group justify="space-between" mb="xs">
                  <Text size="sm">Members</Text>
                  <Text size="sm" fw={500}>
                    {project.memberCount}
                  </Text>
                </Group>

                <Divider my="sm" />

                <Text size="xs" c="dimmed">
                  Start: {project.start_date}
                </Text>

                <Text size="xs" c="dimmed">
                  End: {project.end_date}
                </Text>
              </Card>
            </Grid.Col>
          ))}
        </Grid>
      )}
    </>
  );
}
