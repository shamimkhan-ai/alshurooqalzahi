import { ResourceManager } from "@/components/admin/ResourceManager";

export default function AdminBanners() {
  return (
    <ResourceManager
      title="Homepage Banners"
      description="The first active banner (by order) is displayed in the homepage hero."
      endpoint="/api/admin/banners"
      columns={[
        { key: "imageUrl", label: "Image", render: (r) => <img src={String(r.imageUrl)} alt="" className="h-10 w-16 rounded object-cover" /> },
        { key: "heading", label: "Heading" },
        { key: "order", label: "Order" },
        { key: "active", label: "Active", render: (r) => (r.active ? "Yes" : "No") },
      ]}
      fields={[
        { name: "heading", label: "Heading", type: "text", required: true },
        { name: "subtitle", label: "Subtitle", type: "textarea" },
        { name: "imageUrl", label: "Background image", type: "image", uploadKind: "image", required: true, help: "Recommended 2400×1350px, under 400 KB (JPEG/WebP)." },
        { name: "ctaLabel", label: "Button label", type: "text" },
        { name: "ctaHref", label: "Button link", type: "text" },
        { name: "order", label: "Order", type: "number" },
        { name: "active", label: "Active", type: "checkbox" },
      ]}
    />
  );
}
