import { Footer } from "../components/Footer";

export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      url: "/ngoService1.jpg",
      alt: "Title"
    },
    {
      id: 2,
      url: "/outService1.JPG",
      alt: "Title"
    },
    {
      id: 3,
      url: "/outService2.JPG",
      alt: "Title"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-1 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="heading-gallery">
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Capturing moments of our journey in empowering coastal communities and advancing maritime research
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="group relative aspect-square overflow-hidden rounded-lg hover-elevate transition-transform hover:scale-105 duration-300"
                data-testid={`gallery-image-${image.id}`}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
