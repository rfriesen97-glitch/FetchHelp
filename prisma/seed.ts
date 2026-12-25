import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Tech Support',
        slug: 'tech-support',
        description: 'Computer, phone, and technology help',
        icon: '💻'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Handyman',
        slug: 'handyman',
        description: 'Home repairs and maintenance',
        icon: '🔧'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Moving & Delivery',
        slug: 'moving-delivery',
        description: 'Moving help and delivery services',
        icon: '📦'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Cleaning',
        slug: 'cleaning',
        description: 'House and office cleaning services',
        icon: '🧹'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Yard Work',
        slug: 'yard-work',
        description: 'Landscaping and outdoor maintenance',
        icon: '🌱'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Pet Care',
        slug: 'pet-care',
        description: 'Pet sitting, walking, and care',
        icon: '🐕'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Errands',
        slug: 'errands',
        description: 'Shopping, pickup, and delivery tasks',
        icon: '🛒'
      }
    })
  ])

  console.log('✅ Created categories')

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 12)

  // Create customers
  const customers = await Promise.all([
    prisma.user.create({
      data: {
        name: 'Alice Johnson',
        email: 'alice@example.com',
        password: hashedPassword,
        role: 'CUSTOMER',
        phone: '+1-555-0101',
        location: 'San Francisco, CA',
        bio: 'Busy professional who needs help with home tasks',
        averageRating: 4.8,
        totalReviews: 12
      }
    }),
    prisma.user.create({
      data: {
        name: 'Bob Wilson',
        email: 'bob@example.com',
        password: hashedPassword,
        role: 'CUSTOMER',
        phone: '+1-555-0102',
        location: 'Austin, TX',
        bio: 'New homeowner learning the ropes',
        averageRating: 4.5,
        totalReviews: 8
      }
    }),
    prisma.user.create({
      data: {
        name: 'Carol Davis',
        email: 'carol@example.com',
        password: hashedPassword,
        role: 'CUSTOMER',
        phone: '+1-555-0103',
        location: 'Seattle, WA',
        bio: 'Tech worker who values efficiency',
        averageRating: 4.9,
        totalReviews: 15
      }
    }),
    prisma.user.create({
      data: {
        name: 'David Chen',
        email: 'david@example.com',
        password: hashedPassword,
        role: 'CUSTOMER',
        phone: '+1-555-0104',
        location: 'Portland, OR',
        bio: 'Caring for elderly parent, need reliable help',
        averageRating: 4.7,
        totalReviews: 20
      }
    })
  ])

  // Create workers
  const workers = await Promise.all([
    prisma.user.create({
      data: {
        name: 'John Smith',
        email: 'john@example.com',
        password: hashedPassword,
        role: 'WORKER',
        phone: '+1-555-0201',
        location: 'San Francisco, CA',
        bio: 'Experienced plumber with 8+ years in the trade',
        hourlyRate: 65,
        workRadius: 25,
        categories: [categories[1].id], // Handyman
        portfolioImages: [
          'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop'
        ],
        reliabilityScore: 95,
        averageRating: 4.9,
        totalReviews: 156
      }
    }),
    prisma.user.create({
      data: {
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        password: hashedPassword,
        role: 'WORKER',
        phone: '+1-555-0202',
        location: 'Austin, TX',
        bio: 'Licensed plumber and general contractor',
        hourlyRate: 75,
        workRadius: 30,
        categories: [categories[1].id], // Handyman
        portfolioImages: [
          'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'
        ],
        reliabilityScore: 98,
        averageRating: 5.0,
        totalReviews: 203
      }
    }),
    prisma.user.create({
      data: {
        name: 'Mike Rodriguez',
        email: 'mike@example.com',
        password: hashedPassword,
        role: 'WORKER',
        phone: '+1-555-0203',
        location: 'Seattle, WA',
        bio: 'Tech support specialist and computer repair expert',
        hourlyRate: 50,
        workRadius: 20,
        categories: [categories[0].id], // Tech Support
        portfolioImages: [],
        reliabilityScore: 92,
        averageRating: 4.7,
        totalReviews: 78
      }
    }),
    prisma.user.create({
      data: {
        name: 'Emma Rodriguez',
        email: 'emma@example.com',
        password: hashedPassword,
        role: 'WORKER',
        phone: '+1-555-0204',
        location: 'Denver, CO',
        bio: 'Professional cleaner with eco-friendly approach',
        hourlyRate: 35,
        workRadius: 15,
        categories: [categories[3].id, categories[4].id], // Cleaning, Yard Work
        portfolioImages: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
        ],
        reliabilityScore: 89,
        averageRating: 4.6,
        totalReviews: 94
      }
    })
  ])

  console.log('✅ Created users')

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@fetchhelp.com',
      password: hashedPassword,
      role: 'ADMIN',
      phone: '+1-555-0001',
      location: 'San Francisco, CA',
      bio: 'Platform administrator'
    }
  })

  console.log('✅ Created admin user')

  // Create jobs
  const jobs = await Promise.all([
    prisma.job.create({
      data: {
        title: 'Fix leaky kitchen faucet',
        description: 'My kitchen faucet has been dripping for weeks and it\'s getting worse. Need someone experienced with plumbing to fix it quickly. The faucet is a standard single-handle model.',
        budget: 150,
        budgetType: 'FIXED',
        location: 'San Francisco, CA',
        address: '123 Main St, San Francisco, CA 94102',
        isRemote: false,
        desiredDate: new Date('2024-02-15'),
        status: 'OPEN',
        posterId: customers[0].id,
        categoryId: categories[1].id,
        images: [
          'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop'
        ]
      }
    }),
    prisma.job.create({
      data: {
        title: 'Help move furniture to new apartment',
        description: 'Moving to a new apartment next weekend and need help with heavy furniture. Have a couch, dining table, dresser, and a few boxes. Truck not needed, just muscle!',
        budget: 300,
        budgetType: 'FIXED',
        location: 'Austin, TX',
        isRemote: false,
        desiredDate: new Date('2024-02-20'),
        status: 'OPEN',
        posterId: customers[1].id,
        categoryId: categories[2].id
      }
    }),
    prisma.job.create({
      data: {
        title: 'Set up home WiFi network',
        description: 'Just moved into a new house and need help setting up a reliable WiFi network. Have the router and modem, just need someone to configure everything properly.',
        budget: 75,
        budgetType: 'HOURLY',
        location: 'Seattle, WA',
        isRemote: false,
        desiredDate: new Date('2024-02-18'),
        status: 'OPEN',
        posterId: customers[2].id,
        categoryId: categories[0].id
      }
    }),
    prisma.job.create({
      data: {
        title: 'Weekly grocery pickup service',
        description: 'Looking for someone reliable to do weekly grocery shopping for elderly parent. Need someone trustworthy who can follow a shopping list and handle special dietary requirements.',
        budget: 25,
        budgetType: 'HOURLY',
        location: 'Portland, OR',
        isRemote: false,
        desiredDate: new Date('2024-02-16'),
        status: 'OPEN',
        posterId: customers[3].id,
        categoryId: categories[6].id
      }
    }),
    prisma.job.create({
      data: {
        title: 'Deep clean apartment before move-out',
        description: 'Need a thorough deep clean of 2-bedroom apartment before moving out. Kitchen, bathrooms, floors, windows - everything needs to be spotless for deposit return.',
        budget: 200,
        budgetType: 'FIXED',
        location: 'Denver, CO',
        isRemote: false,
        desiredDate: new Date('2024-02-25'),
        status: 'IN_PROGRESS',
        posterId: customers[0].id,
        categoryId: categories[3].id
      }
    }),
    prisma.job.create({
      data: {
        title: 'Install smart home devices',
        description: 'Need help installing and configuring smart thermostats, door locks, and security cameras. Have all the devices, just need technical expertise.',
        budget: 60,
        budgetType: 'HOURLY',
        location: 'San Francisco, CA',
        isRemote: false,
        desiredDate: new Date('2024-02-12'),
        status: 'COMPLETED',
        posterId: customers[1].id,
        categoryId: categories[0].id
      }
    })
  ])

  console.log('✅ Created jobs')

  // Create bids
  const bids = await Promise.all([
    // Bids for job 1 (Fix leaky faucet)
    prisma.bid.create({
      data: {
        amount: 125,
        estimatedHours: 2,
        message: 'I have 8 years of plumbing experience and can fix this quickly. I have all the necessary tools and can start tomorrow morning.',
        earliestStart: new Date('2024-02-12'),
        status: 'PENDING',
        jobId: jobs[0].id,
        bidderId: workers[0].id
      }
    }),
    prisma.bid.create({
      data: {
        amount: 140,
        estimatedHours: 1.5,
        message: 'Licensed plumber with 12 years experience. I can diagnose and fix the issue same day. Warranty included on all work.',
        earliestStart: new Date('2024-02-11'),
        status: 'PENDING',
        jobId: jobs[0].id,
        bidderId: workers[1].id
      }
    }),
    // Bids for job 2 (Moving help)
    prisma.bid.create({
      data: {
        amount: 280,
        estimatedHours: 4,
        message: 'Experienced mover with proper equipment. I can handle heavy furniture safely and efficiently.',
        earliestStart: new Date('2024-02-19'),
        status: 'PENDING',
        jobId: jobs[1].id,
        bidderId: workers[0].id
      }
    }),
    // Bids for job 3 (WiFi setup)
    prisma.bid.create({
      data: {
        amount: 70,
        estimatedHours: 2,
        message: 'IT professional with network setup expertise. I can optimize your WiFi for best coverage and speed.',
        earliestStart: new Date('2024-02-17'),
        status: 'PENDING',
        jobId: jobs[2].id,
        bidderId: workers[2].id
      }
    })
  ])

  console.log('✅ Created bids')

  // Create a contract for the completed job
  const contract = await prisma.contract.create({
    data: {
      totalAmount: 180,
      terms: 'Install and configure smart home devices as specified',
      status: 'COMPLETED',
      jobId: jobs[5].id,
      workerId: workers[2].id,
      completedAt: new Date('2024-01-20'),
      customerApproved: true,
      workerCompleted: true
    }
  })

  console.log('✅ Created contract')

  // Create reviews for the completed contract
  await Promise.all([
    prisma.review.create({
      data: {
        rating: 5,
        comment: 'Excellent work! Mike was professional, knowledgeable, and completed everything perfectly. Highly recommend!',
        contractId: contract.id,
        giverId: customers[1].id,
        receiverId: workers[2].id
      }
    }),
    prisma.review.create({
      data: {
        rating: 5,
        comment: 'Great customer! Clear communication and had everything ready. Easy to work with.',
        contractId: contract.id,
        giverId: workers[2].id,
        receiverId: customers[1].id
      }
    })
  ])

  console.log('✅ Created reviews')

  // Create some messages for the contract
  await Promise.all([
    prisma.message.create({
      data: {
        content: 'Hi! I can start the installation tomorrow morning. Do you have a preferred time?',
        type: 'TEXT',
        contractId: contract.id,
        senderId: workers[2].id,
        receiverId: customers[1].id
      }
    }),
    prisma.message.create({
      data: {
        content: 'Perfect! Anytime after 9 AM works for me. I\'ll be working from home.',
        type: 'TEXT',
        contractId: contract.id,
        senderId: customers[1].id,
        receiverId: workers[2].id,
        readAt: new Date()
      }
    }),
    prisma.message.create({
      data: {
        content: 'Great! I\'ll be there at 9:30 AM with all the necessary tools.',
        type: 'TEXT',
        contractId: contract.id,
        senderId: workers[2].id,
        receiverId: customers[1].id,
        readAt: new Date()
      }
    })
  ])

  console.log('✅ Created messages')

  console.log('🎉 Database seeded successfully!')
  console.log('\n📧 Test accounts created:')
  console.log('Admin: admin@fetchhelp.com / password123')
  console.log('Customer: alice@example.com / password123')
  console.log('Worker: john@example.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })