"use client";

import { type Person, mockPeople } from "@/data/people";
import { Paper, Space, Title } from "@mantine/core";
import { type MRT_ColumnDef, MantineReactTable } from "mantine-react-table";
import { useMemo } from "react";

export const SimpleTable = () => {
  const columns = useMemo<MRT_ColumnDef<Person>[]>(
    () => [
      {
        accessorKey: "name.firstName",
        header: "First Name",
      },
      {
        accessorKey: "name.lastName",
        header: "Last Name",
      },
      {
        accessorKey: "address",
        header: "Address",
      },
      {
        accessorKey: "city",
        header: "City",
      },
      {
        accessorKey: "state",
        header: "State",
      },
    ],
    [],
  );

  return (
    <Paper withBorder radius="md" p="md">
      <Title order={5}>Simple</Title>
      <Space h="md" />
      <MantineReactTable
        columns={columns}
        data={mockPeople}
        mantinePaperProps={{ shadow: "0", withBorder: false }}
      />
    </Paper>
  );
};
