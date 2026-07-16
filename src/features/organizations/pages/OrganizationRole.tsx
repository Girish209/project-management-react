import {
  ActionIcon,
  Button,
  Card,
  Group,
  Pagination,
  Stack,
  Table,
  TextInput,
  Title,
} from "@mantine/core";
import { useEffect, useMemo, useState } from "react";
import { roles } from "../mock/roles.mock";
import { IconEdit, IconSearch, IconShieldLock, IconTrash } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import type { Role } from "../types/role.types";
import RoleFormModal from "../components/RoleFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import ManagePermissionsDrawer from "../components/ManagePermissionsDrawer";

export default function OrganizationRole() {
  const PER_PAGE = 5;

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);
  const [addOpened, { open: openAdd, close: closeAdd }] = useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);
  const [permissionOpened, { open: openPermission, close: closePermission }] =
    useDisclosure(false);

  const filteredRoles = useMemo(() => {
    return roles.filter((role) => {
      const matchedRole = role.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchedRole;
    });
  }, [search]);

  const paginatedRole = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filteredRoles.slice(start, start + PER_PAGE);
  }, [filteredRoles, page]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleEditRole = (role: Role) => {
    setRole(role);
    openEdit();
  };

  const handleAddRole = () => {
    openAdd();
  };

  const handleDeleteClick = (role: Role) => {
    setRole(role);
    openDelete();
  }
  
  const handleDeleteRole = (id: number) => {
    console.log(id);
  }

  const handleManagePermissions = (role: Role) => {
    setRole(role);
    openPermission();
  };

  return (
    <>
      {role && (
        <RoleFormModal
          opened={editOpened}
          onClose={closeEdit}
          mode="edit"
          initialValues={{
            name: role.name,
            description: role.description,
            color: role.color,
            isSystem: role.isSystem,
          }}
        />
      )}
      {role && (
        <ManagePermissionsDrawer
          opened={permissionOpened}
          onClose={closePermission}
          roleName={role.name}
          assignedPermissions={role.permissions.map(
            (permission) => permission.name,
          )}
          onSave={(permissions) => {
            console.log("Updated permissions:", permissions);
          }}
        />
      )}
      <RoleFormModal opened={addOpened} onClose={closeAdd} mode="create" />
      <DeleteConfirmationModal
        opened={deleteOpened}
        onClose={closeDelete}
        title="Delete Employee"
        message=""
        onConfirm={() => {
          if (role) {
            handleDeleteRole(role.id);
            closeDelete();
          }
        }}
      />
      <Group justify="space-between">
        <Title mb="lg">Roles</Title>
        <Button onClick={() => handleAddRole()}>Add Role</Button>
      </Group>
      <Stack>
        <Group justify="end">
          <TextInput
            placeholder="Search roles..."
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            leftSection={<IconSearch size={16} />}
          />
        </Group>
        <Card withBorder p={0}>
          <Table striped highlightOnHover verticalSpacing="md">
            <Table.Thead>
              <Table.Th>Id</Table.Th>
              <Table.Th>Role</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Members</Table.Th>
              <Table.Th>Permissions</Table.Th>
              <Table.Th>System</Table.Th>
              <Table.Th>Created</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Thead>
            <Table.Tbody>
              {paginatedRole.map((role, key) => {
                return (
                  <Table.Tr>
                    <Table.Td>{key + 1}</Table.Td>
                    <Table.Td>{role.name}</Table.Td>
                    <Table.Td>{role.description}</Table.Td>
                    <Table.Td>{role.membersCount}</Table.Td>
                    <Table.Td>{role.permissions.length}</Table.Td>
                    <Table.Td>{role.isSystem ? "Yes" : "No"}</Table.Td>
                    <Table.Td>{role.createdAt}</Table.Td>
                    <Table.Td>
                      <Group>
                        <ActionIcon
                          variant="light"
                          onClick={() => {
                            handleEditRole(role);
                          }}
                        >
                          <IconEdit size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="light"
                          color="violet"
                          onClick={() => handleManagePermissions(role)}
                        >
                          <IconShieldLock size={16} />
                        </ActionIcon>
                        <ActionIcon
                          variant="light"
                          onClick={() => {
                            handleDeleteClick(role);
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
            total={Math.ceil(filteredRoles.length / PER_PAGE)}
          />
        </Group>
      </Stack>
    </>
  );
}
