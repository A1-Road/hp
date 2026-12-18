import RedesignPage from "@/components/redesign-page";
import { redesignMetadata } from "@/lib/redesign/seo";
export const generateMetadata = () => redesignMetadata("/");
export default function Page() {
  return <RedesignPage path="/" />;
}
