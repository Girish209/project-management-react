import { Card, Group, Select, TextInput } from "@mantine/core";

import { IconSearch } from "@tabler/icons-react";

import {
  projectOptions,
  employeeOptions,
  priorityOptions,
  statusOptions,
} from "../mock/filter.mock";

interface TaskFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  project: string | null;
  setProject: (value: string | null) => void;
  assignee: string | null;
  setAssignee: (value: string | null) => void;
  priority: string | null;
  setPriority: (value: string | null) => void;
  status: string | null;
  setStatus: (value: string | null) => void;
}

export default function TaskFilters({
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
}: TaskFiltersProps) {
  return (
    <Card withBorder>
      <Group>
        <TextInput
          w={250}
          placeholder="Search tasks..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
        />

        <Select
          w={180}
          placeholder="Project"
          data={projectOptions}
          value={project}
          onChange={setProject}
          clearable
        />

        <Select
          w={180}
          placeholder="Assignee"
          data={employeeOptions}
          value={assignee}
          onChange={setAssignee}
          clearable
        />

        <Select
          w={150}
          placeholder="Priority"
          data={priorityOptions}
          value={priority}
          onChange={setPriority}
          clearable
        />

        <Select
          w={150}
          placeholder="Status"
          data={statusOptions}
          value={status}
          onChange={setStatus}
          clearable
        />
      </Group>
    </Card>
  );
}
