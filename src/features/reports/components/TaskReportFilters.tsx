import type { Dispatch, SetStateAction } from "react";
import { Group, Select, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import {
  projectOptions,
  employeeOptions,
  priorityOptions,
  statusOptions,
} from "../mock/filter.mock";

interface TaskReportFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  project: string | null;
  setProject: Dispatch<SetStateAction<string | null>>;
  assignee: string | null;
  setAssignee: Dispatch<SetStateAction<string | null>>;
  priority: string | null;
  setPriority: Dispatch<SetStateAction<string | null>>;
  status: string | null;
  setStatus: Dispatch<SetStateAction<string | null>>;
}

export default function TaskReportFilters({
  search,
  setSearch,
  project,
  setProject,
  assignee,
  setAssignee,
  priority,
  setPriority,
  status,
  setStatus,
}: TaskReportFiltersProps) {
  return (
    <Group align="end" wrap="wrap">
      <TextInput
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        leftSection={<IconSearch size={16} />}
        w={280}
      />

      <Select
        placeholder="Project"
        data={projectOptions}
        value={project}
        onChange={setProject}
        clearable
        searchable
        w={180}
      />

      <Select
        placeholder="Assignee"
        data={employeeOptions}
        value={assignee}
        onChange={setAssignee}
        clearable
        searchable
        w={200}
      />

      <Select
        placeholder="Priority"
        data={priorityOptions}
        value={priority}
        onChange={setPriority}
        clearable
        w={160}
      />

      <Select
        placeholder="Status"
        data={statusOptions}
        value={status}
        onChange={setStatus}
        clearable
        w={160}
      />
    </Group>
  );
}
