"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLibraryStore, type Book } from "@/lib/store"
import { ImageIcon } from "lucide-react"

type BookFormProps = {
  book?: Book
  onClose: () => void
}

const categories = ["Fiction", "Non-Fiction", "Science", "History", "Romance", "Mystery", "Biography"]

export function BookForm({ book, onClose }: BookFormProps) {
  const authors = useLibraryStore((state) => state.authors)
  const publishers = useLibraryStore((state) => state.publishers)
  const addBook = useLibraryStore((state) => state.addBook)
  // const updateBook = useLibraryStore((state) => state.updateBook) // Backend doesn't support full update effectively here yet, or logic differs. For now focus on Add.

  const [formData, setFormData] = useState({
    title: book?.title || "",
    authorId: book?.authorId || 0,
    publisherId: book?.publisherId || 0,
    isbn: book?.isbn || "",
    price: book?.price?.toString() || "",
    quantity: book?.quantity?.toString() || "",
    category: book?.category || "",
    coverImage: book?.coverImage || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const bookData = {
      title: formData.title,
      authorId: Number(formData.authorId),
      publisherId: Number(formData.publisherId),
      isbn: formData.isbn,
      price: Number.parseFloat(formData.price),
      quantity: Number.parseInt(formData.quantity),
      category: formData.category,
      coverImage: formData.coverImage,
    }

    if (book) {
      // updateBook(book.id, bookData) 
      console.log("Update not implemented in this refactor step")
    } else {
      addBook(bookData)
    }

    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title" className="text-foreground">
          Title
        </Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          className="bg-background"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="author" className="text-foreground">
          Author
        </Label>
        <Select value={formData.authorId.toString()} onValueChange={(value) => setFormData({ ...formData, authorId: parseInt(value) })}>
          <SelectTrigger className="bg-background">
            <SelectValue placeholder="Select an author" />
          </SelectTrigger>
          <SelectContent>
            {authors.map((author) => (
              <SelectItem key={author.id} value={author.id.toString()}>
                {author.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="publisher" className="text-foreground">
          Publisher
        </Label>
        <Select value={formData.publisherId.toString()} onValueChange={(value) => setFormData({ ...formData, publisherId: parseInt(value) })}>
          <SelectTrigger className="bg-background">
            <SelectValue placeholder="Select a publisher" />
          </SelectTrigger>
          <SelectContent>
            {publishers.map((publisher) => (
              <SelectItem key={publisher.id} value={publisher.id.toString()}>
                {publisher.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="coverImage" className="text-foreground">
          Cover Image URL
        </Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="coverImage"
              type="url"
              placeholder="https://example.com/book-cover.jpg"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              className="bg-background pl-9"
            />
          </div>
          {formData.coverImage && (
            <div className="w-12 h-16 rounded border border-border overflow-hidden bg-muted flex-shrink-0">
              <img
                src={formData.coverImage || "/placeholder.svg"}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/placeholder.svg?height=64&width=48"
                }}
              />
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground">Enter a URL to an image for the book cover</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="isbn" className="text-foreground">
          ISBN
        </Label>
        <Input
          id="isbn"
          value={formData.isbn}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
          required
          className="bg-background"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price" className="text-foreground">
            Price
          </Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            className="bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity" className="text-foreground">
            Quantity
          </Label>
          <Input
            id="quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            required
            className="bg-background"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category" className="text-foreground">
          Category
        </Label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger className="bg-background">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1">
          {book ? "Update Book" : "Add Book"}
        </Button>
        <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
          Cancel
        </Button>
      </div>
    </form>
  )
}
