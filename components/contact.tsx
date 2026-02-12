import RevealOnScroll from "./ui/RevealOnScroll";

function Contact() {
  return (
    <section className="py-22" id="contact">
      <RevealOnScroll>
        <div className="container mx-auto px-9 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="uppercase text-5xl font-semibold mb-6">
              Still Have <br />
              Questions?
            </h2>

            <p className="text-gray-400 text-lg max-w-md">
              Leave your contact details and get a free consultation about your
              home repair or improvement project.
            </p>
          </div>

          <form className="space-y-10">
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <input
                type="tel"
                placeholder="Phone"
                className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              className="w-full border border-black text-black py-3 text-lg font-medium hover:bg-black hover:text-white transition uppercase duration-400"
            >
              Get a Free Quote
            </button>

            <p className="text-sm text-gray-500 text-center">
              By clicking the button, you agree to the processing of personal
              data.
            </p>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Contact;
