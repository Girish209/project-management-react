import {
  Badge,
  Card,
  Center,
  Grid,
  Group,
  Alert,
  Loader,
  Progress,
  RingProgress,
  SimpleGrid,
  Stack,
  Table,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconAlertTriangle,
  IconCalendarEvent,
  IconChecklist,
  IconFolder,
  IconUsers,
} from "@tabler/icons-react";
import "./OrganizationDashboard.css";
import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "../../../app/store/hooks";
import { organizationApi } from "../api/organizationApi";
import type { ProjectStatus } from "../types/organization.types";

const statusLabels: Record<ProjectStatus, string> = {
  planning: "Planning",
  active: "Active",
  on_hold: "On hold",
  completed: "Completed",
};
const statusColors: Record<ProjectStatus, string> = {
  planning: "blue",
  active: "teal",
  on_hold: "orange",
  completed: "gray",
};
const priorityColors = { high: "red", medium: "orange", low: "gray" } as const;

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  icon: typeof IconFolder;
  tone: string;
}) {
  return (
    <Card className="metric-card" withBorder>
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Text className="eyebrow">{label}</Text>
          <Text className="metric-value">{value}</Text>
          <Text size="xs" c="dimmed">
            {detail}
          </Text>
        </Stack>
        <ThemeIcon size={38} radius="md" variant="light" color={tone}>
          <Icon size={20} stroke={1.8} />
        </ThemeIcon>
      </Group>
    </Card>
  );
}

