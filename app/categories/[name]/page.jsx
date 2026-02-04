import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentsByCategory } from "@/utils/doc-util";
import { notFound } from "next/navigation";

const CategoriesPage = async ({ params }) => {
  const { name } = await params;

  const docs = getDocuments();
  const matchedDocuments = getDocumentsByCategory(docs, name);

  const firstMatch = matchedDocuments?.[0];
  if (!firstMatch?.id) {
    notFound();
  }

  return <ContentDisplay id={firstMatch.id} />;
};

export default CategoriesPage;
