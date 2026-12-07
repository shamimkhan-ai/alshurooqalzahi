import { ResourceManager } from "@/components/admin/ResourceManager";
import { projectCategories } from "@/data/projects";

export default function AdminProjects() {
  return (
    <ResourceManager
      title="Projects & Gallery"
      description="Add verified project photographs. Keep “Illustrative” ticked for generic industry imagery."
      endpoint="/api/admin/projects"
      columns={[
        { key: "imageUrl", label: "Image", render: (r) => <img src={String(r.imageUrl)} alt="" className="h-10 w-16 rounded object-cover" /> },
        { key: "title", label: "Title" },
        { key: "category", label: "Category" },
        { key: "illustrative", label: "Illustrative", render: (r) => (r.illustrative ? "Yes" : "No") },
        { key: "published", label: "Published", render: (r) => (r.published ? "Yes" : "No") },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "category", label: "Category", type: "select", options: [...projectCategories] },
        { name: "location", label: "Location", type: "text" },
        { name: "client", label: "Client", type: "text", help: "Only publish client names with written permission." },
        { name: "description", label: "Description", type: "textarea" },
        { name: "imageUrl", label: "Image", type: "image", uploadKind: "image", required: true },
        { name: "illustrative", label: "Illustrative industry imagery (not a verified company project)", type: "checkbox" },
        { name: "order", label: "Order", type: "number" },
        { name: "published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
