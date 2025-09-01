import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TablePagination,
} from "@mui/material";
import { useEffect, useState } from "react";
import ViewDialogBox from "../Common/DialogBox/ViewDialogBox";
import AddDialogBox from "../Common/AddDialogBox/AddDialogBox";

const Dashboard = () => {
  const [todos, setTodos] = useState([]);
  const [open, setOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [viewData, setViewData] = useState({});

  const getTodos = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
      );
      const data = await response.json();
      console.log("data", data);
      setTodos(data);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  const handelDelete = (id: number) => async () => {
    console.log("id", id);
    const newTodos = todos.filter((todo: any) => todo.id !== id);
    setTodos(newTodos);
  };

  const viewDetails = (todoListItem: any) => () => {
    setOpen(true);
    setViewData(todoListItem);
    console.log("todoListItem", todoListItem);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const add = () => {
    setAddOpen(true);
  };

  const [page, setPage] = useState(0); // current page index (0-based)
  const [rowsPerPage, setRowsPerPage] = useState(5); // rows per page

  // ✅ Event when user changes page
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  // ✅ Event when user changes "rows per page"
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // reset back to page 0
  };
  return (
    <>
      <div className="flex justify-end pt-3">
        <Button variant="contained" onClick={add}>
          Add
        </Button>
      </div>

      <div className="flex p-5 justify-center">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Todos</TableCell>
                <TableCell align="right">userId</TableCell>
                <TableCell align="right">Complete</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {todos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((todoListItem: any) => (
                <TableRow
                  key={todoListItem.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {todoListItem.title}
                  </TableCell>
                  <TableCell align="right">{todoListItem.userId}</TableCell>
                  <TableCell align="right">
                    {todoListItem.completed ? "Done" : "Not"}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      color="primary"
                      className="mr-3"
                      onClick={viewDetails(todoListItem)}
                    >
                      View
                    </Button>

                    <Button
                      size="small"
                      variant="contained"
                      className="mr-3"
                      color="warning"
                      onClick={handelDelete(todoListItem.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TablePagination
              component="div"
              count={todos.length} // total items
              page={page} // current page
              onPageChange={handleChangePage} // when page changes
              rowsPerPage={rowsPerPage} // rows per page
              onRowsPerPageChange={handleChangeRowsPerPage} // when rows per page changes
              rowsPerPageOptions={[5, 10, 25]} // dropdown options
            />
          </Table>
        </TableContainer>
        <ViewDialogBox
          open={open}
          viewData={viewData}
          handleClose={handleClose}
        />
        <AddDialogBox
          open={addOpen}
          data={todos}
          setTodos={setTodos}
          handleClose={() => setAddOpen(false)}
        />
      </div>
    </>
  );
};
export default Dashboard;
