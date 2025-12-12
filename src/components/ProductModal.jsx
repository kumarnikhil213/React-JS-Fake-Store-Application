import  { useEffect, useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography,
  TextField, Box, Stack, Rating, CircularProgress
} from "@mui/material";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { fetchProductById, updateProduct, deleteProduct } from "../api/productsApi";
import ConfirmDialog from "./ConfirmDialog";

export default function ProductModal({ open, onClose, productId, productData }) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: "", price: 0, description: "", category: "" });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loadingSingle, setLoadingSingle] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (productData) {
      setForm(productData);
    } else if (productId) {
      setLoadingSingle(true);
      fetchProductById(productId)
        .then((p) => {
          setForm(p);
          setLoadingSingle(false);
        })
        .catch((e) => {
          setErr(e.message || "Failed to load");
          setLoadingSingle(false);
        });
    }
  }, [productId, productData]);

  // Edit Mutation
  const editMutation = useMutation({
    mutationFn: async ({ id, body }) => updateProduct(id, body),

    onMutate: async ({ id, body }) => {
      await queryClient.cancelQueries({ queryKey: ["products"] });

      const previous = queryClient.getQueryData(["products"]);

      queryClient.setQueryData(["products"], (old) =>
        old ? old.map((p) => (p.id === id ? { ...p, ...body } : p)) : old
      );

      queryClient.setQueryData(["product", id], (old) =>
        old ? { ...old, ...body } : old
      );

      return { previous };
    },

    onError: (err, _, context) => {
      if (context?.previous) queryClient.setQueryData(["products"], context.previous);
    },

    onSettled: (_, __, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", variables.id] });
    }
  });

  //  FINAL DELETE MUTATION (UI delete only)
  const deleteMutation = useMutation({
    mutationFn: async (id) => deleteProduct(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["products"] });

      const previous = queryClient.getQueryData(["products"]);

      // JUST REMOVE FROM UI
      queryClient.setQueryData(["products"], (old) =>
        old ? old.filter((p) => p.id !== id) : old
      );

      return { previous };
    },

    onError: (err, id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["products"], context.previous);
      }
    },

    // PAGE REFRESH FROM OLD DATA
    onSettled: () => {
      onClose();
    }
  });

  const handleSave = () => {
    editMutation.mutate({
      id: productId,
      body: {
        title: form.title,
        price: Number(form.price),
        description: form.description,
        category: form.category,
      }
    });

    setEditing(false);
  };

  const handleDeleteConfirmed = () => {
    deleteMutation.mutate(productId);
  };

  if (!productId) return null;

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
        <DialogTitle>Product Details</DialogTitle>

        <DialogContent dividers>
          {loadingSingle ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : err ? (
            <Typography color="error">{err}</Typography>
          ) : (
            <Stack spacing={2}>
              <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", md: "row" } }}>
                <Box sx={{ flex: "0 0 320px", display: "flex", justifyContent: "center", bgcolor: "#fff", p: 2 }}>
                  <img src={productData?.image} alt={productData?.title} style={{ maxHeight: 260, objectFit: "contain" }} />
                </Box>

                <Box sx={{ flex: 1 }}>
                  {!editing ? (
                    <>
                      <Typography variant="h6">{form.title}</Typography>
                      <Typography variant="subtitle2" color="text.secondary">{form.category}</Typography>
                      <Typography variant="h5" sx={{ mt: 1 }}>${form.price}</Typography>
                      <Typography sx={{ mt: 2 }}>{form.description}</Typography>

                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">Rating</Typography>
                        <Rating value={productData?.rating?.rate || 0} precision={0.1} readOnly />
                        <Typography variant="caption"> ({productData?.rating?.count} reviews)</Typography>
                      </Box>
                    </>
                  ) : (
                    <>
                      <TextField fullWidth label="Title" value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })} />

                      <TextField fullWidth type="number" label="Price" sx={{ mt: 1 }}
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })} />

                      <TextField fullWidth label="Category" sx={{ mt: 1 }}
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })} />

                      <TextField fullWidth multiline minRows={3} label="Description" sx={{ mt: 1 }}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })} />
                    </>
                  )}
                </Box>
              </Box>
            </Stack>
          )}
        </DialogContent>

        <DialogActions>
          {editing ? (
            <>
              <Button onClick={() => setEditing(false)}>Cancel</Button>
              <Button variant="contained" onClick={handleSave}>Save</Button>
            </>
          ) : (
            <>
              <Button onClick={() => setEditing(true)}>Edit</Button>
              <Button color="error" onClick={() => setConfirmOpen(true)}>Delete</Button>
              <Button onClick={onClose}>Close</Button>
            </>
          )}
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={confirmOpen}
        title="Confirm Delete"
        content="Are you sure you want to delete this product?"
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteConfirmed}
      />
    </>
  );
}
