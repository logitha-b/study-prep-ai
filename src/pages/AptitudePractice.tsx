import { Layout } from "@/components/layout/Layout";
import { AptitudeTest } from "@/components/practice/AptitudeTest";

const AptitudePractice = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <AptitudeTest />
      </div>
    </Layout>
  );
};

export default AptitudePractice;
