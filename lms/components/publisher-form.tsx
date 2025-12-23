"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLibraryStore } from "@/lib/store"

type PublisherFormProps = {
    onClose: () => void
}

export function PublisherForm({ onClose }: PublisherFormProps) {
    const addPublisher = useLibraryStore((state) => state.addPublisher)

    const [formData, setFormData] = useState({
        name: "",
        address: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        addPublisher(formData)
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
                <Label htmlFor="address" className="text-foreground">
                    Address
                </Label>
                <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    className="bg-background"
                />
            </div>

            <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                    Add Publisher
                </Button>
                <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                    Cancel
                </Button>
            </div>
        </form>
    )
}
