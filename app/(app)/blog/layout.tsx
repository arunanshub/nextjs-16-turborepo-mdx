import MarkdownLayout from "@/components/markdown/markdown-layout";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MarkdownLayout>{children}</MarkdownLayout>;
}
