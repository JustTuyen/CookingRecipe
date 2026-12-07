
import SideMenu from "../../components/admin/SideMenu";
//
import { Typography, Stack, Divider, Box } from '@mui/material';


//
function DashBoard(){
    return(
        <>
        <div className="min-h-screen w-full flex">
            <SideMenu/>
            <div className="flex flex-col gap-2 w-full">
                <Box sx={{flexDirection:'column',p:1}} >
                    <Typography variant="h4" gutterBottom>
                        DashBoard
                    </Typography>
                </Box>
                
                    

            </div>
        </div>
        
        

        </>
    )
}

export default DashBoard;