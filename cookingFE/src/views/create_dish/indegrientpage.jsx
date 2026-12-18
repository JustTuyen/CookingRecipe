
import * as React from 'react'
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

//
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import CancelIcon from '@mui/icons-material/Cancel';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import Check from '@mui/icons-material/Check';
import FollowTheSignsIcon from '@mui/icons-material/FollowTheSigns';
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined';

//
import PropTypes from 'prop-types';
import { Stack, Typography, Box, Link, Button } from '@mui/material';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import IconButton from '@mui/material/IconButton';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { styled } from '@mui/material/styles';
import api from '../../auth/apiHandler';

//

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
//

function Ingredient(){

    const [loading, setLoading] = React.useState(true);
    const steps = [
        'Enter Dish general info and indegrients',
        'Add Dish Indegrients',
        'Add Dish instructiona',
        'Add Nutrient Facts',
        'post and waits for verify!'
    ];
    
    const emptyIngredient = () => ({
        id: crypto.randomUUID(), 
        ingredient: "",
        quantity: "",
        unit: "",
        note: "",
    });

    const [ingredients, setIngredients] = React.useState([emptyIngredient()]);

    const addIngredient = () =>
    setIngredients((prev) => [...prev, emptyIngredient()]);

    const removeIngredient = (id) =>
    setIngredients((prev) => prev.filter((row) => row.id !== id));

    const updateIngredient = (id, field, value) =>
    setIngredients((prev) =>
        prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );

    //fetching all Ingredients
    const [listingIng, setListingIng] = React.useState([]);
    React.useState(()=>{
        async function fetchIngredients() {
            try{
                const {data} = await api.get(`ingredient/`);
                setListingIng(data.results ?? data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
        }

        fetchIngredients();
    },[])

    //form-data
    const [dishId, setDishId] = React.useState("");


    const AddingIndegrients = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append('dish', dishId);

        ingredients.forEach((row, index) => {
            formData.append(`ingredients[${index}][ingredient]`, row.ingredient);
            formData.append(`ingredients[${index}][quantity]`, row.quantity);
            formData.append(`ingredients[${index}][unit]`, row.unit);
            formData.append(`ingredients[${index}][note]`, row.note);
        });

        // Testing without API
        for (const [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }
    };



    if(loading){
        return <p>Loading...</p>
    }

    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center bg-[#FFFF]">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
                {/* instructions*/}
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

                {/* indegrient */}
                <section className="bg-transparent py-4 rounded-md">
                    <form onSubmit={AddingIndegrients}>
                        <Box  sx={{p:2, pb:4, bgcolor:'#FEF3E2'}}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <CategoryOutlinedIcon fontSize="large" color="warning"/>
                                <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                    Add Ingredients:
                                </Typography>
                            </Stack>
                            <Divider sx={{mb:2}}/>

                            {/* add info box */}
                            <Stack direction="column" spacing={4}>
                                {ingredients.map((row, index) => (
                                    <Stack key={row.id} direction="column" spacing={2}>
                                        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                                            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                                Ingredient #{index + 1}
                                            </Typography>
                                            {ingredients.length > 1 && (
                                                <IconButton size="small"
                                                color='error' onClick={() => removeIngredient(row.id)}>
                                                    <CancelIcon/>
                                                </IconButton>
                                            )}
                                        </Stack>

                                        <Stack direction="column" spacing={1}>
                                            <Typography variant="h6" gutterBottom>Pick Ingredients:</Typography>
                                            <select
                                                className="bg-white p-4 shadow-sm rounded-md"
                                                value={row.ingredient}
                                                required
                                                onChange={(e) => updateIngredient(row.id, "ingredient", e.target.value)}
                                            >
                                                <option value="">Select an ingredient</option>

                                                {listingIng.map((ing) => {
                                                    const alreadySelected = ingredients.some(
                                                        (item) =>
                                                            item.ingredient === String(ing.id) &&
                                                            item.id !== row.id
                                                    );

                                                    return (
                                                        <option
                                                            key={ing.id}
                                                            value={ing.id}
                                                            disabled={alreadySelected}
                                                        >
                                                            {ing.name}
                                                        </option>
                                                    );
                                                })}
                                            </select>
                                        </Stack>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Stack direction="column" spacing={1}>
                                                <Typography variant="h6" gutterBottom>Ingredient's quantity:</Typography>
                                                <input
                                                className="p-4 bg-white shadow-sm rounded-md"
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                required
                                                placeholder="Ingredient quantity!"
                                                value={row.quantity}
                                                onChange={(e) =>
                                                    updateIngredient(row.id, "quantity", e.target.value)
                                                }
                                                />
                                            </Stack>
                                            <Stack direction="column" spacing={1}>
                                                <Typography variant="h6" gutterBottom>Ingredient's unit:</Typography>
                                                <input
                                                className="p-4 bg-white shadow-sm rounded-md"
                                                type="text"
                                                required
                                                placeholder="g, kg, ml, l, tbsp, tsp, cup, etc."
                                                value={row.unit}
                                                onChange={(e) =>
                                                    updateIngredient(row.id, "unit", e.target.value)
                                                }
                                                />
                                            </Stack>
                                        </div>

                                        <Stack direction="column" spacing={1}>
                                            <Typography variant="h6" gutterBottom>Note (optional):</Typography>
                                            <textarea
                                                className="p-4 bg-white shadow-sm rounded-md
                                                "
                                                placeholder="Add a note, chef!"
                                                value={row.note}
                                                onChange={(e) =>
                                                    updateIngredient(row.id, "note", e.target.value)
                                                }
                                            />
                                        </Stack>
                                        <Divider />
                                    </Stack>
                                ))} 

                                <Box sx={{display:'flex', justifyContent:'flex-end'}}>
                                    <Button variant="outlined" 
                                    size='small'
                                    color='warning'
                                    endIcon={<ExpandMoreOutlinedIcon/>}
                                    onClick={addIngredient}>
                                        Add more Ingredients
                                    </Button>
                                </Box>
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

export default Ingredient;