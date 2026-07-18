import type { Dispatch, SetStateAction } from "react";
import { Group, Select, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import { departmentOptions, statusOptions } from "../../organizations/mock/employee-filter.mock";

interface TeamReportFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;

  department: string | null;
  setDepartment: Dispatch<SetStateAction<string | null>>;

  status: string | null;
  setStatus: Dispatch<SetStateAction<string | null>>;
}

export default function TeamReportFilters({
  search,
  setSearch,
  department,
  setDepartment,
  status,
  setStatus,
}: TeamReportFiltersProps) {
  return (
    <Group align="end" wrap="wrap">
      <TextInput
        placeholder="Search teams..."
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
        searchable
        w={200}
      />

      <Select
        placeholder="Status"
        data={statusOptions}
        value={status}
        onChange={setStatus}
        clearable
        w={180}
      />
    </Group>
  );
}
