import { prisma } from "./client";
import { createDemoSeedData } from "./seed-data";

async function main() {
  const seed = createDemoSeedData();

  const workspace = await prisma.workspace.create({
    data: seed.workspace
  });

  const owner = await prisma.user.upsert({
    where: { email: seed.owner.email },
    update: { name: seed.owner.name },
    create: seed.owner
  });

  await prisma.workspaceMembership.create({
    data: {
      workspaceId: workspace.id,
      userId: owner.id,
      role: "owner"
    }
  });

  await prisma.priceTableRow.createMany({
    data: seed.priceTableRows.map((row) => ({
      workspaceId: workspace.id,
      ...row
    }))
  });

  const clients = await Promise.all(
    seed.clients.map((client) =>
      prisma.client.create({
        data: {
          workspaceId: workspace.id,
          ...client
        }
      })
    )
  );

  const leads = await Promise.all(
    seed.leads.map((lead, index) =>
      prisma.lead.create({
        data: {
          workspaceId: workspace.id,
          clientRecordId: clients[index]?.id,
          ...lead
        }
      })
    )
  );

  await Promise.all(
    seed.projects.map((project) =>
      prisma.project.create({
        data: {
          workspaceId: workspace.id,
          clientRecordId: clients[0]?.id,
          leadRecordId: leads[0]?.id,
          ...project
        }
      })
    )
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
