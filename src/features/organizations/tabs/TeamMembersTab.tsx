import { useMemo, useState } from "react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import {
  IconMail,
  IconPlus,
  IconSearch,
  IconTrash,
  IconUserEdit,
} from "@tabler/icons-react";

import type { Team } from "../types/team.types";
import { useDisclosure } from "@mantine/hooks";
import AddTeamMemberModal from "../components/AddTeamMemberModal";

interface TeamMembersTabProps {
  team: Team;
}

export default function TeamMembersTab({ team }: TeamMembersTabProps) {
  const [search, setSearch] = useState("");

  const [designation, setDesignation] = useState<string | null>(null);

  const [status, setStatus] = useState<string | null>(null);
  const [opened, { open, close }] = useDisclosure(false);

  const designationOptions = useMemo(() => {
    return [...new Set(team.members.map((m) => m.designation))].map(
      (designation) => ({
        value: designation,
        label: designation,
      }),
    );
  }, [team]);

  const filteredMembers = useMemo(() => {
    return team.members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const matchesDesignation =
        !designation || member.designation === designation;

      const matchesStatus = !status || member.status === status;

      return matchesSearch && matchesDesignation && matchesStatus;
    });
  }, [team, search, designation, status]);

  return (
    <Stack>
      {/* Header */}
      <AddTeamMemberModal
        opened={opened}
        onClose={close}
        existingMembers={team.members.map((m) => m.employeeId)}
      />

      <Group justify="space-between">
        <Title order={4}>Team Members</Title>

        <Button onClick={open} leftSection={<IconPlus size={16} />}>Add Member</Button>
      </Group>

      {/* Filters */}

      <Card withBorder>
        <Group grow>
          <TextInput
            placeholder="Search member..."
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
          />

          <Select
            placeholder="Designation"
            data={designationOptions}
            value={designation}
            onChange={setDesignation}
            clearable
          />

          <Select
            placeholder="Status"
            data={[
              {
                value: "active",
                label: "Active",
              },
              {
                value: "inactive",
                label: "Inactive",
              },
            ]}
            value={status}
            onChange={setStatus}
            clearable
          />
        </Group>
      </Card>

      {/* Member Cards */}

      <Grid>
        {filteredMembers.map((member) => (
          <Grid.Col key={member.id} span={{ base: 12, md: 6, lg: 4 }}>
            <Card withBorder h="100%">
              <Stack>
                <Group justify="space-between">
                  <Avatar size={55} radius="xl">
                    {member.name.charAt(0)}
                  </Avatar>

                  <Badge color={member.status === "active" ? "green" : "red"}>
                    {member.status}
                  </Badge>
                </Group>

                <div>
                  <Text fw={600}>{member.name}</Text>

                  <Text size="sm" c="dimmed">
                    {member.designation}
                  </Text>
                </div>

                <Group gap="xs">
                  <IconMail size={16} />

                  <Text size="sm">{member.email}</Text>
                </Group>

                <Badge variant="light" color="blue" w="fit-content">
                  {member.role}
                </Badge>

                <Group justify="flex-end" mt="sm">
                  <ActionIcon variant="light" color="blue">
                    <IconUserEdit size={18} />
                  </ActionIcon>

                  <ActionIcon variant="light" color="red">
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Stack>
            </Card>
          </Grid.Col>
        ))}
      </Grid>

      {filteredMembers.length === 0 && (
        <Card withBorder p="xl">
          <Text ta="center" c="dimmed">
            No members found.
          </Text>
        </Card>
      )}
    </Stack>
  );
}
