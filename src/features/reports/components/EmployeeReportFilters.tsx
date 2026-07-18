import type { Dispatch, SetStateAction } from "react";
import { Group, Select, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { departmentOptions, teamOptions, roleOptions } from "../../organizations/mock/employee-filter.mock";

interface EmployeeReportFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  department: string | null;
  setDepartment: Dispatch<SetStateAction<string | null>>;
  team: string | null;
  setTeam: Dispatch<SetStateAction<string | null>>;
  role: string | null;
  setRole: Dispatch<SetStateAction<string | null>>;
}

export default function EmployeeReportFilters({
  search,
  setSearch,
  department,
  setDepartment,
  team,
  setTeam,
  role,
  setRole,
}: EmployeeReportFiltersProps) {
  return (
    <Group align="end" wrap="wrap">
      <TextInput
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        leftSection={<IconSearch size={16} />}
        w={280}
      />

      <Select
        placeholder="Department"
        data={departmentOptions}
        value={department}
        onChange={setDepartment}
        clearable
        w={180}
      />

      <Select
        placeholder="Team"
        data={teamOptions}
        value={team}
        onChange={setTeam}
        searchable
        clearable
        w={180}
      />

      <Select
        placeholder="Role"
        data={roleOptions}
        value={role}
        onChange={setRole}
        searchable
        clearable
        w={180}
      />
    </Group>
  );
}
