import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function Objectives() {
  const objectives = [
    {
      id: 1,
      title: "Research",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      description: "Undertake comprehensive studies on India's maritime security and coastal communities, their heritage, governance, conflict resolution, and awareness of international law. Enable youth engagement in research."
    },
    {
      id: 2,
      title: "Knowledge Center",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      description: "Conduct lectures, seminars, outreach activities, and maintain documentation for stakeholders."
    },
    {
      id: 3,
      title: "Collaborative, Community-Connect",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      description: "Organize health camps, night schools, awareness campaigns on marine conservation, and frameworks."
    },
    {
      id: 4,
      title: "Application",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      description: "Brainstorm and influence public policy related to coastal areas and their security."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-1 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="heading-objectives">
              Our Objectives
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our strategic pillars guide our work in empowering coastal communities and advancing maritime security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {objectives.map((objective) => (
              <Card
                key={objective.id}
                className="p-8 hover:shadow-xl transition-all hover:-translate-y-1 duration-300"
                data-testid={`card-objective-${objective.id}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {objective.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-foreground mb-3">
                        {objective.title}
                      </h3>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {objective.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 lg:mt-20 bg-accent/30 rounded-2xl p-8 lg:p-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6 text-center">
              Our Impact
            </h2>
            <p className="text-base lg:text-lg text-foreground leading-relaxed text-center max-w-4xl mx-auto">
              Through these four key objectives, CARcE creates a comprehensive ecosystem that bridges academic research with grassroots action. We believe that sustainable coastal development requires a holistic approach that combines rigorous research, knowledge dissemination, community engagement, and policy advocacy. By empowering youth and fostering collaboration, we are building a movement that will secure India's coastal future for generations to come.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
