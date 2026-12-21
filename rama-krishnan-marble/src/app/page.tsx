
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function Home() {
  const supabase = await createClient();

  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name, slug, description, image_url")
    .eq("is_active", true)
    .order("name");

  return (
    <main className="min-h-screen bg-white text-[#292821]">
      <div className="bg-[#292821] px-5 py-2 text-center text-xs tracking-widest text-white">
        PREMIUM MARBLE, GRANITE & TILE COLLECTION
      </div>

      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border border-[#ad9564] text-xl font-serif text-[#ad9564]">
              RK
            </div>
            <div>
              <h1 className="font-serif text-lg tracking-wider">
                RAMA KRISHNAN
              </h1>
              <p className="text-[10px] tracking-[0.35em] text-stone-500">
                MARBLE
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="/" className="hover:text-[#ad9564]">Home</a>
            <a href="#collections" className="hover:text-[#ad9564]">Collections</a>
            <a href="#about" className="hover:text-[#ad9564]">About Us</a>
            <a href="/shipping-containers" className="hover:text-[#ad9564]">Shipping</a>
            <a href="#contact" className="hover:text-[#ad9564]">Contact</a>
          </div>

          <a
            href="#contact"
            className="bg-[#ad9564] px-5 py-3 text-xs tracking-wider text-white hover:bg-[#8d754a]"
          >
            ENQUIRE NOW
          </a>
        </nav>
      </header>

      <section className="relative flex min-h-[570px] items-center bg-[#292821] px-6 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20" />

        <div className="relative mx-auto w-full max-w-7xl py-24">
          <p className="mb-6 text-xs tracking-[0.4em] text-[#d4bc8d]">
            THE BEAUTY OF NATURAL STONE
          </p>
          <h2 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Nature&apos;s Finest
            <br />
            Stone. Timeless
            <br />
            Elegance.
          </h2>
          <p className="mt-7 max-w-xl text-sm leading-7 text-stone-200">
            Discover an exceptional collection of marble, granite and
            tiles, selected to bring elegance and character to every space.
          </p>
          <a
            href="#collections"
            className="mt-9 inline-block bg-[#ad9564] px-8 py-4 text-xs tracking-widest text-white hover:bg-[#8d754a]"
          >
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.3em] text-[#ad9564]">
            EXPLORE OUR CATALOGUE
          </p>
          <h2 className="mt-4 font-serif text-4xl">Our Collections</h2>
          <p className="mt-4 text-sm text-stone-500">
            Discover materials that transform spaces.
          </p>
        </div>

        {error ? (
          <p className="text-center text-sm text-red-600">
            Unable to load collections. Please check your Supabase connection and category permissions.
          </p>
        ) : categories && categories.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-3">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`/category/${category.slug}`}
                className="group"
              >
                <div className="h-[340px] overflow-hidden bg-stone-100">
                  <div
                    className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: category.image_url
                        ? `url('${category.image_url}')`
                        : "none",
                    }}
                  />
                </div>
                <div className="flex items-center justify-between border-b border-stone-200 py-5">
                  <div>
                    <h3 className="font-serif text-2xl">{category.name}</h3>
                    <p className="mt-2 text-xs text-stone-500">
                      {category.description || ""}
                    </p>
                  </div>
                  <span className="text-2xl text-[#ad9564]">→</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-stone-500">
            No active collections are available yet.
          </p>
        )}
      </section>

      <section id="about" className="bg-[#f7f5f0] px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#ad9564]">
              ABOUT OUR COMPANY
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight">
              Bringing the beauty of nature into your spaces.
            </h2>
            <p className="mt-6 text-sm leading-8 text-stone-600">
              Rama Krishnan Marble presents a collection of natural stones
              and surface materials for residential, commercial and
              architectural projects.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-block border-b border-[#ad9564] pb-2 text-sm"
            >
              CONNECT WITH US →
            </a>
          </div>
          <div
            className="h-[400px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000')",
            }}
          />
        </div>
      </section>

      <section id="contact" className="bg-[#292821] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.3em] text-[#d4bc8d]">
          HAVE A PROJECT IN MIND?
        </p>
        <h2 className="mt-5 font-serif text-4xl">
          Let&apos;s find the perfect stone.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-stone-300">
          Contact our team for product information, pricing and
          international shipping enquiries.
        </p>
        <a
          href="https://wa.me/919950621022"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-block bg-[#ad9564] px-8 py-4 text-xs tracking-widest text-white"
        >
          CONTACT US ON WHATSAPP
        </a>
      </section>

      <footer className="bg-[#211f1a] px-6 py-8 text-center text-xs text-stone-400">
        © 2026 Rama Krishnan Marble. All rights reserved.
      </footer>
    </main>
  );
}
