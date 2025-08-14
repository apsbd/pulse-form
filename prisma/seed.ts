import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Get admin credentials from environment variables
  const adminUsername = process.env.ADMIN_USERNAME
  const adminPassword = process.env.ADMIN_PASSWORD
  
  if (!adminUsername || !adminPassword) {
    console.error('❌ Error: ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env file')
    process.exit(1)
  }
  
  // Create admin user with hashed password
  const hashedPassword = await bcrypt.hash(adminPassword, 10)
  
  const admin = await prisma.admin.upsert({
    where: { username: adminUsername },
    update: {
      password: hashedPassword, // Update password if user exists
    },
    create: {
      username: adminUsername,
      password: hashedPassword,
    },
  })
  
  console.log(`✅ Admin user created/updated: ${admin.username}`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })