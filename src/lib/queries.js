import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProducts, addProduct, updateProduct, deleteProduct, getCategories } from './api'

export function useProducts({ limit, skip, q, category, delay } = {}) {
  return useQuery({
    queryKey: ['products', { limit, skip, q, category, delay }],
    queryFn: () => getProducts({ limit, skip, q, category, delay }),
    keepPreviousData: true,
  })
}

export function useCategories({ delay } = {}) {
  return useQuery({
    queryKey: ['categories', { delay }],
    queryFn: () => getCategories({ delay }),
    staleTime: 5 * 60 * 1000,
  })
}

export function useAddProduct({ delay } = {}) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => addProduct(data, { delay }),
    onSuccess: (created) => {
      // Optimistically merge into any cached product lists so UI reflects immediately
      qc.setQueriesData({ queryKey: ['products'] }, (prev) => {
        if (!prev || !Array.isArray(prev.products)) return prev
        const nextProducts = [created, ...prev.products]
        const nextTotal = typeof prev.total === 'number' ? prev.total + 1 : prev.total
        return { ...prev, products: nextProducts, total: nextTotal }
      })
    },
  })
}

export function useUpdateProduct({ delay } = {}) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateProduct(id, data, { delay }),
    onSuccess: (updated, { id }) => {
      // Update any cached lists with the updated product
      qc.setQueriesData({ queryKey: ['products'] }, (prev) => {
        if (!prev || !Array.isArray(prev.products)) return prev
        const nextProducts = prev.products.map((p) => (p.id === id ? { ...p, ...updated } : p))
        return { ...prev, products: nextProducts }
      })
    },
  })
}

export function useDeleteProduct({ delay } = {}) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteProduct(id, { delay }),
    onSuccess: (_res, id) => {
      // Remove from any cached lists
      qc.setQueriesData({ queryKey: ['products'] }, (prev) => {
        if (!prev || !Array.isArray(prev.products)) return prev
        const nextProducts = prev.products.filter((p) => p.id !== id)
        const nextTotal = typeof prev.total === 'number' ? Math.max(0, prev.total - 1) : prev.total
        return { ...prev, products: nextProducts, total: nextTotal }
      })
    },
  })
}
