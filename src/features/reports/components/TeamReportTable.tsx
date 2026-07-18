import { Avatar, Badge, Group, Progress, Table, Text } from "@mantine/core";

import type { Team } from "../../organizations/types/team.types";

interface TeamReportTableProps {
  teams: Team[];
}

export default function TeamReportTable({ teams }: TeamReportTableProps) {
  return (
    <Table striped highlightOnHover verticalSpacing="md">
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Team</Table.Th>
          <Table.Th>Department</Table.Th>
          <Table.Th ta="center">Members</Table.Th>
          <Table.Th ta="center">Projects</Table.Th>
          <Table.Th ta="center">Tasks</Table.Th>
          <Table.Th>Workload</Table.Th>
          <Table.Th>Completion</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {teams.map((team) => {
          /**
           * Mock analytics
           * Replace these with backend values later.
           */

          const projectCount = Math.floor(Math.random() * 5) + 1;

          const taskCount = Math.floor(Math.random() * 60) + 20;

          const workload = Math.floor(Math.random() * 40) + 55;

          const completion = Math.floor(Math.random() * 25) + 70;

          return (
            <Table.Tr key={team.id}>
              {/* Team */}

              <Table.Td>
                <Group gap="sm">
                  <Avatar radius="xl" color="blue">
                    {team.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .slice(0, 2)}
                  </Avatar>

                  <div>
                    <Text fw={600}>{team.name}</Text>

                    <Text size="xs" c="dimmed">
                      Lead: {team.teamLead}
                    </Text>
                  </div>
                </Group>
              </Table.Td>

              {/* Department */}

              <Table.Td>
                <Badge color="grape" variant="light">
                  {team.department}
                </Badge>
              </Table.Td>

              {/* Members */}

              <Table.Td ta="center">{team.memberCount}</Table.Td>

              {/* Projects */}

              <Table.Td ta="center">{projectCount}</Table.Td>

              {/* Tasks */}

              <Table.Td ta="center">{taskCount}</Table.Td>

              {/* Workload */}

              <Table.Td miw={170}>
                <Group gap="xs">
                  <Progress
                    value={workload}
                    flex={1}
                    radius="xl"
                    color={
                      workload >= 90
                        ? "red"
                        : workload >= 75
                          ? "yellow"
                          : "blue"
                    }
                  />

                  <Text size="xs" fw={600} w={38}>
                    {workload}%
                  </Text>
                </Group>
              </Table.Td>

              {/* Completion */}

              <Table.Td miw={170}>
                <Group gap="xs">
                  <Progress
                    value={completion}
                    flex={1}
                    radius="xl"
                    color={
                      completion >= 85
                        ? "green"
                        : completion >= 70
                          ? "yellow"
                          : "red"
                    }
                  />

                  <Text size="xs" fw={600} w={38}>
                    {completion}%
                  </Text>
                </Group>
              </Table.Td>
            </Table.Tr>
          );
        })}
      </Table.Tbody>
    </Table>
  );
}
