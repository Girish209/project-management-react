import { useEffect, useMemo, useState } from "react";
import { Button, Group, Pagination, Stack, Text, Title } from "@mantine/core";

import { notifications } from "../mock/notifications.mock";

import NotificationFilters from "../components/NotificationFilters";
import NotificationCard from "../components/NotificationCard";

const PER_PAGE = 8;

export default function Notifications() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesSearch =
        notification.title.toLowerCase().includes(search.toLowerCase()) ||
        notification.message.toLowerCase().includes(search.toLowerCase());

      const matchesType = !type || notification.type === type;
      const matchesStatus = !status || (status === "read" ? notification.read : !notification.read);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [search, type, status]);

  const paginatedNotifications = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filteredNotifications.slice(start, start + PER_PAGE);
  }, [filteredNotifications, page]);

  useEffect(() => {
    setPage(1);
  }, [search, type, status]);

  const handleMarkAllAsRead = () => {
    console.log("Mark all as read");
  };

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <div>
          <Title>Notifications</Title>
          <Text c="dimmed">Stay updated with organization activity.</Text>
        </div>

        <Button variant="light" onClick={handleMarkAllAsRead}>
          Mark all as read
        </Button>
      </Group>

      <NotificationFilters
        search={search}
        setSearch={setSearch}
        type={type}
        setType={setType}
        status={status}
        setStatus={setStatus}
      />

      <Stack gap="sm">
        {paginatedNotifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onMarkAsRead={(id) => {
              console.log("Mark as read:", id);
            }}
          />
        ))}
      </Stack>

      <Group justify="flex-end">
        <Pagination
          value={page}
          onChange={setPage}
          total={Math.ceil(filteredNotifications.length / PER_PAGE)}
        />
      </Group>
    </Stack>
  );
}
