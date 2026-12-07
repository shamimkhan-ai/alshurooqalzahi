import { ResourceManager } from "@/components/admin/ResourceManager";

export default function AdminServices() {
  return (
    <ResourceManager
      title="Services"
      description="Manage service descriptions, capabilities and imagery shown on the website."
      endpoint="/api/admin/services"
      columns={[
        { key: "order", label: "#" },
        { key: "title", label: "Title" },
        { key: "slug", label: "Slug" },
        { key: "published", label: "Published", render: (r) => (r.published ? "Yes" : "No") },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "slug", label: "Slug (URL)", type: "text", required: true, help: "lowercase-with-hyphens" },
        { name: "summary", label: "Summary", type: "textarea", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "capabilities", label: "Technical capabilities", type: "list" },
        { name: "activities", label: "Key activities", type: "list" },
        { name: "imageUrl", label: "Image", type: "image", uploadKind: "image" },
        { name: "icon", label: "Icon (lucide name)", type: "text", help: "e.g. Zap, Cable, Server, Wrench" },
        { name: "order", label: "Order", type: "number" },
        { name: "published", label: "Published", type: "checkbox" },
      ]}
    />
  );
}
