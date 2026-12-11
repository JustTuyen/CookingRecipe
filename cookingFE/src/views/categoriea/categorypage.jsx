import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import * as React from 'react'
import api from "../../auth/apiHandler";
import { useNavigate, useParams } from 'react-router';

//
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
//
import { Box, Grid, Stack, Typography, Button} from "@mui/material";
import Link from '@mui/material/Link';




function Category(){
    const [loading, setLoading] = React.useState(true)
    const { catId } = useParams();
    const [cat, setCat] =  React.useState([]);
    React.useEffect(()=>{
        async function fetchCategories() {
            try{
                const { data } = await api.get(`category/${catId}/`);
                setCat(data.results ?? data);

            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        }

        //
        fetchCategories();
    },[catId])

    const groupedSubcats = React.useMemo(() => {
        //check if subcat = []
        if (!cat?.subcategories) return [];

        //sorting by aplhbet
        const sorted = [...cat.subcategories].sort((a, b) =>
            a.name.localeCompare(b.name)
        );

        //grouping it
        const groups = new Map();
        sorted.forEach((s) => {
            const letter = s.name.charAt(0).toUpperCase();
            if (!groups.has(letter)) groups.set(letter, []);
            groups.get(letter).push(s);
        });

        return [...groups.entries()]; 
    }, [cat]);

    //check loading
    if(loading==true){
        return <p>Loading...</p>;
    }

    return(
        <>
        <Navbar/>
            <div className="min-h-screen w-full flex justify-center">
                <div className="w-full md:w-4/5 flex flex-col gap-2">
                    <Box sx={{mt:2}}>
                        <Stack direction={'column'} spacing={2} sx={{alignItems:'center'}}>
                            <Typography variant="h3" sx={{fontWeight:'bold'}} gutterBottom>
                                {cat.name}
                            </Typography>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <ArrowRightIcon color="warning"/>
                                <Typography variant="h6" gutterBottom>
                                    {cat.description}
                                </Typography>
                                <ArrowLeftIcon color="warning"/>
                            </Stack>
                            
                        </Stack>
                    </Box>
                    <Box sx={{p:2, width:'100%', borderBottom:'1px solid black'}}>
                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center', py:2}}>
                            <ManageSearchOutlinedIcon fontSize="large" sx={{color:'#D4621A'}}/>
                            <Typography variant="h5" sx={{fontWeight:'bold'}}>Recipes from A to z:</Typography>
                        </Stack>
                        <Stack spacing={{ xs: 1, sm: 2 }}
                        direction="row"
                        useFlexGap
                        sx={{ flexWrap: 'wrap', justifyContent:'center' }}>
                            {groupedSubcats.map(([letter]) => (
                                <Button variant="outlined" color='warning' sx={{fontWeight:'bold'}}
                                onClick={() => {
                                    document.getElementById(letter)?.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }}>
                                    {letter}
                                </Button>
                            ))}
                        </Stack>
                    </Box>
                    <section>
                        {/* sorting through letter A */}
                        {groupedSubcats.map(([letter, items]) => (
                            <Stack direction={'column'} spacing={2} sx={{my:2}} key={letter}>
                                <Box
                                sx={{display:'flex', justifyContent:'center', 
                                    bgcolor:'#2A1A0E', width:'5%', borderRadius:'16px',p:2}}>
                                    <Typography variant='h5' 
                                    id={letter}
                                    sx={{color:'white'}}>{letter}</Typography>
                                </Box>
                                <Grid container spacing={2}>
                                    {items.map((s) => (
                                        <Grid size={3}>
                                            <Link variant='h6' 
                                            underline="hover"
                                            color="black"
                                            href={`/subcategory/${s.id}`}
                                            sx={{
                                                    py:2, borderTop:'1px solid black',
                                                }}
                                            >
                                                {s.name}
                                            </Link>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Stack>
                        ))}

                    </section>
                </div>
            </div>
        <Footer/>
        </>
    )

}

export default Category;