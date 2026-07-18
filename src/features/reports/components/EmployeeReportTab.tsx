import { useEffect, useMemo, useState } from "react";
import { Pagination, SimpleGrid, Stack } from "@mantine/core";
import { IconUsers, IconUserCheck, IconClockHour4, IconChartPie } from "@tabler/icons-react";
import { organizationEmployees } from "../../organizations/mock/employee.mock";
import ReportStatCard from "../components/ReportStatCard";
import EmployeeReportFilters from "../components/EmployeeReportFilters";
import EmployeeReportTable from "../components/EmployeeReportTable";

const PER_PAGE = 10;

export default function EmployeeReportTab() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<string | null>(null);
  const [team, setTeam] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filteredEmployees = useMemo(() => {
    return organizationEmployees.filter((employee) => {
      const fullName =
        `${employee.firstName} ${employee.lastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment = !department || employee.department === department;
      const matchesTeam = !team || employee.team === team;
      const matchesRole = !role || employee.role === role;

      return matchesSearch && matchesDepartment && matchesTeam && matchesRole;
    });
  }, [search, department, team, role]);

  const paginatedEmployees = useMemo(() => {
    const start = (page - 1) * PER_PAGE;

    return filteredEmployees.slice(start, start + PER_PAGE);
  }, [filteredEmployees, page]);

  useEffect(() => {
    setPage(1);
  }, [search, department, team, role]);

  return (
    <Stack gap="lg">
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        <ReportStatCard
          title="Employees"
          value={26}
          icon={<IconUsers size={22} />}
          color="blue"
          subtitle="Organization members"
        />

        <ReportStatCard
          title="Active"
          value={24}
          icon={<IconUserCheck size={22} />}
          color="green"
          subtitle="Currently active"
        />

        <ReportStatCard
          title="Avg Workload"
          value="6.8 hrs"
          icon={<IconClockHour4 size={22} />}
          color="orange"
          subtitle="Per employee"
        />

        <ReportStatCard
          title="Completion"
          value="82%"
          icon={<IconChartPie size={22} />}
          color="teal"
          subtitle="Average completion"
        />
      </SimpleGrid>

      <EmployeeReportFilters
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        team={team}
        setTeam={setTeam}
        role={role}
        setRole={setRole}
      />

      <EmployeeReportTable employees={paginatedEmployees} />

      <Pagination
        value={page}
        onChange={setPage}
        total={Math.ceil(filteredEmployees.length / PER_PAGE)}
      />
    </Stack>
  );
}
