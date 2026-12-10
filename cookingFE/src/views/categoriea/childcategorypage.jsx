
import * as React from 'react';
//
import Navbar from "../../components/navbar";
import DishMenu from '../../components/DishMenu';
//
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import DiningOutlinedIcon from '@mui/icons-material/DiningOutlined';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

//
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { Box, Stack } from "@mui/material";
import { useParams } from 'react-router';
import api from '../../auth/apiHandler';




function ChildCategory(){

    const {childcatId} = useParams();
    const [childCat, setChildCat] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() =>{
        async function fetchChildCategory() {
            try{
                const {data} = await api.get(`childsubcategory/${childcatId}/`);
                setChildCat(data.result ?? data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false)
            }
        }

        fetchChildCategory();
    },[childcatId])


    


    //check loading
    if(loading==true){
        return <p>Loading...</p>;
    }
    

    const breadcrumbs = [
        <Link underline="hover" 
        sx={{fontSize:'14px', color:'#F4AE52'}}
        key="1" href="/">
            {childCat.category_name}
        </Link>,
        <Link underline="hover" key="2"
        sx={{fontSize:'14px', color:'#F4AE52'}}
        href="/">
            {childCat.subcategory_name}
        </Link>,
        <Typography  key="3" sx={{ fontSize:'24px',color:'#D4621A', fontWeight:'bold' }}>
            {childCat.name}
        </Typography>,
    ];
    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
                <section className='p-8'>  
                    <Stack spacing={2} sx={{alignItems:'center'}}>                        
                        {/* navigator */}
                        <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="large" />}
                        aria-label="breadcrumb"
                        >
                            {breadcrumbs}
                        </Breadcrumbs>
                    </Stack>
                    {/* info */}
                    <Stack spacing={2} sx={{alignItems:'center'}}>
                        <Typography variant="h4" sx={{fontWeight:'bold',py:2}} gutterBottom>
                            {childCat.name}
                        </Typography>
                        <Typography variant="body1" sx={{ textAlign:'center', textWrap:'pretty'}} 
                        gutterBottom>
                            {childCat.description}
                        </Typography>
                    </Stack>
                    {childcatId.grandchildcategories ?.length > 0 ? (
                    <Box sx={{p:2}}>
                        <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                            <DiningOutlinedIcon/>
                            <Typography variant='body1' sx={{fontWeight:'bold'}}>
                                looks for the dish you want based on categorized type:
                            </Typography>
                        </Stack>
                        
                            <div className="grid grid-col-2 md:grid-cols-3 lg:grid-cols-4 gap-2 py-2">
                                {childCat.grandchildcategories?.map((s)=>(
                                    <Stack spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                                        <PlayArrowIcon />
                                        <Link underline="hover" color='black' variant='body1'>{s.name}</Link>
                                    </Stack>
                                ))}
                            </div>
                        
                    </Box>
                    ):(
                        <div className="no grand childs"></div>
                    )}
                    
                </section>

                {/* dishes menu */}
                <section id="dishesMenu">
                    <DishMenu dishes={childCat.dishes ?? []} />
                </section>
            </div>
        </div>
        </>
    )
}

export default ChildCategory;