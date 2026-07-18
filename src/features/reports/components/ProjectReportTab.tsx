import { useEffect, useMemo, useState } from "react";
import { Pagination, SimpleGrid, Stack } from "@mantine/core";
import { IconBriefcase, IconChecks, IconChartPie, IconProgress } from "@tabler/icons-react";
import { projects } from "../../project/mock/project.mock";
import ReportStatCard from "../components/ReportStatCard";
import ProjectReportFilters from "../components/ProjectReportFilters";
import ProjectReportTable from "../components/ProjectReportTable";

const PER_PAGE = 10;

export default function ProjectReportTab() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [owner, setOwner] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus = !status || project.status === status;
      const matchesOwner = !owner || project.ownerId.toString() === owner;

      return matchesSearch && matchesStatus && matchesOwner;
    });
  }, [search, status, owner]);

  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filteredProjects.slice(start, start + PER_PAGE);
  }, [filteredProjects, page]);

  useEffect(() => {
    setPage(1);
  }, [search, status, owner]);

  return (
    <Stack gap="lg">
      {/* KPI Cards */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        <ReportStatCard
          title="Projects"
          value={12}
          icon={<IconBriefcase size={22} />}
          color="blue"
        />

        <ReportStatCard
          title="Active"
          value={8}
          icon={<IconProgress size={22} />}
          color="green"
        />

        <ReportStatCard
          title="Completed"
          value={4}
          icon={<IconChecks size={22} />}
          color="teal"
        />

        <ReportStatCard
          title="Average Progress"
          value="74%"
          icon={<IconChartPie size={22} />}
          color="orange"
        />
      </SimpleGrid>

      <ProjectReportFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        owner={owner}
        setOwner={setOwner}
      />

      {/* Table */}

      <ProjectReportTable projects={paginatedProjects} />

      <Pagination
        value={page}
        onChange={setPage}
        total={Math.ceil(filteredProjects.length / PER_PAGE)}
      />
    </Stack>
  );
}
