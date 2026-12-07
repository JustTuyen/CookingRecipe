import * as React from 'react'
import Navbar from '../../../components/navbar'
import Footer from '../../../components/Footer'

import Editor from './editor/Editor'
//
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import MarkunreadMailboxIcon from '@mui/icons-material/MarkunreadMailbox';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CancelIcon from '@mui/icons-material/Cancel';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
//
import { Stack, Typography, Box, Link, Button } from '@mui/material';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
//
function PostManager(){

    const [title, SetTitle] = React.useState('');
    const [content, setContent] = React.useState('')

    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center bg-[#FFFF]">
            <div className="w-full md:w-4/5 flex flex-col gap-2 pb-10">
                {/* instructions and stuff */}
                <section className="flex justify-center p-8 ">
                    <Box
                        sx={{ 
                            p:4,
                            width:'80%',
                            borderRadius: '16px',
                            position: 'relative',
                            border: "4px solid #D4621A"

                        }}
                    >
                            <Avatar
                                sx={{
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    bgcolor: '#D4621A',
                                    width: 56,
                                    height: 56,
                                    position: 'absolute',
                                    top: '-28px'
                                }}>
                                <DesignServicesOutlinedIcon fontSize="large" />
                            </Avatar>
                            
                            {/* instructions */}
                            <Stack direction={'column'} spacing={1}>
                                <Typography variant="h4" sx={{fontWeight:'bold'}} align="center">
                                    Guid to how write Post!
                                </Typography>
                                <Typography variant="caption" align="center" sx={{color:'text.secondary'}}>
                                    Click on step instruction if you want to jump to that section!
                                </Typography>
                            </Stack>

                            <Divider variant="middle"/>
                            {/* Hypothetical step */}
                            <Stack direction={'column'} spacing={2} sx={{py:2}}>
                                {/* #1 */}
                                <Stack direction={'row'} spacing={1} sx={{alignItems:'center', py:2}}>
                                    <Avatar sx={{bgcolor:'#D4621A', boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px;'}} 
                                    variant="square">
                                        1
                                    </Avatar>
                                    <Link variant="h6" gutterBottom underline="hover" sx={{color:'black'}}>
                                        Add general info like serving and dish.
                                    </Link>
                                </Stack>


                            </Stack>
                            <Divider variant="middle"/>
                            <Stack direction={'column'} spacing={1} sx={{alignItems:'start', py:2}}>
                                <Typography variant="body2" sx={{color:'text.secondary', textWrap:'pretty'}}>
                                    *Percent Daily Values are based on a 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
                                </Typography>
                                <Typography variant="body2" sx={{color:'text.secondary', textWrap:'pretty'}}>
                                    ** Nutrient information is not available for all ingredients. Amount is based on available nutrient data.
                                </Typography>
                                <Typography variant="body2" sx={{color:'text.secondary', textWrap:'pretty'}}>
                                    (-) Information is not currently available for this nutrient. If you are following a medically restrictive diet, please consult your doctor or registered dietitian before preparing this recipe for personal consumption.
                                </Typography>
                                <Typography variant="body2" sx={{color:'text.secondary', textWrap:'pretty'}}>
                                    (-) Information is not currently available for this nutrient. If you are following a medically restrictive diet, please consult your doctor or registered dietitian before preparing this recipe for personal consumption.
                                </Typography>
                            </Stack>
                    </Box>
                    <Divider/>
                </section>

                <section className='bg-[#FEF3E2] py-4 shadow-sm rounded-md'>
                    <Box sx={{p:2, pb:4, flexDirection:'column'}}>
                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                            <MarkunreadMailboxIcon fontSize="large" color="warning"/>
                            <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                Name & Descriptions:
                            </Typography>
                        </Stack>
                        <Divider sx={{my:2}}/>
                        <Stack spacing={4} direction={'column'}>
                            <Stack direction={'column'} spacing={1}>
                                <Typography variant="h6" gutterBottom>
                                    Post's Title:
                                </Typography>
                                <input 
                                className="p-4 bg-white shadow-sm rounded-md"
                                type="text" placeholder="enter a name you want for your dish!"/>
                            </Stack>
                            <Stack direction={'column'} spacing={1}>
                                <Typography variant="h6" gutterBottom>
                                    Post's Content:
                                </Typography>
                                <Editor/>
                            </Stack>
                            <Stack direction={'column'} spacing={1}>
                                <Typography variant="h6" gutterBottom>
                                    Post's Media (1 image limited):
                                </Typography>
                                <Stack direction={'row'} spacing={1} 
                                sx={{alignItems:'center',
                                    bgcolor:'white',
                                    p:1,
                                    borderRadius:'16px',
                                    cursor:'pointer'

                                }}>
                                    <PhotoCameraIcon color='warning' fontSize='large'/>
                                    <Divider orientation="vertical" variant="middle" flexItem />
                                    <input 
                                    className=""
                                    type="file" accept="image/png, image/jpeg"/>
                                </Stack>
                            </Stack>
                            <Stack direction={'row'} spacing={2} 
                            sx={{ 
                                alignItems: { xs: 'initial', md: 'center' },
                                justifyContent: { xs: 'initial', md: 'space-between' },
                                gap: 2,
                            }}>
                                <Button size='large' 
                                color='error'
                                sx={{width:{ xs: '30%', md: '40%' }, p:2}}
                                variant='outlined' endIcon={<CancelIcon/>}>
                                    Never mind
                                </Button>
                                <Button
                                color='warning'
                                sx={{width:{ xs: '70%', md: '60%' }, p:2}}
                                variant='contained' endIcon={<TaskAltIcon/>}>
                                    Post!
                                </Button>
                            </Stack> 
                        </Stack>
                    </Box>
                    
                </section>
                
               
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default PostManager;