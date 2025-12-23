"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { BookForm } from "./book-form"
import type { Book } from "@/lib/store"

type BookDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  book?: Book
}

export function BookDialog({ open, onOpenChange, book }: BookDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{book ? "Edit Book" : "Add New Book"}</DialogTitle>
          <DialogDescription>
            {book ? "Update the book details below" : "Fill in the details to add a new book to the library"}
          </DialogDescription>
        </DialogHeader>
        <BookForm book={book} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}
