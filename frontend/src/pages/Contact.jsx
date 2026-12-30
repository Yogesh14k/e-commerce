import PageTitle from "../components/PageTitle";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <>
      <PageTitle title={"Contact Us | E-Commerce"} />
      <NavBar />

      <main className="bg-slate-50">
        <section className="bg-gradient-to-br from-blue-700 to-blue-500 text-white">
          <div className="max-w-6xl mx-auto px-4 py-14 md:py-16 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
              Contact us
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold">
              How can we help?
            </h1>
            <p className="mt-4 text-blue-100 max-w-xl mx-auto">
              Have a question about an order or need product support? Send us a
              message and our team will get back to you.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">
            <aside className="space-y-4">
              {[
                {
                  icon: Phone,
                  title: "Phone",
                  value: "+91 96268 11885",
                  href: "tel:+919626811885",
                },
                {
                  icon: Mail,
                  title: "Email",
                  value: "saravanakumarv88@gmail.com",
                  href: "mailto:saravanakumarv88@gmail.com",
                },
                {
                  icon: MapPin,
                  title: "Location",
                  value: "Tamil Nadu, India",
                  href: null,
                },
                {
                  icon: Clock,
                  title: "Support hours",
                  value: "Monday - Saturday, 9:00 AM - 6:00 PM",
                  href: null,
                },
              ].map(({ icon: Icon, title, value, href }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 bg-white border border-slate-200 rounded-xl p-5"
                >
                  <div className="w-11 h-11 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-slate-900">{title}</h2>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 block text-slate-600 hover:text-blue-600 break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-slate-600">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </aside>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">
                Send us a message
              </h2>
              <p className="mt-2 text-slate-500">
                We usually respond within one business day.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700"
                >
                  Thank you! Your message has been received.
                </div>
              )}

              <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="block text-sm font-semibold text-slate-700 mb-2">
                      Full name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-semibold text-slate-700 mb-2">
                      Email address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="block text-sm font-semibold text-slate-700 mb-2">
                    Subject
                  </span>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="What is this about?"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </label>

                <label className="block">
                  <span className="block text-sm font-semibold text-slate-700 mb-2">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Tell us how we can help..."
                    className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  <Send size={18} />
                  Send message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};


export default Contact;
