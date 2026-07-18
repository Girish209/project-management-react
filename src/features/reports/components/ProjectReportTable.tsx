import { Avatar, Badge, Group, Progress, Table, Text } from "@mantine/core";

import type { Project } from "../../project/types/project.types";

interface ProjectReportTableProps {
  projects: Project[];
}

export default function ProjectReportTable({
  projects,
}: ProjectReportTableProps) {
  return (
    <Table striped highlightOnHover verticalSpacing="md">
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Project</Table.Th>
          <Table.Th>Owner</Table.Th>
          <Table.Th>Members</Table.Th>
          <Table.Th>Tasks</Table.Th>
          <Table.Th>Completed</Table.Th>
          <Table.Th>Progress</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Start Date</Table.Th>
          <Table.Th>End Date</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {projects.map((project) => (
          <Table.Tr key={project.id}>
            {/* Project */}

            <Table.Td>
              <Text fw={500}>{project.name}</Text>

              <Text size="xs" c="dimmed">
                {project.key}
              </Text>
            </Table.Td>

            {/* Owner */}

            <Table.Td>
              <Group gap="xs">
                <Avatar size="sm" radius="xl">
                  {project.ownerId}
                </Avatar>

                <Text size="sm">{project.ownerId}</Text>
              </Group>
            </Table.Td>

            {/* Members */}

            <Table.Td>{project.memberCount}</Table.Td>

            {/* Tasks */}

            <Table.Td>{project.taskCount}</Table.Td>

            {/* Completed */}

            <Table.Td>{project.completedTaskCount}</Table.Td>

            {/* Progress */}

            <Table.Td miw={170}>
              <Group gap="xs">
                <Progress value={project.progress} flex={1} radius="xl" />

                <Text size="xs" fw={600}>
                  {project.progress}%
                </Text>
              </Group>
            </Table.Td>

            {/* Status */}

            <Table.Td>
              <Badge
                color={
                  project.status === "active"
                    ? "blue"
                    : project.status === "completed"
                      ? "green"
                      : project.status === "planning"
                        ? "gray"
                        : "yellow"
                }
                variant="light"
              >
                {project.status}
              </Badge>
            </Table.Td>

            {/* Dates */}

            <Table.Td>{project.startDate}</Table.Td>

            <Table.Td>{project.endDate}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
