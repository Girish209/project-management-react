import { Box, Overlay, Stack, Text, Title } from "@mantine/core";

export default function AuthHero() {
  return (
    <Box
      h="100%"
      pos="relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Overlay gradient="linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.75) 100%)" />

      <Stack justify="flex-end" h="100%" p={50} pos="relative">
        <Text c="violet.3" fw={600}>
          PROJECT MANAGEMENT SUITE
        </Text>

        <Title c="#ffffff" order={1} maw={500} size="3.5rem">
          Manage projects and teams effortlessly.
        </Title>

        <Text c="white" maw={500}>
          Streamline project planning, task tracking and team collaboration from
          one unified platform.
        </Text>
      </Stack>
    </Box>
  );
}
