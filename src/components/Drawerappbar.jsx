import { Box, AppBar, Drawer, IconButton, List, ListItem, ListItemText, Toolbar, Typography, ListItemIcon } from '@mui/material';
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ReviewsIcon from "@mui/icons-material/Reviews";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Drawerappbar = () => {
    let navigator = useNavigate();
    const [isDrawerOpen, setisDrawerOpen] = useState(false);

    let openDrawer = () => {
        setisDrawerOpen(true);
    };

    let closeDrawer = () => {
        setisDrawerOpen(false);
    };

    return (
        <>
            <Box>
                <AppBar position="fixed" color="warning" sx={{ background: "#F97316" }}>
                    <Toolbar >
                        <IconButton
                            onClick={() => openDrawer()}
                            edge="start"
                            color="inherit"
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton >

                        <Typography variant="h4">Food Admin</Typography>

                        <Drawer open={isDrawerOpen} onClose={closeDrawer}>
                            <Typography
                                sx={{
                                    width: 280,
                                    variant: "h4",
                                    textAlign: "center",
                                    mt: 1.3,
                                    fontSize: 40,
                                }}
                                role="presentation"
                                onClick={closeDrawer}
                                onKeyDown={closeDrawer}
                            >Food</Typography>

                            <List
                                sx={{
                                    width: 250,
                                    ml: 1,
                                }}>
                                <ListItem
                                    onClick={() => {
                                        navigator("/");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <DashboardIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>Dashboard</ListItemText>

                                </ListItem>


                                <ListItem
                                    onClick={() => {
                                        navigator("/adddish");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <AddCircleIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>Add Dish</ListItemText>
                                </ListItem>

                                <ListItem
                                    onClick={() => {
                                        navigator("/alldish");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <RestaurantIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>All Dishes</ListItemText>
                                </ListItem>

                                <ListItem
                                    onClick={() => {
                                        navigator("/orders");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <ShoppingCartIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>Orders</ListItemText>
                                </ListItem>

                                <ListItem
                                    onClick={() => {
                                        navigator("/reviews");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <ReviewsIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>Reviews</ListItemText>
                                </ListItem>

                                <ListItem
                                    onClick={() => {
                                        navigator("/customers");
                                        closeDrawer();
                                    }}
                                    sx={{
                                        "&:hover": {
                                            bgcolor: "lightblue",
                                            transition: "0.3s ease",
                                            cursor: "pointer",
                                        },
                                        px: 3,
                                    }}
                                >
                                    <ListItemIcon>
                                        <AccountBoxIcon sx={{ fontSize: 24 }} />
                                    </ListItemIcon>
                                    <ListItemText>Customers</ListItemText>
                                </ListItem>
                            </List>
                        </Drawer>
                    </Toolbar>
                </AppBar>
            </Box>
        </>
    )
}

export default Drawerappbar