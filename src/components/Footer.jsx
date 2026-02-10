import {
    Box,
    Container,
    Grid,
    Typography,
    Link,
    IconButton,
    Stack,
} from "@mui/material"
import { motion } from "framer-motion"

import TwitterIcon from "@mui/icons-material/Twitter"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import FacebookIcon from "@mui/icons-material/Facebook"
import EmailIcon from "@mui/icons-material/Email"

export default function Footer() {
    return (
        <Box
            component={motion.footer}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            sx={{
                background: "linear-gradient(135deg, #0f172a, #020617)",
                color: "#fff",
                pt: { xs: 6, md: 8 },
                pb: 4,
                mt: 10,
            }}
        >
            <Container>
                <Grid container spacing={4}>
                    {/* BRAND */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: "primary.main",
                            }}
                        >
                            Indiconomics
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                color: "rgba(255,255,255,0.75)",
                                maxWidth: 320,
                            }}
                        >
                            Decoding India’s economy through data-driven insights,
                            policy analysis, and market intelligence that matters.
                        </Typography>
                    </Grid>

                    {/* QUICK LINKS */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography sx={{ fontWeight: 600, mb: 2 }}>
                            Quick Links
                        </Typography>

                        <Stack spacing={1}>
                            {["Home", "About", "Posts", "Contact"].map((item) => (
                                <Link
                                    key={item}
                                    href="#"
                                    underline="none"
                                    sx={{
                                        fontSize: "0.9rem",
                                        color: "rgba(255,255,255,0.7)",
                                        transition: "all 0.3s ease",
                                        "&:hover": {
                                            color: "primary.main",
                                            pl: 0.5,
                                        },
                                    }}
                                >
                                    {item}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    {/* SOCIAL */}
                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <Typography sx={{ fontWeight: 600, mb: 2 }}>
                            Connect With Us
                        </Typography>

                        <Stack direction="row" spacing={1}>
                            {[TwitterIcon, LinkedInIcon, FacebookIcon, EmailIcon].map(
                                (Icon, index) => (
                                    <IconButton
                                        key={index}
                                        component={motion.button}
                                        whileHover={{ scale: 1.15 }}
                                        whileTap={{ scale: 0.95 }}
                                        sx={socialIconStyle}
                                    >
                                        <Icon />
                                    </IconButton>
                                )
                            )}
                        </Stack>
                    </Grid>
                </Grid>

                {/* DIVIDER */}
                <Box
                    sx={{
                        height: 1,
                        backgroundColor: "rgba(255,255,255,0.12)",
                        my: 4,
                    }}
                />

                {/* COPYRIGHT + DESIGN CREDIT */}
                <Stack
                    spacing={1}
                    alignItems="center"
                    textAlign="center"
                >
                    <Typography
                        sx={{
                            fontSize: "0.85rem",
                            color: "rgba(255,255,255,0.65)",
                        }}
                    >
                        © {new Date().getFullYear()} Indiconomics. All rights reserved.
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: "0.75rem",
                            color: "rgba(255,255,255,0.5)",
                        }}
                    >
                        Designed by{" "}
                        <Box
                            component="span"
                            sx={{
                                color: "primary.main",
                                fontWeight: 600,
                            }}
                        >
                            Gravity One (G1)
                        </Box>
                    </Typography>
                </Stack>
            </Container>
        </Box>
    )
}

/* ================= STYLES ================= */

const socialIconStyle = {
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "50%",
    transition: "all 0.3s ease",
    "&:hover": {
        backgroundColor: "#80A1BA",
        color: "#020617",
    },
}
