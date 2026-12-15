import * as React from 'react';
//
import Navbar from "../components/navbar";
import DishGallery from "../components/DishGallary";
import Review from '../components/Review'
import SimilarDish from '../components/SimilarDish';
import Footer from '../components/Footer';
//
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import CoPresentIcon from '@mui/icons-material/CoPresent';
import RemoveIcon from '@mui/icons-material/Remove';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import AvTimerIcon from '@mui/icons-material/AvTimer';
import SwipeDownIcon from '@mui/icons-material/SwipeDown';
import RiceBowlIcon from '@mui/icons-material/RiceBowl';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';
import StarIcon from '@mui/icons-material/Star';


//
import Avatar from '@mui/material/Avatar';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { Box, Button, Rating, Stack } from "@mui/material";
import Divider from '@mui/material/Divider';
import Switch from '@mui/material/Switch';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { useParams } from 'react-router';
import api from '../auth/apiHandler';
//

function DishDetail(){
    const [openNutrient, setOpenNutrient] = React.useState(false);

    const handleNutrient = () => {
        setOpenNutrient(!openNutrient);
    };

    
    const value = 3.5;

   const { dishId } = useParams();
    const [loading, setLoading] = React.useState(true);
    const [dish, setDish] = React.useState(null);
    const [dishThumbnails, setDishThumbnails] = React.useState([]);

    React.useEffect(() => {
        let cancelled = false;

        async function fetchAll() {
            setLoading(true);

            const [dishRes, thumbRes] = await Promise.allSettled([
                api.get(`dish/${dishId}/`),
                api.get(`dish-gallery/thumbnail/${dishId}/`),
            ]);

            if (cancelled) return;

            if (dishRes.status === 'fulfilled') {
                const { data } = dishRes.value;
                setDish(data.results ?? data);
            } else {
                console.log('dish error:', dishRes.reason?.response ?? dishRes.reason);
            }

            if (thumbRes.status === 'fulfilled') {
                const { data } = thumbRes.value;
                setDishThumbnails(data.results ?? data);
            } else {
                console.log('thumbnail error:', thumbRes.reason?.response ?? thumbRes.reason);
            }

            setLoading(false);
        }

        fetchAll();

        return () => {
            cancelled = true;
        };
    }, [dishId]);

    if(loading==true){
        return <p>Loading...</p>
    }

    if (!dish) {
        return <p>Không tìm thấy món ăn</p>;
    }

    const breadcrumbs = [
        <Link underline="hover" key="1" color="inherit">
            {dish.category_name}
        </Link>,
        <Link underline="hover" key="2" color="inherit" href="/">
            {dish.subcategory_name}
        </Link>,
        <Link underline="hover" key="3" color="inherit" href="/">
            {dish.childsubcategory_name}
        </Link>,
        <Typography  key="4" sx={{ color: 'black', fontSize:'18px',fontWeight: 'bold' }}>
            {dish.grandsubcategory_name}
        </Typography>
    ];


    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex flex-col items-center">
            {/* div.grid-col-3, grid-col-2 for content, grid-col-1 for add lol more flexible */}

            <div className="w-full md:w-4/5 grid grid-cols-1 md:grid-cols-4 gap-2">
                <div className="col-span-3 gap-2">
                    {/* info */}
                    <section className="flex flex-col items-start gap-2">
                        
                        {/* general info */}
                        <Stack direction={'column'} spacing={2} sx={{p:2}}>
                            {/* navigator */}
                            <Breadcrumbs
                            separator={<NavigateNextIcon fontSize="large" />}
                            aria-label="breadcrumb"
                            sx={{
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: 'black',
                            }}
                            >
                                {breadcrumbs}
                            </Breadcrumbs>

                            {/* name */}
                            <Typography variant='h4' gutterBottom sx={{fontWeight:'bold'}}>
                                {dish.name}
                            </Typography>

                            {/* author and public date */}
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <CoPresentIcon fontSize="medium" sx={{color:'#D4621A'}}/>
                                <Typography variant='body2' gutterBottom>
                                    By {dish.fullname}
                                </Typography>
                                <RemoveIcon fontSize="small"/>
                                <Typography variant='body2' gutterBottom>
                                    Published on {dish.created_at}
                                </Typography>
                            </Stack>

                            {/* review stats */}
                            <Stack spacing={2} direction={'row'} sx={{alignItems:'center'}}>
                                <Box sx={{ width: 'auto', display: 'flex', alignItems: 'center' }}>
                                    <Rating
                                        name="text-feedback"
                                        value={value}
                                        readOnly
                                        precision={0.5}
                                        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                                    />
                                    <Box sx={{ ml: 2 }}>({value})</Box>
                                </Box>
                                <Divider orientation="vertical" variant="middle" flexItem />

                                {/* the amount if review */}
                                <Typography variant='body2' gutterBottom sx={{fontWeight:'bold'}}>
                                    4 reviews
                                </Typography>
                                <Divider orientation="vertical" variant="middle" flexItem />
                                {/* the amount of image in gallery */}        
                                <Typography variant='body2' gutterBottom sx={{fontWeight:'bold'}}>
                                    4 photo
                                </Typography>
                            </Stack>

                            {/* description */}
                            <Box sx={{
                                width: '100%',
                                py:2
                            }}>
                                <Typography variant='body2' gutterBottom sx={{textWrap:'pretty'}}>
                                    {dish.description}
                                </Typography>
                            </Box>
                        
                            {/* actions */}
                            <Box sx={{
                                width: '100%'
                            }}>
                                <Stack direction={'row'} spacing={1}>
                                    {/* save */}
                                    <Button variant="contained"
                                    sx={{backgroundColor:'#D4621A', color:'white'}}
                                    endIcon={<FavoriteIcon />}>
                                        Save
                                    </Button>

                                    {/* review */}
                                    <Button variant="contained"  size='medium'
                                    sx={{
                                        backgroundColor: '#F4AE52',
                                        color: 'black',
                                        '&:hover': {
                                            backgroundColor: '#D4621A',
                                            color: 'white',
                                        },
                                    }}
                                    onClick={() => {
                                        document.getElementById('reviewSection')?.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }}
                                    endIcon={<StarBorderOutlinedIcon />}>
                                        Review
                                    </Button>

                                    {/* print */}
                                    <Button variant="contained" 
                                    sx={{
                                        backgroundColor: '#F4AE52',
                                        color: 'black',
                                        '&:hover': {
                                            backgroundColor: '#D4621A',
                                            color: 'white',
                                        },
                                    }}
                                    endIcon={<PrintOutlinedIcon />}>
                                        Print out
                                    </Button>

                                    {/* share */}
                                    <Button variant="contained" 
                                    sx={{
                                        backgroundColor: '#F4AE52',
                                        color: 'black',
                                        '&:hover': {
                                            backgroundColor: '#D4621A',
                                            color: 'white',
                                        },
                                    }}
                                    endIcon={<ShareOutlinedIcon />}>
                                        Share
                                    </Button>
                                </Stack>
                            </Box>
                        </Stack>

                        {/* image gallery*/}
                        {dishThumbnails !== null ?(
                            <DishGallery dishThumbnails={dishThumbnails} />
                        ):(
                            <div className="">
                                <p>no gallery</p>
                            </div>
                        )} 

                        
                        {/* timer and servings */}
                        <Box 
                            sx={{
                                width: '100%'}}>
                        
                            <div className="border border-[#D4621A] rounded-lg p-2">
                            {/* timer */}
                                <Divider textAlign="left">
                                    <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                        <AvTimerIcon sx={{color:'#D4621A'}}/>
                                        <Typography variant="h6" sx={{color:'#D4621A'}}>TIMER</Typography>
                                    </Stack>
                                </Divider>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-2">
                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>Cooking time:</Typography>
                                        <Typography variant="body1">{dish.cooking_time}</Typography>
                                    </Stack>

                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>prep time:</Typography>
                                        <Typography variant="body1">{dish.prep_time}</Typography>
                                    </Stack>

                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>total time:</Typography>
                                        <Typography variant="body1">{dish.total_time}</Typography>
                                    </Stack>

                                </div>

                                {/* servicing */}
                                <Divider textAlign="left">
                                    <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                        <RiceBowlIcon sx={{color:'#D4621A'}}/>
                                        <Typography variant="h6" sx={{color:'#D4621A'}}>SERVING</Typography>
                                    </Stack>
                                </Divider>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-2">
                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>Servings:</Typography>
                                        <Typography variant="body1">{dish.serving}</Typography>
                                    </Stack>

                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>Yield:</Typography>
                                        <Typography variant="body1">{dish.yields}</Typography>
                                    </Stack>

                                    <Stack spacing={1}>
                                        <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>Difficulty:</Typography>
                                        <Typography variant="body1">{dish.difficulty}</Typography>
                                    </Stack>

                                </div>

                                {/* jump to Nutrition */}
                                <Divider/>
                                <Box sx={{display:'flex',justifyContent:"center", p:2}}>
                                    <Button variant="text" size="large" 
                                    onClick={() => {
                                        document.getElementById('nutritionSection')?.scrollIntoView({
                                            behavior: 'smooth',
                                            block: 'start'
                                        });
                                    }}
                                    sx={{color:"#D4621A", fontWeight:"bold"}}
                                    endIcon={<SwipeDownIcon/>}>
                                        Jump to Nutrition Facts
                                    </Button>
                                </Box>
                            </div>
                        </Box> 

                        {/* Ingredients */}
                        <Box 
                        sx={{
                            width: '100%', p:2
                        }}>   
                            <Stack spacing={1} sx={{py:2}}>
                                <FormGroup>
                                    <FormControlLabel control={<Switch color="warning" defaultChecked />} label="Keep Screen Awake?" />
                                </FormGroup>
                                <Typography variant="h4" sx={{fontWeight:'bold', color:'black'}}>
                                    Ingredients:
                                </Typography>
                            </Stack>
                            <Divider/>
                            <Box sx={{py:2}}>
                            {dish.dish_ingredients?.length > 0 ? (
                                dish.dish_ingredients.map((ingredient) => (
                                    <Stack key={ingredient.id}
                                    spacing={1} direction={'row'} sx={{alignItems:'center'}}>
                                        <ArrowRightIcon/>
                                        <Typography variant="h6">
                                            {ingredient.quantity}
                                        </Typography>
                                        <Typography variant="h6">
                                            {ingredient.ingredient_name}
                                        </Typography>
                                        <Typography variant="h6">
                                            {ingredient.unit}
                                        </Typography>
                                        <Divider orientation="vertical" variant="middle" flexItem />
                                        {ingredient.note !== "" && (
                                            <Typography variant="h6" sx={{color:'#C5C1C1'}}>
                                                ({ingredient.note})
                                            </Typography>
                                        )}
                                    </Stack>
                                ))
                            ):(
                                <div className="">
                                    <p>no instruction? please report us about this :( !!!</p>
                                </div>
                            )}
                            </Box>
                        </Box>

                        {/* Directions */}    
                        <Box sx={{
                            width: '100%',p:2
                        }}>
                            <Typography variant="h4" sx={{fontWeight:'bold', color:'black',py:2}}>
                                Directions:
                            </Typography>
                            <Divider/>
                            <Box sx={{py:2}}>
                                <Stack spacing={4}>
                                        {dish.directions?.length > 0 ? (
                                            dish.directions.map((direction) => (
                                            <Stack spacing={1} key={direction.id}>
                                                <Typography variant="h6" sx={{fontWeight:'bold', color:'black'}}>
                                                    Step {direction.step_number}
                                                </Typography>
                                                <Typography variant='h6' gutterBottom sx={{textWrap:'pretty'}}>
                                                    {direction.instruction}
                                                </Typography>
                                                <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                                    <Typography variant='h6'sx={{fontWeight:'bold', color:'black'}}>Duration:</Typography>
                                                    <Typography variant='body1'>{direction.duration} (mins)</Typography>
                                                </Stack>
                                                {direction.media?.url && (
                                                    <img src={direction.media.url} 
                                                    height={300} width={'100%'}
                                                    alt='category image'/>
                                                )}
                                            </Stack>
                                    ))
                                    ):(
                                        <div className="">
                                            <p>no instruction? please report us about this :( !!!</p>
                                        </div>
                                    )}
                                </Stack>
                            </Box>

                            {/* chef note */}
                            {dish.chef_note?.trim() && (
                                <Box
                                    sx={{
                                        backgroundColor: "#FEF3E2",
                                        p: 2,
                                        my: 4,
                                        borderRadius: '16px',
                                        position: 'relative',
                                        border: "2px solid #D4621A"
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
                                        <NewReleasesOutlinedIcon fontSize="large" />
                                    </Avatar>
                                    <Box sx={{ textAlign: 'center', py:2}}>
                                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'black' }}>
                                            Chef's Note
                                        </Typography>

                                        <Typography variant='body1' gutterBottom sx={{ textWrap: 'pretty', color: "black" }}>
                                            {dish.chef_note}
                                        </Typography>
                                    </Box>
                                </Box>
                            )}
                        </Box>

                        {/* Nutrition Facts */}
                        <Box
                        id="nutritionSection" 
                        sx={{
                            width: '100%',p:2,
                        }}>
                            <Typography variant="h4" sx={{fontWeight:'bold', color:'black',py:2}}>
                                Nutrition Facts:
                            </Typography>
                            <Divider/>
                            
                            {/* general stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2">
                                <Stack spacing={1}>
                                    <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>{dish.nutritionFacts?.[0]?.calories ?? 0}</Typography>
                                    <Typography variant="body1">Calories</Typography>
                                </Stack>

                                <Stack spacing={1}>
                                    <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>{dish.nutritionFacts?.[0]?.fat ?? 0}</Typography>
                                    <Typography variant="body1">Fat</Typography>
                                </Stack>

                                <Stack spacing={1}>
                                    <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>{dish.nutritionFacts?.[0]?.carbs ?? 0}</Typography>
                                    <Typography variant="body1">Carbs</Typography>
                                </Stack>

                                <Stack spacing={1}>
                                    <Typography variant="body1" sx={{color:'#2A1A0E', fontWeight:'bold'}}>{dish.nutritionFacts?.[0]?.protein ?? 0}</Typography>
                                    <Typography variant="body1">Protein</Typography>
                                </Stack>

                            </div>

                            <Box
                                sx={{ width: '100%', bgcolor: 'background.paper', py:2}}>
                                <Button onClick={handleNutrient} size='large' sx={{color:'#D4621A', fontWeight:"bold"}}> 
                                    Show Full Nutrition Label
                                    {openNutrient ? <ExpandLess /> : <ExpandMore />}
                                </Button>
                                <Collapse in={openNutrient} timeout="auto" unmountOnExit>
                                    {/* full stats */}
                                    <Box sx={{border:'1px solid black',p:2, borderRadius:'16px'}}>
                                        <Stack direction={'column'} spacing={1}>
                                            <Typography variant='h5' sx={{fontWeight:'bold'}}>Nutrition Facts</Typography>
                                            <Typography variant='body1'>Servings Per Recipe: {dish.serving}</Typography>
                                            <Typography variant='body1'>Calories: {dish.nutritionFacts?.[0]?.calories ?? 0}</Typography>
                                        </Stack>
                                        <Divider textAlign='right'>
                                            <Typography variant='h6' sx={{fontWeight:'bold'}}>% Daily Value *</Typography>
                                        </Divider>
                                        <Stack spacing={2} direction={'column'} sx={{py:2}}>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Total Carbohydrate:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.calories ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Dietary Fiber:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.dietary_fiber ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Total Sugars:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.total_sugars ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Saturated Fat:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.saturated_fat ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Cholesterol:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.cholesterol ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Vitamin C:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.vitamin_C ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Sodium:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.sodium ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Calcium:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.calcium ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Iron:</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.iron ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            <div className="flex justify-between">
                                                <Stack direction={'row'} spacing={1}>
                                                    <Typography variant='body1' sx={{fontWeight:'bold'}}>Potassium :</Typography>
                                                    <Typography variant='body1'>{dish.nutritionFacts?.[0]?.potassium ?? 0}</Typography>
                                                </Stack>
                                                <Typography variant='body1'>10%</Typography>
                                            </div>
                                            
                                        </Stack>
                                        <Divider variant='middle'/>
                                        {/* notes */}
                                        <Stack direction={'column'} spacing={2} sx={{py:2}}>
                                            <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#C5C1C1"}}>
                                                * Percent Daily Values are based on a 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
                                            </Typography>
                                            <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#C5C1C1"}}>
                                                ** Nutrient information is not available for all ingredients. Amount is based on available nutrient data.                                        </Typography>
                                            <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#C5C1C1"}}>
                                                (-) Information is not currently available for this nutrient. If you are following a medically restrictive diet, please consult your doctor or registered dietitian before preparing this recipe for personal consumption.
                                            </Typography>
                                            <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#C5C1C1"}}>
                                                ** Nutrient information is not available for all ingredients. Amount is based on available nutrient data.

                                            </Typography>
                                            <Typography variant='body2' gutterBottom sx={{textWrap:'pretty', color:"#C5C1C1"}}>
                                                (-) Information is not currently available for this nutrient. If you are following a medically restrictive diet, please consult your doctor or registered dietitian before preparing this recipe for personal consumption.                                        
                                            </Typography>
                                        </Stack>
                                    </Box>
                                </Collapse>
                            </Box>
                        
                        </Box>
                    </section>

                    {/* completetion */}
                    <section>
                        <Box  
                        sx={{
                            backgroundColor:'#D4621A',
                            width: '100%',
                            height:'50vh',
                            alignContent:'center',
                            justifyContent:'center',
                            my:4,
                            borderRadius: '16px',
                            boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px',
                            textAlign:'center',
                            color:'white'
                        }}
                        >
                            <Typography variant='h5' sx={{fontWeight:"bold"}} color='inherit'>Did you make this recipe? ^^</Typography>
                            <Button variant='outlined' size='large' color='inherit' sx={{px:4}}>
                                Yes, I made it!
                            </Button>
                        </Box>
                    </section>

                    {/* comments */}
                    <section id='reviewSection'>
                        {dish.reviews?.length > 0 ? (
                            <Review reviews={dish.reviews}/>
                        ):(
                           <div className="">
                                <p>no comment</p>
                           </div> 
                        )}
                    </section>

                </div> 

                <div className=" gap-2 hidden md:block">
                    <p>Adds</p>
                    {/* add only, disappeared when in phone width <= */}
                </div> 
            </div>
            
            <div className="w-full md:w-4/5 flex flex-col gap-2 py-8">
                <Divider/>
                <SimilarDish/>
            
            </div>

        </div>
        <Footer/>
       
        </>
    )
}

export default DishDetail;