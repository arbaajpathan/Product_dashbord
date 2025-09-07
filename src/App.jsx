import React, { useEffect, useState } from 'react'
import Layout from './components/Layout'
import ProductsTable from './components/ProductsTable'
import { Button } from './components/ui/Button'
import { AddProductDialog, EditProductDialog, DeleteProductDialog } from './components/ProductDialogs'

function App() {
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const onEdit = (e) => { setSelected(e.detail); setEditOpen(true) }
    const onDelete = (e) => { setSelected(e.detail); setDeleteOpen(true) }
    window.addEventListener('edit-product', onEdit)
    window.addEventListener('delete-product', onDelete)
    return () => {
      window.removeEventListener('edit-product', onEdit)
      window.removeEventListener('delete-product', onDelete)
    }
  }, [])

  return (
    <Layout
      title="Product Dashboard"
      actions={<Button onClick={() => setAddOpen(true)}>Add Product</Button>}
      sidebar={<div className="space-y-2 text-sm">
        <div>Products</div>
        <div className="text-gray-500 dark:text-gray-400">Navigation</div>
      </div>}
    >
      <ProductsTable />

      <AddProductDialog open={addOpen} onOpenChange={setAddOpen} />
      <EditProductDialog open={editOpen} onOpenChange={setEditOpen} product={selected} />
      <DeleteProductDialog open={deleteOpen} onOpenChange={setDeleteOpen} product={selected} />
    </Layout>
  )
}

export default App
