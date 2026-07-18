import { Card, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import type { ReactNode } from "react";

interface ReportStatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: string;
  subtitle?: string;
}

export default function ReportStatCard({
  title,
  value,
  icon,
  color = "blue",
  subtitle,
}: ReportStatCardProps) {
  return (
    <Card withBorder radius="md" shadow="xs" p="lg">
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Text size="sm" c="dimmed">
            {title}
          </Text>

          <Text fw={700} size="2rem">
            {value}
          </Text>

          {subtitle && (
            <Text size="xs" c="dimmed">
              {subtitle}
            </Text>
          )}
        </Stack>

        <ThemeIcon size={48} radius="md" color={color} variant="light">
          {icon}
        </ThemeIcon>
      </Group>
    </Card>
  );
}
