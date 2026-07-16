import { ActionIcon, Button, Card, Group, Pagination, Select, Stack, Table, TextInput, Title } from "@mantine/core";
import { organizationEmployees } from "../mock/employee.mock";
import { useEffect, useMemo, useState } from "react";
import { IconEdit, IconSearch, IconTrash } from "@tabler/icons-react";
import { departmentOptions, designationOptions } from "../mock/employee-filter.mock";
import type { OrganizationEmployee } from "../types/employee.types";
import { useDisclosure } from "@mantine/hooks";
import AddEmployeeFormModal from "../components/AddEmployeeFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";


export default function OrganizationEmployee(){
    const PAGE_SIZE = 5;

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
    const [designationFilter, setDesignationFilter] = useState<string | null>(null);
    const [employee, setEmployee] = useState<OrganizationEmployee | null>(null);
    const [editOpened, {open: openEdit, close: closeEdit}] = useDisclosure(false);
    const [addOpened, {open: openAdd, close: closeAdd}] = useDisclosure(false);
    const [deleteOpened, {open: openDelete, close: closeDelete}] = useDisclosure(false);


    const filteredEmployees = useMemo(() => {
        return organizationEmployees.filter((employee) =>{
            const matchedSearch =  employee.firstName.concat(employee.lastName).toLowerCase().includes(search.toLowerCase());
            const matchedDepartment = !departmentFilter || employee.department === departmentFilter;
            const matchedDesignation = !designationFilter || employee.designation === designationFilter;

            return matchedSearch && matchedDepartment && matchedDesignation;
        });
    }, [search, departmentFilter, designationFilter]);

    const paginatedEmployees = useMemo(() => {
        const start = (page - 1) * PAGE_SIZE;
        return filteredEmployees.slice(start, start + PAGE_SIZE);
    }, [filteredEmployees, page]);

    useEffect(() => {
        setPage(1);
    }, [search, departmentFilter, designationFilter]);

    const handleEditEmployee = (employee: OrganizationEmployee) => {
      setEmployee(employee);
      openEdit();
    }

    const handleDeleteClick = (employee: OrganizationEmployee) => {
      setEmployee(employee);
      openDelete();
    }

    const handleDeleteEmployee = (id: number) => {
      console.log(id);
    }

    const handleAddEmployee = () => {
      openAdd();
    }

    return (
      <>
        {employee && 
          <AddEmployeeFormModal 
            opened={editOpened}
            onClose={closeEdit}
            mode="edit"
            initialValues={{
              firstName:employee.firstName,
              lastName: employee.lastName,
              email: employee.email,
              phone: employee.phone,
              employeeId: employee.employeeId,
              department: employee.department,
              designation: employee.designation,
              role: employee.role,
              team: employee.team,
              joiningDate: employee.joiningDate
            }}
          />
        }
        <AddEmployeeFormModal 
            opened={addOpened}
            onClose={closeAdd}
            mode="create"
        />
        <DeleteConfirmationModal 
          opened={deleteOpened}
          onClose={closeDelete}
          title="Delete Employee"
          message=""
          onConfirm={() => {
            if(employee){
              handleDeleteEmployee(employee.id);
              closeDelete();
            }
          }}
        />
        <Group justify="space-between">
          <Title mb="lg">Employees</Title>
          <Button onClick={() => handleAddEmployee()}>Add Employee</Button>
        </Group>
        <Stack>
          <Group justify="end" gap={6}>
            <TextInput
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
            />

            <Select
              placeholder="department"
              data={departmentOptions}
              value={departmentFilter}
              onChange={setDepartmentFilter}
              clearable
            />
            <Select
              placeholder="designation"
              data={designationOptions}
              value={designationFilter}
              onChange={setDesignationFilter}
              clearable
            />
          </Group>

          <Card withBorder p={0}>
            <Table striped highlightOnHover verticalSpacing="md">
              <Table.Thead>
                <Table.Th>Id</Table.Th>
                <Table.Th>Name</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Department</Table.Th>
                <Table.Th>Designation</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Thead>
              <Table.Tbody>
                {paginatedEmployees.map((employee, key) => {
                  return (
                    <Table.Tr>
                      <Table.Td>{key + 1}</Table.Td>
                      <Table.Td>
                        {employee.firstName + " " + employee.lastName}
                      </Table.Td>
                      <Table.Td>{employee.email}</Table.Td>
                      <Table.Td>{employee.department}</Table.Td>
                      <Table.Td>{employee.designation}</Table.Td>
                      <Table.Td>{employee.status}</Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <ActionIcon
                            variant="light"
                            onClick={() => {
                              handleEditEmployee(employee);
                            }}
                          >
                            <IconEdit size={16} />
                          </ActionIcon>
                          <ActionIcon
                            variant="light"
                            onClick={() => {
                              handleDeleteClick(employee);
                            }}
                          >
                            <IconTrash size={16} />
                          </ActionIcon>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  );
                })}
              </Table.Tbody>
            </Table>
          </Card>
          <Group justify="end">
            <Pagination
              value={page}
              onChange={setPage}
              total={Math.ceil(filteredEmployees.length / PAGE_SIZE)}
            />
          </Group>
        </Stack>
      </>
    );
}