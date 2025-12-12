
import { Card, CardMedia, CardContent, Typography, CardActionArea, Grid } from "@mui/material";
import { formatCurrency } from "../utils/format";

export default function ProductCard({ product, onClick }) {
  return (
    <Card>
      <CardActionArea onClick={() => onClick(product.id)}>
        
            <CardMedia
            component="img"
            height="160"
            image={product.image}
            alt={product.title}
            style={{ objectFit: "contain", padding: 12, background: "#fff" }}
            />
            <CardContent>
            <Typography variant="subtitle1" noWrap title={product.title}>
                {product.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                {product.category}
            </Typography>
            <Typography variant="h6">{formatCurrency(product.price)}</Typography>
            </CardContent>
     
        
      </CardActionArea>
    </Card>
  );
}
