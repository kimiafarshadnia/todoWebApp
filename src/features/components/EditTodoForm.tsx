import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import type { TransitionProps } from "@mui/material/transitions";
import Checkbox from "@mui/material/Checkbox";
import { Controller, useForm } from "react-hook-form";
import type { Todo } from "../types/todo";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import { TextareaAutosize } from "@mui/material";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";
import { updateTodo } from "../TodoSlice";

type Props = {
  toggle: boolean;
  onToggle: () => void;
  todo: Todo;
  onUpdated: () => void;
};

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement<unknown> },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function EditTodoForm({
  toggle,
  onToggle,
  todo,
}: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const formatDateForInput = (date?: string) => {
    if (!date) return "";
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${month}-${day}`;
  };

  const form = useForm<Todo>({
    defaultValues: {
      title: todo.title,
      description: todo.description,
      start_date: formatDateForInput(todo.start_date),
      end_date: formatDateForInput(todo.end_date),
      is_completed: todo.is_completed,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  const onSubmit = async (data: Todo) => {
    const payload: Partial<Todo> = { ...data };

    try {
      await dispatch(updateTodo({ id: todo._id, payload })).unwrap();
      onToggle();
      reset();
    } catch (err) {
      console.error("Failed to update todo:", err);
    }
  };

  return (
    <Dialog
      fullScreen
      open={toggle}
      onClose={onToggle}
      slots={{ transition: Transition }}
    >
      <AppBar sx={{ position: "relative" }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={onToggle}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
          <Typography
            sx={{ ml: 2, flex: 1 }}
            variant="h6"
            component="div"
            className="capitalize"
          >
            Edit Todo
          </Typography>
        </Toolbar>
      </AppBar>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="container mx-auto px-4 py-10 md:w-2/3 xl:w-2/5"
      >
        <div className="flex flex-col gap-5">
          <TextField
            label="Title"
            {...register("title", { required: "Title is required" })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextareaAutosize
            minRows={5}
            placeholder="Description"
            {...register("description", {
              required: "Description is required",
            })}
            className={`px-4 border rounded ${
              errors.description
                ? "border-red-600 placeholder:text-red-600 focus:ring-red-600"
                : "border-black/25 placeholder:text-black/65"
            }`}
          />
          {errors.description && (
            <p className="text-xs text-red-600 pl-4">
              {errors.description.message}
            </p>
          )}

          <TextField
            label="Start Date"
            type="date"
            {...register("start_date", { required: "Start date is required" })}
            error={!!errors.start_date}
            helperText={errors.start_date?.message}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            label="End Date"
            type="date"
            {...register("end_date", { required: "End date is required" })}
            error={!!errors.end_date}
            helperText={errors.end_date?.message}
            InputLabelProps={{ shrink: true }}
          />

          <Controller
            name="is_completed"
            control={form.control}
            render={({ field }) => (
              <FormControlLabel
                label="Completed"
                control={<Checkbox {...field} checked={field.value} />}
              />
            )}
          />
          <Button variant="contained" color="primary" type="submit">
            Update Todo
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
