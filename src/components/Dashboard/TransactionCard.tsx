"use client";

import { useCustomTable } from "@/hooks/use-custom-table";
import { type Block, mockBlocks } from "@/data/blocks";
import { Card, Title } from "@mantine/core";
import { type MRT_ColumnDef, MRT_Table } from "mantine-react-table";
import classes from "./Dashboard.module.css";

export function TransactionCard() {
  const columns: MRT_ColumnDef<Block>[] = [
    {
      accessorKey: "number",
      header: "Number",
    },
    {
      accessorKey: "hash",
      accessorFn: (row) => `${row.hash.slice(0, 10)}..`,
      header: "Hash",
    },
    {
      accessorKey: "number_of_transactions",
      header: "Transactions",
    },
    {
      accessorKey: "number_of_rewards",
      header: "Block Rewards",
    },
    {
      accessorKey: "producer",
      header: "Validator",
    },
    {
      accessorKey: "block_time",
      accessorFn: (row) => new Date(row.block_time * 1000).toLocaleString(),
      header: "Age",
    },
  ];

  const table = useCustomTable({
    columns,
    data: mockBlocks,
    rowCount: mockBlocks.length,
    enableTopToolbar: false,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 5,
      },
    },
  });

  return (
    <Card radius="md">
      <Card.Section className={classes.section}>
        <Title order={5}>Latest Block</Title>
      </Card.Section>
      <Card.Section className={classes.section}>
        <MRT_Table table={table} />
      </Card.Section>
    </Card>
  );
}
