
import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
    var[input,setInput] =useState({})
    const inpuHandler =(e)=>{
        // console.log(e.target.value);
        setInput({...input,[e.target.name]:e.target.value})
        console.log(input)
    }

  return (
    <div>
      <Box
        sx={{
            padding:2,
            backgroundColor:"White",
            boarderRadius:2,
            marginRight:10,
            marginLeft:14,
            marginTop:5,
            boxShadow:3
        }}>
        <Typography variant='h4' gutterBottom>Signup Form</Typography>  
        <TextField 
        fullWidth
        label='Fullname'
        variant='outlined'
        margin='normal'
        name='fname'
        
        onChange={inpuHandler}>
        </TextField>

        <TextField
        fullWidth
        label='Email'
        variant='outlined'
        margin='normal'
        name='ename'
       
        onChange={inpuHandler}
        >
        </TextField>

        <TextField 
        fullWidth
        label='Password'
        variant='outlined'
        margin='normal'
        name='password'
       
        onChange={inpuHandler}>
        </TextField>
        <Button 
        fullWidth 
        variant="contained"
        color='primary'>
        Sign Up
        </Button><br /><br />
        <Typography
              variant='body2'
              align='center'
              sx={{marginTop:"1rem",
                color:"text.secondary"}}>
                  Aleady a User?{" "}
                  <Link href='/' underline='hover' color='primary'>Login Here</Link>
              </Typography>
      </Box>
    </div>
  )
}

export default Signup