
import * as React from 'react'
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";

//
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import CancelIcon from '@mui/icons-material/Cancel';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import Check from '@mui/icons-material/Check';
import FollowTheSignsIcon from '@mui/icons-material/FollowTheSigns';
import SpaIcon from '@mui/icons-material/Spa';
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

//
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
  color: '#D4621A',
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



function NutrientFact(){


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
                {/* instructions*/}
                <section className="bg-[#FEF3E2] py-4 shadow-sm rounded-md">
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
                        <Stack direction={'column'} spacing={2} sx={{mt:2}}>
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
                        <Stepper alternativeLabel activeStep={2} connector={<QontoConnector />}>
                            {steps.map((label) => (
                                <Step key={label}>
                                <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
                                </Step>
                            ))}
                            </Stepper>
                        </Box>
                        <Stack direction={'row'} spacing={2} sx={{justifyContent:'center'}}>
                            <Button size='large' 
                            color='error'
                            variant='contained' endIcon={<CancelIcon/>}>
                                Reset
                            </Button>
                            <Button size='large' 
                            color='warning'
                            variant='contained' endIcon={<FollowTheSignsIcon/>}>
                                Add Direction
                            </Button>
                        </Stack>       
                    </Stack>
                </Box>
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default NutrientFact;