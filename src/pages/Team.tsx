import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { teamMembers } from "@/data/teamMembers";

export default function Team() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-1 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="heading-team">
              Our Team
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Meet the dedicated individuals driving CARcE's mission to empower coastal communities and advance maritime security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card
                key={member.id}
                className="overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 duration-300"
                data-testid={`card-team-member-${member.id}`}
              >
                <div className="p-6 space-y-4">
                  {/* Profile Image */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                        data-testid={`img-team-member-${member.id}`}
                      />
                    </div>
                  </div>

                  {/* Member Info */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold text-primary" data-testid={`text-member-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium" data-testid={`text-member-designation-${member.id}`}>
                      {member.designation}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-base text-foreground leading-relaxed text-center" data-testid={`text-member-description-${member.id}`}>
                    {member.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
