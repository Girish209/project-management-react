import {
  Badge,
  Breadcrumbs,
  Group,
  Stack,
  Tabs,
  Text,
  Title,
} from "@mantine/core";
import { Link, useParams } from "react-router-dom";

import { teams } from "../mock/teams.mock";

import TeamOverviewTab from "../tabs/TeamOverviewTab";
import TeamMembersTab from "../tabs/TeamMembersTab";
import TeamActivityTab from "../tabs/TeamActivityTab";

export default function TeamDetails() {
  const { id } = useParams();

  const team = teams.find((team) => team.id === Number(id));

  if (!team) {
    return <Title order={3}>Team not found</Title>;
  }

  return (
    <Stack>
      {/* Breadcrumb */}

      <Breadcrumbs>
        <Link to="/teams">Teams</Link>

        <Text>{team.name}</Text>
      </Breadcrumbs>

      {/* Header */}

      <Group justify="space-between">
        <div>
          <Title>{team.name}</Title>

          <Group gap="xs" mt={5}>
            <Text c="dimmed">{team.department}</Text>

            <Text c="dimmed">•</Text>

            <Text c="dimmed">{team.memberCount} Members</Text>

            <Badge color={team.status === "active" ? "green" : "red"}>
              {team.status}
            </Badge>
          </Group>
        </div>
      </Group>

      {/* Tabs */}

      <Tabs defaultValue="overview">
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>

          <Tabs.Tab value="members">Members</Tabs.Tab>

          <Tabs.Tab value="activity">Activity</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="overview" pt="md">
          <TeamOverviewTab team={team} />
        </Tabs.Panel>

        <Tabs.Panel value="members" pt="md">
          <TeamMembersTab team={team} />
        </Tabs.Panel>

        <Tabs.Panel value="activity" pt="md">
          <TeamActivityTab team={team} />
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
