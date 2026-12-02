import Dish from '../../assets/dish01.webp'
//
import * as React from 'react'
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

//
import SubdirectoryArrowLeftIcon from '@mui/icons-material/SubdirectoryArrowLeft';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import MoreVertIcon from '@mui/icons-material/MoreVert';

//
import { Stack, Typography, Box, Rating, Button,IconButton } from '@mui/material';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Pagination from '@mui/material/Pagination';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';

//
const labels = {
    0.5: 'Useless',
    1: 'Useless+',
    1.5: 'Poor',
    2: 'Poor+',
    2.5: 'Ok',
    3: 'Ok+',
    3.5: 'Good',
    4: 'Good+',
    4.5: 'Excellent',
    5: 'Excellent+',
};
        
function DishMedia(){
    const value = 3.5;

    return(
        
        <>
        <div className="bg-[#D4621A] p-4">
            <Stack direction={'row'} sx={{justifyContent:'space-between'}}>
                <Button 
                variant='outlined'
                sx={{
                        border: '1px solid #FFFF',
                        borderRadius:'16px',
                        color:'#FFFF', 
                        fontSize:'16px'
                    }} startIcon={<SubdirectoryArrowLeftIcon/>}>
                    Back to view
                </Button>
                <Button 
                variant='outlined'
                sx={{
                        border: '1px solid #FFFF',
                        borderRadius:'16px',
                        color:'#FFFF', 
                        fontSize:'16px'
                    }} startIcon={<CameraAltIcon/>}>
                    Add your review!
                </Button>
            </Stack>
        </div>
        <div className="min-h-screen w-full flex justify-center bg-[#FFFF]">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
                <Box sx={{p:4}}>
                    <Typography variant='h4' 
                    align='center'
                    sx={{fontWeight:'bold'}}
                    gutterBottom>
                        Photo of Dish#######
                    </Typography>
                    {/* <Divider/> */}
                </Box>

                {/* media #1 */}
                <Stack sx={{p:2}}>
                    <Card
                    elevation={3}
                        sx={{
                            display: {
                                xs: 'block',
                                md: 'flex'
                            }
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'column', p:2 }}>
                            <Stack direction={'row'} sx={{justifyContent:'space-between', alignItems:'center'}}>
                                <CardHeader
                                    title="#1"
                                    subheader="of 22"
                                />
                                <IconButton
                                >
                                    <MoreVertIcon />
                                </IconButton>
                            </Stack>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <CardMedia
                                component="img"
                                sx={{maxHeight:400, maxWidth:500, objectPosition:'center', objectFit:'contain'}}
                                image={Dish}
                                alt="dish media"
                            />
                        </Box>
                        <Divider orientation="vertical" variant="middle" flexItem />
                        <Box sx={{ display: 'flex',
                            flexDirection: 'column',
                            p: 2,
                            gap: 2,
                            width: '100%',
                            maxWidth: { xs: '100%', md: '50%' },
                            boxSizing: 'border-box' }}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>

                            {/* profile info */}
                                <Avatar sx={{bgcolor:'#D4621A'}}>
                                    <PersonOutlinedIcon sx={{color:'white'}}/>
                                </Avatar>
                                <Typography variant='h6'>Photo by #Username</Typography>
                            </Stack>

                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                {/* chip of user */}
                                <Chip size='large' color="warning" icon={<LocalDiningIcon color='warning' />} 
                                label="chef" variant="outlined" 
                                sx={{color:'#D4621A'}}/>
                            </Stack>
                            <Divider/>
                            <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                <Rating name="half-rating" defaultValue={2.5} precision={0.5} readOnly/>
                                <Typography variant='body2' sx={{color:'#808080'}}>
                                - 21/12/2026
                                </Typography>
                            </Stack>
                            <Box>
                                <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#2A1A0E"}}>
                                    My own family recipe for Lokshen Kugel, offers to substitute plumped golden raisons for the pineapple, deletes the sugar and flour, adds 1 can of sweetened evaporated milk and a sprinkle of sweet paprika for coloring on the top. It was delicious!. I would also consider other fruit: rehydrated cranberries in addition to the raisons. As I did not try the recipe as stated, I will give it only 4 stars-- it probably is delicious, but I didn't try it exactly the stated way. But why the flour??
                                </Typography>
                            </Box>
                        </Box>
                    </Card>
                </Stack>
                <Box sx={{display:'flex', justifyContent:'center',p:2}}> 
                    <Pagination size='large' count={10} color="warning" />
                </Box>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default DishMedia;