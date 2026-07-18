import type { Dispatch, SetStateAction } from "react";
import { Group, Select, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import { projectStatusOptions, employeeOptions } from "../mock/filter.mock";

interface ProjectReportFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  status: string | null;
  setStatus: Dispatch<SetStateAction<string | null>>;
  owner: string | null;
  setOwner: Dispatch<SetStateAction<string | null>>;
}

export default function ProjectReportFilters({
  search,
  setSearch,
  status,
  setStatus,
  owner,
  setOwner,
}: ProjectReportFiltersProps) {
  return (
    <Group align="end">
      <TextInput
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        leftSection={<IconSearch size={16} />}
        w={300}
      />

      <Select
        placeholder="Status"
        data={projectStatusOptions}
        value={status}
        onChange={setStatus}
        clearable
        w={180}
      />

      <Select
        placeholder="Owner"
        data={employeeOptions}
        value={owner}
        onChange={setOwner}
        clearable
        searchable
        w={220}
      />
    </Group>
  );
}
