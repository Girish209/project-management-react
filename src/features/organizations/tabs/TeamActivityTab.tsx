import {
  Badge,
  Card,
  Group,
  Stack,
  Text,
  Timeline,
  Title,
} from "@mantine/core";
import {
  IconCircleCheck,
  IconPlus,
  IconRefresh,
  IconUsers,
} from "@tabler/icons-react";

import type { Team } from "../types/team.types";

interface TeamActivityTabProps {
  team: Team;
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case "created":
      return <IconPlus size={16} />;

    case "member_added":
      return <IconUsers size={16} />;

    case "lead_changed":
      return <IconRefresh size={16} />;

    default:
      return <IconCircleCheck size={16} />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case "created":
      return "blue";

    case "member_added":
      return "green";

    case "lead_changed":
      return "orange";

    default:
      return "gray";
  }
};

export default function TeamActivityTab({ team }: TeamActivityTabProps) {
  return (
    <Stack>
      <Title order={4}>Activity Timeline</Title>

      <Card withBorder>
        <Timeline active={team.activity.length} bulletSize={30} lineWidth={2}>
          {team.activity.map((activity) => (
            <Timeline.Item
              key={activity.id}
              bullet={getActivityIcon(activity.type)}
              color={getActivityColor(activity.type)}
              title={
                <Group gap="xs">
                  <Text fw={600}>{activity.description}</Text>

                  <Badge
                    variant="light"
                    color={getActivityColor(activity.type)}
                  >
                    {activity.type.replace("_", " ")}
                  </Badge>
                </Group>
              }
            >
              <Text size="sm" c="dimmed">
                By <b>{activity.createdBy}</b>
              </Text>

              <Text size="xs" c="dimmed" mt={4}>
                {activity.createdAt}
              </Text>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </Stack>
  );
}
