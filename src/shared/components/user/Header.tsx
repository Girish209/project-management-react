import {
    ActionIcon,
    Avatar,
    Flex,
    Group,
    Menu,
    TextInput,
    useMantineColorScheme,
  } from "@mantine/core";

import { IconBell, IconDeviceLaptop, IconMoon, IconSearch, IconSun } from "@tabler/icons-react";

  

export default function Header() {
    const { colorScheme, setColorScheme } = useMantineColorScheme();
    return (
      <Flex h="100%" px="lg" justify="space-between" align="center">

        <TextInput
          leftSection={<IconSearch size={16} />}
          placeholder="Search..."
          w={300}
        />

        <Group>
          <ActionIcon variant="subtle">
            <IconBell size={18} />
          </ActionIcon>

          <Menu shadow="md" width={180}>
            <Menu.Target>
              <ActionIcon variant="subtle">
                {colorScheme === "dark" ? (
                  <IconMoon size={18} />
                ) : (
                  <IconSun size={18} />
                )}
              </ActionIcon>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Appearance</Menu.Label>

              <Menu.Item
                leftSection={<IconSun size={16} />}
                onClick={() => setColorScheme("light")}
              >
                Light
              </Menu.Item>

              <Menu.Item
                leftSection={<IconMoon size={16} />}
                onClick={() => setColorScheme("dark")}
              >
                Dark
              </Menu.Item>

              <Menu.Item
                leftSection={<IconDeviceLaptop size={16} />}
                onClick={() => setColorScheme("auto")}
              >
                System
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>

          <Avatar radius="xl">G</Avatar>
        </Group>
      </Flex>
    );
}
