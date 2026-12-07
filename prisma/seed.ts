/* Seed: initial admin user, services, projects, default banner and settings. */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { services } from "../src/data/services";
import { projects } from "../src/data/projects";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@alshurooqalzahi.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Administrator", passwordHash, role: "ADMIN" },
  });

  for (const [i, s] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        title: s.title,
        summary: s.summary,
        description: s.description,
        capabilities: s.capabilities,
        activities: s.activities,
        imageUrl: s.image,
        icon: s.icon,
        order: i,
      },
    });
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: projects.map((p, i) => ({
        title: p.title,
        category: p.category,
        location: p.location,
        description: p.description,
        imageUrl: p.image,
        illustrative: p.illustrative,
        order: i,
      })),
    });
  }

  if ((await prisma.banner.count()) === 0) {
    await prisma.banner.create({
      data: {
        heading: "Powering Infrastructure. Building the Future.",
        subtitle: "Integrated Engineering, Electrical, MEP and Construction Solutions in the UAE.",
        imageUrl: "/images/hero/hero-transmission.jpg",
        ctaLabel: "Explore Our Services",
        ctaHref: "/services",
      },
    });
  }

  const settings: [string, string, string][] = [
    ["companyName", "AL SHUROOQ AL ZAHI CONTRACTING LLC SPC", "company"],
    ["email", "info@alshurooqalzahi.com", "contact"],
    ["website", "www.alshurooqalzahi.com", "contact"],
    ["address", "Abu Dhabi, United Arab Emirates", "contact"],
    ["phone", "", "contact"],
    ["mobile", "", "contact"],
    ["whatsapp", "", "contact"],
    ["poBox", "", "contact"],
    ["crNumber", "", "legal"],
    ["vatNumber", "", "legal"],
    ["mapEmbedUrl", "", "map"],
    ["mapLat", "24.4539", "map"],
    ["mapLng", "54.3773", "map"],
  ];
  for (const [key, value, group] of settings) {
    await prisma.siteSetting.upsert({ where: { key }, update: {}, create: { key, value, group } });
  }

  console.log(`Seed complete. Admin login: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
