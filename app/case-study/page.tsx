import RedesignPage from "@/components/redesign-page";
import { redesignMetadata } from "@/lib/redesign/seo";
export const generateMetadata = () => redesignMetadata("/case-study");
export default function Page() {
  return <RedesignPage path="/case-study" />;
}
