import { Box, Container, Typography, Button } from "@mui/material"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const slides = [
    {
        image:
            "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1600&q=80",
        title: "Indiconomics",
        highlight: "Economics Beyond Headlines",
        text:
            "Most people misunderstand economics. It’s not about charts or jargon — it’s about power, incentives, and consequences.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
        title: "Policy That Shapes Reality",
        highlight: "Explained Without Noise",
        text:
            "We break down Indian and global policy decisions — what they change, who they benefit, and what they cost in the long run.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
        title: "Markets, Decoded",
        highlight: "Signal Over Speculation",
        text:
            "Markets aren’t emotional. They respond to incentives, liquidity, and expectations — not headlines.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80",
        title: "Long-Form Thinking",
        highlight: "No Hot Takes",
        text:
            "In-depth essays, data-backed arguments, and slow thinking in a fast, noisy world.",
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
        <>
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
            {/* ================= ABOUT WITH IMAGE ================= */}
            <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: "#ffffff" }}>
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                            gap: 6,
                            alignItems: "center",
                        }}
                    >
                        <Box>
                            <Typography
                                variant="h4"
                                sx={{ fontWeight: 700, mb: 3 }}
                            >
                                What is Indiconomics?
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: "1.05rem",
                                    lineHeight: 1.9,
                                    color: "text.secondary",
                                }}
                            >
                                Indiconomics is an independent platform focused on
                                economics, policy, and markets — without hype,
                                propaganda, or noise.
                                <br /><br />
                                Economics isn’t about charts. It’s about power,
                                incentives, and consequences. We focus on long-term
                                thinking and structural shifts shaping India’s future.
                            </Typography>
                        </Box>

                        <Box
                            component="img"
                            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
                            alt="Economics analysis"
                            sx={{
                                width: "100%",
                                borderRadius: 4,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                            }}
                        />
                    </Box>
                </Container>
            </Box>


            {/* ================= FEATURED ESSAY WITH IMAGE ================= */}
            <Box
                sx={{
                    py: { xs: 10, md: 14 },
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    color: "#fff",
                }}
            >
                {/* overlay */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(90deg, rgba(2,6,23,0.92), rgba(2,6,23,0.65))",
                    }}
                />

                <Container sx={{ position: "relative", zIndex: 1, maxWidth: "md" }}>
                    <Typography variant="overline" sx={{ color: "#80a1ba" }}>
                        Featured Essay
                    </Typography>

                    <Typography
                        variant="h3"
                        sx={{ fontWeight: 800, mt: 1, mb: 3 }}
                    >
                        The Real Cost of Bad Policy Is Invisible
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: "1.1rem",
                            lineHeight: 1.8,
                            color: "rgba(255,255,255,0.85)",
                            mb: 4,
                        }}
                    >
                        Inflation, misallocation, and lost productivity don’t trend
                        online — but they quietly shape nations. This essay examines
                        how poor incentives create long-term economic damage.
                    </Typography>

                    <Button
                        variant="contained"
                        sx={{
                            borderRadius: 30,
                            px: 4,
                            py: 1.3,
                            backgroundColor: "#80a1ba",
                            textTransform: "none",
                            fontWeight: 600,
                        }}
                    >
                        Read Full Essay
                    </Button>
                </Container>
            </Box>


            {/* ================= LATEST ANALYSIS WITH IMAGES ================= */}
            <Box sx={{ py: { xs: 8, md: 12 }, backgroundColor: "#ffffff" }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 6, textAlign: "center" }}
                    >
                        Latest Analysis
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "repeat(3, 1fr)",
                            },
                            gap: 4,
                        }}
                    >
                        {[
                            {
                                img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&q=80",
                                title: "Why India’s Growth Story Is Misread",
                                text:
                                    "GDP numbers hide deeper issues in jobs, productivity, and capital allocation.",
                            },
                            {
                                img: "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?auto=format&fit=crop&w=800&q=80",
                                title: "Markets Are Incentive Machines",
                                text:
                                    "Markets respond to liquidity and positioning — not headlines or opinions.",
                            },
                            {
                                img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&q=80",
                                title: "Policy Decisions That Shape Markets",
                                text:
                                    "Small regulatory changes often matter more than major announcements.",
                            },
                        ].map((post, i) => (
                            <Box
                                key={i}
                                sx={{
                                    borderRadius: 3,
                                    overflow: "hidden",
                                    border: "1px solid #e5e7eb",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={post.img}
                                    alt={post.title}
                                    sx={{ width: "100%", height: 200, objectFit: "cover" }}
                                />

                                <Box sx={{ p: 3 }}>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 600, mb: 1 }}
                                    >
                                        {post.title}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: "0.95rem",
                                            color: "text.secondary",
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        {post.text}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Container>
            </Box>


        </>
    )
}
