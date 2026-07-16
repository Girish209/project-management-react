import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Group,
  Pagination,
  Select,
  SimpleGrid,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";

import { teams } from "../mock/teams.mock";
import TeamCard from "../components/TeamCard";
import TeamFormModal from "../components/TeamFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import type { Team } from "../types/team.types";

const PER_PAGE = 6;

export default function OrganizationTeams() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState<string | null>(null);
  const [teamLead, setTeamLead] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [team, setTeam] = useState<Team | null>(null);
  const [addOpened, { open: openAdd, close: closeAdd }] = useDisclosure(false);
  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const [deleteOpened, { open: openDelete, close: closeDelete }] = useDisclosure(false);

  const departmentOptions = useMemo(() => {
    return [...new Set(teams.map((team) => team.department))].map((item) => ({
      value: item,
      label: item,
    }));
  }, []);

  const teamLeadOptions = useMemo(() => {
    return [...new Set(teams.map((team) => team.teamLead))].map((item) => ({
      value: item,
      label: item,
    }));
  }, []);

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const matchesSearch =
        team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.description.toLowerCase().includes(search.toLowerCase());
      const matchesDepartment = !department || team.department === department;
      const matchesLead = !teamLead || team.teamLead === teamLead;

      return matchesSearch && matchesDepartment && matchesLead;
    });
  }, [search, department, teamLead]);

  const paginatedTeams = useMemo(() => {
    const start = (page - 1) * PER_PAGE;

    return filteredTeams.slice(start, start + PER_PAGE);
  }, [filteredTeams, page]);

  useEffect(() => {
    setPage(1);
  }, [search, department, teamLead]);

  const handleAdd = () => {
    openAdd();
  };

  const handleEdit = (team: Team) => {
    setTeam(team);
    openEdit();
  };

  const handleDeleteClick = (team: Team) => {
    setTeam(team);
    openDelete();
  };

  const handleDelete = () => {
    if (!team) return;
    console.log("Delete Team", team.id);
    closeDelete();
  };

  return (
    <>
      <TeamFormModal opened={addOpened} onClose={closeAdd} mode="create" />
      {team && (
        <TeamFormModal
          opened={editOpened}
          onClose={closeEdit}
          mode="edit"
          team={team}
        />
      )}
      <DeleteConfirmationModal
        opened={deleteOpened}
        onClose={closeDelete}
        title="Delete Team"
        message={`Are you sure you want to delete "${team?.name}"?`}
        onConfirm={handleDelete}
      />

      <Stack>
        {/* Header */}

        <Group justify="space-between">
          <Title>Teams</Title>

          <Button leftSection={<IconPlus size={16} />} onClick={handleAdd}>
            Create Team
          </Button>
        </Group>

        {/* Filters */}

        <Card withBorder>
          <Group grow>
            <TextInput
              placeholder="Search team..."
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
            />

            <Select
              placeholder="Department"
              data={departmentOptions}
              value={department}
              onChange={setDepartment}
              clearable
            />

            <Select
              placeholder="Team Lead"
              data={teamLeadOptions}
              value={teamLead}
              onChange={setTeamLead}
              clearable
            />
          </Group>
        </Card>

        {/* Team Cards */}

        <SimpleGrid
          cols={{
            base: 1,
            md: 2,
            xl: 3,
          }}
        >
          {paginatedTeams.map((team) => (
            <TeamCard
              key={team.id}
              team={team}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </SimpleGrid>

        {/* Pagination */}

        <Group justify="flex-end">
          <Pagination
            value={page}
            onChange={setPage}
            total={Math.ceil(filteredTeams.length / PER_PAGE)}
          />
        </Group>
      </Stack>
    </>
  );
}
