
import * as React from 'react'
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
//
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import CancelIcon from '@mui/icons-material/Cancel';
import FollowTheSignsIcon from '@mui/icons-material/FollowTheSigns';
import Check from '@mui/icons-material/Check';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

//
import PropTypes from 'prop-types';
import { Stack, Typography, Box, Link, Button } from '@mui/material';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { styled } from '@mui/material/styles';
import api from '../../auth/apiHandler';


const QontoConnector  = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#D4621A',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#D4621A',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: '#D4621A',
    borderTopWidth: 3,
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      borderColor: theme.palette.grey[800],
    }),
  },
}));

const QontoStepIconRoot = styled('div')(({ theme }) => ({
  color: '#eaeaf0',
  display: 'flex',
  height: 22,
  alignItems: 'center',
  '& .QontoStepIcon-completedIcon': {
    color: '#D4621A',
    zIndex: 1,
    fontSize: 30,
  },
  '& .QontoStepIcon-circle': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'currentColor',
  },
  ...theme.applyStyles('dark', {
    color: theme.palette.grey[700],
  }),
  variants: [
    {
      props: ({ ownerState }) => ownerState.active,
      style: {
        color: '#D4621A',
      },
    },
  ],
}));

function QontoStepIcon(props) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Check className="QontoStepIcon-completedIcon" />
      ) : (
        <div className="QontoStepIcon-circle" />
      )}
    </QontoStepIconRoot>
  );
}

QontoStepIcon.propTypes = {
  /**
   * Whether this step is active.
   * @default false
   */
  active: PropTypes.bool,
  className: PropTypes.string,
  /**
   * Mark the step as completed. Is passed to child components.
   * @default false
   */
  completed: PropTypes.bool,
};


//create #1 add general info -> #2 add instruction -> #3 add nutrients
//when cancel in the middle will show poppup dish status = draft => wont show on menu
//array[instructions] =! 0 && array[nutrient] =! 0

