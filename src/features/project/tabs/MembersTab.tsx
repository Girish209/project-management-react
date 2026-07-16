import { useMemo, useState } from "react";
import {
  Avatar,
  Card,
  Grid,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
  Badge,
} from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import { projectMembers } from "../mock/member.mock";

export default function MembersTab() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<string | null>(null);

  const filteredMembers = useMemo(() => {
    return projectMembers.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = !role || member.role === role;

      return matchesSearch && matchesRole;
    });
  }, [search, role]);

  const roles = [...new Set(projectMembers.map((m) => m.role))];

  return (
    <Stack mt={10}>
      <Group justify="space-between">
        <Title order={4}>Team Members</Title>
      </Group>

      <Group align="end">
        <TextInput
          placeholder="Search members..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          style={{ flex: 1 }}
        />

        <Select
          placeholder="Filter by role"
          data={roles}
          value={role}
          onChange={setRole}
          clearable
          w={220}
        />
      </Group>

      <Grid>
        {filteredMembers.map((member) => (
          <Grid.Col key={member.id} span={{ base: 12, sm: 6, lg: 4 }}>
            <Card withBorder radius="md" h="100%">
              <Group mb="md">
                <Avatar name={member.name} size="lg" radius="xl" />

                <div>
                  <Text fw={600}>{member.name}</Text>

                  <Text size="sm" c="dimmed">
                    {member.email}
                  </Text>
                </div>
              </Group>

              <Badge variant="light" mb="md">
                {member.role}
              </Badge>

              <Text size="sm" c="dimmed">
                Joined
              </Text>

              <Text size="sm">{member.joinedAt}</Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
}
