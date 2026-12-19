import BookmarkButton from "@/components/bookmarkbutton";
import Image from "next/image";
import Link from "next/link";

interface CompanitonCardProps {
    id: string;
    name: string;
    topic: string;
    subject: string;
    duration: number;
    color: string; 
    bookmarked: boolean;
}

const CompanionCard = ({ id, name, topic, subject, duration, color, bookmarked }: CompanitonCardProps) => {
   return (
     <article className="companion-card" style={{ backgroundColor: color }}>
       <div className="flex justify-between items-center">
            <div className="subject-badge">{subject}</div>
            <BookmarkButton companionId={id} bookmarked={bookmarked} />
           
       </div>
       <h2 className="text-2xl font-bold line-clamp-2 wrap-anywhere">{name}</h2>
       <p className="text-sm line-clamp-3 wrap-anywhere">{topic}</p>
       <div className="flex items-center gap-2">
            <Image src="/icons/clock.svg" alt="duration" width={13.5} 
            height={13.5} />
            <p className="text-sm">{duration} minutes</p>
       </div>

       <Link href={`/companions/${id}`} className="w-full">
            <button className="btn-primary w-full justify -center">
                Launch Lessons
            </button>
       </Link>
     </article>
   )
 }
 
 export default CompanionCard
 