import { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from "@mui/material";

function ProductoForm({ open, onClose, onSave, initial = {} }) {
  const [nombre, setNombre] = useState(initial.nombre || "");
  const [precio, setPrecio] = useState(initial.precio ?? "");
  const [stock, setStock] = useState(initial.stock ?? "");
  const [saving, setSaving] = useState(false);

  // Solo resetear los campos cuando se abre el diálogo o cambian los valores iniciales
  useEffect(() => {
    if (open) {
      setNombre(initial?.nombre || "");
      setPrecio(initial?.precio ?? "");
      setStock(initial?.stock ?? "");
    }
  }, [open, initial?.id]);

  const validar = () => {
    if (!nombre.trim()) return "El nombre es obligatorio";
    if (precio === "" || isNaN(Number(precio))) return "Precio inválido";
    if (stock === "" || isNaN(Number(stock))) return "Stock inválido";
    return null;
  };

  const handleSubmit = async () => {
    const err = validar();
    if (err) return alert(err);
    setSaving(true);
    try {
      const producto = { nombre: nombre.trim(), precio: Number(precio), stock: Number(stock) };
      console.log("[UI] Guardando producto:", producto);
      await onSave(producto);
      console.log("[UI] Guardado OK");
    } catch (e) {
      console.error("[UI] Error al guardar:", e);
      alert("Error al guardar: " + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={() => !saving && onClose()}>
      <DialogTitle>Producto</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          margin="dense"
          variant="outlined"
        />
        <TextField
          fullWidth
          label="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          margin="dense"
          variant="outlined"
          type="number"
          inputProps={{ step: "0.01", min: 0 }}
        />
        <TextField
          fullWidth
          label="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          margin="dense"
          variant="outlined"
          type="number"
          inputProps={{ step: "1", min: 0 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose()} disabled={saving}>
          ← Atrás
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={saving}
        >
          {saving ? "Guardando..." : "Guardar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ProductoForm;