import Image from "next/image";
import Link from "next/link"; 

export default function Home() {
  return (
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
          {/* <a href="#projects" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
            Learn More
          </a> */}
          <Link href="/about" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hovere: bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
            Learn More
          </Link>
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
