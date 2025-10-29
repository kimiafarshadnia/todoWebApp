import {
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditNoteIcon from "@mui/icons-material/EditNote";
import type { Todo } from "../types/todo";
import { deleteTodo } from "../TodoSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../app/store";
import { toISO } from "../../utils";

type Props = {
  onEdit: (todo: Todo) => void;
  todos: Todo[];
};

export default function TableTodo({ todos, onEdit }: Props) {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="todo table">
        <TableHead>
          <TableRow>
            <TableCell align="left">Title</TableCell>
            <TableCell align="left">Description</TableCell>
            <TableCell align="left">Create At</TableCell>
            <TableCell align="left">Start Date</TableCell>
            <TableCell align="left">End Date</TableCell>
            <TableCell align="left">Completed</TableCell>
            <TableCell align="left">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {todos && todos.length > 0 ? (
            todos.map((todo) => (
              <TableRow key={todo._id}>
                <TableCell>{todo.title}</TableCell>
                <TableCell>{todo.description}</TableCell>
                <TableCell>{toISO(todo.created_at)}</TableCell>
                <TableCell>
                  {todo.start_date
                    ? new Date(todo.start_date).toLocaleDateString()
                    : "-"}
                </TableCell>
                <TableCell>
                  {todo.end_date
                    ? new Date(todo.end_date).toLocaleDateString()
                    : "-"}
                </TableCell>
                <TableCell>
                  <span
                    className={`${
                      todo.is_completed ? "text-green-600" : "text-orange-500"
                    }`}
                  >
                    {todo.is_completed ? "Completed" : "UnCompleted"}
                  </span>
                </TableCell>
                <TableCell className="flex items-center gap-1">
                  <IconButton
                    onClick={() => dispatch(deleteTodo(todo._id))}
                    aria-label="delete"
                  >
                    <DeleteIcon className="text-red-600" />
                  </IconButton>

                  <IconButton
                    onClick={() => onEdit(todo)}
                    aria-label="edit"
                  >
                    <EditNoteIcon className="text-amber-400" />
                  </IconButton>

                  <Button
                    onClick={() => navigate(`/todoDetail/${todo._id}`)}
                    variant="text"
                  >
                    Detail
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}