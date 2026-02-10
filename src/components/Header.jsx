import { useState } from "react"
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Divider,
    Menu,
    MenuItem,
    Collapse,
} from "@mui/material"

import MenuIcon from "@mui/icons-material/Menu"
import HomeIcon from "@mui/icons-material/Home"
import InfoIcon from "@mui/icons-material/Info"
import ArticleIcon from "@mui/icons-material/Article"
import CategoryIcon from "@mui/icons-material/Category"
import ContactMailIcon from "@mui/icons-material/ContactMail"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import ExpandLessIcon from "@mui/icons-material/ExpandLess"

import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import TopHeader from "./TopHeader"

/* =================== STYLES =================== */
const drawerItemStyle = {
    py: 1.4,
    display: "flex",
    alignItems: "center",
    "&.active": {
        backgroundColor: "rgba(128,161,186,0.15)",
        color: "primary.main",
    },
    "&:hover": {
        backgroundColor: "rgba(128,161,186,0.12)",
    },
}

const drawerText = {
    fontSize: "0.95rem",
    fontWeight: 500,
}

const menuItemHover = {
    fontSize: "0.95rem",
    "&:hover": {
        backgroundColor: "rgba(128,161,186,0.15)",
        color: "primary.main",
    },
}

const IconBox = ({ children }) => (
    <Box
        sx={{
            mr: 1.5,
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            "& svg": { fontSize: 20 },
        }}
    >
        {children}
    </Box>
)

