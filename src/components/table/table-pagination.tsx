import { Table } from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '../ui/button'
import { useNavigate, useSearch, useLocation } from '@tanstack/react-router'
import { useEffect } from 'react'

type TablePaginationProps<TData> = {
  table: Table<TData>
}

function TablePagination<TData>({ table }: TablePaginationProps<TData>) {
  const navigate = useNavigate()
  const location = useLocation()
  const search = useSearch({ strict: false }) as { page?: string }
  const currentPage = table.getState().pagination.pageIndex + 1
  const totalPages = table.getPageCount()

  useEffect(() => {
    const pageParam = search.page || '1'
    const page = parseInt(pageParam, 10)
    if (page > 0 && page <= totalPages) {
      table.setPageIndex(page - 1)
    }
  }, [search.page, table, totalPages])

  const handlePageChange = (page: number) => {
    table.setPageIndex(page - 1)
    navigate({
      to: location.pathname,
      search: { ...search, page: page.toString() } as any,
    })
  }

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 7

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)

      if (currentPage > 3) {
        pages.push('...')
      }

      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < totalPages - 2) {
        pages.push('...')
      }

      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, index) => {
            if (page === '...') {
              return (
                <span key={`ellipsis-${index}`} className="px-2 text-sm">
                  ...
                </span>
              )
            }

            return (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => handlePageChange(page as number)}
                className="min-w-10"
              >
                {page}
              </Button>
            )
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={!table.getCanNextPage()}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  )
}

export default TablePagination
