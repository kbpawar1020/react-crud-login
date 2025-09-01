import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

interface ViewDialogBoxProps {
  open: boolean;
  viewData?: {
    id?: string | number;
    title?: string;
    userId?: string | number;
  };
  handleClose: () => void;
}

const ViewDialogBox: React.FC<ViewDialogBoxProps> = ({ open, viewData, handleClose }) => {
  return (
    <div>
      <Dialog open={open}>
        <DialogTitle>View Details</DialogTitle>
        <DialogContent>
          <TextField
            placeholder="Id"
            label="Id"
            value={viewData?.id || ""}
            fullWidth
            margin="dense"
            InputProps={{ readOnly: true }}
          />
          <TextField
            name="name"
            value={viewData?.title || ""}
            label="Todo List"
            placeholder="Todo List"
            fullWidth
            margin="dense"
            InputProps={{ readOnly: true }}
          />
          <TextField
            value={viewData?.userId || ""}
            label="User Id"
            placeholder="User Id"
            fullWidth
            margin="dense"
            InputProps={{ readOnly: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
export default ViewDialogBox;
