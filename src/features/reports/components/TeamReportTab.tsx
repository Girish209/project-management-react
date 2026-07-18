import { useEffect, useMemo, useState } from "react";
import { Pagination, SimpleGrid, Stack } from "@mantine/core";
import { IconUsersGroup, IconUsers, IconBriefcase, IconChartPie } from "@tabler/icons-react";
import { teams } from "../../organizations/mock/teams.mock";
import ReportStatCard from "../components/ReportStatCard";
import TeamReportFilters from "../components/TeamReportFilters";
import TeamReportTable from "../components/TeamReportTable";

const PER_PAGE = 10;

export default function TeamReportTab() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const matchesSearch = team.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesDepartment = !department || team.department === department;
      const matchesStatus = !status || team.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [search, department, status]);

  const paginatedTeams = useMemo(() => {
    const start = (page - 1) * PER_PAGE;

    return filteredTeams.slice(start, start + PER_PAGE);
  }, [filteredTeams, page]);

  useEffect(() => {
    setPage(1);
  }, [search, department, status]);

  return (
    <Stack gap="lg">
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        <ReportStatCard
          title="Teams"
          value={5}
          color="blue"
          icon={<IconUsersGroup size={22} />}
          subtitle="Organization teams"
        />

        <ReportStatCard
          title="Members"
          value={26}
          color="grape"
          icon={<IconUsers size={22} />}
          subtitle="Across all teams"
        />

        <ReportStatCard
          title="Projects"
          value={12}
          color="orange"
          icon={<IconBriefcase size={22} />}
          subtitle="Currently active"
        />

        <ReportStatCard
          title="Completion"
          value="81%"
          color="teal"
          icon={<IconChartPie size={22} />}
          subtitle="Average completion"
        />
      </SimpleGrid>

      <TeamReportFilters
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        status={status}
        setStatus={setStatus}
      />

      <TeamReportTable teams={paginatedTeams} />

      <Pagination
        value={page}
        onChange={setPage}
        total={Math.ceil(filteredTeams.length / PER_PAGE)}
      />
    </Stack>
  );
}
