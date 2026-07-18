import { ActionIcon, Badge, Card, Group, Text, ThemeIcon } from "@mantine/core";

import {
  IconChecklist,
  IconBriefcase,
  IconUsers,
  IconUsersGroup,
  IconShieldCheck,
  IconBuilding,
  IconCircleFilled,
  IconCheck,
} from "@tabler/icons-react";

import type { Notification } from "../types/notification.types";

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead?: (id: number) => void;
}

const notificationConfig = {
  task: {
    color: "blue",
    icon: IconChecklist,
  },
  project: {
    color: "green",
    icon: IconBriefcase,
  },
  employee: {
    color: "orange",
    icon: IconUsers,
  },
  team: {
    color: "grape",
    icon: IconUsersGroup,
  },
  role: {
    color: "indigo",
    icon: IconShieldCheck,
  },
  organization: {
    color: "cyan",
    icon: IconBuilding,
  },
} as const;

export default function NotificationCard({
  notification,
  onMarkAsRead,
}: NotificationCardProps) {
  const config = notificationConfig[notification.type];

  const Icon = config.icon;

  return (
    <Card
      withBorder
      radius="md"
      p="md"
      bg={notification.read ? undefined : "blue.0"}
    >
      <Group align="flex-start" justify="space-between" wrap="nowrap">
        <Group align="flex-start" wrap="nowrap" flex={1}>
          {/* Notification Icon */}

          <ThemeIcon size={42} radius="xl" color={config.color} variant="light">
            <Icon size={20} />
          </ThemeIcon>

          <div style={{ flex: 1 }}>
            <Group justify="space-between" mb={4}>
              <Group gap={6}>
                {!notification.read && (
                  <IconCircleFilled
                    size={8}
                    color="var(--mantine-color-blue-6)"
                  />
                )}

                <Text fw={600}>{notification.title}</Text>

                <Badge variant="light" color={config.color} size="sm">
                  {notification.type}
                </Badge>
              </Group>

              <Text size="xs" c="dimmed">
                {notification.createdAt}
              </Text>
            </Group>

            <Text size="sm" c="dimmed">
              {notification.message}
            </Text>
          </div>
        </Group>

        {!notification.read && (
          <ActionIcon
            variant="light"
            color="green"
            onClick={() => onMarkAsRead?.(notification.id)}
          >
            <IconCheck size={18} />
          </ActionIcon>
        )}
      </Group>
    </Card>
  );
}
