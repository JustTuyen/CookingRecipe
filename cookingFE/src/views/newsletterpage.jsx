import Dish from '../assets/dish01.webp'
//
import Navbar from '../components/navbar'
import Footer from '../components/Footer'
import Banner from '../components/Banner'
//
import MoreVertIcon from '@mui/icons-material/MoreVert';
//
import CardMedia from '@mui/material/CardMedia';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import { Box, Divider, Stack, Card,IconButton } from "@mui/material";
//

function NewSletter(){
    return(
        <>
        <Navbar/>
        <div className="min-h-screen flex flex-col gap-2 items-center bg-[#F3F4F4]">
            <Banner/>
            <div className="w-full md:w-4/5 flex flex-col gap-2 mt-8">
                <Box sx={{flexDirection:'column', p:2}}>
                    <Typography variant="h3" sx={{fontWeight:'bold',color:'#D4621A', textAlign:'center'}} gutterBottom>
                        NewSletter
                    </Typography>
                    <Divider/>
                </Box>
                <Box direction={'column'} spacing={2}>
                    <Stack direction={'row'} spacing={1} sx={{alignItems:'center', justifyContent:'end',py:2}}>
                        <Typography variant='body1'>Sorting:</Typography>
                        <select className='border px-2 rounded-md'>
                            <option>
                                By Date
                            </option>
                            <option>
                                By Review
                            </option>
                            <option>
                                By Status
                            </option>
                        </select>
                    </Stack>
                    <Stack direction={'column'} spacing={4} sx={{p:2}}>
                        <Card elevation={3}
                        sx={{
                            display: {
                                xs: 'block',
                                md: 'flex'
                            }
                        }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', p:2,maxWidth: { xs: '100%', md: '50%' }, }}>
                                <Stack direction={'row'} sx={{justifyContent:'space-between', alignItems:'center'}}>
                                    <CardHeader
                                        title="11/12/2025"
                                        subheader="post's category"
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
                                
                                <Stack direction={'column'} spacing={2}>
                                    <Typography variant='h4' gutterBottom sx={{textWrap:'pretty', color:"#D4621A", fontWeight:'bold'}}>
                                        My own family recipe for Lokshen Kugel 
                                    </Typography>
                                    <Divider/>
                                    <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#2A1A0E"}}>
                                        My own family recipe for Lokshen Kugel, offers to substitute plumped golden raisons for the pineapple, deletes the sugar and flour, adds 1 can of sweetened evaporated milk and a sprinkle of sweet paprika for coloring on the top. It was delicious!. I would also consider other fruit: rehydrated cranberries in addition to the raisons. As I did not try the recipe as stated, I will give it only 4 stars-- it probably is delicious, but I didn't try it exactly the stated way. But why the flour??
                                    </Typography>
                                </Stack>
                            </Box>
                        </Card>
                        
                    </Stack>
                </Box>
                <Box sx={{display:'flex', justifyContent:'center',p:2}}> 
                    <Pagination size='large' count={10} color="warning" />
                </Box>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default NewSletter;