export default function OrganizationDashboard() {
  const organizationId =
    useAppSelector((state) => state.organization.organizationId) ??
    localStorage.getItem("organizationId");
  const {
    data: dashboardResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["organization-dashboard", organizationId],
    queryFn: () => organizationApi.dashboard(organizationId as string),
    enabled: Boolean(organizationId),
  });
  const dashboard = dashboardResponse?.data;

  if (!organizationId) {
    return (
      <Alert color="orange" title="No organization selected">
        Select or create an organization before viewing its dashboard.
      </Alert>
    );
  }

  if (isLoading) {
    return (
      <Center mih={240}>
        <Loader color="teal" />
      </Center>
    );
  }

  if (isError || !dashboard) {
    return (
      <Alert color="red" title="Unable to load dashboard">
        The organization dashboard could not be loaded. Please try again.
      </Alert>
    );
  }

  const totalTasks = Object.values(dashboard.task_status).reduce(
    (sum, value) => sum + value,
    0,
  );
  const completionRate = Math.round(
    totalTasks > 0
      ? ((dashboard.task_status.completed ?? 0) / totalTasks) * 100
      : 0,
  );
  const totalProjects = dashboard.overview.projects;
  const activeProjects = dashboard.project_status.active ?? 0;

  return (
    <Stack className="organization-dashboard" gap="xl">
      <Group justify="space-between" align="flex-end">
        <Stack gap={5}>
          <Text className="eyebrow">Organization overview</Text>
          <Title order={1}>{dashboard.organization.name}</Title>
          <Text c="dimmed">
            A focused view of delivery health, team capacity, and what needs
            attention.
          </Text>
        </Stack>
        <Badge
          variant="light"
          color="teal"
          leftSection={<IconCalendarEvent size={14} />}
        >
          Updated just now
        </Badge>
      </Group>
      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="md">
        <MetricCard
          label="Active projects"
          value={`${dashboard.overview.active_projects}`}
          detail={`of ${dashboard.overview.projects} total projects`}
          icon={IconFolder}
          tone="teal"
        />
        <MetricCard
          label="Open tasks"
          value={`${dashboard.overview.open_tasks}`}
          detail={`${completionRate}% completed overall`}
          icon={IconChecklist}
          tone="blue"
        />
        <MetricCard
          label="Team members"
          value={`${dashboard.overview.members}`}
          detail="Across all active teams"
          icon={IconUsers}
          tone="violet"
        />
        <MetricCard
          label="Needs attention"
          value={`${dashboard.overview.overdue_tasks}`}
          detail="Overdue tasks"
          icon={IconAlertTriangle}
          tone="red"
        />
      </SimpleGrid>
      <Grid>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Card className="dashboard-panel" withBorder h="100%">
            <Group justify="space-between" mb="xl">
              <Stack gap={3}>
                <Title order={3}>Project health</Title>
                <Text size="sm" c="dimmed">
                  Where your active work stands today.
                </Text>
              </Stack>
              <RingProgress
                sections={[
                  {
                    value: Math.round(
                      (totalProjects > 0 ? activeProjects / totalProjects : 0) *
                        100,
                    ),
                    color: "teal",
                  },
                ]}
                label={
                  <Text ta="center" fw={700} size="lg">
                    {dashboard.overview.active_projects}
                  </Text>
                }
              />
            </Group>
            <Stack gap="lg">
              {(Object.keys(statusLabels) as ProjectStatus[]).map((status) => (
                <Stack key={status} gap={6}>
                  <Group justify="space-between">
                    <Group gap="xs">
                      <span className={`status-dot status-${status}`} />
                      <Text size="sm">{statusLabels[status]}</Text>
                    </Group>
                    <Text size="sm" fw={600}>
                      {dashboard.project_status[status] ?? 0}
                    </Text>
                  </Group>
                  <Progress
                    value={
                      (totalProjects > 0
                        ? (dashboard.project_status[status] ?? 0) /
                          totalProjects
                        : 0) * 100
                    }
                    color={statusColors[status]}
                    size="sm"
                  />
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card className="dashboard-panel" withBorder h="100%">
            <Title order={3} mb={3}>
              Task momentum
            </Title>
            <Text size="sm" c="dimmed" mb="lg">
              Completion across the organization.
            </Text>
            <Group align="center" wrap="nowrap" mb="xl">
              <RingProgress
                size={132}
                thickness={13}
                roundCaps
                sections={[{ value: completionRate, color: "blue" }]}
                label={
                  <Text ta="center" fw={700} size="xl">
                    {completionRate}%
                  </Text>
                }
              />
              <Stack gap={8}>
                <Text size="sm">
                  <b>{dashboard.task_status.completed}</b> completed
                </Text>
                <Text size="sm">
                  <b>{dashboard.task_status.in_progress}</b> in progress
                </Text>
                <Text size="sm">
                  <b>{dashboard.task_status.review}</b> awaiting review
                </Text>
              </Stack>
            </Group>
            <Badge
              color="red"
              variant="light"
              leftSection={<IconAlertTriangle size={13} />}
            >
              {dashboard.overview.overdue_tasks} overdue tasks need review
            </Badge>
          </Card>
        </Grid.Col>
      </Grid>
      <Grid>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Card className="dashboard-panel" withBorder>
            <Group justify="space-between" mb="md">
              <Title order={3}>Upcoming deadlines</Title>
              <Text size="sm" c="dimmed">
                Next 7 days
              </Text>
            </Group>
            <Stack gap={0}>
              {dashboard.upcoming_deadlines.map((task) => (
                <Group
                  key={task.id}
                  className="deadline-row"
                  justify="space-between"
                  wrap="nowrap"
                >
                  <Group gap="sm" wrap="nowrap" miw={0}>
                    <ThemeIcon
                      variant="light"
                      color={
                        priorityColors[
                          task.priority as keyof typeof priorityColors
                        ]
                      }
                      size={32}
                    >
                      <IconCalendarEvent size={16} />
                    </ThemeIcon>
                    <Stack gap={2} miw={0}>
                      <Text size="sm" fw={600} truncate>
                        {task.title}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {task.project} · {task.priority} priority
                      </Text>
                    </Stack>
                  </Group>
                  <Text
                    size="sm"
                    fw={600}
                    c={task.due_date === "Today" ? "red" : undefined}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {task.due_date}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card className="dashboard-panel" withBorder>
            <Title order={3} mb="md">
              Recent projects
            </Title>
            <Stack gap="md">
              {dashboard.recent_projects.map((project) => (
                <Stack key={project.id} gap={6}>
                  <Group justify="space-between">
                    <Group gap="xs">
                      <Badge size="sm" variant="filled" color="dark">
                        {project.key}
                      </Badge>
                      <Text size="sm" fw={600}>
                        {project.name}
                      </Text>
                    </Group>
                    <Badge
                      size="sm"
                      variant="light"
                      color={statusColors[project.status]}
                    >
                      {statusLabels[project.status]}
                    </Badge>
                  </Group>
                  <Progress
                    value={project.progress}
                    color={statusColors[project.status]}
                    size="xs"
                  />
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
      <Card className="dashboard-panel" withBorder>
        <Group justify="space-between" mb="md">
          <Title order={3}>Project activity</Title>
          <Text size="sm" c="dimmed">
            Recently updated
          </Text>
        </Group>
        <Table.ScrollContainer minWidth={520}>
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Project</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Progress</Table.Th>
                <Table.Th>Last update</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {dashboard.recent_projects.map((project) => (
                <Table.Tr key={project.id}>
                  <Table.Td>
                    <Text size="sm" fw={600}>
                      {project.name}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Badge variant="light" color={statusColors[project.status]}>
                      {statusLabels[project.status]}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs" wrap="nowrap">
                      <Progress
                        value={project.progress}
                        color={statusColors[project.status]}
                        size="sm"
                        w={100}
                      />
                      <Text size="xs" c="dimmed">
                        {project.progress}%
                      </Text>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" c="dimmed">
                      {project.updated_at}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Card>
    </Stack>
  );
}
