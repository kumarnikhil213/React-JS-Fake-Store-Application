import { useState } from "react";
import { Box, Paper, TextField, Button, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const { login } = useAuth();
  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (res.ok) nav("/");
    else setErr(res.message);
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Paper sx={{ width: 420, p: 4 }}>
        <Typography variant="h5" mb={2}>Sign in</Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField 
              label="username" 
              placeholder="Enter your email"  
              value={username} 
              fullWidth 
              onChange={(e) => setUsername(e.target.value)} 
            />
            <TextField 
              label="Password" 
              placeholder="Enter your password"  
              value={password} 
              type="password" 
              fullWidth 
              onChange={(e) => setPassword(e.target.value)} 
            />
            {err && <Typography color="error">{err}</Typography>}
            <Button type="submit" variant="contained">Login</Button>
            <Typography variant="caption">Use <strong>user</strong> / <strong>password</strong></Typography>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
