import Image from "next/image";

export default function Home() {
  return (
    // <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    //   <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
    //     <Image
    //       className="dark:invert h-5 w-[100px]"
    //       src="/next.svg"
    //       alt="Next.js logo"
    //       width={100}
    //       height={20}
    //       priority
    //     />
    //     <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
    //       <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
    //         To get started, edit the{" "}
    //         <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
    //           page.tsx
    //         </code>{" "}
    //         file.
    //       </h1>
    //       <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
    //         Looking for a starting point or more instructions? Head over to{" "}
    //         <a
    //           href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //           className="font-medium text-zinc-950 dark:text-zinc-50"
    //         >
    //           Templates
    //         </a>{" "}
    //         or the{" "}
    //         <a
    //           href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //           className="font-medium text-zinc-950 dark:text-zinc-50"
    //         >
    //           Learning
    //         </a>{" "}
    //         center.
    //       </p>
    //     </div>
    //     <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
    //       <a
    //         className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
    //         href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         <Image
    //           className="dark:invert h-[14px] w-4"
    //           src="/vercel.svg"
    //           alt="Vercel logomark"
    //           width={16}
    //           height={14}
    //         />
    //         Deploy Now
    //       </a>
    //       <a
    //         className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
    //         href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         Documentation
    //       </a>
    //     </div>
    //   </main>
    // </div>
    <main className="mx-auto w-full px-8 md:px-16 lg:px-24">
      {/* Home / Hero Section */}
      <section id="home" className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-12 py-20 md:flex-row md:gap-16 lg:gap-24">
        <div className="flex-1 space-y-4 md:space-y-6">
           <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-slate-600">
              Jordan Xavier Rahmadhany
            </span>
            <h1 className="mt-2 text-4xl font=extrabold tracking-tight sm:text-6xl">
              Full-Stack Software Engineer
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
              I’m Jordan, a Full-Stack Software Engineer focused on building robust, cross-platform (Web, Mobile, Desktop) solutions for enterprise-grade systems. I specialize in delivering unified, high-performance experiences across all client platforms.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
                View Projects
              </a>
              <a href="#contacts" 
              className="rounded-2xl border border-slate-300 px-7 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white">
                Contact Me
              </a>  
            </div>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
        {/* <div className="absolute -bottom-16 -right-10 h-[400px] w-[400px] rounded-full bg-[#1E2A4A] md:h-[450px] md:w-[450px] lg:h-[520px] lg:w-[520px]" /> */}
          <div className="relative z-10 aspect-4/5 w-full max-w-[800px] overflow-hidden rounded-[40px] bg-slate-900 shadow-2xl md:max-w-[400px] lg:max-w-[600px]">
            <Image
              src="/images/sample1.webp"
              alt="This is hero image of the website"
              // width={800}
              // height={600}
              fill
              className="object-cover object-center"
              priority
              />
          </div>
        </div>
      </section>
      <section id="about" className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 py-20 md:flex-row md:gap-16 lg:gap-24">
        <div className="flex-1 space-y-4 md:space-y-6">
          <div className="relative z-10 aspect-4/5 w-full max-w-[800px] overflow-hidden rounded-[40px] bg-slate-900 shadow-2xl md:max-w-[400px] lg:max-w-[600px]">
            <Image 
              src="/images/sample1.webp"
              alt="This is about image of the website"
              // width={800}
              // height={600}
              fill
              className="object-cover object-center"
              priority
              />
          </div>
        </div>
        {/* Added flex-1 to pull container left, removed weird typos */}
        <div className="flex flex-1 flex-col items-start justify-start">
          <div className="inline-block">
            {/* Changed dark:text-slate-800 to dark:text-slate-100 so it's visible in dark mode */}
            <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-800">
              About Me
            </h2>
            
            {/* Double line container: changed w-15/w-16 to w-14 and reduced gap/margin */}
            <div className="mt-2 flex flex-col gap-1.5">
              <span className="h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
              <span className="ml-8 h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
            </div>
          </div>

          {/* Changed mt-10 to mt-6 for tighter balance */}
          <div className="mt-6">
            {/* Removed "flex items-center justify-startmt-4" typo and added period */}
            <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
              A brief introduction of my journey and background as a software engineer.
            </p>
          </div>
          <div className="flex flex-wra gap-4 pt-4">
          <a href="#projects" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
            Learn More
          </a>
          </div> 
        </div> 
      </section>
      <section id="projects" className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 py-20 md:flex-row md:gap-16 lg:gap-24">
             <div className="flex-1 space-y-4 md:space-y-6">
                <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-800">
                  Projects
                </h2>

                <div className="mt-2 flex flex-col gap-1.5">
                  <span className="h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
                  <span className="ml-8 h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
                </div>

                <div className="mt-6">
                  {/* Removed "flex items-center justify-startmt-4" typo and added period */}
                  <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                    A list of projects I’ve built and i am currently working on.
                  </p>
                </div>
                <div className="flex flex-wra gap-4 pt-4">
                  <a href="#projects" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
                    Details
                  </a>
                </div> 
             </div>      
             <div className="relative flex flex-1 items-center justify-center">
               {/* <div className="absolute -bottom-16 -right-10 h-[400px] w-[400px] rounded-full bg-[#1E2A4A] md:h-[450px] md:w-[450px] lg:h-[520px] lg:w-[520px]" /> */}
                <div className="relative z-10 aspect-4/5 w-full max-w-[800px] overflow-hidden rounded-[40px] bg-slate-900 shadow-2xl md:max-w-[400px] lg:max-w-[600px]">
                  <Image
                    src="/images/sample1.webp"
                    alt="This is hero image of the website"
                    // width={800}
                    // height={600}
                    fill
                    className="object-cover object-center"
                    priority
                    />
                </div>
              </div>  
      </section>
      <section id="contacts" className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 py-20 md:flex-row md:gap-16 lg:gap-24">
         <div className="flex-1 space-y-4 md:space-y-6">
                <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-800">
                  Get in Touch
                </h2>

                <div className="mt-2 flex flex-col gap-1.5">
                  <span className="h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
                  <span className="ml-8 h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-800" />
                </div>

                <div className="mt-6">
                  {/* Removed "flex items-center justify-startmt-4" typo and added period */}
                  <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                    Have a project in mind or just want to say hi? Feel free to reach out—I’d love to connect
                  </p>
                  <p className="mt-6 max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                    jordan234xr@gmail.com
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-4">
              {[
                { name: "GitHub", href: "https://github.com", icon: "vercel" },
                { name: "LinkedIn", href: "https://linkedin.com", icon: "vercel" },
                { name: "Twitter / X", href: "https://x.com", icon: "vercel" },
                { name: "Instagram", href: "https://instagram.com", icon: "vercel" },
                { name: "Email", href: "mailto:yourname@email.com", icon: "vercel" },
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-900 text-white shadow-sm transition-all duration-300 hover:scale-110 hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-100 dark:hover:text-slate-900"
                >
                  <Image
                    src={`./${item.icon}.svg`}
                    alt={item.name}
                    className="h-5 w-5 dark:invert"
                    width={20}
                    height={20}
                  />
                </a>
              ))}
            </div>
             </div>      
             <div className="relative flex flex-1 items-center justify-center">
               {/* <div className="absolute -bottom-16 -right-10 h-[400px] w-[400px] rounded-full bg-[#1E2A4A] md:h-[450px] md:w-[450px] lg:h-[520px] lg:w-[520px]" /> */}
                <div className="relative z-10 aspect-4/5 w-full max-w-[800px] overflow-hidden rounded-[40px] bg-slate-900 shadow-2xl md:max-w-[400px] lg:max-w-[600px]">
                  <Image
                    src="/images/sample1.webp"
                    alt="This is hero image of the website"
                    // width={800}
                    // height={600}
                    fill
                    className="object-cover object-center"
                    priority
                    />
                </div>
              </div>  
      </section>
    </main>
  );
}
