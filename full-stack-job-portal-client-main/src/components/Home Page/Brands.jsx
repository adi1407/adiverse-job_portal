export default function Brands() {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold leading-8 text-gray-900">
          Trusted by innovative hiring teams
        </h2>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          {[
            {
              src: "https://images.unsplash.com/photo-1611162617474-5b21e11e480f?auto=format&fit=crop&w=200&h=80&q=80",
              alt: "Partner studio",
            },
            {
              src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=200&h=80&q=80",
              alt: "Partner workspace",
            },
            {
              src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=200&h=80&q=80",
              alt: "Partner team",
            },
            {
              src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&h=80&q=80",
              alt: "Partner offices",
            },
            {
              src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=200&h=80&q=80",
              alt: "Partner campus",
            },
          ].map((brand) => (
            <img
              key={brand.alt}
              className="col-span-1 max-h-14 w-full rounded-lg object-cover opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
              src={brand.src}
              alt={brand.alt}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
