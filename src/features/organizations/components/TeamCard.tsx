import {
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  Menu,
  Stack,
  Text,
  ThemeIcon,
} from "@mantine/core";

import {
  IconArrowRight,
  IconBuilding,
  IconDotsVertical,
  IconEdit,
  IconTrash,
  IconUsers,
  IconUsersGroup,
} from "@tabler/icons-react";

import { Link } from "react-router-dom";

import type { Team } from "../types/team.types";

interface TeamCardProps {
  team: Team;
  onEdit: (team: Team) => void;
  onDelete: (team: Team) => void;
}

export default function TeamCard({ team, onEdit, onDelete }: TeamCardProps) {
  return (
    <Card withBorder radius="md" shadow="sm" h="100%">
      {/* Header */}

      <Group justify="space-between" mb="md">
        <Group>
          <ThemeIcon size={42} radius="xl" color="blue">
            <IconUsersGroup size={22} />
          </ThemeIcon>

          <div>
            <Text fw={700} size="lg">
              {team.name}
            </Text>

            <Text size="sm" c="dimmed">
              Team
            </Text>
          </div>
        </Group>

        <Menu position="bottom-end" shadow="md">
          <Menu.Target>
            <Button variant="subtle" px={8}>
              <IconDotsVertical size={18} />
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Item
              leftSection={<IconEdit size={16} />}
              onClick={() => onEdit(team)}
            >
              Edit Team
            </Menu.Item>

            <Menu.Item
              color="red"
              leftSection={<IconTrash size={16} />}
              onClick={() => onDelete(team)}
            >
              Delete Team
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>

      {/* Team Lead */}

      <Group mb="md">
        <Avatar radius="xl" color="blue">
          {team.teamLead.charAt(0)}
        </Avatar>

        <div>
          <Text fw={600}>{team.teamLead}</Text>

          <Text size="sm" c="dimmed">
            Team Lead
          </Text>
        </div>
      </Group>

      {/* Team Information */}

      <Stack gap="xs">
        <Group gap="xs">
          <IconBuilding size={18} />

          <Text size="sm">{team.department}</Text>
        </Group>

        <Group gap="xs">
          <IconUsers size={18} />

          <Text size="sm">{team.memberCount} Members</Text>
        </Group>
      </Stack>

      {/* Description */}

      <Text mt="md" size="sm" c="dimmed" lineClamp={3}>
        {team.description}
      </Text>

      {/* Members */}

      <Group mt="lg">
        <Avatar.Group spacing="sm">
          {team.members.slice(0, 4).map((member) => (
            <Avatar key={member.id} radius="xl">
              {member.name.charAt(0)}
            </Avatar>
          ))}
        </Avatar.Group>

        {team.memberCount > 4 && (
          <Text size="sm" c="dimmed">
            +{team.memberCount - 4} more
          </Text>
        )}
      </Group>

      {/* Footer */}

      <Group justify="space-between" mt="xl">
        <Badge
          color={team.status === "active" ? "green" : "red"}
          variant="light"
        >
          {team.status}
        </Badge>

        <Button
          component={Link}
          to={`/teams/${team.id}`}
          variant="subtle"
          rightSection={<IconArrowRight size={16} />}
        >
          View Team
        </Button>
      </Group>
    </Card>
  );
}
