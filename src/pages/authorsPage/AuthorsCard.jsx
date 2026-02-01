import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Link } from "react-router";


const AuthorsCard = ({ author, deleteCallback }) => {
    const deleteClickHandle = async () => {
        await deleteCallback(author.id);
    };

    return (
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
                sx={{ objectFit: 'cover' }}
                component="img"
                height="350"
        image={author.image}
        title={author.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {author.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {new Date(author.birthDate).toLocaleDateString()}
        </Typography>
      </CardContent>
      <CardActions>
        <IconButton
            component={Link}
            to={`/authors/update/${author.id}`}
            color="primary"
            aria-label="edit"
        >
            <EditIcon />
        </IconButton>
        <IconButton
            onClick={deleteClickHandle}
            color="error"
            aria-label="delete"
        >
            <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default AuthorsCard;
