import { Flex, Box } from "@mantine/core";
import { Outlet } from "react-router-dom";
import AuthHero from "../../shared/components/auth/AuthHero";

export default function AuthLayout() {
  return (
    <Flex h="100vh">
      {/* Left Side */}
      <Box style={{ flex: 1 }} visibleFrom="md">
        <AuthHero />
      </Box>

      {/* Right Side */}
      <Box style={{ flex: 1 }}>
        <Outlet />
      </Box>
    </Flex>
  );
}
