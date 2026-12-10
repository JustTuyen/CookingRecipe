
import * as React from 'react';
//
import Navbar from "../../components/navbar";
import DishMenu from '../../components/DishMenu';
//
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
//
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { Stack } from "@mui/material";
import { useParams } from 'react-router';
import api from '../../auth/apiHandler';




function GrandChildCategory(){

    const {grandchildId} = useParams();
    const [grandchild, setGrandChild] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() =>{
        async function fetchGrandChildCategory() {
            try{
                const {data} = await api.get(`grandchildcategory/${grandchildId}/`);
                setGrandChild(data.result ?? data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false)
            }
        }

        fetchGrandChildCategory();
    },[grandchildId])


    


    //check loading
    if(loading==true){
        return <p>Loading...</p>;
    }


    const breadcrumbs = [
        <Link underline="hover" sx={{fontSize:'14px', color:'#F4AE52'}}
        key="1" href="/">
            {grandchild.category_name}
        </Link>,
        <Link underline="hover"
        sx={{fontSize:'14px', color:'#F4AE52'}}
         key="2" href="/">
            {grandchild.subcategory_name}
        </Link>,
        <Link  underline="hover" key="3" 
        sx={{fontSize:'14px', color:'#F4AE52'}}
        href="/">
            {grandchild.childCategory_name}
        </Link>,
        <Typography  key="4" sx={{ fontSize:'24px',color:'#D4621A', fontWeight:'bold' }}>
            {grandchild.name}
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
                    <Stack spacing={1} sx={{alignItems:'center'}}>
                        <Typography variant="h4" sx={{fontWeight:'bold',py:2}} gutterBottom>
                            {grandchild.name}
                        </Typography>
                        <Typography variant="body1" sx={{ textAlign:'center', textWrap:'pretty'}} 
                        gutterBottom>
                            {grandchild.description}
                        </Typography>
                    </Stack>
                    
                </section>
                
                {/* dishes menu */}
                <section id="dishesMenu">
                    <DishMenu dishes={grandchild.dishes ?? []}/>
                </section>
            </div>
        </div>
        </>
    )
}

export default GrandChildCategory;