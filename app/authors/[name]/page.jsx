import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentsByAuthor } from "@/utils/doc-util";
import { notFound } from "next/navigation";

const AuthorsPage = async ({ params }) => {
  const { name } = await params;

  const docs = getDocuments();
  const matchedDocuments = getDocumentsByAuthor(docs, name);

  const firstMatch = matchedDocuments?.[0];
  if (!firstMatch?.id) {
    notFound();
  }

  return <ContentDisplay id={firstMatch.id} />;
};

export default AuthorsPage;
