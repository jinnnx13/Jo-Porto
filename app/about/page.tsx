
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function AboutPage() {
    return (
        <>
            <main className="mx-auto w-full px-8 md:px-16 lg:px-0">
                <section id="main" className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center gap-10 py-0 md:flex-row md:gap-16 lg:gap-24">
                    <div className="flex-1 space-y-4 md:space-y-6">
                        <div className="relative z-10 aspect-4/5 w-full max-w-[800px] overflow-hidden bg-slate-900 shadow 2xl md:max-w-[400px] lg:max-w-[760px]">
                            <Image src="/images/sample1.webp" alt="This is about main section image" fill className="object-cover object-center" priority 
                            />
                        </div>
                    </div>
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
                            <Link href="" className="rounded-2xl border border-transparent bg-slate-900 px-7 py-3.5 text-sm font-medium text-white transition hovere: bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 dark:border-slate-700">
                                Learn More
                            </Link>
                        </div> 
                    </div>
                </section>
                {/* <section>
                    <Button variant="default" size="default" className="mt-8">
                        Click Me UI Framework
                    </Button>
                </section> */}
                <section id="myself" className="ml-8 flex min-h-[calc(100vh-80px)] flex-col justify-center gap-10 py-20 md:flex-row md:gap-16 lg:gap-24">
                    <div className="flex-1 space-y-2 md:space-y-6">
                        <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-800">
                            Introduction
                        </h2>
                        <div className="mt-2 flex flex-col gap-1.5">
                            <span className="h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-900" />
                            <span className="ml-8 h-1 w-14 rounded-full bg-slate-900 dark:bg-slate-900" />
                        </div>

                        <div className="ml-8 mt-4 flex flex-col justify-center gap-10 py-0 md:flex-row md:gap-0 lg:gap-0">
                            <div className="flex flex-1 flex-col items-start justify-start">
                                <div className="mt-6">
                                    <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                    </p>
                                    <br></br>
                                    <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
                                         Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                    </p>
                                </div>
                            </div>
                            <div className="flex-1 space-y-4 md:space-y-6 items-center justify-center">
                                <div className="relative z-10 aspect-4/5 w-full max-w-[200px] overflow-hidden bg-slate-900 shadow 2xl md:max-w-[400px] lg:max-w-[400px]">
                                    <Image src="/images/sample1.webp" alt="This is about main section image" fill className="object-cover object-center" priority 
                                    />
                                </div>
                            </div>
                         
                        </div>
                    </div>
                </section>
                <section id="skills" className="">
                    <div className="flex w-full items-center justify-center">
                        <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-800">
                            Skills & Expertise
                        </h2>
                    </div>
                    <div className="mt-2 flex w-full items-center justify-center">
                        <p className="max-w-2xl text-lg text-slate-500 dark:text-slate-400 text-center">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </section>
            </main>
        </>
    )
}