import { Grid, Paper, SimpleGrid, Stack, Title } from "@mantine/core";
import { IconBriefcase, IconChecklist, IconUsersGroup, IconUsers, IconChartPie } from "@tabler/icons-react";
import ReportStatCard from "./ReportStatCard";
import TaskStatusChart from "./charts/TaskStatusChart";
import ProjectProgressChart from "./charts/ProjectProgressChart";
import TeamWorkloadChart from "./charts/TeamWorkloadChart";
import TaskPriorityChart from "./charts/TaskPriorityChart";

export default function OverviewTab() {
    return (
        <Stack gap="lg">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 5 }}>
                <ReportStatCard
                    title="Projects"
                    value={12}
                    color="blue"
                    icon={<IconBriefcase size={24} />}
                    subtitle="8 Active • 4 Completed"
                />
                <ReportStatCard
                    title="Tasks"
                    value={184}
                    color="green"
                    icon={<IconChecklist size={24} />}
                    subtitle="126 Completed"
                />
                <ReportStatCard
                    title="Employees"
                    value={26}
                    color="grape"
                    icon={<IconUsersGroup size={24} />}
                    subtitle="24 Active"
                />
                <ReportStatCard
                    title="Teams"
                    value={5}
                    color="orange"
                    icon={<IconUsers size={24} />}
                    subtitle="Across Organization"
                />
                <ReportStatCard
                    title="Completion"
                    value="78%"
                    color="teal"
                    icon={<IconChartPie size={24} />}
                    subtitle="Overall Progress"
                />
            </SimpleGrid>
            <Grid>
                <Grid.Col span={{ base: 12, md: 6 }}>
                    <Paper withBorder p="lg" radius="md" h={320}>
                        <Title order={4}>Project Progress</Title>
                        <ProjectProgressChart />
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 6 }}>
                    <Paper withBorder p="lg" radius="md" h={320}>
                        <Title order={4}>Task Status</Title>
                        <TaskStatusChart />
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 6 }}>
                    <Paper withBorder p="lg" radius="md" h={320}>
                        <Title order={4}>Task Priority</Title>
                        <TaskPriorityChart />
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 6 }}>
                    <Paper withBorder p="lg" radius="md" h={320}>
                        <Title order={4}>Team Workload</Title>
                        <TeamWorkloadChart />
                    </Paper>
                </Grid.Col>
            </Grid>
        </Stack>
    );
}
