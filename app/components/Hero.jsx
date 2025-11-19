import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full py-24 bg-[#f9f6f4]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-xs tracking-widest text-gray-500 font-semibold mb-4">
            DIGITAL PRODUCTS
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Sell online courses, coaching sessions, webinars, workshops,
            ebooks, and anything you can think of on Podia
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Get everything you need in one place that you own. Podia takes care
            of hosting products, taking payments, and getting products to your
            customers. And you always control your own work.
          </p>

          <button className="mt-8 bg-purple-700 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-purple-800 transition">
            Get your free account
          </button>
        </div>

        <div className="flex justify-center">
          <Image
            src="/2nd.png"
            alt="Product image"
            width={500}
            height={500}
            className="rounded-2xl shadow-xl"
          />
        </div>

      </div>

    </section>
  );
}
