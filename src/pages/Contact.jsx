import { Container, Typography } from "@mui/material"
import { motion } from "framer-motion"

export default function Home() {
    return (
        <Container sx={{ mt: 8 }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Typography variant="h2" gutterBottom>
                    Contact
                </Typography>
                <Typography variant="body1">
                    Welcome to Indiconomics website
                </Typography>
            </motion.div>
        </Container>
    )
}
