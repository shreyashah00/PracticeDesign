import Image from "next/image";

export default function ProductTypes({onOpenSignup}) {
    return (
        <section className="w-full py-28 bg-[#f9f6f4]">

            <div className="text-center max-w-3xl mx-auto px-6 mt-0">
                <h2 className="text-3xl md:text-4xl   font-serif font-bold text-gray-900">
                    What kinds of products can you sell with Podia?
                </h2>
                <p className="text-gray-600 mt-4 text-lg">
                    Podia gives you the flexibility to sell whatever you want. That means you have more ways to grow your creator business.
                </p>
            </div>

            <div className="max-w-6xl mx-auto mt-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center"> 

                <div>
                    <p className="text-xs tracking-widest text-gray-500 font-semibold mb-3">
                        ONLINE COURSES
                    </p>

                    <h3 className="text-3xl font-bold text-gray-900 leading-tight">
                        Beautiful online courses you can build in moments
                    </h3>

                    <p className="mt-4 text-gray-600 leading-relaxed">
                        Make a beautiful online course for your customers. Podia hosts your
                        course. That means all the lessons, files, and videos you want handled
                        for you.
                    </p>

                    <button className="mt-6 text-purple-700 font-semibold">
                        Learn more about courses →
                    </button>
                </div>

                <div className="flex justify-center">
                    <Image
                        src="/2nd.png"
                        alt="Course preview"
                        width={600}
                        height={400}
                        className="rounded-xl shadow-lg border"
                    />
                </div>
            </div>

            <div className="mt-28 text-center px-6">

                <div className="flex justify-center space-x-1 mb-6">
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                </div>

                <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
                    I’ve wanted to offer e-courses for a while but always felt overwhelmed with how to
                    set it up. Podia has made it super easy.
                </p>

                <p className="mt-4 text-gray-500 text-sm">
                    — Joy Cho, Oh Joy! Academy
                </p>
            </div>
          <div className="max-w-6xl mx-auto mt-32 px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <div>
                    <p className="text-xs tracking-widest text-gray-500 font-semibold mb-3">
                        DIGITAL DOWNLOADS
                    </p>

                    <h3 className="text-3xl font-bold text-gray-900 leading-tight">
                        Ebooks, templates, and any file type you can think of
                    </h3>

                    <p className="mt-4 text-gray-600 leading-relaxed">
                        Have an ebook to sell? Templates you love? Podia makes it easy to spin up
                        a sales page and sell ebooks, templates, audio files, video files, spreadsheets,
                        and any other file type.
                    </p>

                    <button className="mt-6 text-purple-700 font-semibold">
                        Learn more about downloads →
                    </button>
                </div>

                <div className="flex justify-center">
                    <Image
                        src="/3rd.png"
                        alt="Digital downloads preview"
                        width={600}
                        height={400}
                        className="rounded-xl shadow-lg border"
                    />
                </div>
            </div>

            <div className="mt-28 text-center px-6">

               
                <div className="flex justify-center space-x-1 mb-6">
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                    <span className="text-yellow-500 text-xl">★</span>
                </div>

              
                <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
                    We didn’t have to stress about technical details or custom coding.
                    Using Podia made selling our first eBook quick, efficient, and fun.
                </p>

                <p className="mt-4 text-gray-500 text-sm">
                    — Matt & Steph, Plant-based food bloggers
                </p>
            </div>
           
            <div className="w-full bg-white mt-32 flex justify-center px-6">
                <div className="bg-[#1D0F4F] text-center rounded-xl py-16 px-10 max-w-5xl w-full">
                    <h2 className="text-white text-3xl font-bold">
                        Get your free Podia account
                    </h2>

                    <p className="text-purple-200 mt-4">
                        Join the 150,000+ creators who use Podia to create websites,
                        sell digital products, and build online communities.
                    </p>

                    <button className="mt-6 bg-[#9379FF] hover:bg-[#7c65e6] text-white px-8 py-3 rounded-full font-semibold"   onClick={onOpenSignup}>
                    
                        Sign up free
                    </button>
                </div>
            </div>

        </section>
    );
}
