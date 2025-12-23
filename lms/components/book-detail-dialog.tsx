"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { type Book, useLibraryStore } from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import { BookOpen, DollarSign, Package } from "lucide-react"

type BookDetailDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  book: Book | null
}

export function BookDetailDialog({ open, onOpenChange, book }: BookDetailDialogProps) {
  const authors = useLibraryStore((state) => state.authors)

  if (!book) return null

  const author = authors.find((a) => a.id === book.authorId)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Book Details</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 md:grid-cols-5">
          <div className="md:col-span-2">
            <img
              src={book.coverImage || "/placeholder.svg?height=500&width=350&query=book cover"}
              alt={book.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="md:col-span-3 space-y-4">
            <div>
              <h2 className="text-3xl font-bold text-balance text-foreground">{book.title}</h2>
              <p className="text-lg text-muted-foreground mt-1">by {author?.name}</p>
            </div>

            <Badge variant="secondary" className="w-fit">
              {book.category}
            </Badge>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Price</p>
                  <p className="font-semibold text-foreground">${book.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">In Stock</p>
                  <p className="font-semibold text-foreground">{book.quantity}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">ISBN</p>
                  <p className="font-semibold text-foreground font-mono text-xs">{book.isbn}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="text-lg font-semibold mb-2 text-foreground">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {book.description || "No description available for this book."}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
