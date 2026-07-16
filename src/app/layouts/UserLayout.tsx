import { Outlet } from "react-router-dom";
import { AppShell, Box } from "@mantine/core";
// import { useDisclosure } from "@mantine/hooks";

import Header from "../../shared/components/user/Header";
import Navbar from "../../shared/components/user/Navbar";
import { useState } from "react";

export default function UserLayout() {
  // const [opened, { toggle }] = useDisclosure();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  return (
    <AppShell
      navbar={{
        width: collapsed ? 80 : 280,
        breakpoint: "md",
      }}
    >
      <AppShell.Navbar>
        <Navbar
          collapsed={collapsed}
          toggle={() => setCollapsed((prev) => !prev)}
        />
      </AppShell.Navbar>

      <AppShell.Main>
        <Box h={70}>
          <Header />
        </Box>

        <Box p="md">
          <Outlet />
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
