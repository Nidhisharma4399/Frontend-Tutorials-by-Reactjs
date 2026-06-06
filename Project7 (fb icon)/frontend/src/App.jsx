//1. Import area
import { useEffect, useState } from 'react'
import axios from 'axios';
import { Box, IconButton, Typography } from "@mui/material";
import { Facebook, YouTube, Instagram, LinkedIn, Twitter, Height } from "@mui/icons-material";
import { BACKEND_URL } from './library/helper.jsx'; // Import the BACKEND_URL constant
import { API_ENDPOINT } from './library/helper.jsx'; // Import the API endpoint constant  


//2. Function definition area
 function Home() {
    //2.1 Hooks area  Hooks Variable/Hooks Function
    const [appInfo,setAppInfo] = useState([]);
    const [links, setLinks] = useState({});

    useEffect(()=>{
        //alert("The page is loaded successfully");

        //Define
        const fetchAppInfo = async () => {
            //Call The api
                try {
                    //Always call the api in TryCatch BLock
                    const response = await axios.get(`${BACKEND_URL}/api/app-info?populate=*`);
                    
                    //console.log(response?.data?.data);
                    setAppInfo(response?.data?.data);
                } catch (error) {
                    console.log('ok');
                }
        }
        //2. Call
        fetchAppInfo();

    },[]);

      useEffect(() => {
          axios
            axios
            .get(API_ENDPOINT)
            .then((res) => {
              if (res.data?.data) {
                setLinks(res.data.data); // Directly store the object with social URLs
              }
            })
            .catch((err) => {
              console.error("Error fetching social links:", err.message);
            });
        }, []);

    //2.2
    //http://localhost:1337/api/app-info?populate=*

    //2.3 Return Statement
    return (
        <>
          <img width={100} src={BACKEND_URL + appInfo?.logo?.[0]?.url} />
          {console.log(' URL >>>>>>>',BACKEND_URL)}
          {console.log(BACKEND_URL + appInfo?.logo?.[0]?.url)}

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 3, borderRadius: "8px", p: 2, backgroundColor: "#f48d8dff"   }}>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                Follow us on
              </Typography>

              <IconButton component="a" href={links.facebook} target="_blank" rel="noopener noreferrer" sx={{ color: "#1877F2", borderRadius: "50%" }}>
                <Facebook fontSize="large" />
              </IconButton>

              <IconButton component="a" href={links.youtube} target="_blank" rel="noopener noreferrer" sx={{ color: "#FF0000" }}>
                <YouTube fontSize="large" />
              </IconButton>

              <IconButton component="a" href={links.instagram} target="_blank" rel="noopener noreferrer" sx={{ color: "#E1306C" }}>
                <Instagram fontSize="large" />
              </IconButton>

              <IconButton component="a" href={links.linkedin} target="_blank" rel="noopener noreferrer" sx={{ color: "#0A66C2" }}>
                <LinkedIn fontSize="large" />
              </IconButton>

              <IconButton component="a" href={links.twitter} target="_blank" rel="noopener noreferrer" sx={{ color: "#000" }}>
                <Twitter fontSize="large" />
              </IconButton>

               {/* App Store & Play Store Badge Row */}
              <Box sx={{ display: "flex", gap: 2 }}>
                <a href={links.Playstore} target="_blank" rel="noopener noreferrer">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    style={{ height: 40 }}
                  />
                </a>

                <a href={links.AppleStore} target="_blank" rel="noopener noreferrer">
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="Download on the App Store"
                    style={{ height: 40 }}
                  />
                </a>
              </Box>


          </Box>

                        
    </>
    )
}


//3. Export area

export default Home;