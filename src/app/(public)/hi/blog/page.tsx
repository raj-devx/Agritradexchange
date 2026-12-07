import { LocalizedIndex, indexMetadata } from "@/components/blog-localized";

export const metadata = indexMetadata("hi");

export default function Page() {
  return <LocalizedIndex lang="hi" />;
}
