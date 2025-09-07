import React, { useMemo, useState } from 'react'
import { useProducts, useCategories } from '../lib/queries'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { Table, Thead, Tbody, Tr, Th, Td } from './ui/Table'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Skeleton } from './ui/Skeleton'
const PAGE_SIZE = 10

export default function ProductsTable({ delay = 800 }) {
  const [page, setPage] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const skip = page * PAGE_SIZE
  const { data, isLoading, isError, error, isFetching } = useProducts({
    limit: PAGE_SIZE,
    skip,
    q: searchTerm,
    category: selectedCategory || undefined,
    delay
  })
  const { data: categoriesData } = useCategories({ delay })
  const totalProducts = data?.total ?? 0
  const canGoPrev = page > 0
  const canGoNext = skip + PAGE_SIZE < totalProducts
  const categoryOptions = useMemo(() => {
    const items = Array.isArray(categoriesData) ? categoriesData : []
    return [
      { value: '', label: 'All categories' },
      ...items.map((item) => {
        if (typeof item === 'string') return { value: item, label: item }
        if (item && typeof item === 'object') {
          return {
            value: item.slug ?? String(item),
            label: item.name ?? String(item)
          }
        }
        const fallback = String(item ?? '')
        return { value: fallback, label: fallback }
      })
    ]
  }, [categoriesData])

  function getProductRange() {
    if (!totalProducts) return ''
    const start = Math.min(skip + 1, totalProducts)
    const end = Math.min(skip + PAGE_SIZE, totalProducts)
    return `Showing ${start}-${end} of ${totalProducts}`
  }

  function handleAction(type, product) {
    window.dispatchEvent(new CustomEvent(`${type}-product`, { detail: product }))
  }

  return (
    <Card className="bg-gray-900 text-gray-100 dark:bg-gray-900 dark:text-gray-100">
      <CardHeader>
        <CardTitle className="text-xl">Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
          <div className="flex gap-2 items-center w-full sm:w-auto">
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setPage(0)
                setSearchTerm(e.target.value)
              }}
              className="w-full sm:w-64"
            />
            <select
              className="h-9 rounded-md border border-gray-700 bg-gray-900 px-3 text-sm text-gray-100"
              value={selectedCategory}
              onChange={(e) => {
                setPage(0)
                setSelectedCategory(e.target.value)
              }}
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value || 'all'} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-400">
            {isFetching ? 'Refreshing…' : totalProducts ? `Total: ${totalProducts} • Page ${page + 1}` : ''}
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : isError ? (
          <div className="text-red-600">
            {error?.message || 'Failed to load products. Please try again.'}
          </div>
        ) : (data?.products?.length ? (
          <div className="overflow-x-auto">
            <Table>
              <Thead>
                <Tr>
                  <Th className="w-1/2">Title</Th>
                  <Th className="w-24">Price</Th>
                  <Th className="w-40">Category</Th>
                  <Th className="w-24">Stock</Th>
                  <Th className="text-right">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {data.products.map((product) => (
                  <Tr key={product.id}>
                    <Td>{product.title}</Td>
                    <Td>${product.price}</Td>
                    <Td>{product.category}</Td>
                    <Td>{product.stock}</Td>
                    <Td className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleAction('edit', product)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => handleAction('delete', product)}
                        >
                          Delete
                        </Button>
                      </div>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </div>
        ) : (
          <div className="text-gray-500">No products found. Try adjusting your search or filters.</div>
        ))}

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-500">{getProductRange()}</div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={!canGoPrev}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={!canGoNext}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
