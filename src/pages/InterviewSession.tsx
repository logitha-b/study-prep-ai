import { Layout } from "@/components/layout/Layout";
import { InterviewPractice } from "@/components/placements/InterviewPractice";

const InterviewSession = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <InterviewPractice />
      </div>
    </Layout>
  );
};

export default InterviewSession;
