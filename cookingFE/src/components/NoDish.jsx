import * as React from 'react';
//
import Dish from '../assets/dish01.webp'
//
import HotTubIcon from '@mui/icons-material/HotTub';
import DiningOutlinedIcon from '@mui/icons-material/DiningOutlined';
import FollowTheSignsIcon from '@mui/icons-material/FollowTheSigns';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
//
import Typography from '@mui/material/Typography';
import { Box, Card, CardMedia, Rating, Stack } from "@mui/material";
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
//

function NoDish({ id }){
    return(
        <>
        <section className=''>
            <div className="flex justify-between items-center p-2">
                <Stack direction={'row'} spacing={1} sx={{alignItems:"center"}}>
                    <DiningOutlinedIcon size='large' />
                    <Typography variant='h5' sx={{fontWeight:'bold'}}>DISHES:</Typography>
                </Stack>
            </div>
            <Divider variant='middle'/>
            <section className="p-2 flex justify-center min-h-[80vh]">
                <Box sx={{
                my:2,
                p:4, 
                border:'2px solid #D4621A', borderRadius:'16px', 
                boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
                width:'75%',
                maxHeight:{ xs: 'auto', md: '300px' }
                }}>
                    <Stack spacing={2} sx={{alignItems:'center'}}>
                        <HotTubIcon fontSize='large' color='warning'/>
                        <Typography variant='h4' gutterBottom>Oops!</Typography>
                        <Typography variant='h5' align='center' gutterBottom>Its appeared there's No dish in this category yet!</Typography>
                    </Stack>
                    <Divider/>
                    <div className='block md:flex p-2 justify-between'>
                        <Button 
                        size='large' 
                         href={`/grandchildcategory/${(id+1)}`}
                        color='warning'
                        sx={{
                            margin:1,
                            alignSelf:'center'
                        }}
                        variant='contained'
                        startIcon={<FollowTheSignsIcon/>}>
                            To the next category
                        </Button>
                        <Button size='large' 
                        sx={{
                            margin:1,
                            alignSelf:'center',
                            bgcolor:'#F4AE52',
                        }}
                        variant='contained'
                        endIcon={<NewReleasesIcon/>}>
                            Jump to a suprised dish
                        </Button>

                    </div>

                </Box>
            </section>
            
        </section>
        </>
    )
}

export default NoDish;