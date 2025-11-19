import React from "react";

const Info = () => {
  return (
    <section className="max-w-5xl mx-auto text-center py-20 px-6">

      <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-snug">
        All you have to do is make the product. Podia takes care of the
        details for you.
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
        Podia lets you make your sales page, take payments, and give your customers
        access all in one place. Host and sell your products without needing to
        figure out a handful of new tools.
      </p>
      <div className="grid md:grid-cols-3 gap-12 mt-16 text-center">

        <div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-xl"></span>
          </div>
          <h3 className="font-semibold text-gray-900">
            Checkout and sales are handled for you
          </h3>
          <p className="text-gray-600 mt-3 text-sm leading-relaxed">
            You don’t have to figure out a bunch of tools or website embeds.
            Just connect a payment provider and your Podia site takes care of
            payments for you.
          </p>
        </div>

        <div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-xl"></span>
          </div>
          <h3 className="font-semibold text-gray-900">
            Your customers log in, and your products are there for them
          </h3>
          <p className="text-gray-600 mt-3 text-sm leading-relaxed">
            Your Podia site handles access to products for you.
            When customers buy a product, they log in and can see all
            the products they've purchased.
          </p>
        </div>

        <div>
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-xl"></span>
          </div>
          <h3 className="font-semibold text-gray-900">
            Upload your product. Make your sales page. Done.
          </h3>
          <p className="text-gray-600 mt-3 text-sm leading-relaxed">
            You could sell a digital product by this afternoon. Podia handles hosting,
            sales pages, checkout, and delivery. All you need is something to sell.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Info;
