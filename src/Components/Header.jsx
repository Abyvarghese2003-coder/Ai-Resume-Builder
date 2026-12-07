import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';


function Header() {
 const aboutuscontent = "AI Rbuilder helps you create clean, professional, ATS-friendly resumes in minutes. Enter your details, customize your layout, and download a polished resume ready for your next job application.";
  return (
       
        <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          {/* App icon */}
           <img src="https://pngimg.com/uploads/cv/cv_PNG30.png" alt="icon" width={'40px'} /> 
          </IconButton>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1 ,fontfamily: "Newsreader",fontweight:600}}>
            <Link to={'/'} className='text-light text-decoration-none'>Ai Rbuilder</Link>
          </Typography>
          <Tooltip title={aboutuscontent}><Button color="inherit" className='fs-6'>About us</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header