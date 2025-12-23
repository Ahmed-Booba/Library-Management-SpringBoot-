"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Package, DollarSign } from "lucide-react"
import { useLibraryStore } from "@/lib/store"

export default function DashboardPage() {
  const books = useLibraryStore((state) => state.books)
  const authors = useLibraryStore((state) => state.authors)
  const fetchBooks = useLibraryStore((state) => state.fetchBooks)
  const fetchAuthors = useLibraryStore((state) => state.fetchAuthors)

  const { useEffect } = require("react")

  useEffect(() => {
    fetchBooks()
    fetchAuthors()
  }, [fetchBooks, fetchAuthors])

  const totalBooks = books.reduce((sum, book) => sum + book.quantity, 0)
  const totalValue = books.reduce((sum, book) => sum + book.price * book.quantity, 0)
  const categories = new Set(books.map((book) => book.category)).size

  const stats = [
    {
      title: "Total Books",
      value: totalBooks.toString(),
      icon: BookOpen,
      description: `${books.length} unique titles`,
    },
    {
      title: "Authors",
      value: authors.length.toString(),
      icon: Users,
      description: "Registered authors",
    },
    {
      title: "Categories",
      value: categories.toString(),
      icon: Package,
      description: "Book categories",
    },
    {
      title: "Total Value",
      value: `$${totalValue.toFixed(2)}`,
      icon: DollarSign,
      description: "Inventory value",
    },
  ]

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="border-b border-border bg-card">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold text-balance text-foreground">Dashboard</h1>
            <p className="mt-2 text-sm text-muted-foreground">Overview of your library management system</p>
          </div>
        </div>
        <div className="p-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Recent Books</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {books.slice(0, 4).map((book) => {
                    const author = authors.find((a) => a.id === book.authorId)
                    return (
                      <div key={book.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{book.title}</p>
                          <p className="text-sm text-muted-foreground">{author?.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">${book.price}</p>
                          <p className="text-sm text-muted-foreground">Qty: {book.quantity}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Categories Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.from(new Set(books.map((b) => b.category))).map((category) => {
                    const count = books.filter((b) => b.category === category).length
                    const percentage = Math.round((count / books.length) * 100)
                    return (
                      <div key={category}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">{category}</span>
                          <span className="text-sm text-muted-foreground">{percentage}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
