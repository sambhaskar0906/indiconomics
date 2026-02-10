import { Box, Toolbar, IconButton, Typography, Divider } from "@mui/material"
import { motion } from "framer-motion"

import FacebookIcon from "@mui/icons-material/Facebook"
import InstagramIcon from "@mui/icons-material/Instagram"
import TwitterIcon from "@mui/icons-material/Twitter"
import PhoneIcon from "@mui/icons-material/Phone"
import EmailIcon from "@mui/icons-material/Email"

export default function TopHeader() {
    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            sx={{
                backgroundColor: "primary.main",
                color: "#fff",
            }}
        >
            <Toolbar
                variant="dense"
                sx={{
                    minHeight: 34,
                    px: { xs: 1.5, md: 4 },
                    display: "flex",
                    alignItems: "center", // 🔥 center vertical
                }}
            >
                {/* LEFT – Social icons */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center", // 🔥 center icons
                        gap: 1,
                        flexShrink: 0,
                    }}
                >
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <FacebookIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <InstagramIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" sx={{ color: "#fff" }}>
                        <TwitterIcon fontSize="small" />
                    </IconButton>
                </Box>

                {/* RIGHT – Contact info */}
                <Box
                    sx={{
                        ml: "auto",
                        display: "flex",
                        alignItems: "center", // 🔥 center vertically
                        flexDirection: { xs: "column", sm: "column", md: "row" },
                        gap: { xs: 0.4, md: 1 },
                    }}
                >
                    {/* Phone */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <PhoneIcon fontSize="inherit" />
                        <Typography variant="caption" color="#fff">
                            +91 98765 43210
                        </Typography>
                    </Box>

                    {/* Divider */}
                    <Divider
                        orientation="vertical"
                        flexItem
                        sx={{
                            borderColor: "rgba(255,255,255,0.4)",
                            display: { xs: "none", md: "block" },
                        }}
                    />
                    <Divider
                        sx={{
                            borderColor: "rgba(255,255,255,0.4)",
                            width: "100%",
                            display: { xs: "block", md: "none" },
                        }}
                    />

                    {/* Email */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <EmailIcon fontSize="inherit" />
                        <Typography variant="caption" color="#fff">
                            info@indiconomics.com
                        </Typography>
                    </Box>
                </Box>
            </Toolbar>
        </Box>
    )
}
