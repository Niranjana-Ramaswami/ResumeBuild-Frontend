import React from 'react'
import './LandingPage.css'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { Box, Button } from '@mui/material';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
function LandingPage() {
  const DemoPaper = styled(Paper)(({ theme }) => ({
    width: 120,
    height: 120,
    padding: theme.spacing(2),
    ...theme.typography.body2,
    textAlign: 'center',
  }));
  return (
    <div>
      <section className='bg1'>
        <Stack direction="column " spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            padding:"20px",
            borderRadius: '30px', backgroundColor: '#d9d4d398',
            boxShadow: 5
          }}>

          <Box>
            <h1>Designed to get hired</h1>
            <p>Your skills, your story ,your next job - all in one</p>
<Link to="/resume">
              <Button variant="contained" sx={{ backgroundColor: "#4a148c " }}>Make Your Resume</Button>
  
</Link>          </Box>    </Stack>
      </section>
      <h2 style={{ textAlign: "center" }}>Tools</h2>
      <section> <Stack direction="row " spacing={3} sx={{
        justifyContent: "center",
        alignItems: "center",
      }}>

        <Box>
          <h4>Resume</h4>
          <p>Create unlimited new resumes and easily edit them afterwards.</p>
          <h4>Cover Letters</h4>
          <p>
            Easily write professional cover letters.

          </p><h4>Jobs</h4>
          <p>
            Automatically receive new and relevant job postings.

          </p><h4>Applications</h4>
          <p >
            Effortlessly manage and track your job applications in an organized manner

          </p>
        </Box>
        <Box>
          <img src=" https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" alt="" height={"400px"} width={'500px'} />
        </Box>
      </Stack></section>

      <section className='bg2'>

      </section>
    <section>
  <h1 className="text-center">Testimony</h1>
  <Stack
    direction="row"
    spacing={3}
    sx={{
      justifyContent: "center",
      alignItems: "flex-start",
      marginTop: "20px", // gap from heading
      gap: "30px",       // gap between left and right sections
    }}
  >
    {/* Left Content */}
    <Box>
      <h4>Resume</h4>
      <p>Create unlimited new resumes and easily edit them afterwards.</p>

      <h4>Cover Letters</h4>
      <p>Easily write professional cover letters.</p>

      <h4>Jobs</h4>
      <p>
        Effortlessly manage and track your job applications in an
        organized manner.
      </p>
    </Box>

    {/* Right Images */}
    <Box sx={{ padding: "20px" }}>
      {/* Row 1 */}
      <Stack direction="row" spacing={3} sx={{ justifyContent: "space-around", mb: 2 }}>
        <img  src="https://th.bing.com/th/id/OIP.t1-t9FzCErAaW4X93_nIUgHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://th.bing.com/th/id/R.da2e546841da40cdcf60061743233500?rik=IeO7Sr%2fkUW54wQ&riu=http%3a%2f%2fwww.venmond.com%2fdemo%2fvendroid%2fimg%2favatar%2fbig.jpg&ehk=JihI5nQ0BOd0W%2bZVhtIWmqwac0NMyRMOV7%2bzryywg%2fg%3d&risl=&pid=ImgRaw&r=0&sres=1&sresct=1" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://stagea.blob.core.windows.net/images/photos/paulena-sharp-175d/paulena-sharp-ufl0s1sl.2fa.jpg" alt="" height="100px" style={{ margin: "5px" }} />
      </Stack>

      {/* Row 2 */}
      <Stack direction="row" spacing={3} sx={{ justifyContent: "space-around", mb: 2 }}>
        <img  src="https://tse1.mm.bing.net/th/id/OIP.s-FG8azjBR0uOgqMKRmTBQHaHw?pid=ImgDet&w=184&h=193&c=7&dpr=1.3&o=7&rm=3" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://tse1.mm.bing.net/th/id/OIP.4aCpc4LXZwPP56uXZyebQgHaHa?pid=ImgDet&w=184&h=184&c=7&dpr=1.3&o=7&rm=3" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://images.pexels.com/photos/14598059/pexels-photo-14598059.jpeg" alt="" height="100px" style={{ margin: "5px" }} />
      </Stack>

      {/* Row 3 */}
      <Stack direction="row" spacing={3} sx={{ justifyContent: "space-around", mb: 2 }}>
        <img  src="https://images.pexels.com/photos/14598059/pexels-photo-14598059.jpeg" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://images.pexels.com/photos/14598059/pexels-photo-14598059.jpeg" alt="" height="100px" style={{ margin: "5px" }} />
        <img  src="https://images.pexels.com/photos/14598059/pexels-photo-14598059.jpeg" alt="" height="100px" style={{ margin: "5px" }} />
      </Stack>

    </Box>
  </Stack>
</section>


    </div>
  )
}

export default LandingPage