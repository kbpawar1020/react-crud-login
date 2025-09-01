import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";

interface AddDialogBoxProps {
  open: boolean;
  data: any;
  setTodos?: any;
  handleClose: () => void;
}

const AddDialogBox: React.FC<AddDialogBoxProps> = ({
  open,
  data,
  handleClose,
  setTodos,
}) => {
  const [addData, setAddData] = useState({
    title: "",
    userId: "",
  });

  console.log("addData", addData);
  const addDataNew = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log("name, value", name, value);
    setAddData({ ...addData, [name]: value });
    // setTodos({ ...data, [name]: value });
  };
  const save = () => {
    const newId = Math.max(...data.map((t: any) => t.id)) + 1;
    console.log("newId", newId);
    const newTodo = {
      id: newId,
      title: addData.title,
      userId: addData.userId,
      completed: false,
    };
    setTodos((prevTodos: any) => [...prevTodos, newTodo]);
    setAddData({ title: "", userId: "" });
    handleClose();
  };

  return (
    <div>
      <Dialog open={open}>
        <DialogTitle>Add Details</DialogTitle>
        <DialogContent>
          <TextField
            // value={viewData?.title || ""}
            label="Todo List"
            placeholder="Todo List"
            fullWidth
            margin="dense"
            name="title"
            onChange={addDataNew}
          />
          <TextField
            // value={viewData?.userId || ""}
            label="User Id"
            placeholder="User Id"
            fullWidth
            margin="dense"
            name="userId"
            onChange={addDataNew}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={save}>Save</Button>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
export default AddDialogBox;
