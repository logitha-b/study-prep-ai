import { Layout } from "@/components/layout/Layout";
import { DomainSelection } from "@/components/placements/DomainSelection";

const Placements = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-slide-up">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium gradient-primary text-primary-foreground mb-4">
            Placement Preparation
          </span>
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Interview <span className="text-gradient">Practice</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose your domain and practice with AI-powered technical and HR interviews. 
            Get instant feedback and improve your skills.
          </p>
        </div>

        <DomainSelection />
      </div>
    </Layout>
  );
};

export default Placements;
