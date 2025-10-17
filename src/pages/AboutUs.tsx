import { Carousel } from "../components/Carousel";
import { Footer } from "../components/Footer";

export default function AboutUs() {
  return (
    <div className="min-h-screen flex flex-col">
      <Carousel />
      
      {/* Main Content */}
      <main className="flex-1">
        {/* About Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 lg:px-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-center" data-testid="heading-about">
              About Us
            </h1>
            <div className="space-y-6 text-base lg:text-lg text-foreground leading-relaxed">
              <p data-testid="text-about-intro">
                We are a youth-driven initiative dedicated to empowering coastal communities through research, education and grassroots engagement. Our mission is to inspire the next generation of socially conscious leaders by advancing knowledge and promoting sustainable development along Tamil Nadu's coastline.
              </p>
              <p data-testid="text-about-mission">
                At the heart of our work lies a dedication to strengthening maritime security and uplifting India's coastline by integrating research, outreach and action enabling young minds to contribute meaningfully to policy dialogue and coastline community development.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Highlight Section */}
        <section className="py-16 lg:py-24 bg-accent/30">
          <div className="max-w-6xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Research Excellence</h3>
                <p className="text-muted-foreground">
                  Comprehensive studies on maritime security and coastal communities
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Youth Empowerment</h3>
                <p className="text-muted-foreground">
                  Inspiring the next generation of socially conscious leaders
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Coastal Development</h3>
                <p className="text-muted-foreground">
                  Sustainable progress along India's coastline
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
