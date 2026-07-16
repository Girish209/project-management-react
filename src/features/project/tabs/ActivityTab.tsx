import {
  Avatar,
  Card,
  Group,
  Stack,
  Text,
  Timeline,
  Title,
} from "@mantine/core";

import { IconActivity } from "@tabler/icons-react";

import { projectActivities } from "../mock/activity.mock";

export default function ActivityTab() {
  return (
    <Stack>
      <Title order={4}>Project Activity</Title>

      <Card withBorder>
        <Timeline active={projectActivities.length}>
          {projectActivities.map((activity) => (
            <Timeline.Item
              key={activity.id}
              bullet={<IconActivity size={12} />}
              title={activity.action}
            >
              <Group gap="sm" mt={4}>
                <Avatar size="sm" name={activity.user} radius="xl" />

                <div>
                  <Text size="sm" fw={500}>
                    {activity.user}
                  </Text>

                  <Text size="xs" c="dimmed">
                    {activity.createdAt}
                  </Text>
                </div>
              </Group>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </Stack>
  );
}
