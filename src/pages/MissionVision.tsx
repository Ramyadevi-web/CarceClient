import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function MissionVision() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-1 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-12 text-center" data-testid="heading-mission-vision">
            Our Mission & Our Vision
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission Card */}
            <Card className="p-8 lg:p-10 hover:shadow-xl transition-shadow" data-testid="card-mission">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
                </div>
                
                <div className="space-y-4 text-foreground leading-relaxed">
                  <p>
                    To empower coastal communities, we aim to enhance knowledge through innovative research, education, and grassroots volunteerism. We believe in the transformative power of youth-led social impact initiatives that not only uplift local coastal societies but also inspire the next generation of leaders.
                  </p>
                  <p>
                    An emphasis on collaboration will empower youth to lead impactful steps and enterprises, encouraging ownership and responsibility within their communities. By prioritising academic excellence and community-driven research, CARcE strives to create a platform where theoretical knowledge meets practical application.
                  </p>
                  <p>
                    Our mission extends beyond mere research; it is about building a sustainable ecosystem that nurtures young minds, fosters critical thinking, and promotes a deep understanding of maritime security and coastal resilience. Through mentorship, hands-on experience, and strategic partnerships, we aim to cultivate a generation of informed leaders who will champion the cause of coastal empowerment and environmental sustainability.
                  </p>
                </div>
              </div>
            </Card>

            {/* Vision Card */}
            <Card className="p-8 lg:p-10 hover:shadow-xl transition-shadow" data-testid="card-vision">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-primary">Our Vision</h2>
                </div>
                
                <div className="space-y-4 text-foreground leading-relaxed">
                  <p>
                    To evolve into a leading research and knowledge hub promoting mentored, youth-driven ventures dedicated to maritime security advancement, with a particular focus on all aspects of India's coastal security and development.
                  </p>
                  <p>
                    We envision a future where coastal communities are resilient, empowered, and equipped with the knowledge and tools to address contemporary challenges. Our vision encompasses the creation of a robust network of young researchers, activists, and policy advocates who are committed to the cause of coastal empowerment.
                  </p>
                  <p>
                    By establishing CARcE as a premier institution in the field of maritime studies, we aim to influence policy, drive innovation, and inspire a nationwide movement towards sustainable coastal development and security.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
