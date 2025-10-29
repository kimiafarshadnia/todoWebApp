import { useDispatch, useSelector } from "react-redux";
import React, { useState, useEffect } from "react";
import AddIcon from "@mui/icons-material/Add";
// import SortIcon from "@mui/icons-material/Sort";
import type { Todo } from "../features/types/todo";
import { fetchTodos } from "../features/TodoSlice";
import TodoForm from "../features/components/TodoForm";
import TableTodo from "../features/components/TableTodo";
import type { AppDispatch, RootState } from "../app/store";
import { Box, IconButton } from "@mui/material";
// import FilterDrawer from "../features/components/FilterDrawer";
import EditTodoForm from "../features/components/EditTodoForm";
// import { toISO } from "../utils";

const MemoTodoForm = React.memo(TodoForm);

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { todos } = useSelector((state: RootState) => state.todos);
  // const [drawerOpen, setDrawerOpen] = useState(false);
  // const [page, setPage] = useState(1);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [toggleEditForm, setToggleEditForm] = useState(false);

  // const [filters, setFilters] = useState({
  //   searchTitle: "",
  //   searchDescription: "",
  //   startDate: "",
  //   endDate: "",
  //   sort: "createdAt",
  //   order: "asc" as "asc" | "desc",
  //   isCompleted: undefined as boolean | undefined,
  //   limit: 10,
  // });
  const [toggleForm, setToggleForm] = useState(false);
  // const updateFilters = (fields: Partial<typeof filters>) =>
  //   setFilters((prev) => ({ ...prev, ...fields }));

  const handleToggleForm = () => setToggleForm((prev) => !prev);
  // const handleDrawerOpen = () => setDrawerOpen(true);
  // const handleDrawerClose = () => setDrawerOpen(false);


  // const fetchParams = useMemo(
  //   () => ({
  //     page,
  //     limit: filters.limit,
  //     sort: filters.sort,
  //     order: filters.order,
  //     title: filters.searchTitle || undefined,
  //     description: filters.searchDescription || undefined,
  //     is_completed: filters.isCompleted,
  //     start_date: toISO(filters.startDate),
  //     end_date: toISO(filters.endDate),
  //   }),
  //   [page, filters]
  // );

  // const debouncedFetch = useMemo(
  //   () =>
  //     debounce(
  //       (params: typeof fetchParams) => dispatch(fetchTodos(params)),
  //       300
  //     ),
  //   [dispatch]
  // );

  // useEffect(() => {
  //   debouncedFetch(fetchParams);
  //   return () => debouncedFetch.cancel();
  // }, [debouncedFetch, fetchParams]);

  // useEffect(() => setPage(1), [filters]);

  // const pageCount = meta?.totalPages ?? 1;
  const refetchTodos = () => {
    // setPage(1);
    dispatch(
      fetchTodos({
        // page: 1,
        // limit: filters.limit,
        // sort: filters.sort,
        // order: filters.order,
        // title: filters.searchTitle || undefined,
        // description: filters.searchDescription || undefined,
        // is_completed: filters.isCompleted,
        // start_date: toISO(filters.startDate),
        // end_date: toISO(filters.endDate),
      })
    );
  };

  useEffect(() => {
  const todos = JSON.parse(localStorage.getItem("todos") || "[]");
  if (todos.length === 0) {
    localStorage.setItem(
      "todos",
      JSON.stringify([
        {
          _id: crypto.randomUUID(),
          title: "Test Todo",
          description: "This is a test todo",
          start_date: new Date().toISOString(),
          end_date: new Date().toISOString(),
          is_completed: false,
          createdAt: new Date().toISOString(),
        },
      ])
    );
  }
}, []);
  return (
    <Box className="flex flex-col items-center p-5 gap-4">
      <h1 className="text-3xl md:text-5xl font-bold capitalize">Todo List</h1>

      <Box className="flex items-center justify-between w-full flex-row-reverse">
        {/* <IconButton onClick={handleDrawerOpen}>
          <SortIcon />
        </IconButton> */}
        <IconButton onClick={handleToggleForm}>
          <AddIcon />
        </IconButton>
      </Box>

      {/* <FilterDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        filters={filters}
        setFilters={updateFilters}
      /> */}

      <MemoTodoForm toggle={toggleForm} onToggle={handleToggleForm} />

      <TableTodo
        todos={todos}
        onEdit={(todo) => {
          setEditTodo(todo);
          setToggleEditForm(true);
        }}
      />

      {editTodo && (
        <EditTodoForm
          toggle={toggleEditForm}
          onToggle={() => {
            setToggleEditForm(false);
            setEditTodo(null);
          }}
          todo={editTodo}
          onUpdated={refetchTodos}
        />
      )}

      {/* {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={page}
          onChange={(_, value) => setPage(value)}
          color="primary"
        />
      )} */}
    </Box>
  );
}
