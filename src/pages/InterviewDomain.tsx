import { Layout } from "@/components/layout/Layout";
import { InterviewTypeSelection } from "@/components/placements/InterviewTypeSelection";

const InterviewDomain = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <InterviewTypeSelection />
      </div>
    </Layout>
  );
};

export default InterviewDomain;
