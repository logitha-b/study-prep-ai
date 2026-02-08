import { Layout } from "@/components/layout/Layout";
import { FlipCard } from "@/components/ui/flip-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const revisionCards = [
  {
    category: "Data Structures",
    front: "What is a Binary Search Tree?",
    back: "A binary tree where the left child is smaller and right child is larger than the parent. Enables O(log n) search, insert, and delete operations in balanced trees.",
  },
  {
    category: "Algorithms",
    front: "Explain Time Complexity of QuickSort",
    back: "Average: O(n log n), Worst: O(n²) when pivot is smallest/largest element. Space: O(log n) for recursion stack. Use randomized pivot for better average case.",
  },
  {
    category: "SQL",
    front: "What is the difference between INNER JOIN and LEFT JOIN?",
    back: "INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from left table + matching rows from right (NULL if no match).",
  },
  {
    category: "OOP",
    front: "What is Polymorphism?",
    back: "Ability of objects to take many forms. Compile-time (method overloading) and Runtime (method overriding). Enables flexible and extensible code design.",
  },
  {
    category: "Networking",
    front: "What is the TCP/IP Model?",
    back: "4 layers: Application (HTTP, FTP), Transport (TCP, UDP), Internet (IP, ICMP), Network Access (Ethernet). Foundation of internet communication.",
  },
  {
    category: "Aptitude",
    front: "Calculate: A train 300m long passes a pole in 15 seconds. Find its speed.",
    back: "Speed = Distance/Time = 300m/15s = 20 m/s = 20 × 18/5 = 72 km/hr",
  },
];

const RevisionCards = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="animate-slide-up">
          <Button
            variant="ghost"
            onClick={() => navigate("/practice")}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Practice
          </Button>

          <div className="text-center mb-12">
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Flip-Card <span className="text-gradient">Revision</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Click on any card to reveal the answer. These cards focus on commonly weak areas 
              to help you reinforce your understanding.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {revisionCards.map((card, index) => (
            <div
              key={index}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FlipCard
                front={card.front}
                back={card.back}
                category={card.category}
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default RevisionCards;
