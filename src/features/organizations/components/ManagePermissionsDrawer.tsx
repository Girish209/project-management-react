import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Button,
  Checkbox,
  Divider,
  Drawer,
  Group,
  Progress,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

import { permissions } from "../mock/permissions.mock";

interface ManagePermissionsDrawerProps {
  opened: boolean;
  onClose: () => void;
  roleName: string;
  assignedPermissions: string[];
  onSave: (permissions: string[]) => void;
}

export default function ManagePermissionsDrawer({
  opened,
  onClose,
  roleName,
  assignedPermissions,
  onSave,
}: ManagePermissionsDrawerProps) {
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(assignedPermissions);
  const [search, setSearch] = useState("");

  const groupedPermissions = useMemo(() => {
    return permissions.reduce(
      (groups, permission) => {
        if (!groups[permission.module]) {
          groups[permission.module] = [];
        }

        groups[permission.module].push(permission);

        return groups;
      },
      {} as Record<string, typeof permissions>,
    );
  }, []);

  const filteredGroups = useMemo(() => {
    if (!search) return groupedPermissions;

    const result: Record<string, typeof permissions> = {};

    Object.entries(groupedPermissions).forEach(([module, perms]) => {
      const filtered = perms.filter((permission) =>
        permission.displayName.toLowerCase().includes(search.toLowerCase()),
      );

      if (filtered.length > 0) {
        result[module] = filtered;
      }
    });

    return result;
  }, [search, groupedPermissions]);

  const togglePermission = (permission: string) => {
    setSelectedPermissions((current) =>
      current.includes(permission)
        ? current.filter((p) => p !== permission)
        : [...current, permission],
    );
  };

  const isModuleChecked = (module: string) => {
    const modulePermissions = groupedPermissions[module];

    return modulePermissions.every((permission) =>
      selectedPermissions.includes(permission.name),
    );
  };

  const isModuleIndeterminate = (module: string) => {
    const modulePermissions = groupedPermissions[module];

    const selected = modulePermissions.filter((permission) =>
      selectedPermissions.includes(permission.name),
    ).length;

    return selected > 0 && selected < modulePermissions.length;
  };

  const toggleModule = (module: string) => {
    const modulePermissions = groupedPermissions[module];

    const permissionNames = modulePermissions.map(
      (permission) => permission.name,
    );

    const allSelected = permissionNames.every((permission) =>
      selectedPermissions.includes(permission),
    );

    if (allSelected) {
      setSelectedPermissions((current) =>
        current.filter((permission) => !permissionNames.includes(permission)),
      );
    } else {
      setSelectedPermissions((current) => [
        ...new Set([...current, ...permissionNames]),
      ]);
    }
  };

  const handleSave = () => {
    onSave(selectedPermissions);
    onClose();
  };

  useEffect (() => {
    setSelectedPermissions(assignedPermissions);
  }, [assignedPermissions, opened]);

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="xl"
      title={<Title order={3}>Manage Permissions</Title>}
    >
      <Stack h="100%">
        <Text>
          Role: <b>{roleName}</b>
        </Text>

        <div>
          <Group justify="space-between" mb={5}>
            <Text fw={500}>Permissions Assigned</Text>

            <Text size="sm">
              {selectedPermissions.length} / {permissions.length}
            </Text>
          </Group>

          <Progress
            value={(selectedPermissions.length / permissions.length) * 100}
          />
        </div>

        <TextInput
          placeholder="Search permission..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
        />

        <Divider />

        <ScrollArea flex={1}>
          <Accordion variant="contained" multiple transitionDuration={200}>
            {Object.entries(filteredGroups).map(
              ([module, modulePermissions]) => (
                <Accordion.Item key={module} value={module}>
                  <Accordion.Control>
                    <Group justify="space-between" w="100%">
                      <Checkbox
                        onClick={(e) => e.stopPropagation()}
                        checked={isModuleChecked(module)}
                        indeterminate={isModuleIndeterminate(module)}
                        onChange={() => toggleModule(module)}
                        label={module}
                      />

                      <Text size="sm" c="dimmed">
                        {
                          modulePermissions.filter((permission) =>
                            selectedPermissions.includes(permission.name),
                          ).length
                        }
                        /{modulePermissions.length}
                      </Text>
                    </Group>
                  </Accordion.Control>

                  <Accordion.Panel>
                    <Stack gap="xs" pl="md">
                      {modulePermissions.map((permission) => (
                        <Checkbox
                          key={permission.id}
                          label={permission.displayName}
                          checked={selectedPermissions.includes(
                            permission.name,
                          )}
                          onChange={() => togglePermission(permission.name)}
                        />
                      ))}
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              ),
            )}
          </Accordion>
        </ScrollArea>

        <Divider />

        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>
            Cancel
          </Button>

          <Button onClick={handleSave}>Save Permissions</Button>
        </Group>
      </Stack>
    </Drawer>
  );
}
