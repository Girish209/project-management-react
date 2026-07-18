import { Avatar, Badge, Group, Progress, Table, Text } from "@mantine/core";
import type { OrganizationEmployee } from "../../organizations/types/employee.types";

interface EmployeeReportTableProps {
  employees: OrganizationEmployee[];
}

export default function EmployeeReportTable({
  employees,
}: EmployeeReportTableProps) {
  return (
    <Table striped highlightOnHover verticalSpacing="md">
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Employee</Table.Th>
          <Table.Th>Department</Table.Th>
          <Table.Th>Team</Table.Th>
          <Table.Th ta="center">Assigned</Table.Th>
          <Table.Th ta="center">Completed</Table.Th>
          <Table.Th ta="center">Pending</Table.Th>
          <Table.Th>Workload</Table.Th>
          <Table.Th>Completion</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {employees.map((employee) => {
          /**
           * Mock analytics
           * Replace with backend values later
           */

          const assigned = Math.floor(Math.random() * 25) + 5;

          const completed = Math.floor(assigned * (0.6 + Math.random() * 0.4));

          const pending = assigned - completed;

          const workload = Math.floor(Math.random() * 40) + 10;

          const completion = Math.round((completed / assigned) * 100);

          return (
            <Table.Tr key={employee.id}>
              {/* Employee */}

              <Table.Td>
                <Group gap="sm">
                  <Avatar radius="xl">
                    {employee.firstName.charAt(0)}
                    {employee.lastName.charAt(0)}
                  </Avatar>

                  <div>
                    <Text fw={500}>
                      {employee.firstName} {employee.lastName}
                    </Text>

                    <Text size="xs" c="dimmed">
                      {employee.email}
                    </Text>
                  </div>
                </Group>
              </Table.Td>

              {/* Department */}

              <Table.Td>
                <Badge variant="light" color="blue">
                  {employee.department}
                </Badge>
              </Table.Td>

              {/* Team */}

              <Table.Td>
                <Badge variant="light" color="grape">
                  {employee.team}
                </Badge>
              </Table.Td>

              {/* Assigned */}

              <Table.Td ta="center">{assigned}</Table.Td>

              {/* Completed */}

              <Table.Td ta="center">{completed}</Table.Td>

              {/* Pending */}

              <Table.Td ta="center">{pending}</Table.Td>

              {/* Workload */}

              <Table.Td>
                <Group gap="xs">
                  <Progress
                    value={(workload / 50) * 100}
                    flex={1}
                    radius="xl"
                  />

                  <Text size="xs" fw={600} w={45}>
                    {workload}h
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
                      completion >= 80
                        ? "green"
                        : completion >= 60
                          ? "yellow"
                          : "red"
                    }
                  />

                  <Text size="xs" fw={600} w={40}>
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
