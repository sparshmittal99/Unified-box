import { PrismaClient, UserRole, MessageChannel } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      role: UserRole.ADMIN,
      password: 'hashed_password_here', // Use proper password hashing
    },
  });

  // Create sample contacts
  const contact1 = await prisma.contact.create({
    data: {
      name: 'John Doe',
      phone: '+1234567890',
      email: 'john@example.com',
      tags: ['lead', 'high-priority'],
    },
  });

  const contact2 = await prisma.contact.create({
    data: {
      name: 'Jane Smith',
      phone: '+1987654321',
      email: 'jane@example.com',
      whatsappNumber: '+1987654321',
      tags: ['customer'],
    },
  });

  // Create sample messages
  await prisma.message.createMany({
    data: [
      {
        contactId: contact1.id,
        userId: admin.id,
        channel: MessageChannel.SMS,
        direction: 'outbound',
        content: 'Hello! This is a test message.',
        status: 'SENT',
        sentAt: new Date(),
      },
      {
        contactId: contact1.id,
        channel: MessageChannel.SMS,
        direction: 'inbound',
        content: 'Hi! Thanks for reaching out.',
        status: 'DELIVERED',
        sentAt: new Date(),
      },
      {
        contactId: contact2.id,
        userId: admin.id,
        channel: MessageChannel.WHATSAPP,
        direction: 'outbound',
        content: 'Welcome to our service!',
        status: 'DELIVERED',
        sentAt: new Date(),
      },
    ],
  });

  // Create sample templates
  await prisma.template.createMany({
    data: [
      {
        name: 'Welcome Message',
        content: 'Hi {{firstName}}, welcome to {{companyName}}!',
        channel: MessageChannel.SMS,
        variables: ['firstName', 'companyName'],
      },
      {
        name: 'Follow-up',
        content: 'Hi {{firstName}}, just following up on our conversation.',
        channel: MessageChannel.EMAIL,
        variables: ['firstName'],
      },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
