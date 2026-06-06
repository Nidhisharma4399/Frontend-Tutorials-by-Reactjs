import { Box, Grid } from '@mui/material';
import './App.css';

function App() {
  return (
    <>
      {/* Header */}
      <Box sx={{ height: '90px' }} className="n_tbdr" component="header">
        Header
      </Box>

      <Grid container spacing={0} sx={{ minHeight:'400px',marginBottom:'10px' }} className="n_tbdr" component="main">
            <Grid component="aside" size={4} className="n_tbdr">
              Aside
            </Grid>
            <Grid component="section" size={8} className="n_tbdr">
              Section
            </Grid>
      </Grid>
     

      {/* Footer */}
      <Box sx={{ height: '66px' }} className="n_tbdr" component="footer">
        Footer
      </Box>
    </>
  );
}

export default App;