//create dish function will be in another page, reason: aint no way I will add more 2000+ line to profilePage.
function CreateDish(){

    const steps = [
        'Enter Dish general info and indegrients',
        'Add Dish Indegrients',
        'Add Dish instructiona',
        'Add Nutrient Facts',
        'post and waits for verify!'
    ];

    /////////fill dish form
    //names
    const [name, setName] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [chefnote, setChefNote] = React.useState('');
    //media
    const [file, setFile]= React.useState(null);
    //timer
    const [cookingTime, setCookingTime] = React.useState('');
    const [prepTime, setPrepTime] = React.useState('');
    const [totalTime, setTotalTime] = React.useState('');
    //serving and yield
    const [difficulty, setDifficulty] = React.useState('');
    const [serving, setServing] = React.useState('');
    const [yields, setYields] = React.useState('');
    
    //wait a sec, freaking catId and subcaTid is not neccessanry for disk!
    //guess still need to has accurate catergory sorting?

    const [catId, setCatId] = React.useState("");
    const [subCatId, setSubCatId] = React.useState("");
    const [childCatId, setChildCatId] = React.useState("");
    const [grandCatId, setGrandCatId] = React.useState("");

    ///////////////////////
    //fetch categories
    const [cat, setCat] = React.useState([]);
    const [subcat, setSubCat] = React.useState([]);
    const [childcat, setChildCat] = React.useState([]);
    const [grandCat, setGrandCat] = React.useState([]);
    //

    
    //pick category_id -> fetch subcategory of category
    //pick subcategory_id -> fetch child of subcategory
    //pick childcategory -> fetch childcategory of grandchildcategory
    function useCascade(url, params, setter, enabled = true) {
        React.useEffect(() => {
            let cancelled = false;

            if (!enabled) {
                setter([]);
                return;
            }

            (async () => {
                try {
                    const { data } = await api.get(url, { params });
                    //params is an object
                    // console.log("URL:", url);
                    // console.log("Params:", params);
                    // console.log("Response:", data);
                    if (!cancelled) {
                        setter(data.results ?? data);
                    }

                } catch (err) {

                    if (!cancelled) {

                        console.error(`Error fetching ${url}:`, err);
                        setter([]);
                    }
                }
            })();

            return () => {
                cancelled = true;
            };
        }, [url, JSON.stringify(params), enabled]);
    }

    useCascade("category/", undefined, setCat);
    useCascade("subcategory/",{ category: catId },setSubCat,!!catId);
    useCascade("childsubcategory/", { subCategory: subCatId }, setChildCat, !!subCatId);
    useCascade("grandchildcategory/", { childSubCategory: childCatId }, setGrandCat, !!childCatId);

    // Handlers
    const onCatChange = (e) => {
        setCatId(e.target.value);
        setSubCatId(""); setChildCatId(""); setGrandCatId("");
    };
    const onSubCatChange = (e) => {
    setSubCatId(e.target.value);
    setChildCatId(""); setGrandCatId("");
    };
    const onChildCatChange = (e) => {
        setChildCatId(e.target.value);
        setGrandCatId("");
    };

    const showTotalTime = () => {
        return Number(prepTime || 0) + Number(cookingTime || 0);
    };

    const CreateDish = async(e) =>{
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name)
        formData.append('description', description)
        formData.append('chef_note', chefnote)
        //
        formData.append('cooking_time', cookingTime)
        formData.append('prep_time', prepTime)
        formData.append('total_time', Number(cookingTime) + Number(prepTime));
        //
        formData.append('serving', serving)
        formData.append('yields', yields)
        formData.append('difficulty', difficulty)
        //drafting
        formData.append('status', 20)
        formData.append('user', 6)
        formData.append('Childsubcategory', childCatId)
        formData.append('Grandsubcategory', grandCatId)
        formData.append(`file`, file);

        for (const [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }
    }

    return(
        <>
        <Navbar/>
            <div className="min-h-screen w-full flex justify-center bg-[#FFFF]">
                <div className="w-full md:w-4/5 flex flex-col gap-2">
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
                                    Guid to how write your recipes!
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

                    <section className="py-4 bg-transparent rounded-md">
                    
                        <form onSubmit={CreateDish}>
                            {/* name and desctiption bg-[#FEF3E2]  */}
                            <Box sx={{p:2, pb:4, bgcolor:'#FEF3E2'}}>
                                {/* box's title */}
                                <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                    <DnsOutlinedIcon fontSize="large" color="warning"/>
                                    <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                        Name & Descriptions:
                                    </Typography>
                                </Stack>
                                <Divider sx={{mb:2}}/>
                                <Stack spacing={4} direction={'column'}>
                                    {/* name */}
                                    <Stack direction={'column'} spacing={1}>
                                        {/* <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                            <Avatar sx={{ width: 30, height: 30, bgcolor:'#F4AE52' }}>1</Avatar>
                                            <Typography variant="h6" gutterBottom>
                                                Enter Dish's name:
                                            </Typography>
                                        </Stack> */}
                                        <Typography variant="h6" gutterBottom>
                                            Enter Dish's name:
                                        </Typography>
                                        <input 
                                        value = {name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter a name you want for your dish!"/>
                                    </Stack>
                                    {/* description */}
                                    <Stack direction={'column'} spacing={1}>
                                        <Typography variant="h6" gutterBottom>Enter Dish's Description:</Typography>
                                        <textarea 
                                        value = {description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter a name you want for your description!"/>
                                    </Stack>

                                    {/* category - subcategory - childcategory - grandchildcategory*/}
                                    <div className="grid grid-cols-2 gap-4">

                                        {/* category */}
                                        <Stack>
                                            <Typography variant="h6" gutterBottom>Pick a category:</Typography>
                                            <select 
                                            className="bg-white p-4 shadow-sm rounded-md"
                                            value={catId} onChange={onCatChange}>
                                                <option value="">Select category</option>
                                                {cat.map(c => 
                                                    <option key={c.id} value={c.id}>
                                                        {c.name}
                                                    </option>
                                                )}
                                            </select>
                                        </Stack>

                                        {subcat.length > 0 && (
                                            <Stack>
                                                {/* Subcategory */}
                                                <Typography variant="h6" gutterBottom>
                                                    Pick a category:
                                                </Typography>

                                                <select
                                                    className="bg-white p-4 shadow-sm rounded-md"
                                                    value={subCatId}
                                                    onChange={onSubCatChange}
                                                    disabled={!catId}
                                                >
                                                    <option value="">Select subcategory</option>

                                                    {subcat.map((s) => (
                                                        <option key={s.id} value={s.id}>
                                                            {s.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </Stack>
                                        )}

                                        {childcat.length > 0 && (
                                            <Stack>
                                                <Typography variant="h6" gutterBottom><span className="italic">(*If)</span> Pick a category:</Typography>
                                                <select 
                                                className="bg-white p-4 shadow-sm rounded-md"
                                                value={childCatId} onChange={onChildCatChange} disabled={!subCatId}>
                                                    <option value="">Select child category</option>
                                                    {childcat.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                                </select>
                                            </Stack>
                                        )}

                                        {/* grandchildcategory */}
                                        {grandCat.length > 0 && (
                                            <Stack>
                                                <Typography variant="h6" gutterBottom><span className="italic">(*If)</span> Pick a category:</Typography>
                                                <select 
                                                className="bg-white p-4 shadow-sm rounded-md"
                                                value={grandCatId} onChange={(e) => setGrandCatId(e.target.value)} disabled={!childCatId}>
                                                    <option value="">Select grandchild category</option>
                                                    {grandCat.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                                                </select>
                                            </Stack>
                                        )}
                                    </div>

                                    {/* timer */}
                                    <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                                        {/* cooking time */}
                                        <Stack direction={'column'} spacing={1}>
                                            <Typography variant="h6" gutterBottom>Enter prep time:</Typography>
                                            <input 
                                            value = {prepTime}
                                            onChange={(e) => setPrepTime(e.target.value)}
                                            className="p-4 bg-white shadow-sm rounded-md"
                                            type="number" placeholder="enter dish's prep time"/>
                                        </Stack>
                                        {/* cooking time */}
                                        <Stack direction={'column'} spacing={1}>
                                            <Typography variant="h6" gutterBottom>Enter cooking time:</Typography>
                                            <input 
                                            value = {cookingTime}
                                            onChange={(e) => setCookingTime(e.target.value)}
                                            className="p-4 bg-white shadow-sm rounded-md"
                                            type="number" placeholder="enter dish's cooking time"/>
                                        </Stack>
                                        {/* cooking time */}
                                        <Stack direction={'column'} spacing={1}>
                                            <Typography variant="h6" gutterBottom>Total time:</Typography>
                                            <input 
                                            value={showTotalTime()}
                                            className="p-4 bg-white shadow-sm rounded-md" disabled
                                            type="text" placeholder="enter dish's cooking time"/>
                                        </Stack>

                                    </div>
                                    <Typography variant="body2" gutterBottom sx={{color:'GrayText'}}>(note): total time = prep + cooking</Typography>


                                    {/* serving */}
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {/* difficulty */}
                                        <Stack direction={'column'} spacing={2}>
                                            <Typography variant="h6" gutterBottom>Pick difficulty:</Typography>
                                            <select 
                                            value = {difficulty}
                                            onChange={(e) => setDifficulty(e.target.value)}
                                            className="bg-white p-4 shadow-sm rounded-md">
                                                <option value={1}>
                                                    Easy
                                                </option >
                                                <option value={2}>
                                                    Medium
                                                </option>
                                                <option value={3}>
                                                    Hard
                                                </option>
                                            </select>
                                        </Stack>

                                        {/* difficulty */}
                                        <Stack direction={'column'} spacing={2}>
                                            <Typography variant="h6" gutterBottom>Enter serving:</Typography>
                                            <input 
                                            value = {serving}
                                            onChange={(e) => setServing(e.target.value)}
                                            className="p-4 bg-white shadow-sm rounded-md"
                                            type="text" placeholder="enter dish's prep time"/>
                                        </Stack>
                                        {/* yields */}
                                        <Stack direction={'column'} spacing={2}>
                                            <Typography variant="h6" gutterBottom>Enter yields:</Typography>
                                            <input 
                                            value = {yields}
                                            onChange={(e) => setYields(e.target.value)}
                                            className="p-4 bg-white shadow-sm rounded-md"
                                            type="text" placeholder="enter dish's prep time"/>
                                        </Stack>
                                    </div>
                                    
                                    {/* chef note */}
                                    <Stack direction={'column'} spacing={1}>
                                        {/* <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                            <Avatar sx={{ width: 30, height: 30, bgcolor:'#F4AE52' }}>1</Avatar>
                                            <Typography variant="h6" gutterBottom>
                                                Enter Dish's name:
                                            </Typography>
                                        </Stack> */}
                                        <Typography variant="h6" gutterBottom>
                                            Enter Chef's note:
                                        </Typography>
                                        <textarea 
                                        value = {chefnote}
                                        onChange={(e) => setChefNote(e.target.value)}
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter a name you want for your note chef!"/>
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
                                            value={file}
                                            onChange={(e) => setFile(e.target.value)}
                                            className=""
                                            type="file" accept="image/png, image/jpeg"/>
                                        </Stack>
                                    </Stack>

                                </Stack>
                            </Box>
                        
                            <Box sx={{py:4, bgcolor:'white'}}>
                                <Stack direction={'column'} spacing={3}>
                                    <Box>
                                        <Stepper alternativeLabel activeStep={1} connector={<QontoConnector  />}>
                                            {steps.map((label) => (
                                            <Step key={label}>
                                                <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
                                            </Step>
                                            ))}
                                        </Stepper>
                                    </Box>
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
                                        type='submit'
                                        color='warning'
                                        sx={{width:{ xs: '70%', md: '60%' }, p:2}}
                                        variant='contained' endIcon={<FollowTheSignsIcon/>}>
                                            Post Dish
                                        </Button>
                                    </Stack>       
                                </Stack>
                            </Box>
                        </form>
                    </section>
                     
                </div>
            </div>
        <Footer/>
        </>
    )
}

export default CreateDish;