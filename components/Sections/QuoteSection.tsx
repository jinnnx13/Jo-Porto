import Quote from "@/components/ui/Quote";
import ContactLink from "@/components/ui/ContactLink";

export default function QuoteSection(){
    return (
        <section className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-12 py-20
         md:gap-16 lg:gap-20">
           <div className="flex flex-1 items-center">
                <Quote author="John Doe" position="end">
                The only way to do great work is to love what you do. If you haven&apos;t
                found it yet, keep looking. Don&apos;t settle. As with all matters of the
                heart, you&apos;ll know when you find it.
                </Quote>
            </div>

             <div className="mx-auto mt-4 max-w-2xl text-center">
                    <h5 className="text-2xl font-bold">Interested in working together?</h5>
                    <ContactLink>Let&apos;s get in touch!</ContactLink>
                </div>
        </section>
    )
}