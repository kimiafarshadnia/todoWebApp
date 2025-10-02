import { useCallback } from "react";
import {
  Drawer,
  Box,
  TextField,
  Select,
  MenuItem,
  Button,
  type SelectChangeEvent,
} from "@mui/material";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: {
    searchTitle: string;
    searchDescription: string;
    startDate: string;
    endDate: string;
    sort: string;
    order: "asc" | "desc";
    isCompleted: boolean | undefined;
    limit: number;
  };
  setFilters: (field: Partial<FilterDrawerProps["filters"]>) => void;
}

export default function FilterDrawer({
  open,
  onClose,
  filters,
  setFilters,
}: FilterDrawerProps) {
  const handleChange = useCallback(
    <K extends keyof FilterDrawerProps["filters"]>(
      field: K,
      value: FilterDrawerProps["filters"][K]
    ) => {
      setFilters({ [field]: value });
    },
    [setFilters]
  );

  const handleReset = () => {
    setFilters({
      searchTitle: "",
      searchDescription: "",
      startDate: "",
      endDate: "",
      sort: "createdAt",
      order: "asc",
      isCompleted: undefined,
      limit: 10,
    });
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box className="p-4 w-80 flex flex-col gap-4">
        <TextField
          label="Search Title"
          value={filters.searchTitle}
          onChange={(e) => handleChange("searchTitle", e.target.value)}
        />
        <TextField
          label="Search Description"
          value={filters.searchDescription}
          onChange={(e) => handleChange("searchDescription", e.target.value)}
        />
        <TextField
          type="date"
          label="Start Date"
          value={filters.startDate}
          onChange={(e) => handleChange("startDate", e.target.value)}
          InputLabelProps={{
            shrink: true,
          }}
        />
        <TextField
          type="date"
          label="End Date"
          value={filters.endDate}
          onChange={(e) => handleChange("endDate", e.target.value)}
          InputLabelProps={{
            shrink: true,
          }}
        />

        <Select
          value={filters.sort}
          onChange={(e: SelectChangeEvent<string>) =>
            handleChange("sort", e.target.value)
          }
        >
          <MenuItem value="createdAt">Created At</MenuItem>
          <MenuItem value="start_date">Start Date</MenuItem>
          <MenuItem value="end_date">End Date</MenuItem>
          <MenuItem value="title">Title</MenuItem>
        </Select>

        <Select
          value={filters.order}
          onChange={(e: SelectChangeEvent<string>) =>
            handleChange("order", e.target.value as "asc" | "desc")
          }
        >
          <MenuItem value="asc">Ascending</MenuItem>
          <MenuItem value="desc">Descending</MenuItem>
        </Select>

        <Select
          value={
            filters.isCompleted === undefined
              ? "all"
              : filters.isCompleted
              ? "true"
              : "false"
          }
          onChange={(e: SelectChangeEvent<string>) => {
            const value = e.target.value;
            const booleanValue: boolean | undefined =
              value === "all" ? undefined : value === "true";
            handleChange("isCompleted", booleanValue);
          }}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="true">Completed</MenuItem>
          <MenuItem value="false">Incomplete</MenuItem>
        </Select>

        <Select
          value={filters.limit.toString()}
          onChange={(e: SelectChangeEvent<string>) =>
            handleChange("limit", Number(e.target.value))
          }
        >
          <MenuItem value="5">5</MenuItem>
          <MenuItem value="10">10</MenuItem>
          <MenuItem value="20">20</MenuItem>
        </Select>

        <Button variant="outlined" color="secondary" onClick={handleReset}>
          Reset Filters
        </Button>
      </Box>
    </Drawer>
  );
}
