import * as React from 'react';
import icon from '../../assets/icon.png'

//
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import CategoryIcon from '@mui/icons-material/Category';
import DinnerDiningIcon from '@mui/icons-material/DinnerDining';
import ViewCarouselIcon from '@mui/icons-material/ViewCarousel';
import FlagCircleIcon from '@mui/icons-material/FlagCircle';
import OtherHousesIcon from '@mui/icons-material/OtherHouses';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PostAddIcon from '@mui/icons-material/PostAdd';
import ContactsIcon from '@mui/icons-material/Contacts';
import Filter1Icon from '@mui/icons-material/Filter1';
import Filter2Icon from '@mui/icons-material/Filter2';
import Filter3Icon from '@mui/icons-material/Filter3';
import Filter4Icon from '@mui/icons-material/Filter4';
import SummarizeIcon from '@mui/icons-material/Summarize';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import GroupIcon from '@mui/icons-material/Group';
import BookmarksIcon from '@mui/icons-material/Bookmarks';
import MediationIcon from '@mui/icons-material/Mediation';
import FollowTheSignsIcon from '@mui/icons-material/FollowTheSigns';
import InboxIcon from '@mui/icons-material/MoveToInbox';

//
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Collapse from '@mui/material/Collapse';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';

const drawerWidth = 300;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          '& .MuiDrawer-paper': openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          '& .MuiDrawer-paper': closedMixin(theme),
        },
      },
    ],
  }),
);

const menuItems = [
    {
        id: 'dashboard',
        title: 'Dashboard',
        icon: <SpaceDashboardIcon />,
        children: [
            
        ]
    },
    {
        id: 'static',
        title: 'Data Static',
        icon: <AssessmentIcon />,
        children: [
        ]
    },
    {
        id: 'inbox',
        title: 'Inbox',
        icon: <InboxIcon />,
        children: [
        ]
    },
    {
        id: 'promotion',
        title: 'Promotions',
        icon: <ViewCarouselIcon />,
        children: [
            { title: 'Banner Manager', icon: <ContactsIcon /> },
            { title: 'Post Manager', icon: <PostAddIcon /> }
        ]
    },
    {
        id: 'category',
        title: 'Category',
        icon: <CategoryIcon />,
        children: [
            { title: 'Category', icon: <Filter1Icon /> },
            { title: 'SubCategory', icon: <Filter2Icon/> },
            { title: 'ChildCategory', icon: <Filter3Icon/> },
            { title: 'GrandCategory', icon: <Filter4Icon/> },
        ]
    },
    {
        id: 'dish',
        title: 'Dish',
        icon: <DinnerDiningIcon />,
        children: [
            { title: 'Dish Manager', icon: <Filter1Icon /> },
            { title: 'Instructions', icon: <Filter2Icon /> },
            { title: 'Directions', icon: <Filter3Icon /> },
            { title: 'Nutrients', icon: <Filter4Icon /> },
        ]
    },
    {
        id: 'report',
        title: 'Report',
        icon: <FlagCircleIcon />,
        children: [
            { title: 'Report Manager', icon: <SummarizeIcon /> },
        ]
    },
    {
        id: 'user',
        title: 'Users',
        icon: <AccountCircleIcon />,
        children: [
            { title: 'User List', icon: <GroupIcon /> },
        ]
    },
    {
        id: 'other',
        title: 'Other',
        icon: <OtherHousesIcon />,
        children: [
            { title: 'Status Manager', icon: <MediationIcon /> },
            { title: 'Tag Manager', icon: <BookmarksIcon /> }
        ]
    },
    {
        id: 'exit',
        title: 'Exit',
        icon: <FollowTheSignsIcon />,
        children: [
        ]
    },
    
];

function SideMenu(){
    const theme = useTheme();

    const [open, setOpen] = React.useState(false);
    const [expandedMenu, setExpandedMenu] = React.useState(null);

    const handleDrawerOpen = () => {
        setOpen(true);
    };


    const handleDrawerClose = () => {
        setOpen(false);
        setExpandedMenu(null);
    };

    const handleClick = (id) => {
        if (!open) {
            setOpen(true);
            setExpandedMenu(id);
            return;
        }

        setExpandedMenu(prev => prev === id ? null : id);
    };

    return(
        <>
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />

            <Drawer
                variant="permanent"
                open={open}
                sx={{
                    width: open ? 260 : 64,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: open ? 260 : 64,
                        overflowX: 'hidden',
                        transition: theme.transitions.create('width', {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.enteringScreen
                        })
                    }
                }}
            >
                <DrawerHeader>

                    {open ? (
                        <IconButton onClick={handleDrawerClose}>
                            {theme.direction === 'rtl'
                                ? <ChevronRightIcon />
                                : <ChevronLeftIcon />
                            }
                        </IconButton>
                    ) : (
                        <IconButton onClick={handleDrawerOpen}>
                            <MenuIcon />
                        </IconButton>
                    )}
                </DrawerHeader>

                <Divider />

                <List>
                    {menuItems.map((item) => (
                        <React.Fragment key={item.id}>

                            {/* Main menu */}
                            <ListItem disablePadding sx={{ display: 'block' }}>
                                <ListItemButton
                                    onClick={() => handleClick(item.id)}
                                    sx={{
                                        minHeight: 48,
                                        px: 2.5,
                                        justifyContent: open
                                            ? 'initial'
                                            : 'center'
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            justifyContent: 'center',
                                            mr: open ? 3 : 'auto',
                                            color:"#D4621A"
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>

                                    <ListItemText
                                        primary={item.title}
                                        sx={{
                                            opacity: open ? 1 : 0
                                        }}
                                    />

                                    {open && item.children.length > 0 && (
                                        expandedMenu === item.id
                                            ? <ExpandLess />
                                            : <ExpandMore />
                                    )}
                                </ListItemButton>
                            </ListItem>

                            {/* Submenu */}
                            {item.children.length > 0 && (
                                <Collapse
                                    in={open && expandedMenu === item.id}
                                    timeout="auto"
                                    unmountOnExit
                                >
                                    <List component="div" disablePadding>
                                        {item.children.map((child) => (
                                            <ListItemButton
                                                key={child.title}
                                                sx={{ pl: 4 }}
                                            >
                                                <ListItemIcon
                                                sx={{
                                                    color:"#F4AE52"
                                                }}>
                                                    {child.icon}
                                                </ListItemIcon>

                                                <ListItemText
                                                    primary={child.title}
                                                />
                                            </ListItemButton>
                                        ))}
                                    </List>
                                </Collapse>
                            )}

                        </React.Fragment>
                    ))}
                </List>

                <Divider />

            </Drawer>
        </Box>
        </>
    )
}

export default SideMenu;