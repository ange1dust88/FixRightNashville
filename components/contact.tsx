import MailForm from "./ui/MailForm";
import RevealOnScroll from "./ui/RevealOnScroll";

function Contact() {
  return (
    <section className="py-22" id="contact">
      <div className="container mx-auto px-9 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <RevealOnScroll>
          <div>
            <h2 className="uppercase text-5xl font-semibold mb-6">
              Still Have <br />
              Questions?
            </h2>

            <p className="text-gray-600 text-lg max-w-md">
              Leave your contact details and get a free consultation about your
              home repair or improvement project.
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.3}>
          <MailForm />
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default Contact;
