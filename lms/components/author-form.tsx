"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLibraryStore } from "@/lib/store"

type AuthorFormProps = {
    onClose: () => void
}

export function AuthorForm({ onClose }: AuthorFormProps) {
    const addAuthor = useLibraryStore((state) => state.addAuthor)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        addAuthor(formData)
        onClose()
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                    Name
                </Label>
                <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                    Email
                </Label>
                <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background"
                />
            </div>

            <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                    Add Author
                </Button>
                <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                    Cancel
                </Button>
            </div>
        </form>
    )
}
