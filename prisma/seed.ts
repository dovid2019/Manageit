import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')
  const company = await prisma.company.upsert({
    where: { name: 'Demo Property Co' },
    update: {},
    create: { name: 'Demo Property Co', timezone: 'UTC' }
  })

  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin' }
  })

  const passwordHash = await bcrypt.hash('password123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@manageit.local' },
    update: {},
    create: {
      email: 'admin@manageit.local',
      passwordHash,
      name: 'Admin User',
      companyId: company.id,
      roleId: adminRole.id
    }
  })

  console.log('Seeding completed.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
