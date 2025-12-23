"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { PublisherForm } from "./publisher-form"

type PublisherDialogProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function PublisherDialog({ open, onOpenChange }: PublisherDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Publisher</DialogTitle>
                    <DialogDescription>
                        Add a new publisher to the library database.
                    </DialogDescription>
                </DialogHeader>
                <PublisherForm onClose={() => onOpenChange(false)} />
            </DialogContent>
        </Dialog>
    )
}
