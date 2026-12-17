import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import * as React from 'react'
//
import Dish from '../../assets/dish01.webp'
//
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import DiningOutlinedIcon from '@mui/icons-material/DiningOutlined';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import SwipeDownOutlinedIcon from '@mui/icons-material/SwipeDownOutlined';
//
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { Box, Button, Stack,Card, CardMedia, CardContent, Divider } from "@mui/material";
import { useParams } from 'react-router';
import api from '../../auth/apiHandler';

//


function PostSubCategory(){
    const {subcatId} = useParams();
    const [subcat, setSubCat] = React.useState([]);
    const [loading, setLoading] = React.useState(true); 

    React.useEffect(()=>{
        async function fetchSubCategory() {
            try{
                const {data} = await api.get(`subcategory/${subcatId}`);
                setSubCat(data.results ?? data);
            }catch(error){
                console.log(error)
            } finally{
                setLoading(false)
            }
            
        }

        fetchSubCategory();
    },[subcatId])

    if(loading){
        return <p className="">loading</p>
    }

    const breadcrumbs = [
        <Link underline="hover" key="1" 
        sx={{fontSize:'14px', color:'#F4AE52'}}
        href={`/category/${subcat.category_id}`}
        > 
            {subcat.category_name}
        </Link>,
       
    ];


    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
                <section className=''>  
                        <Stack spacing={2} sx={{alignItems:'center'}}>  
                            {/* cat image */}
                            {/* {subcat.media?.url !== null && (
                                <img src={subcat.media?.url} 
                                height={300} width={'100%'}
                                alt={subcat.media?.alt_text} />
                            )} */}

                            {/* navigator */}
                            <Breadcrumbs
                            sx={{p:2}}
                            separator={<NavigateNextIcon fontSize="large" />}
                            aria-label="breadcrumb"
                            >
                                {breadcrumbs}
                            </Breadcrumbs>
                        </Stack>
                        {/* info */}
                        <Stack spacing={1} sx={{alignItems:'center', p:1}}>
                            <Typography variant="h4" sx={{fontWeight:'bold',py:2}} gutterBottom>
                                {subcat.name}

                            </Typography>
                            <Typography variant="body1" sx={{ textAlign:'center', textWrap:'pretty'}} 
                            gutterBottom>
                                {subcat.description}
                            </Typography>
                    </Stack>

                </section>
                <Divider/>

                {/* dishes menu */}
                <section id="post-menu">
                    <Box sx={{display:'flex', justifyContent:'start'}}>
                        <Typography variant="h4" gutterBottom sx={{color:'#D4621A', fontWeight:'bold'}}>
                            MOST POPULAR
                        </Typography>
                    </Box>
                    
                    {/* {subcat.dishes?.length > 0 ? (
                        
                    ) : (
                        <NoDish id={subcat.id} />
                    )} */}

                    <div className="grid grid-cols-3 gap-2 py-4">
                        <Card elevation={3} sx={{flexDirection:'column', gap:'2'}}>
                            <CardMedia
                            component="img"
                                height="140"
                                image={Dish}
                                alt="green iguana"
                            />
                            <CardContent sx={{p:2}}>
                               <Typography gutterBottom variant="h6" component="div">
                                    Lizard
                                </Typography>
                                <Typography variant="h5" sx={{ color: 'text.secondary' }}>
                                    Lizards are a widespread group of squamate reptiles, with over 6,000
                                </Typography> 
                            </CardContent>

                        </Card>
                    </div>
                </section>
                <Divider variant="middle" sx={{my:4}}/>
                <section>
                    <Box sx={{display:'flex', justifyContent:'start'}}>
                        <Typography variant="h5" gutterBottom sx={{color:'#D4621A', fontWeight:'bold'}}>
                            DELIGHTFUL TIPS
                        </Typography>
                    </Box>
                    {subcat.posts?.length > 0 ? (
                        <div className="grid grid-cols-4 gap-4 py-4">
                            {subcat.posts?.map((post) => (
                        
                                <Card elevation={3} sx={{flexDirection:'column', gap:'2'}}>
                                    <CardMedia
                                    component="img"
                                        height="140"
                                        image={post.media?.[0]?.url || '/default-image.jpg'}
                                        alt={post.media?.[0]?.alt_text || post.title}
                                    />
                                    <CardContent sx={{p:2}}>
                                        <Typography gutterBottom variant="body1"
                                        component="div">
                                            {post.subcategory_name}
                                        </Typography>
                                        <Typography variant="h6" sx={{ color: 'black', fontWeight:'bold' }}>
                                            {post.title}
                                        </Typography> 
                                    </CardContent>

                                </Card>
                            ))}
                        </div>
                        ): (
                            <p className="">no post here yet</p>
                        )}
                    
                </section>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default PostSubCategory;