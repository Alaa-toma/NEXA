import React from 'react'
import { Container, Box, TextField, Typography } from "@mui/material";
import { Button, TextField } from "@mui/material";

export default function Register() {
  return (
    <Container maxWidth="sm">
      <Box>
        <Typography component={h1} sx={{textAlign:'center'}}> Crete Accounte </Typography>
      </Box>

      <Box component={'form'}>
        <TextField label="Full Name" fullWidth margin='normal' ></TextField>
        <TextField label="User Name" fullWidth margin='normal'></TextField>
        <TextField label="Email" fullWidth margin='normal'></TextField>
        <TextField label="Phone Number" fullWidth margin='normal'></TextField>
        <TextField label="Password" fullWidth margin='normal'></TextField>


        <Button type='submit' variant="contained"  > Rigester </Button>
      </Box>
    </Container>
  )
}
