import { Button, Group, Paper, Stack, Tabs, Title } from "@mantine/core";
import { DatePickerInput, type DateValue } from "@mantine/dates";
import { useState } from "react";
import { IconDownload } from "@tabler/icons-react";
import OverviewTab from "../components/OverviewTab";
import ProjectReportTab from "../components/ProjectReportTab";
import TaskReportTab from "../components/TaskReportTab";
import EmployeeReportTab from "../components/EmployeeReportTab";
import TeamReportTab from "../components/TeamReportTab";

export default function Reports() {
  const [dateRange, setDateRange] = useState<
    [DateValue | null, DateValue | null]
  >([null, null]);

  return (
    <Stack>
      <Group justify="space-between">
        <Title>Reports & Analytics</Title>
        <Group>
          <DatePickerInput
            type="range"
            placeholder="Select date range"
            value={dateRange}
            onChange={setDateRange}
            w={280}
          />
          <Button leftSection={<IconDownload size={16} />} variant="light">
            Export
          </Button>
        </Group>
      </Group>
      <Paper withBorder p="md" radius="md">
        <Tabs defaultValue="overview">
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="projects">Projects</Tabs.Tab>
            <Tabs.Tab value="tasks">Tasks</Tabs.Tab>
            <Tabs.Tab value="employees">Employees</Tabs.Tab>
            <Tabs.Tab value="teams">Teams</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="overview" pt="md">
            <OverviewTab />
          </Tabs.Panel>
          <Tabs.Panel value="projects" pt="md">
            <ProjectReportTab />
          </Tabs.Panel>
          <Tabs.Panel value="tasks" pt="md">
            <TaskReportTab />
          </Tabs.Panel>
          <Tabs.Panel value="employees" pt="md">
            <EmployeeReportTab />
          </Tabs.Panel>
          <Tabs.Panel value="teams" pt="md">
            <TeamReportTab />
          </Tabs.Panel>
        </Tabs>
      </Paper>
    </Stack>
  );
}
