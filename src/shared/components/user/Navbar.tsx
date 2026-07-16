import { Burger, Group, NavLink, ScrollArea, Stack, Text } from "@mantine/core";
import { Link } from "react-router-dom";

import {
  IconFolder,
} from "@tabler/icons-react";
import { NAV_ITEMS } from "../../constants/navigationItems";
import type { NavItem } from "../../types/navigation.types";

type NavbarProps = {
  collapsed: boolean;
  toggle: () => void;
};

export default function Navbar({ collapsed, toggle }: NavbarProps) {
  return (
    <>
      {/* Navbar Header */}
      <Group h={70} px="lg" justify="space-between">
        {collapsed ? (
          <Stack align="center" gap={8} mt={3} pt="md">
            <IconFolder size={28} />

            <Burger opened={!collapsed} onClick={toggle} size="sm" />
          </Stack>
        ) : (
          <>
            <Group gap="xs">
              <IconFolder size={28} />
              <Text fw={700}>PM System</Text>
            </Group>

            <Burger opened onClick={toggle} size="sm" />
          </>
        )}
      </Group>

      {/* Menu */}
      <ScrollArea flex={1}>
        <Stack p="md">
          {
            NAV_ITEMS.map((item: NavItem) => (
              <NavLink
                component={Link}
                to={item.path}
                key={item.path}
                label={item.label}
                leftSection={<item.icon size={18} />}
              />
            ))
          }
        </Stack>
      </ScrollArea>
    </>
  );
}
