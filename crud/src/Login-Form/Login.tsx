import { Button, TextField } from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const initailValues = {
    username: "",
    password: "",
  };

  const [userData, setUserData] = useState(initailValues);

  console.log("userData", userData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const navigate = useNavigate();

  const login = async () => {
    try {
      const response = await axios.post(
        "https://dummyjson.com/auth/login",
        userData
      );
      // username: 'emilys',
      // password: 'emilyspass',
      localStorage.setItem("token", response.data.token);
      console.log("dresponseata", response.data);
      setUserData(response.data);
      navigate("/dashboard");
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div>
      <div className="flex py-1 justify-center">Login Form</div>
      <div>
        <TextField
          id="outlined-basic"
          label="Username"
          variant="outlined"
          size="small"
          name="username"
          value={userData.username}
          onChange={handleChange}
        />
      </div>
      <br />
      <div>
        <TextField
          id="outlined-basic"
          label="Password"
          variant="outlined"
          size="small"
          name="password"
          value={userData.password}
          onChange={handleChange}
          type="password"
        />
        <br />
      </div>
      <div className="flex py-1 justify-center">
        <Button variant="contained" onClick={login}>
          Login
        </Button>
      </div>
    </div>
  );
};
export default Login;
