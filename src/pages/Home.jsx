import { Box, Container, Typography, Button } from "@mui/material"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const slides = [
    {
        image:
            "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1600&q=80",
        title: "Decoding India’s Economy",
        highlight: "Data, Depth & Direction",
        text:
            "Sharp, unbiased insights on India’s economy — markets, policy, growth trends, and data-driven analysis that matters.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
        title: "Understanding Markets",
        highlight: "Beyond the Headlines",
        text:
            "Deep dives into stock markets, global trends, inflation, and financial indicators shaping India’s future.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80", // ✅ NEW IMAGE
        title: "Policy & Governance",
        highlight: "Explained Simply",
        text:
            "Breaking down government policies, budgets, reforms, and their real impact on citizens and businesses.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80",
        title: "Data-Driven Stories",
        highlight: "That Actually Matter",
        text:
            "Numbers, charts, and insights turned into clear stories to help you understand the economy better.",
    },
]

export default function Home() {
    const [index, setIndex] = useState(0)

    // ✅ AUTO SLIDE
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    // ✅ PRELOAD IMAGES
    useEffect(() => {
        slides.forEach((slide) => {
            const img = new Image()
            img.src = slide.image
        })
    }, [])

    return (
        <Box
            sx={{
                minHeight: { xs: "85vh", sm: "80vh", md: "85vh" },
                position: "relative",
                overflow: "hidden",
                color: "#fff",
            }}
        >
            <AnimatePresence mode="wait">
                <Box
                    key={index}
                    component={motion.div}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: `url(${slides[index].image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundColor: "#0f172a",
                    }}
                />
            </AnimatePresence>

            {/* OVERLAY */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "linear-gradient(90deg, rgba(0,0,0,0.8), rgba(0,0,0,0.45))",
                    zIndex: 1,
                }}
            />

            {/* CONTENT */}
            <Container
                component={motion.div}
                key={`content-${index}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                sx={{
                    position: "relative",
                    zIndex: 2,
                    minHeight: { xs: "85vh", sm: "80vh", md: "85vh" },
                    display: "flex",
                    alignItems: "center",
                    textAlign: { xs: "center", md: "left" },
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontWeight: 800,
                            lineHeight: 1.15,
                            fontSize: {
                                xs: "2.1rem",
                                sm: "2.7rem",
                                md: "3.2rem",
                            },
                            mb: 2,
                            color: '#ffffff'
                        }}
                    >
                        {slides[index].title} <br />
                        <Box component="span" sx={{ color: "#80a1ba" }}>
                            {slides[index].highlight}
                        </Box>
                    </Typography>

                    <Typography
                        sx={{
                            maxWidth: 650,
                            mx: { xs: "auto", md: 0 },
                            fontSize: {
                                xs: "1rem",
                                sm: "1.1rem",
                                md: "1.15rem",
                            },
                            color: "rgba(255,255,255,0.88)",
                            mb: 4,
                        }}
                    >
                        {slides[index].text}
                    </Typography>

                    <Button
                        variant="contained"
                        size="large"
                        sx={{
                            borderRadius: 30,
                            px: 4.5,
                            py: 1.4,
                            fontWeight: 600,
                            backgroundColor: "#80a1ba",
                            color: "#fff",
                            textTransform: "none",
                            "&:hover": {
                                backgroundColor: "#6b8fa8",
                            },
                        }}
                    >
                        Explore Insights
                    </Button>
                </Box>
            </Container>
            {/* SLIDER DOTS */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: { xs: 20, sm: 30 },
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    gap: 1.5,
                    zIndex: 3,
                }}
            >
                {slides.map((_, i) => (
                    <Box
                        key={i}
                        onClick={() => setIndex(i)}
                        sx={{
                            width: index === i ? 22 : 10,
                            height: 10,
                            borderRadius: 20,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            backgroundColor:
                                index === i
                                    ? "#80a1ba"
                                    : "rgba(255,255,255,0.5)",
                        }}
                    />
                ))}
            </Box>
        </Box>
    )
}
