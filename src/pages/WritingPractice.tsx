import { Layout } from "@/components/layout/Layout";
import { WritingAssessment } from "@/components/practice/WritingAssessment";

const WritingPractice = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <WritingAssessment />
      </div>
    </Layout>
  );
};

export default WritingPractice;
