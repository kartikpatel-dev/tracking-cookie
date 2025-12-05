// resources/js/Components/TrackingCodes/DeleteTrackingCodeDialog.tsx
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/Components/ui/alert-dialog';
import { router } from '@inertiajs/react';
import { TrackingCode } from '@/types';
import { route } from 'ziggy-js';
import { T } from '@tolgee/react';

interface DeleteTrackingCodeDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    trackingCode: TrackingCode | null;
}

export default function DeleteTrackingCodeDialog({
    open,
    onOpenChange,
    trackingCode,
}: DeleteTrackingCodeDialogProps) {
    const handleDelete = () => {
        if (trackingCode) {
            router.delete(route('tracking-codes.destroy', trackingCode.id), {
                onSuccess: () => {
                    onOpenChange(false);
                },
            });
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        <T keyName="delete_confirmation_title" />
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        <T keyName="delete_confirmation_message" />
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>
                        <T keyName="delete_confirmation_cancel" />
                    </AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-red-600 hover:bg-red-700"
                    >
                        <T keyName="delete_confirmation_confirm" />
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}