import { ResourceManager } from "@/components/admin/ResourceManager";

export default function AdminDocuments() {
  return (
    <ResourceManager
      title="Documents"
      description="Upload the company profile (PDF), official letterhead (DOCX) and other downloadable files."
      endpoint="/api/admin/documents"
      columns={[
        { key: "title", label: "Title" },
        { key: "type", label: "Type" },
        { key: "fileUrl", label: "File" },
        { key: "public", label: "Public", render: (r) => (r.public ? "Yes" : "No") },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "type", label: "Type", type: "select", options: ["COMPANY_PROFILE", "LETTERHEAD", "BROCHURE", "CERTIFICATE", "OTHER"] },
        { name: "fileUrl", label: "File (PDF or DOCX)", type: "file", uploadKind: "document", required: true },
        { name: "public", label: "Visible on Downloads page", type: "checkbox" },
      ]}
    />
  );
}
