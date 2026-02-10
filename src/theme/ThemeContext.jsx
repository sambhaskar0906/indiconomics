import { createTheme, ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"

const theme = createTheme({
    palette: {
        primary: {
            main: "#1E3A8A",   // Deep Indigo / Navy
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#0F766E",   // Dark Teal
            contrastText: "#ffffff",
        },
        success: {
            main: "#15803D",   // Rich Green
        },
        background: {
            default: "#ffffff", // body
            paper: "#ffffff",   // cards
        },
        text: {
            primary: "#111827",   // almost black (not harsh)
            secondary: "#4B5563", // muted gray
        },
    },

    typography: {
        fontFamily: `"Poppins", "Roboto", "Helvetica", "Arial", sans-serif`,

        h1: {
            fontSize: "3rem",
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#1f2933",
        },
        h2: {
            fontSize: "2.5rem",
            fontWeight: 600,
            lineHeight: 1.25,
        },
        h3: {
            fontSize: "2rem",
            fontWeight: 600,
        },
        h4: {
            fontSize: "1.75rem",
            fontWeight: 500,
        },
        h5: {
            fontSize: "1.4rem",
            fontWeight: 500,
        },
        h6: {
            fontSize: "1.2rem",
            fontWeight: 500,
        },

        body1: {
            fontSize: "1rem",
            lineHeight: 1.7,
            color: "#374151",
        },
        body2: {
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: "#4b5563",
        },

        subtitle1: {
            fontSize: "1rem",
            fontWeight: 500,
            color: "#374151",
        },
        subtitle2: {
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "#6b7280",
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
        },

        caption: {
            fontSize: "0.75rem",
            color: "#6b7280",
        },

        overline: {
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
        },
    },

    shape: {
        borderRadius: 12,
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: "10px 20px",
                    fontWeight: 600,
                },
                containedPrimary: {
                    backgroundColor: "#1E3A8A",
                    "&:hover": {
                        backgroundColor: "#172554",
                    },
                },
                containedSecondary: {
                    backgroundColor: "#0F766E",
                    "&:hover": {
                        backgroundColor: "#115E59",
                    },
                },
            },
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                },
            },
        },
    },
})

export default function ThemeContextProvider({ children }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}
