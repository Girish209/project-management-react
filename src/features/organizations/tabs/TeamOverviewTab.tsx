import {
  Avatar,
  Badge,
  Card,
  Grid,
  Group,
  Progress,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import {
  IconBuilding,
  IconCalendar,
  IconClipboardList,
  IconUser,
  IconUsers,
} from "@tabler/icons-react";

import type { Team } from "../types/team.types";

interface TeamOverviewTabProps {
  team: Team;
}

export default function TeamOverviewTab({ team }: TeamOverviewTabProps) {
  return (
    <Stack>
      {/* Statistics */}

      <Grid>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card withBorder>
            <Group>
              <ThemeIcon size={42} color="blue" variant="light">
                <IconUsers size={22} />
              </ThemeIcon>

              <div>
                <Text size="sm" c="dimmed">
                  Team Members
                </Text>

                <Title order={3}>{team.memberCount}</Title>
              </div>
            </Group>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card withBorder>
            <Group>
              <ThemeIcon size={42} color="green" variant="light">
                <IconClipboardList size={22} />
              </ThemeIcon>

              <div>
                <Text size="sm" c="dimmed">
                  Active Members
                </Text>

                <Title order={3}>
                  {
                    team.members.filter((member) => member.status === "active")
                      .length
                  }
                </Title>
              </div>
            </Group>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card withBorder>
            <Group>
              <ThemeIcon size={42} color="orange" variant="light">
                <IconBuilding size={22} />
              </ThemeIcon>

              <div>
                <Text size="sm" c="dimmed">
                  Department
                </Text>

                <Title order={5}>{team.department}</Title>
              </div>
            </Group>
          </Card>
        </Grid.Col>
      </Grid>

      {/* About Team */}

      <Card withBorder>
        <Title order={4} mb="md">
          About Team
        </Title>

        <Text c="dimmed">{team.description}</Text>
      </Card>

      {/* Team Details */}

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder h="100%">
            <Title order={4} mb="md">
              Team Information
            </Title>

            <Stack gap="md">
              <Group justify="space-between">
                <Group>
                  <IconUser size={18} />

                  <Text>Team Lead</Text>
                </Group>

                <Text fw={600}>{team.teamLead}</Text>
              </Group>

              <Group justify="space-between">
                <Group>
                  <IconBuilding size={18} />

                  <Text>Department</Text>
                </Group>

                <Text fw={600}>{team.department}</Text>
              </Group>

              <Group justify="space-between">
                <Group>
                  <IconUsers size={18} />

                  <Text>Members</Text>
                </Group>

                <Text fw={600}>{team.memberCount}</Text>
              </Group>

              <Group justify="space-between">
                <Group>
                  <IconCalendar size={18} />

                  <Text>Created</Text>
                </Group>

                <Text fw={600}>{team.createdAt}</Text>
              </Group>

              <Group justify="space-between">
                <Text>Status</Text>

                <Badge color={team.status === "active" ? "green" : "red"}>
                  {team.status}
                </Badge>
              </Group>
            </Stack>
          </Card>
        </Grid.Col>

        {/* Recent Members */}

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder h="100%">
            <Title order={4} mb="md">
              Team Members
            </Title>

            <Stack>
              {team.members.map((member) => (
                <Group key={member.id} justify="space-between">
                  <Group>
                    <Avatar radius="xl">{member.name.charAt(0)}</Avatar>

                    <div>
                      <Text fw={500}>{member.name}</Text>

                      <Text size="sm" c="dimmed">
                        {member.designation}
                      </Text>
                    </div>
                  </Group>

                  <Badge variant="light" color="blue">
                    {member.role}
                  </Badge>
                </Group>
              ))}
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>

      {/* Team Health */}

      <Card withBorder>
        <Group justify="space-between" mb="xs">
          <Title order={4}>Team Health</Title>

          <Text fw={600}>100%</Text>
        </Group>

        <Progress value={100} color="green" />

        <Text mt="sm" size="sm" c="dimmed">
          All team members are currently active.
        </Text>
      </Card>
    </Stack>
  );
}
