
import CompanionComponent from "@/components/companioncomponent";
import { getCompanion } from "@/lib/action/companion.actions";
import { getSubjectColor } from "@/lib/utils";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/dist/client/components/navigation";


interface CompanionSessionPageProps {
    params: Promise<{
        id: string;
    }>
}


const CompanionSession = async ({params}: CompanionSessionPageProps) => {
    const { id } = await params;
    const user = await currentUser();
    if (!user) redirect('/sign-in');

    const companion = await getCompanion(id);
    if (!companion) redirect('/companions');

    const { name, subject, topic, duration } = companion;

  return (
    <main>
      <article className="flex rounded-border justify-between p-6 max-md:flex-col">
        <div className="flex item-center gap-2 min-w-0">
            <div className="size-[72px] flex items-center 
            justify-center rounded-lg max-md:hidden" style={{backgroundColor: 
            getSubjectColor(subject)}}>
                <img src={`/icons/${subject}.svg`} alt={subject} className="w-auto h-auto" width={35} height={35} />
            </div>

            <div className="flex flex-col gap-2 min-w-0">
                <div className="flex items-center gap-2">
                    <p className="font-bold text-2xl min-w-0 wrap-anywhere">
                        {name}
                    </p> 
                        <div className="subject-badge max-sm:hidden">
                            {subject}
                        </div>
                </div>
                    <p className="text-lg wrap-anywhere">
                        {topic}
                    </p>
            </div>
        </div>
            <div className="items-start text-2xl max-sm-hidden shrink-0">
                {duration} minutes
            </div>
      </article>
      <CompanionComponent 
              {...companion}
              companionId={id}
              userName={user.firstName!}
              userImage={user.imageUrl!}
              />
    </main>
  )
}

export default CompanionSession