/* =================== COMPONENT =================== */
export default function Header() {
    const [open, setOpen] = useState(false)
    const [postsOpen, setPostsOpen] = useState(false)
    const [anchorEl, setAnchorEl] = useState(null)

    const desktopPostsOpen = Boolean(anchorEl)

    return (
        <>
            <TopHeader />

            {/* =================== MAIN HEADER =================== */}
            <AppBar
                position="sticky"
                elevation={0}
                component={motion.div}
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6 }}
                sx={{
                    backgroundColor: "background.paper",
                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                }}
            >
                <Toolbar>
                    {/* LOGO */}
                    <Typography variant="h6" color="primary" fontWeight={700}>
                        Indiconomics
                    </Typography>

                    {/* =================== DESKTOP MENU =================== */}
                    <Box
                        sx={{
                            flex: 1,
                            display: { xs: "none", md: "flex" },
                            justifyContent: "center",
                            gap: 3,
                        }}
                    >
                        {[
                            { label: "Home", to: "/", icon: <HomeIcon /> },
                            { label: "About", to: "/about", icon: <InfoIcon /> },
                        ].map((item) => (
                            <Button
                                key={item.label}
                                component={NavLink}
                                to={item.to}
                                sx={{
                                    fontWeight: 500,
                                    color: "text.primary",
                                    "&.active": {
                                        color: "primary.main",
                                    },
                                    "&:hover": {
                                        color: "primary.main",
                                        backgroundColor: "transparent",
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}

                        {/* =================== POSTS DROPDOWN (HOVER) =================== */}
                        <Box
                            onMouseEnter={(e) => setAnchorEl(e.currentTarget)}
                            onMouseLeave={() => setAnchorEl(null)}
                        >
                            <Button
                                endIcon={<ExpandMoreIcon />}
                                sx={{
                                    fontWeight: 500,
                                    color: desktopPostsOpen
                                        ? "primary.main"
                                        : "text.primary",
                                    "&:hover": {
                                        color: "primary.main",
                                        backgroundColor: "transparent",
                                    },
                                }}
                            >
                                Posts
                            </Button>

                            <Menu
                                anchorEl={anchorEl}
                                open={desktopPostsOpen}
                                onClose={() => setAnchorEl(null)}
                                MenuListProps={{
                                    onMouseEnter: () => setAnchorEl(anchorEl),
                                    onMouseLeave: () => setAnchorEl(null),
                                    sx: { py: 0 },
                                }}
                            >
                                <MenuItem sx={menuItemHover}>
                                    <ArticleIcon sx={{ mr: 1, fontSize: 18 }} />
                                    Latest Posts
                                </MenuItem>

                                <Divider />

                                <MenuItem sx={menuItemHover}>
                                    <ArticleIcon sx={{ mr: 1, fontSize: 18 }} />
                                    Recent Posts
                                </MenuItem>

                                <Divider />

                                <MenuItem sx={menuItemHover}>
                                    <CategoryIcon sx={{ mr: 1, fontSize: 18 }} />
                                    Categories
                                </MenuItem>
                            </Menu>
                        </Box>

                        <Button
                            component={NavLink}
                            to="/contact"
                            sx={{
                                fontWeight: 500,
                                color: "text.primary",
                                "&.active": {
                                    color: "primary.main",
                                },
                                "&:hover": {
                                    color: "primary.main",
                                    backgroundColor: "transparent",
                                },
                            }}
                        >
                            Contact
                        </Button>
                    </Box>

                    {/* =================== DESKTOP CTA =================== */}
                    <Box sx={{ display: { xs: "none", md: "block" } }}>
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{
                                borderRadius: 20, px: 3, color: "#fff",
                                fontWeight: 500,
                                "&:hover": {
                                    color: "#fff",
                                },
                            }}
                        >
                            Get in Touch
                        </Button>
                    </Box>

                    {/* =================== MOBILE ICON =================== */}
                    <IconButton
                        sx={{ display: { xs: "flex", md: "none" }, ml: "auto" }}
                        onClick={() => setOpen(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* =================== MOBILE DRAWER =================== */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: 240, display: "flex",
                        flexDirection: "column",
                    }
                }}
            >
                <Box sx={{ p: 3, textAlign: "center" }}>
                    <Typography variant="h6" color="primary" fontWeight={700}>
                        Indiconomics
                    </Typography>
                </Box>

                <Divider />

                <List>
                    <ListItem disablePadding>
                        <ListItemButton component={NavLink} to="/" sx={drawerItemStyle}>
                            <IconBox><HomeIcon /></IconBox>
                            <ListItemText primary="Home" primaryTypographyProps={drawerText} />
                        </ListItemButton>
                    </ListItem>

                    <Divider />

                    <ListItem disablePadding>
                        <ListItemButton component={NavLink} to="/about" sx={drawerItemStyle}>
                            <IconBox><InfoIcon /></IconBox>
                            <ListItemText primary="About" primaryTypographyProps={drawerText} />
                        </ListItemButton>
                    </ListItem>

                    <Divider />

                    {/* MOBILE POSTS */}
                    <ListItem disablePadding>
                        <ListItemButton
                            onClick={() => setPostsOpen(!postsOpen)}
                            sx={drawerItemStyle}
                        >
                            <IconBox><ArticleIcon /></IconBox>
                            <ListItemText primary="Posts" primaryTypographyProps={drawerText} />
                            {postsOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        </ListItemButton>
                    </ListItem>

                    <Collapse in={postsOpen}>
                        <List disablePadding sx={{ pl: 6 }}>
                            <ListItemButton sx={{ py: 1 }}>
                                <ArticleIcon sx={{ mr: 1, fontSize: 18 }} />
                                <ListItemText primary="Latest Posts" />
                            </ListItemButton>
                            <Divider />
                            <ListItemButton sx={{ py: 1 }}>
                                <ArticleIcon sx={{ mr: 1, fontSize: 18 }} />
                                <ListItemText primary="Recent Posts" />
                            </ListItemButton>
                            <Divider />
                            <ListItemButton sx={{ py: 1 }}>
                                <CategoryIcon sx={{ mr: 1, fontSize: 18 }} />
                                <ListItemText primary="Categories" />
                            </ListItemButton>
                        </List>
                    </Collapse>

                    <Divider />

                    <ListItem disablePadding>
                        <ListItemButton component={NavLink} to="/contact" sx={drawerItemStyle}>
                            <IconBox><ContactMailIcon /></IconBox>
                            <ListItemText primary="Contact" primaryTypographyProps={drawerText} />
                        </ListItemButton>
                    </ListItem>
                </List>

                <Box sx={{ p: 2, mt: "auto" }}>
                    <Button
                        fullWidth
                        variant="contained"
                        color="primary"
                        sx={{
                            borderRadius: 20,
                            color: "#fff",
                            fontWeight: 500,
                            "&:hover": {
                                color: "#fff",
                            },
                        }}
                    >
                        Get in Touch
                    </Button>
                </Box>
            </Drawer>
        </>
    )
}
