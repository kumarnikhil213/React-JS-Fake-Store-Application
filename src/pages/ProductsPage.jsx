import  { useMemo, useState } from "react";
import {
  Grid,
  TextField,
  Select,
  MenuItem,
  Box,
  InputLabel,
  FormControl,
  CircularProgress,
  Pagination,
  Stack
} from "@mui/material";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProducts, fetchProductById } from "../api/productsApi";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import SearchIcon from "@mui/icons-material/Search";

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const qc = useQueryClient();

  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let list = products;

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (s) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.description.toLowerCase().includes(s)
      );
    }

    return list;
  }, [products, search, category]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleOpenProduct = async (id) => {
    qc.prefetchQuery({
      queryKey: ["product", id],
      queryFn: () => fetchProductById(id),
    });

    setSelectedId(id);
    setModalOpen(true);
  };

  return (
    <Layout>
      <Stack spacing={2}>

        {/*  CENTER-ALIGNED FILTER BAR  */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "center",     
            width: "100%",
            mt: 2
          }}
        >
          <TextField
            placeholder="Search title or description..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            InputProps={{ endAdornment: <SearchIcon /> }}
            sx={{
              width: "100%",
              maxWidth: 450,              
            }}
          />

          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Category</InputLabel>
            <Select
              label="Category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Loading */}
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : isError ? (
          <Box sx={{ color: "error.main" }}>Error: {error.message}</Box>
        ) : (
          <>
            {/* Product Grid */}
            <Grid container spacing={2}
            width = "100%"
            justifyContent="center"    
            >
              {paginated.map((p) => (
                <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
                  <ProductCard product={p} onClick={handleOpenProduct} />
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
              <Pagination
                count={pageCount || 1}
                page={page}
                onChange={(e, val) => setPage(val)}
              />
            </Box>
          </>
        )}
      </Stack>

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        productId={selectedId}
        productData={products.find((p) => p.id === selectedId)}
      />
    </Layout>
  );
}
