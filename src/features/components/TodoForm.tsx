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
import { useForm } from "react-hook-form";
import type { TodoFormData } from "../types/todo";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import { TextareaAutosize } from "@mui/material";
import { useDispatch } from "react-redux";
import { addTodoAsync } from "../TodoSlice";
import type { AppDispatch } from "../../app/store";

type Props = {
  toggle: boolean;
  onToggle: () => void;
};

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function TodoForm({ toggle, onToggle }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const form = useForm<TodoFormData>({
    defaultValues: {
      title: "",
      description: "",
      start_date: "",
      end_date: "",
      is_completed: false,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  const onSubmit = (data: TodoFormData) => {
    dispatch(addTodoAsync(data));
    reset();
    onToggle();
  };

  return (
    <Dialog
      fullScreen
      open={toggle}
      onClose={onToggle}
      slots={{
        transition: Transition,
      }}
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
            create a todo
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
            type="text"
            {...register("title", {
              required: "title is required",
            })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <div className="flex flex-col gap-1">
            <TextareaAutosize
              id="description"
              aria-label="minimum height"
              minRows={5}
              placeholder="Description"
              {...register("description", {
                required: "description is required",
              })}
              className={`px-4 border-1 rounded ${
                errors.description
                  ? " border-red-600 placeholder:text-red-600 focus:ring-red-600"
                  : "border-black/25 placeholder:text-black/65"
              }`}
            />
            {errors.description && (
              <p className="text-xs text-red-600 pl-4">
                {errors.description.message}
              </p>
            )}
          </div>

          <TextField
            label="Start Date"
            type="date"
            id="start_date"
            {...register("start_date", {
              required: "start date is required",
            })}
            error={!!errors.start_date}
            helperText={errors.start_date?.message}
            InputLabelProps={{
              shrink: true,
            }}
          />

          <TextField
            label="End Date"
            type="date"
            id="end_date"
            {...register("end_date", {
              required: "end date is required",
            })}
            error={!!errors.end_date}
            helperText={errors.end_date?.message}
            InputLabelProps={{
              shrink: true,
            }}
          />

          <FormControlLabel
            label="Completed"
            control={<Checkbox />}
            id="is_completed"
            {...register("is_completed")}
          />

          <Button variant="contained" color="primary" type="submit">
            save
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
