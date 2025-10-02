import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodoById, clearTodo } from "../features/TodoDetailSlice";
import type { RootState, AppDispatch } from "../app/store";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Skeleton,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

export default function TodoDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { todo, loading, error } = useSelector(
    (state: RootState) => state.todoDetail
  );

  useEffect(() => {
    if (id) dispatch(fetchTodoById(id));
    return () => {
      dispatch(clearTodo());
    };
  }, [dispatch, id]);

  if (loading)
    return (
      <Box className="p-5 flex justify-center">
        <Paper elevation={3} sx={{ p: 4, maxWidth: 600, width: "100%", borderRadius: 3 }}>
          <Skeleton variant="text" width="60%" height={50} />
          <Skeleton variant="rectangular" height={100} sx={{ my: 2 }} />
          <Box className="flex flex-wrap gap-3 mb-4">
            <Skeleton variant="rounded" width={120} height={32} />
            <Skeleton variant="rounded" width={120} height={32} />
          </Box>
          <Skeleton variant="rounded" width={150} height={40} />
        </Paper>
      </Box>
    );

  if (error)
    return (
      <Box className="p-5 flex justify-center">
        <Typography color="error">Error: {error}</Typography>
      </Box>
    );

  if (!todo)
    return (
      <Box className="p-5 flex justify-center">
        <Typography>Todo not found</Typography>
      </Box>
    );

  const formatDate = (date?: string) =>
    date ? new Date(date).toLocaleDateString() : "-";

  return (
    <Box className="p-5 flex justify-center">
      <Paper
        elevation={3}
        sx={{ p: 4, maxWidth: 600, width: "100%", borderRadius: 3 }}
      >
        <Typography variant="h4" gutterBottom>
          {todo.title}
        </Typography>

        <Typography variant="body1" sx={{ mb: 2, whiteSpace: "pre-line" }}>
          {todo.description || "-"}
        </Typography>

        <Box className="flex flex-wrap gap-3 mb-4">
          <Chip label={`Start: ${formatDate(todo.start_date)}`} color="primary" />
          <Chip label={`End: ${formatDate(todo.end_date)}`} color="secondary" />
        </Box>

        <Chip
          label={todo.is_completed ? "Completed" : "Incomplete"}
          color={todo.is_completed ? "success" : "warning"}
          icon={todo.is_completed ? <CheckCircleIcon /> : <HourglassEmptyIcon />}
        />
      </Paper>
    </Box>
  );
}