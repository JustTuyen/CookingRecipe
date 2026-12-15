//
import * as React from 'react'
import Footer from "../../components/Footer";

//
import SubdirectoryArrowLeftIcon from '@mui/icons-material/SubdirectoryArrowLeft';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import StarIcon from '@mui/icons-material/Star';
import CheckIcon from '@mui/icons-material/Check';
//
import { Stack, Typography, Box, Rating, Button,IconButton } from '@mui/material';
import Divider from '@mui/material/Divider';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Pagination from '@mui/material/Pagination';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Modal from '@mui/material/Modal';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { useParams } from 'react-router';
import api from '../../auth/apiHandler';

//
const badgeIcons = {
    chef: <LocalDiningIcon color="warning" />,
    critic: <CheckIcon color="warning" />,
    normie: <PersonOutlinedIcon color="warning" />,
};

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

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    borderRadius:'16px',
    bgcolor: 'background.paper',
    border: '2px solid #D4621A',
    boxShadow: 24,
    p: 4,
};

function DishMedia(){
    const value = 3.5;

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [reviews, setReviewGallery] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const {dishId} = useParams();
    React.useEffect(()=>{
        async function fetchDishGallery(){
            try{
                const {data} = await api.get(`dish-review/media/${dishId}/`)
                setReviewGallery(data.results ?? data);
                console.log(data)
            } catch(error){
                console.log(error)
            }finally{
                setLoading(false)
            }
        }

        fetchDishGallery()
    },[dishId])


    if(loading){
        return <p className="">no images</p>
    }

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
                onClick={handleOpen}
                variant='outlined'
                sx={{
                        border: '1px solid #FFFF',
                        borderRadius:'16px',
                        color:'#FFFF', 
                        fontSize:'16px'
                    }} startIcon={<CameraAltIcon/>}>
                    Add your review!
                </Button>
                <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        {/* general review stats */}
                        <Stack direction={'column'} spacing={1} sx={{alignItems:'center', p:2}}>
                            <Typography variant="h6" sx={{fontWeight:'bold', color:'black'}}>
                                Mom’s Pineapple Lokshen Kugel
                            </Typography>
                            <Stack direction={'column'} spacing={1} sx={{textAlign:'center'}}>
                                <Rating
                                    name="text-feedback"
                                    value={value}
                                    readOnly
                                    size='large'
                                    emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                                    />
                                <Typography variant='body2'>({labels[value]} out of 10)</Typography>
                            </Stack>
                            <Box sx={{width:'auto'}}>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={5} 
                                    readOnly/>
                                    <progress
                                        value="32"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        7
                                    </Typography>
                                </Stack>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={4} 
                                    readOnly/>
                                    <progress
                                        value="0"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        0
                                    </Typography>
                                </Stack>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={3} 
                                    readOnly/>
                                    <progress
                                        value="0"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        0
                                    </Typography>
                                </Stack>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={2} 
                                    readOnly/>
                                    <progress
                                        value="0"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        0
                                    </Typography>
                                </Stack>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={1} 
                                    readOnly/>
                                    <progress
                                        value="0"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        0
                                    </Typography>
                                </Stack>
                                <Stack spacing={2} direction="row" sx={{ alignItems: 'center'}}> 
                                    <Rating
                                    size='small'
                                    name="text-feedback"
                                    defaultValue={0} 
                                    readOnly/>
                                    <progress
                                        value="0"
                                        max="100"
                                        className="custom-progress"
                                    />
                                    <Typography variant="body2" sx={{color:'black'}}>
                                        0
                                    </Typography>
                                </Stack>
                            


                            </Box>

                        </Stack>
                        <Divider variant='middle'/>

                        {/* write ur review form */}
                        <Stack direction={'column'} spacing={1} sx={{p:2}}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <RateReviewOutlinedIcon fontSize='medium'/>
                                <Typography variant="h6" sx={{fontWeight:'bold', color:'black'}}>
                                    Write a review
                                </Typography>
                            </Stack>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <Typography variant='body1'  sx={{fontWeight:'bold'}}>Rating:</Typography>
                                <Rating name="half-rating" defaultValue={5} />
                            </Stack>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <Typography variant='body1'  sx={{fontWeight:'bold'}}>Media:</Typography>
                                <input type="file" accept="image/png, image/jpeg"
                                className='border border-[#D4621A] rounded-lg p-1'/>
                            </Stack>
                            <Stack direction={'column'} spacing={1}>
                                <Typography variant='body1' sx={{fontWeight:'bold'}}>My Review:</Typography>
                                <TextareaAutosize
                                    aria-label="minimum height"
                                    minRows={3}
                                    placeholder="Minimum 3 rows"
                                    style={{ width: '100%', border:'1px solid #D4621A', borderRadius:'8px',padding: '8px' }}
                                />
                            </Stack>
                            <Stack direction={'row'} sx={{
                                display: 'flex' ,
                                alignItems: 'center',
                                justifyContent: { md: 'space-between' },
                            }}>
                                <Button variant='outlined' 
                                size='large'
                                color='warning'
                                sx={{m:1}}>
                                    Cancel Review
                                </Button>
                                <Button variant='contained' 
                                size='large'
                                color='warning'
                                sx={{m:1}}>
                                    Submit Review
                                </Button>
                            </Stack>

                        </Stack>
                    </Box>
                </Modal>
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
                <Stack sx={{p:2}} spacing={4}>
                    {reviews.map((review, index)=>(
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
                                    title={index+1}
                                    subheader={`of ${reviews.length}`}
                                />
                                <IconButton
                                >
                                    <MoreVertIcon />
                                </IconButton>
                            </Stack>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <CardMedia
                                component="img"
                                sx={{height:400, width:500,
                                    objectPosition:'center', objectFit:'contain'}}
                                image={review.media?.url}
                                alt={review.media?.alt_text}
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
                                <Typography variant='h6'>Photo by {review.fullname}</Typography>
                            </Stack>

                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                {/* chip of user */}
                                {review.user_badge && (
                                    <Chip
                                        size="medium"
                                        icon={badgeIcons[review.user_badge] || <PersonOutlinedIcon />}
                                        label={review.user_badge}
                                        variant="outlined"
                                        sx={{ color: '#D4621A' }}
                                    />
                                )}
                            </Stack>

                            <Divider/>
                            <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                <Rating name="rating" value={review.rating} readOnly/>
                                <Typography variant='body2' sx={{color:'#808080'}}>
                                - {review.created_at}
                                </Typography>
                            </Stack>
                            <Box>
                                <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#2A1A0E"}}>
                                    {review.comment}
                                </Typography>
                            </Box>
                        </Box>
                    </Card>
                ))}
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