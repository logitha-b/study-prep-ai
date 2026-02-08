import { Layout } from "@/components/layout/Layout";
import { SpeakingAssessment } from "@/components/practice/SpeakingAssessment";

const SpeakingPractice = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <SpeakingAssessment />
      </div>
    </Layout>
  );
};

export default SpeakingPractice;
