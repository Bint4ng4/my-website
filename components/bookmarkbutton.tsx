'use client'

import { setBookmark } from "@/lib/action/companion.actions";
import { useAuth } from "@clerk/nextjs";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";

const BookmarkButton = ({ companionId, bookmarked }: { companionId: string; bookmarked: boolean }) => {
    const { isLoaded, isSignedIn } = useAuth();
    const router = useRouter();
    const [isBookmarked, setOptimistic] = useOptimistic(bookmarked);
    const [isPending, startTransition] = useTransition();

    const toggle = () => {
        if (!isSignedIn) return router.push('/sign-in');

        startTransition(async () => {
            setOptimistic(!isBookmarked);
            try {
                await setBookmark(companionId, !isBookmarked);
            } catch (error) {
                console.error(error);
                alert('Could not save your bookmark. Please try again.');
            }
        });
    }

    return (
        <button
            type="button"
            className="companion-bookmark"
            onClick={toggle}
            disabled={!isLoaded || isPending}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
            <Image src={isBookmarked ? '/icons/bookmark-filled.svg' : '/icons/bookmark.svg'} alt="" width={12.5} height={15} />
        </button>
    )
}

export default BookmarkButton
