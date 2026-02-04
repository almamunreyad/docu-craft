import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentsByTag } from "@/utils/doc-util";
import { notFound } from "next/navigation";

const TagsPage = async ({ params }) => {
  const { name } = await params;

  const docs = getDocuments();
  const matchedDocuments = getDocumentsByTag(docs, name);

  const firstMatch = matchedDocuments?.[0];
  if (!firstMatch?.id) {
    notFound();
  }

  return <ContentDisplay id={firstMatch.id} />;
};

export default TagsPage;
