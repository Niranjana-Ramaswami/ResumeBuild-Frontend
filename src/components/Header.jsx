   import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { FaRegFileAlt } from "react-icons/fa";
function Header() {
  return (




    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" style={{backgroundColor:"#4a148c"
}}>
        <Toolbar>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <FaRegFileAlt />  ResumeBuilder
            
          </Typography>
              <Tooltip title="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews."><Button color="inherit">ABOUT</Button></Tooltip>
          
        </Toolbar>
      </AppBar>
    </Box>
  );
}


export default Header