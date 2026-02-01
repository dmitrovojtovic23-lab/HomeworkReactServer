import { useState, useEffect } from "react";
import AuthorsCard from "./AuthorsCard";
import { Box, Grid, CircularProgress, IconButton } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { Link } from "react-router";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

const AuthorsListPage = () => {
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuth, user } = useAuth();

    const deleteAuthor = async (id) => {
        const authorsUrl = import.meta.env.VITE_AUTHORS_URL;
        try {
            await axios.delete(`${authorsUrl}/${id}`);
            await fetchAuthors();
        } catch (error) {
            console.log("Помилка при видаленні автора:", error);
        }
    };

    async function fetchAuthors() {
        const authorsUrl = import.meta.env.VITE_AUTHORS_URL;
        const pageCount = 20;
        const page = 1;
        const url = `${authorsUrl}?page_size=${pageCount}&page=${page}`;

        try {
            const response = await axios.get(url);
            const { data, status } = response;
            if (status === 200) {
                const authorsData = Array.isArray(data) ? data : data.data?.items || [];
                setAuthors(authorsData);
                setLoading(false);
            } else {
                console.log("Не вдалося завантажити авторів");
                setLoading(false);
            }
        } catch (error) {
            console.log("Помилка при завантаженні авторів:", error);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchAuthors();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress enableTrackSlot size="3rem" sx={{ mt: 4 }} />
            </Box>
        );
    }

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <Grid container spacing={2} mx="100px" my="50px">
                {authors.map((a) => (
                    <Grid item size={4} key={a.id}>
                        <AuthorsCard author={a} deleteCallback={deleteAuthor} />
                    </Grid>
                ))}
                {isAuth && user.role === "admin" && (
                    <Grid size={authors.length % 3 === 0 ? 12 : 4}>
                        <Box
                            width="100%"
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            height="100%"
                        >
                            <Link to="create">
                                <IconButton color="secondary">
                                    <AddCircleIcon sx={{ fontSize: "3em" }} />
                                </IconButton>
                            </Link>
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

export default AuthorsListPage;