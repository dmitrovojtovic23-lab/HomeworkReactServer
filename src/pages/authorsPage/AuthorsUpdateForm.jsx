import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import MuiCard from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import { useNavigate, useParams } from "react-router";
import { useFormik } from "formik";
import { object, string } from "yup";
import { useEffect, useState } from "react";
import axios from "axios";
import { CircularProgress } from "@mui/material";

const Card = styled(MuiCard)(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    alignSelf: "center",
    width: "100%",
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    margin: "0px auto",
    [theme.breakpoints.up("sm")]: {
        maxWidth: "450px",
    },
    boxShadow:
        "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
    ...theme.applyStyles("dark", {
        boxShadow:
            "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
    }),
}));

const SignInContainer = styled(Stack)(({ theme }) => ({
    minHeight: "calc((1 - var(--template-frame-height, 0)) * 100dvh)",
    padding: theme.spacing(2),
    [theme.breakpoints.up("sm")]: {
        padding: theme.spacing(4),
    },
    "&::before": {
        content: '""',
        display: "block",
        position: "absolute",
        zIndex: -1,
        inset: 0,
        backgroundImage:
            "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
        backgroundRepeat: "no-repeat",
        ...theme.applyStyles("dark", {
            backgroundImage:
                "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
        }),
    },
}));

const AuthorsUpdateForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [author, setAuthor] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchAuthor() {
        const authorsUrl = import.meta.env.VITE_AUTHORS_URL;
        try {
            const response = await axios.get(`${authorsUrl}/${id}`);
            if (response.status === 200) {
                setAuthor(response.data);
                setLoading(false);
            }
        } catch (error) {
            console.log("Помилка при завантаженні автора:", error);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchAuthor();
    }, [id]);

    async function handleSubmit(updatedAuthor) {
        const authorsUrl = import.meta.env.VITE_AUTHORS_URL;
        try {
            const response = await axios.put(authorsUrl, { id: parseInt(id), ...updatedAuthor });
            if (response.status === 200) {
                navigate("/authors");
            }
        } catch (error) {
            console.log("Помилка при оновленні автора:", error);
        }
    }

    const getError = (prop) => {
        return formik.touched[prop] && formik.errors[prop] ? (
            <Typography sx={{ mx: 1, color: "red" }} variant="h7">
                {formik.errors[prop]}
            </Typography>
        ) : null;
    };

    const validationScheme = object({
        name: string()
            .required("Обов'язкове поле")
            .max(100, "Максимальна довжина 100 символів"),
        birthDate: string().required("Обов'язкове поле"),
        image: string().url("Невірний URL"),
    });
    const formik = useFormik({
        initialValues: {
            name: author?.name || "",
            birthDate: author?.birthDate ? new Date(author.birthDate).toISOString().split('T')[0] : "",
            image: author?.image || "",
        },
        enableReinitialize: true,
        onSubmit: handleSubmit,
        validationSchema: validationScheme,
    });

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress enableTrackSlot size="3rem" sx={{ mt: 4 }} />
            </Box>
        );
    }

    return (
        <Box>
            <SignInContainer direction="column" justifyContent="space-between">
                <Card variant="outlined">
                    <Typography
                        component="h1"
                        variant="h4"
                        sx={{
                            width: "100%",
                            fontSize: "clamp(2rem, 10vw, 2.15rem)",
                        }}
                    >
                        Редагування автора
                    </Typography>
                    <Box
                        component="form"
                        onSubmit={formik.handleSubmit}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100%",
                            height: "100%",
                            gap: 2,
                        }}
                    >
                        <FormControl>
                            <FormLabel htmlFor="name">Ім'я автора</FormLabel>
                            <TextField
                                name="name"
                                placeholder="Ім'я автора"
                                autoComplete="name"
                                autoFocus
                                fullWidth
                                variant="outlined"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </FormControl>
                        {getError("name")}
                        <FormControl>
                            <FormLabel htmlFor="birthDate">Дата народження</FormLabel>
                            <TextField
                                name="birthDate"
                                placeholder="Дата народження"
                                autoComplete="birthDate"
                                fullWidth
                                type="date"
                                variant="outlined"
                                value={formik.values.birthDate}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </FormControl>
                        {getError("birthDate")}
                        <FormControl>
                            <FormLabel htmlFor="image">Фото автора</FormLabel>
                            <TextField
                                name="image"
                                placeholder="Фото автора"
                                autoComplete="image"
                                fullWidth
                                variant="outlined"
                                value={formik.values.image}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </FormControl>
                        {getError("image")}
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="error"
                        >
                            Оновити
                        </Button>
                    </Box>
                </Card>
            </SignInContainer>
        </Box>
    );
};

export default AuthorsUpdateForm;