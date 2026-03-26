import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hash = await bcrypt.hash('password123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@atelier.com' },
    update: {},
    create: {
      email: 'admin@atelier.com',
      name: 'Admin',
      passwordHash: hash,
      role: 'ADMIN'
    }
  })

  await prisma.product.deleteMany()

  const products = [
    {
      title: 'Obsidian Velvet Jacket',
      description: 'A tailored masterpiece featuring deep black velvet with subtle, light-catching textures. Perfect for evening galas or high-end editorial shoots.',
      price: 1250,
      inventoryCount: 15,
      category: 'Outerwear',
      tags: '["Velvet", "Black", "Jacket"]',
      images: '["/images/obsidian_jacket_1774525601983.png"]',
      variants: '{"sizes": ["S", "M", "L"], "colors": ["Obsidian"]}'
    },
    {
      title: 'Cashmere Architect Coat',
      description: 'Defined by its structural silhouette and oversized lapels, this coat offers uncompromised warmth and an imposing, modern profile.',
      price: 2100,
      inventoryCount: 5,
      category: 'Outerwear',
      tags: '["Cashmere", "Coat", "Structural"]',
      images: '["/images/cashmere_coat_1774525617944.png"]',
      variants: '{"sizes": ["M", "L", "XL"], "colors": ["Charcoal", "Bone"]}'
    },
    {
      title: 'Silk Draped Asymmetric Dress',
      description: 'A fluid, sculptural piece that moves beautifully. The asymmetric hemline provides a contemporary edge to classic evening wear.',
      price: 890,
      inventoryCount: 20,
      category: 'Dresses',
      tags: '["Silk", "Asymmetric", "Evening"]',
      images: '["/images/asymmetric_dress_1774525632672.png"]',
      variants: '{"sizes": ["XS", "S", "M", "L"], "colors": ["Midnight", "Crimson"]}'
    },
    {
      title: 'Monolith Leather Boots',
      description: 'Heavyweight architectural boots made from the finest full-grain Italian leather, featuring an assertive square toe and stacked heel.',
      price: 650,
      inventoryCount: 12,
      category: 'Footwear',
      tags: '["Leather", "Boots", "Black"]',
      images: '["/images/leather_boots_1774525648129.png"]',
      variants: '{"sizes": ["40", "41", "42", "43", "44"], "colors": ["Black"]}'
    }
  ]

  for (const p of products) {
    await prisma.product.create({
      data: p
    })
  }

  console.log('Database seeded!')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
