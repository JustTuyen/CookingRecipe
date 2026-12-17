import * as React from 'react';
import Navbar from '../../components/navbar'
import Footer from '../../components/Footer';
import { Stack, Typography } from '@mui/material';
//


//

// lazy

function AboutUs(){
    return(
        <>
        <Navbar/>
        <div className="min-h-screen w-full flex justify-center">
            <div className="w-full md:w-4/5 flex flex-col gap-2
            bg-amber-200">
                <section>
                    <Stack>
                        <Typography variant='h4' gutterBottom  align='center'>
                            Why Our-Recipes exists 
                        </Typography>
                        <Typography variant='body1' gutterBottom align='center' sx={{textWrap:'pretty'}}>
                            Quora’s mission is to grow the world’s collective intelligence. Not all knowledge can be written down, but much of that which can be, still isn't. It remains in people’s heads or only accessible if you know the right people. We want to connect the people who have knowledge to the people who need it, to bring together people with different perspectives so they can understand each other better, and to empower everyone to share their knowledge for the benefit of the rest of the world. 
                        </Typography>
                    </Stack>
                </section>

            </div>
        </div>
        <Footer/>
        </>
    )
}

export default AboutUs;