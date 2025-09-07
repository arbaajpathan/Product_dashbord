import React, { useEffect, useState } from 'react'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter } from './ui/Dialog'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { useAddProduct, useUpdateProduct, useDeleteProduct } from '../lib/queries'

// Add Product Dialog
export function AddProductDialog({ open, onOpenChange }) {
  // Local state for form fields
  const [form, setForm] = useState({ title: '', price: '', category: '', stock: '' })
  const addMutation = useAddProduct({ delay: 800 })

  // Handles form submission for adding a product
  const handleAdd = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    }
    try {
      await addMutation.mutateAsync(payload)
      setForm({ title: '', price: '', category: '', stock: '' })
      onOpenChange(false)
    } catch (err) {
      // TODO: Replace alert with custom error UI
      alert(err?.message || 'Could not add product. Please try again.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Add Product</DialogTitle>
      </DialogHeader>
      <DialogContent>
        {/* Product form */}
        <form id="addForm" onSubmit={handleAdd} className="space-y-3">
          <Input
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
          />
          <Input
            placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            required
          />
          <Input
            placeholder="Stock"
            type="number"
            value={form.stock}
            onChange={e => setForm({ ...form, stock: e.target.value })}
            required
          />
        </form>
      </DialogContent>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button form="addForm" type="submit" disabled={addMutation.isPending}>
          {addMutation.isPending ? 'Saving…' : 'Save'}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}

// Edit Product Dialog
export function EditProductDialog({ product, open, onOpenChange }) {
  const [form, setForm] = useState({ title: '', price: '', category: '', stock: '' })
  const updateMutation = useUpdateProduct({ delay: 800 })

  // Populate form when product changes
  useEffect(() => {
    if (product) {
      setForm({
        title: product.title || '',
        price: product.price || '',
        category: product.category || '',
        stock: product.stock || ''
      })
    }
  }, [product])

  // Handles form submission for editing a product
  const handleEdit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    }
    try {
      await updateMutation.mutateAsync({ id: product.id, data: payload })
      onOpenChange(false)
    } catch (err) {
      alert(err?.message || 'Could not update product. Please try again.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Edit Product</DialogTitle>
      </DialogHeader>
      <DialogContent>
        <form id="editForm" onSubmit={handleEdit} className="space-y-3">
          <Input
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            required
          />
          <Input
            placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            required
          />
          <Input
            placeholder="Stock"
            type="number"
            value={form.stock}
            onChange={e => setForm({ ...form, stock: e.target.value })}
            required
          />
        </form>
      </DialogContent>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button form="editForm" type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending ? 'Saving…' : 'Save'}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}

// Delete Product Dialog
export function DeleteProductDialog({ product, open, onOpenChange }) {
  const deleteMutation = useDeleteProduct({ delay: 800 })

  // Handles product deletion
  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(product.id)
      onOpenChange(false)
    } catch (err) {
      alert(err?.message || 'Could not delete product. Please try again.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Delete Product</DialogTitle>
      </DialogHeader>
      <DialogContent>
        {/* Confirm deletion */}
        {product?.title
          ? `Are you sure you want to delete "${product.title}"?`
          : 'Are you sure you want to delete this product?'}
      </DialogContent>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
        <Button variant="destructive" onClick={handleDelete} disabled={deleteMutation.isPending}>
          {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
