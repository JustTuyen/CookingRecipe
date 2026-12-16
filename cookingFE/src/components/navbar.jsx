import * as React from 'react';
import icon from '../assets/icon.png'
import api from '../auth/apiHandler';
//
import './css/navbar.css'
//icon
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';


//materials
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ListItemButton from '@mui/material/ListItemButton';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import Popper from '@mui/material/Popper';
import { Link } from '@mui/material';


//
function Navbar(){

    const [loading, setLoading] = React.useState(true);
    const [cats, setCats] = React.useState([]);
    
    React.useEffect(()=>{
        async function fetchCategories() {
            try{
                const {data} = await api.get('category/');
                setCats(data.results ?? data);
            } catch(error){
                console.log(error);
            } finally{
                setLoading(false);
            }
            
        }

        fetchCategories();
    },[])

    
    //subcategory drawer
    const [selectedCategoryDrawer, setSelectedCategoryDrawer] = React.useState(null);
    const handleSubDrawer = (categoryId) => {
        setSelectedCategoryDrawer((prev) =>
            prev === categoryId ? null : categoryId
        );
    };

    // drawer
    const [openDrawer, setOpenDrawer] = React.useState(false);
    const toggleDrawer = (newOpen) => () => {
        setOpenDrawer(newOpen);
    };
    const DrawerList = (
        <Box sx={{ width: 500, p:{xs:2} }} role="presentation" onClose={() => toggleDrawer(false)}>
            <Stack spacing={2}>
                <Box sx={{padding:'2px'}}>
                    <Stack spacing={2} 
                    direction={'row'} 
                    sx={{justifyContent:'start', alignItems:'center'}}>
                        <IconButton aria-label="closed" size="large"
                        onClick={toggleDrawer(false)}>
                            <CloseOutlinedIcon fontSize="inherit" 
                            sx={{color:'#D4621A'}}/>
                        </IconButton>
                        <img src={icon} alt='web-logo' id='drawer-logo'/>
                    </Stack>
                </Box>
                <Box >
                    <Stack direction="row" spacing={0}>
                        <input
                            type="text"
                            placeholder="search for dish"
                            className="bg-white p-2 pl-4 w-full 
                            rounded-l-full border-2 border-r-0 border-[#D4621A] outline-none"
                        />
                        <IconButton
                            aria-label="search"
                            sx={{
                            backgroundColor: '#D4621A',
                            color: '#fff',
                            borderRadius: '0 9999px 9999px 0',
                            px: 2,
                            '&:hover': { backgroundColor: '#b85316' },
                            }}
                        >
                            <SearchIcon />
                        </IconButton>
                    </Stack>
                </Box>
                <Divider variant='middle'/>
                <List>
                    {cats.map((s) => (
                        <React.Fragment key={s.id}>
                            <ListItemButton
                                onClick={() => handleSubDrawer(s.id)}
                            >
                                <Link
                                underline='none'
                                color='black'
                                sx={{fontSize:'18px'}}
                                 href={`/category/${s.id}`}>{s.name}</Link>

                                {selectedCategoryDrawer === s.id
                                    ? <ExpandLess />
                                    : <ExpandMore />
                                }
                            </ListItemButton>

                            <Collapse
                                in={selectedCategoryDrawer === s.id}
                                timeout="auto"
                                unmountOnExit
                            >
                                <List component="div" disablePadding>
                                    {s.subcategories?.map((sub) => (
                                        <ListItemButton
                                            key={sub.id}
                                            sx={{ pl: 4 }}
                                        >
                                            <Link 
                                            underline='none'
                                            color='black'
                                            sx={{fontSize:'16px'}}
                                            href={`/subcategory/${sub.id}`}>{sub.name}</Link>
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Collapse>
                        </React.Fragment>
                    ))}
                </List>
            </Stack>
        </Box>
    );

    //handle open subcategory
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [selectedCategory, setSelectedCategory] = React.useState(null);

    const open = Boolean(anchorEl);

    const handleOpen = (event, category) => {
        setAnchorEl(event.currentTarget);
        setSelectedCategory(category);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setSelectedCategory(null);
    };


    if(loading==true){
        return <p>Loading...</p>
    }
    return(
        <>
        <nav className="bg-[#FEF3E2] p-4">
            <Stack spacing={2}>
                <Stack direction={'row'}
                sx={{justifyContent: 'space-between',alignItems:'center'}}>
                    <Stack direction={'row'} spacing={1} sx={{alignItems:'center'}}>
                        <IconButton aria-label="drawer" size="large"
                        sx={{ display: { xs: 'block', lg: 'none' } }}
                        onClick={toggleDrawer(true)}>
                            <MenuOpenOutlinedIcon fontSize="inherit" sx={{color:'#D4621A'}}/>
                        </IconButton>
                        <img src={icon} alt='web icon' id='web-icon'/>
                    </Stack>
                    <Box sx={{width: '30%', display: { xs: 'none', sm:'none', lg:'block' }}}>
                        <Stack direction="row" spacing={0}>
                            <input
                                type="text"
                                placeholder="search for dish"
                                className="bg-white p-2 pl-4 w-full 
                                rounded-l-full border-2 border-r-0 border-[#D4621A] outline-none"
                            />
                            <IconButton
                                aria-label="search"
                                sx={{
                                backgroundColor: '#D4621A',
                                color: '#fff',
                                borderRadius: '0 9999px 9999px 0',
                                px: 2,
                                '&:hover': { backgroundColor: '#b85316' },
                                }}
                            >
                                <SearchIcon />
                            </IconButton>
                        </Stack>
                    </Box>
                    <Box>
                        <Stack direction={'row'} spacing={2} sx={{alignItems: 'center',}}>
                            <Tooltip title="Check out our news!">
                                <Typography variant="body2" gutterBottom
                                sx={{fontWeight:'bold'}}>
                                    Newsletter
                                </Typography>
                            </Tooltip>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <IconButton aria-label="profile" size='medium'>
                                <AccountCircleOutlinedIcon fontSize="inherit" sx={{color:'#D4621A'}}/>
                            </IconButton>
                        </Stack>
                    </Box>
                </Stack>

                
                {/* normal category for dish is to subcategory -> lower subucat
                category for post is to PostSubCategory
                a bit messy */}


                <Grid
                    spacing={2}
                    container
                    direction="row"
                    sx={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        display: { xs: 'none', lg: 'flex' },
                    }}
                >
                    {cats.map((s) => (
                        <Grid
                            key={s.id}
                            onMouseEnter={(event) => handleOpen(event, s)}
                        >
                                <Button
                                aria-haspopup="true"
                                aria-expanded={open && selectedCategory?.id === s.id}
                                sx={{
                                    color: '#D4621A',
                                    fontWeight: 'bold',
                                }}
                                key={s.id}
                                >
                                    {s.name}
                                </Button>
                        </Grid>
                        ))}
                        <Popper
                        open={open}
                        anchorEl={anchorEl}
                        placement="bottom-start"
                        style={{ zIndex: 1300 }}
                        >
                            <Paper
                            onMouseEnter={() => {}}
                            onMouseLeave={handleClose}
                            sx={{ minWidth: 180 }}>
                            {selectedCategory?.subcategories?.map((x) => (
                            <MenuList>
                                <MenuItem
                                    onClick={handleClose}
                                >
                                    {x.id !== 9 ? (
                                        <Link underline='none'
                                        color='warning' href={`/subcategory/${x.id}`}>{x.name}</Link>
                                    ):(
                                        <Link underline='none'
                                            color='warning' href={`/post/${x.id}`}>{x.name}
                                        </Link>
                                    )}
                                </MenuItem>
                            </MenuList>
                            ))}
                            </Paper>
                        </Popper>
           
                </Grid>
            </Stack>
        </nav>
        <Drawer open={openDrawer} onClose={toggleDrawer(false)}>
            {DrawerList}
        </Drawer>
        </>
    )
}

export default Navbar;