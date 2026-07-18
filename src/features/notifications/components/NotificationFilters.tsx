import type { Dispatch, SetStateAction } from "react";
import { Group, Select, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import {
  notificationTypeOptions,
  notificationStatusOptions,
} from "../mock/filter.mock";

interface NotificationFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;

  type: string | null;
  setType: Dispatch<SetStateAction<string | null>>;

  status: string | null;
  setStatus: Dispatch<SetStateAction<string | null>>;
}

export default function NotificationFilters({
  search,
  setSearch,
  type,
  setType,
  status,
  setStatus,
}: NotificationFiltersProps) {
  return (
    <Group wrap="wrap" align="end">
      <TextInput
        placeholder="Search notifications..."
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        leftSection={<IconSearch size={16} />}
        w={300}
      />

      <Select
        placeholder="Type"
        data={notificationTypeOptions}
        value={type}
        onChange={setType}
        clearable
        searchable
        w={180}
      />

      <Select
        placeholder="Status"
        data={notificationStatusOptions}
        value={status}
        onChange={setStatus}
        clearable
        w={180}
      />
    </Group>
  );
}
