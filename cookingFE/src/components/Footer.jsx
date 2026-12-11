
import './css/navbar.css'
import icon from '../assets/icon.png'
import * as React from 'react'
//
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
import AttributionIcon from '@mui/icons-material/Attribution';
import LogoDevIcon from '@mui/icons-material/LogoDev';
//
import { Typography, Stack, Divider,Link } from '@mui/material';
import api from '../auth/apiHandler';


function Footer(){
    const [loading, setLoading] = React.useState(true);
    const [cats, setCat] = React.useState([]);

    React.useEffect(()=>{
        async function fetchCategories() {
            try{
                const {data} = await api.get('category/');
                setCat(data.results ?? data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        }

        fetchCategories();
    },[]);

    if(loading==true){
        return <p>Loading...</p>
    }

    return(
        <>
        <div className="w-full bg-[#FEF3E2]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-8 w-4/5 justify-self-center">
                    <img src={icon} alt='web icon' id='footer-icon'/>

                    {/* categories */}
                    <Stack direction={'column'} spacing={1} sx={{alignItems:'start'}}> 
                        <Typography variant='h6'gutterBottom sx={{fontWeight:'bold'}}>
                            Categories:
                        </Typography>
                        {cats.map((s) =>(
                            <Link 
                            underline='hover'
                            color='black'
                            sx={{cursor:'pointer'}}
                            variant='body1' gutterBottom>
                                {s.name}
                            </Link>
                        ))}
                        
                    </Stack>

                    {/* general info */}
                    <Stack direction={'column'} spacing={1} sx={{alignItems:'start'}}> 
                        <Typography variant='h6'gutterBottom sx={{fontWeight:'bold'}}>
                            General Information:
                        </Typography>
                        <Link underline='hover'
                            color='black'
                            sx={{cursor:'pointer'}}
                            variant='body1' gutterBottom
                            href='/aboutus'>
                            About Us
                        </Link>
                        <Link underline='hover'
                            color='black'
                            sx={{cursor:'pointer'}}
                            variant='body1' gutterBottom
                            href='/policies'
                            >
                            Privacy Policy
                        </Link>
                        <Link underline='hover'
                            color='black'
                            sx={{cursor:'pointer'}}
                            variant='body1' gutterBottom
                            href='/termofservice'>
                            Terms Of Service
                        </Link>
                    </Stack>

                    {/* contact me */}
                    <Stack direction={'column'} spacing={1} sx={{alignItems:'start'}}> 
                        <Typography variant='h6'gutterBottom sx={{fontWeight:'bold'}}>
                            Contact Us:
                        </Typography>
                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                            <PhoneIcon color='#D4621A'/>
                            <Typography variant='body1'gutterBottom>
                                PhoneNumber: 0916926266
                            </Typography>
                        </Stack>
                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                            <MailIcon color='#D4621A'/>
                            <Typography variant='body1'gutterBottom>
                                Email: dongtuyen@gmail.com
                            </Typography>
                        </Stack>
                    </Stack>

                <Stack>


                </Stack>
            </div>
            <Divider/>
            <Stack
                direction="row"
                sx={{
                    width: '100%',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 2
                }}
            >
                <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                    <AttributionIcon color='#D4621A'/>
                    <Typography variant='body1'gutterBottom>
                        2026 OurRecipes
                    </Typography>
                </Stack>

                <Stack direction={'row'} spacing={1} sx={{alignItems:'center', textDecoration:'underline'}}>
                    <LogoDevIcon color='#D4621A'/>
                    <Typography variant='body1'gutterBottom>
                        Dong Thanh Tuyen
                    </Typography>
                </Stack>
            </Stack>
        </div>
        </>
    )
}

export default Footer;