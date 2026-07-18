import { useEffect, useMemo, useState } from "react";
import { Pagination, SimpleGrid, Stack } from "@mantine/core";
import { IconChecklist, IconCheck, IconAlertTriangle, IconChartPie } from "@tabler/icons-react";
import ReportStatCard from "../components/ReportStatCard";
import TaskReportFilters from "../components/TaskReportFilters";
import TaskReportTable from "../components/TaskReportTable";
import { projectTasks } from "../../project/mock/task.mock";

const PER_PAGE = 10;

export default function TaskReportTab() {
  const [search, setSearch] = useState("");
  const [project, setProject] = useState<string | null>(null);
  const [assignee, setAssignee] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filteredTasks = useMemo(() => {
    return projectTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesProject = !project || task.assigneeId.toString() === project;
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

  return (
    <Stack gap="lg">
      {/* KPI Cards */}

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        <ReportStatCard
          title="Total Tasks"
          value={184}
          color="blue"
          icon={<IconChecklist size={22} />}
          subtitle="Across all projects"
        />

        <ReportStatCard
          title="Completed"
          value={126}
          color="green"
          icon={<IconCheck size={22} />}
          subtitle="Finished tasks"
        />

        <ReportStatCard
          title="Overdue"
          value={18}
          color="red"
          icon={<IconAlertTriangle size={22} />}
          subtitle="Need attention"
        />

        <ReportStatCard
          title="Completion"
          value="78%"
          color="teal"
          icon={<IconChartPie size={22} />}
          subtitle="Overall progress"
        />
      </SimpleGrid>

      {/* Filters */}

      <TaskReportFilters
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

      {/* Table */}

      <TaskReportTable tasks={paginatedTasks} />

      <Pagination
        value={page}
        onChange={setPage}
        total={Math.ceil(filteredTasks.length / PER_PAGE)}
      />
    </Stack>
  );
}
