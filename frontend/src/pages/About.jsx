import PageTitle from "../components/PageTitle";

const About = () => {
  return (
    <>
      <PageTitle title={"About Us | E-Commerce"} />
      <NavBar />

      <main className="bg-slate-50">
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-4">
                About Shopping Hub
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Making everyday shopping simple, secure and enjoyable.
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Shopping Hub brings trusted products, clear pricing and
                dependable delivery together in one convenient place. We are
                here to make online shopping feel easy for everyone.
              </p>
              <Link
                to="/products"
                className="inline-flex mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Explore our products
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 rounded-3xl rotate-3" />
              <img
                src={heroImage}
                alt="Shopping Hub collection"
                className="relative w-full h-80 md:h-[420px] object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              ["5K+", "Happy customers"],
              ["500+", "Products available"],
              ["24/7", "Customer support"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm"
              >
                <strong className="block text-3xl text-blue-600">
                  {value}
                </strong>
                <span className="mt-2 block text-slate-600">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-3">
                Why choose us
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Built around your peace of mind
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "Trusted shopping",
                  text: "We focus on quality products and a secure, transparent shopping experience.",
                },
                {
                  icon: Truck,
                  title: "Reliable delivery",
                  text: "Clear order updates and dependable delivery keep you informed at every step.",
                },
                {
                  icon: Heart,
                  title: "Customer first",
                  text: "Our team is ready to help, listen and make every purchase feel worry-free.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="p-7 rounded-xl border border-slate-200 hover:border-blue-200 hover:shadow-lg transition"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
