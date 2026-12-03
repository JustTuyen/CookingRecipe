import * as React from 'react'
//
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import '../css/moral.css'
//
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import CancelIcon from '@mui/icons-material/Cancel';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import Check from '@mui/icons-material/Check';
import SpaIcon from '@mui/icons-material/Spa';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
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
import Modal from '@mui/material/Modal';

//note
//update for status model for dish: add DRAFT STATUS -> VERIFYING -> POSTED!

const steps = [
    'Enter Dish general info and indegrients',
    'Add Dish instructiona',
    'Add Nutrient Facts',
    'post and waits for verify!'
];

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

//moral for instruction


//moral for inderients

//model for delete

//model for confirm

//
function DraftDish(){

    //moral for instruction
    ////edit
    const [openInstruction, setOpenInstruction] = React.useState(false);
    const handleOpenInstruction = () => setOpenInstruction(true);
    const handleCloseInstruction = () => setOpenInstruction(false);
    ////deletet
    const [openInstructionDelete, setOpenInstructionDelete] = React.useState(false);
    const handleOpenInstructionDelete = () => setOpenInstructionDelete(true);
    const handleCloseInstructionDelete = () => setOpenInstructionDelete(false);

    /////////////////////////////////////////////////////////////////////////////////////
    //moral for Ingredients
    /////edit
    const [openIngredient, setOpenIngredients] = React.useState(false);
    const handleOpenIngredients = () => setOpenIngredients(true);
    const handleCloseIngredients = () => setOpenIngredients(false);
    ////deleted
    const [openIngredientX, setOpenIngredientsX] = React.useState(false);
    const handleOpenIngredientsX = () => setOpenIngredientsX(true);
    const handleCloseIngredientsX = () => setOpenIngredientsX(false);



    /////////////////////////////////////////////////////////////////////////////////////
    //moral for post
    const [openPost, setOpenPost] = React.useState(false);
    const handleOpenPost = () => setOpenPost(true);
    const handleClosePost = () => setOpenPost(false);

    //moral for delete
    const [openDelete, setOpenDelete] = React.useState(false);
    const handleOpenDelete = () => setOpenDelete(true);
    const handleCloseDelete = () => setOpenDelete(false);


    //
    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center bg-[#FFFF]">
            <div className="w-full md:w-4/5 flex flex-col gap-2">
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
                <section className="bg-[#FEF3E2] py-4 shadow-sm rounded-md">

                        {/* name and desctiption */}
                        <Box sx={{p:2, pb:4}}>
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
                                    className="p-4 bg-white shadow-sm rounded-md"
                                    type="text" placeholder="enter a name you want for your dish!"/>
                                </Stack>
                                {/* description */}
                                <Stack direction={'column'} spacing={1}>
                                    <Typography variant="h6" gutterBottom>Enter Dish's Description:</Typography>
                                    <textarea 
                                    className="p-4 bg-white shadow-sm rounded-md"
                                    type="text" placeholder="enter a name you want for your description!"/>
                                </Stack>

                                {/* category - subcategory - childcategory - grandchildcategory*/}
                                <div className="grid grid-cols-2 gap-4">

                                    {/* category */}
                                    <Stack>
                                        <Typography variant="h6" gutterBottom>Pick a category:</Typography>
                                        <select className="bg-white p-4 shadow-sm rounded-md">
                                            <option>
                                                Category #1
                                            </option>
                                        </select>
                                    </Stack>

                                    {/* subcategory */}
                                    <Stack>
                                        <Typography variant="h6" gutterBottom>Pick a category:</Typography>
                                        <select className="bg-white p-4 shadow-sm rounded-md">
                                            <option>
                                                Category #1
                                            </option>
                                        </select>
                                    </Stack>

                                    {/* childsubcategory */}
                                    <Stack>
                                        <Typography variant="h6" gutterBottom><span className="italic">(*If)</span> Pick a category:</Typography>
                                        <select className="bg-white p-4 shadow-sm rounded-md">
                                            <option>
                                                Category #1
                                            </option>
                                        </select>
                                    </Stack>

                                    {/* grandchildcategory */}
                                    <Stack>
                                        <Typography variant="h6" gutterBottom><span className="italic">(*If)</span> Pick a category:</Typography>
                                        <select className="bg-white p-4 shadow-sm rounded-md">
                                            <option>
                                                Category #1
                                            </option>
                                        </select>
                                    </Stack>
                                </div>

                                {/* timer */}
                                <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                                    {/* cooking time */}
                                    <Stack direction={'column'} spacing={1}>
                                        <Typography variant="h6" gutterBottom>Enter prep time:</Typography>
                                        <input 
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter dish's prep time"/>
                                    </Stack>
                                    {/* cooking time */}
                                    <Stack direction={'column'} spacing={1}>
                                        <Typography variant="h6" gutterBottom>Enter cooking time:</Typography>
                                        <input 
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter dish's cooking time"/>
                                    </Stack>
                                    {/* cooking time */}
                                    <Stack direction={'column'} spacing={1}>
                                        <Typography variant="h6" gutterBottom>Total time:</Typography>
                                        <input 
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
                                        <select className="bg-white p-4 shadow-sm rounded-md">
                                            <option>
                                                Easy
                                            </option>
                                            <option>
                                                Medium
                                            </option>
                                            <option>
                                                Easy
                                            </option>
                                        </select>
                                    </Stack>

                                    {/* difficulty */}
                                    <Stack direction={'column'} spacing={2}>
                                        <Typography variant="h6" gutterBottom>Enter serving:</Typography>
                                        <input 
                                        className="p-4 bg-white shadow-sm rounded-md"
                                        type="text" placeholder="enter dish's prep time"/>
                                    </Stack>
                                    {/* yields */}
                                    <Stack direction={'column'} spacing={2}>
                                        <Typography variant="h6" gutterBottom>Enter yields:</Typography>
                                        <input 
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
                                    className="p-4 bg-white shadow-sm rounded-md"
                                    type="text" placeholder="enter a name you want for your note chef!"/>
                                </Stack>

                            </Stack>
                        </Box>

                        {/* indegrient */}
                        <Box sx={{p:2, pb:4}}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <CategoryOutlinedIcon fontSize="large" color="warning"/>
                                <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                    Ingredients:
                                </Typography>
                            </Stack>
                            <Divider sx={{mb:2}}/>

                            {/* add info box */}
                            <Stack direction="column" spacing={4}>
                                <Stack direction="column" spacing={2}>
                                    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                                            #1
                                        </Typography>

                                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>

                                            {/* edit handleOpenIngredients */}
                                            <Button variant="outlined" color="warning"
                                            onClick={handleOpenIngredients}
                                            sx={{fontWeight:'bold', borderRadius:'16px',border:'2px solid'}}>
                                                Edit
                                            </Button>
                                            <Modal
                                                open={openIngredient}
                                                onClose={handleCloseIngredients}
                                            >
                                                <Box className='modal-instruction-X'>
                                                <Typography id="modal-modal-title" variant="h6" component="h2">
                                                    Edit Ingredients
                                                </Typography>
                                                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                                    Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                                </Typography>
                                                </Box>
                                            </Modal>

                                            {/* handle delete */}
                                            <IconButton size="large" color="error"
                                            onClick={handleOpenIngredientsX}
                                            >
                                                <CancelIcon />
                                            </IconButton>
                                            
                                            <Modal
                                                open={openIngredientX}
                                                onClose={handleCloseIngredientsX}
                                            >
                                                <Box className='modal-instruction-X'>
                                                <Typography id="modal-modal-title" variant="h6" component="h2">
                                                    Delete X
                                                </Typography>
                                                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                                    Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                                </Typography>
                                                </Box>
                                            </Modal>
                                        </Stack>
                                    </Stack>

                                    <Stack direction="column" spacing={1}>
                                        <Typography variant="h6" gutterBottom>Pick Ingredients:</Typography>
                                        <select
                                            className="bg-white p-4 shadow-sm rounded-md"
                                        >
                                            <option value="">Select an ingredient</option>

                                            <option value="5">Chicken</option>
                                            <option value="8">Carrot</option>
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
                                            placeholder="Ingredient quantity!"
                                            />
                                        </Stack>
                                        <Stack direction="column" spacing={1}>
                                            <Typography variant="h6" gutterBottom>Ingredient's unit:</Typography>
                                            <input
                                            className="p-4 bg-white shadow-sm rounded-md"
                                            type="text"
                                            placeholder="g, kg, ml, l, tbsp, tsp, cup, etc."
                                            />
                                        </Stack>
                                    </div>

                                    <Stack direction="column" spacing={1}>
                                        <Typography variant="h6" gutterBottom>Note (optional):</Typography>
                                        <textarea
                                            className="p-4 bg-white shadow-sm rounded-md
                                            "
                                            placeholder="Add a note, chef!"
                                        />
                                    </Stack>

                                </Stack>
                            </Stack>
                            
                        </Box>

                        {/* instruction */}
                        <Box sx={{p:2, pb:4}}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <FormatListNumberedIcon fontSize="large" color="warning"/>
                                <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                    Add Instruction:
                                </Typography>
                            </Stack>
                            <Divider sx={{mb:2}}/>

                            {/* add info box */}
                            <Stack direction="column" spacing={4}>
                                <Stack  direction="column" spacing={2}>
                                    <Stack direction={'row'} spacing={1} sx={{ justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                                            Step #1
                                        </Typography>
                                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>

                                            {/* edit handleOpenInstruction */}
                                            <Button variant="outlined" color="warning"
                                            onClick={handleOpenInstruction}
                                            sx={{fontWeight:'bold', borderRadius:'16px',border:'2px solid'}}>
                                                Edit
                                            </Button>
                                            <Modal
                                                open={openInstruction}
                                                onClose={handleCloseInstruction}
                                            >
                                                <Box className='modal-instruction-X'>
                                                <Typography id="modal-modal-title" variant="h6" component="h2">
                                                    Edit Instuctions
                                                </Typography>
                                                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                                    Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                                </Typography>
                                                </Box>
                                            </Modal>

                                            {/* handle delete */}
                                            <IconButton size="large" color="error"
                                            onClick={handleOpenInstructionDelete}
                                            >
                                                <CancelIcon />
                                            </IconButton>
                                            
                                            <Modal
                                                open={openInstructionDelete}
                                                onClose={handleCloseInstructionDelete}
                                            >
                                                <Box className='modal-instruction-X'>
                                                <Typography id="modal-modal-title" variant="h6" component="h2">
                                                    Delete Instuctions
                                                </Typography>
                                                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                                    Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                                </Typography>
                                                </Box>
                                            </Modal>
                                        </Stack>
                                    </Stack>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                            <Typography variant="h6" gutterBottom>Duration:</Typography>
                                            <input type="number" placeholder='minus' 
                                            className='bg-white p-2 rounded-md shadow-sm'/>
                                        </Stack>
                                        <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                            <Typography variant="h6" gutterBottom>Media:</Typography>
                                            <input type="file" accept="image/png, image/jpeg"
                                            className='bg-white p-2 rounded-md shadow-sm'/>
                                        </Stack>
                                    </div>
                                    <Stack direction="column" spacing={1}>
                                        <Typography variant="h6" gutterBottom>Enter instruction:</Typography>
                                        <textarea
                                            className="p-4 bg-white shadow-sm rounded-md
                                            "
                                            placeholder="Enter instruction for this step"
                                        />
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Box>

                        {/* nutrients */}
                        <Box sx={{p:2, pb:4}}>
                            <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                                <SpaIcon fontSize="large" color="warning"/>
                                <Typography variant="h4" sx={{fontWeight:'bold'}}>
                                    Add Nutrient Fact:
                                </Typography>
                            </Stack>
                            <Divider sx={{mb:2}}/>
                            <Typography variant="body1" gutterBottom>
                                Enter your dish nutrient facts through the table:
                            </Typography>
                            <Stack Stack direction={'column'} spacing={2} sx={{mt:2}}>
                                {/* calories */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Calories:</Typography>
                                    <input type="number" placeholder='Enter Calories' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* fat */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Fat:</Typography>
                                    <input type="number" placeholder='Enter fat' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* carbs */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Carbs:</Typography>
                                    <input type="number" placeholder='Enter carbs' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* protein */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Protein:</Typography>
                                    <input type="number" placeholder='Enter protein' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* dietary_fiber */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Dietary Fiber:</Typography>
                                    <input type="number" placeholder='Enter dietary fiber' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* total_sugar */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Total Sugar:</Typography>
                                    <input type="number" placeholder='Enter total sugar' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* statured_fat */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Statured Fat:</Typography>
                                    <input type="number" placeholder='Enter statured fat' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* cholesterol */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Cholesterol:</Typography>
                                    <input type="number" placeholder='Enter cholesterol' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* vitamin_c */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Vitamin C:</Typography>
                                    <input type="number" placeholder='Enter vitamin_c' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* sodium */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Sodium:</Typography>
                                    <input type="number" placeholder='Enter sodium' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* calcuim */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Calcuim:</Typography>
                                    <input type="number" placeholder='Enter calcuim' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* iron */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center', justifyContent:'space-between'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Iron:</Typography>
                                    <input type="number" placeholder='Enter iron' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                                {/* potassium */}
                                <Stack direction={'row'} spacing={2} sx={{alignItems:'center', justifyContent:'space-between'}}>
                                    <Typography variant="h6" sx={{ width: '120px', flexShrink: 0 }} gutterBottom>Potassium:</Typography>
                                    <input type="number" placeholder='Enter potassium' 
                                    className="bg-white p-4 rounded-md shadow-sm flex-1 min-w-0"/>
                                </Stack>
                            </Stack>                       
                        </Box>
                </section>
                <Box sx={{p:4}}>
                    <Stack direction={'column'} spacing={3}>
                        <Box>
                        <Stepper alternativeLabel activeStep={3} connector={<QontoConnector />}>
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
                            onClick={handleOpenDelete}
                            sx={{width:{ xs: '30%', md: '40%' }, p:2}}
                            variant='outlined' endIcon={<CancelIcon/>}>
                                Never mind
                            </Button>
                            <Modal
                                open={openDelete}
                                onClose={handleCloseDelete}
                            >
                                <Box className='modal-post-handle'>
                                    <Typography id="modal-modal-title" variant="h6" component="h2">
                                        Nevermind X
                                    </Typography>
                                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                        Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                    </Typography>
                                </Box>
                            </Modal>
                            <Button
                            onClick={handleOpenPost}
                            color='warning'
                            sx={{width:{ xs: '70%', md: '60%' }, p:2}}
                            variant='contained' endIcon={<TaskAltOutlinedIcon/>}>
                                Post Dish
                            </Button>
                            <Modal
                                open={openPost}
                                onClose={handleClosePost}
                            >
                                <Box className='modal-post-handle'>
                                    <Typography id="modal-modal-title" variant="h6" component="h2">
                                        Port X
                                    </Typography>
                                    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                                        Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
                                    </Typography>
                                </Box>
                            </Modal>
                        </Stack>       
                    </Stack>
                </Box>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default DraftDish;