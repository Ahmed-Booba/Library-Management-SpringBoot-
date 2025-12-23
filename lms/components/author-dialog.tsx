"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AuthorForm } from "./author-form"

type AuthorDialogProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function AuthorDialog({ open, onOpenChange }: AuthorDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Author</DialogTitle>
                    <DialogDescription>
                        Add a new author to the library database.
                    </DialogDescription>
                </DialogHeader>
                <AuthorForm onClose={() => onOpenChange(false)} />
            </DialogContent>
        </Dialog>
    )
}
