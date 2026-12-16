
import * as React from 'react';
//
import Cat from '../../assets/cat-img.webp'
//
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import DishMenu from '../../components/DishMenu';
import DishHeader from '../../components/DishHeader'
import NoDish from '../../components/NoDish';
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
import { Box, Button, Stack } from "@mui/material";
import { useParams } from 'react-router';
import api from '../../auth/apiHandler';




function SubCategory(){
    const {subcatId} = useParams();
    const [subcat, setSubCat] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(()=>{
        async function fetchSubCategory() {
            try{
                const {data} = await api.get(`subcategory/${subcatId}`);
                setSubCat(data.results ?? data);
                console.log(data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        }

        fetchSubCategory()
    },[subcatId]);


    const breadcrumbs = [
        <Link underline="hover" key="1" 
        sx={{fontSize:'14px', color:'#F4AE52'}}
        href={`/category/${subcat.category_id}`}> 
            {subcat.category_name}
        </Link>,
        <Typography  key="2" sx={{ fontSize:'24px',color:'#D4621A', fontWeight:'bold' }}>
            {subcat.name}
        </Typography>
    ];

    //check loading
    if(loading==true){
        return <p>Loading...</p>;
    }
    
    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
                <section className=''>  
                    <Stack spacing={2} sx={{alignItems:'center'}}>  
                        {/* cat image */}
                        {subcat.media?.url !== null && (
                            <img src={subcat.media?.url} 
                            height={300} width={'100%'}
                            alt={subcat.media?.alt_text} />
                        )}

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
                    <Stack spacing={1} sx={{alignItems:'center'}}>
                        <Typography variant="h4" sx={{fontWeight:'bold',py:2}} gutterBottom>
                            {subcat.name}
                        </Typography>
                        <Typography variant="body1" sx={{ textAlign:'center', textWrap:'pretty'}} 
                        gutterBottom>
                            {subcat.description}
                        </Typography>
                    </Stack>

                    {subcat.childsubcategories ?.length > 0 ? (
                        <Box sx={{p:2, mb:4}}>
                            <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                                <DiningOutlinedIcon/>
                                <Typography variant='body1' sx={{fontWeight:'bold'}}>
                                    looks for the dish you want based on categorized type:
                                </Typography>
                            </Stack>
                            <div className="grid grid-col-2 md:grid-cols-3 lg:grid-cols-4 gap-2 py-4">
                                {subcat.childsubcategories?.map((s)=>(
                                    <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                                        <PlayArrowIcon />
                                        <Link underline="hover" color='black' 
                                        href={`/childcategory/${s.id}`}
                                        variant='body1'>{s.name}</Link>
                                    </Stack>
                                ))}
                            </div>
                        </Box>
                    ):(
                        <Box sx={{p:2}}>
                            <p>no  lower level cats</p>
                        </Box>
                    )}
                    
                    <Stack spacing={2} direction={'row'} sx={{display:'flex', justifyContent:'center'}}>
                        <Button variant="outlined" startIcon={<NewReleasesOutlinedIcon />}
                        sx={{color:'#D4621A',fontWeight:'bold', border:'2px solid #D4621A', 
                        borderRadius:'24px'}} size='medium'>
                            Surprised Me!
                        </Button>
                        <Button variant="outlined" startIcon={<LocalFireDepartmentOutlinedIcon />}
                        sx={{color:'#D4621A',fontWeight:'bold', border:'2px solid #D4621A', 
                        borderRadius:'24px'}} size='medium'>
                            Most Popular
                        </Button>
                        <Button variant="outlined" startIcon={<SwipeDownOutlinedIcon />}
                        sx={{color:'#D4621A',fontWeight:'bold', border:'2px solid #D4621A', 
                        borderRadius:'24px'}} size='medium' 
                        onClick={() => {
                            document.getElementById('dishesMenu')?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }}>
                            Check our dish!
                        </Button>
                    </Stack>
                </section>

                {/* heaER */}
                <DishHeader/>

                {/* dishes menu */}
                <section id="dishesMenu">
                    {subcat.dishes?.length > 0 ? (
                        <DishMenu dishes={subcat.dishes} />
                    ) : (
                        <NoDish id={subcat.id} />
                    )}
                </section>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default SubCategory;