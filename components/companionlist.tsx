import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table" 
import { cn, getSubjectColor } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface CompanionComponentProps {
    title: string;
    companions: Companion[];
    classname?: string;
}


const CompanionList = ({ companions, classname }: CompanionComponentProps) => {
  return (
    <article className={cn('companionlist', classname)} >
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="text-lg w-2/3">Lessons</TableHead>
                <TableHead className="text-lg">Subject</TableHead>
                <TableHead className="text-lg text-right">Duration</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                
                {companions?.map(({ id, subject, name, topic, duration }) => (
                <TableRow key={id}>
                <TableCell className="whitespace-normal"> 
                    <Link href={`/companions/${id}`}>
                        <div className="flex items-center gap-2">
                            <div className="size-[72px] 
                                 flex items-center justify-center rounded-lg max-md:hidden" 
                                 style={{backgroundColor: getSubjectColor(subject)}}>
                                    {/* {subject} */}
                                    <Image 
                                    src={`/icons/${subject}.svg`} 
                                    alt={subject} 
                                    width={35} 
                                    height={35} 
                                    className="w-auto h-auto"
                                    />
                            </div>
                            <div className="flex flex-col gap-2 min-w-0">
                                    <p className="font-bold text-2xl line-clamp-2 wrap-anywhere">
                                        {name}
                                    </p> 
                                    <p className="text-lg line-clamp-2 wrap-anywhere">
                                            {topic}
                                    </p>
                                        
                            </div>
                            </div>
                    </Link>
            </TableCell>
                <TableCell >
                    <div className="subject-badge w-fit max-md:hidden">
                        {subject}
                    </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2 w-full justify-end">
                       <p className="text-2xl">    
                            {duration} {' '}
                            <span className="max-md">mins</span>
                       </p> 
                      <Image 
                      src="/icons/clock.svg" 
                      alt="minutes" 
                      width={14} 
                      height={14} 
                      className="md:hidden" />
                  </div>
                </TableCell>
            </TableRow>
            ))}
            </TableBody>
        </Table>
    </article>
  )
}

export default CompanionList
