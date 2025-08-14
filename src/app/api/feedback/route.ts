import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const feedback = await prisma.feedback.create({
      data: {
        name: data.name,
        email: data.email,
        satisfaction: data.satisfaction,
        technicalSkills: data.technicalSkills,
        communication: data.communication,
        requirements: data.requirements,
        timeliness: data.timeliness,
        liked: data.liked,
        improvements: data.improvements,
        recommend: data.recommend,
        comments: data.comments,
      },
    })
    
    return NextResponse.json({ success: true, id: feedback.id })
  } catch (error) {
    console.error('Error saving feedback:', error)
    return NextResponse.json(
      { error: 'Failed to save feedback' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check for admin authentication
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const feedbacks = await prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
    })
    
    return NextResponse.json(feedbacks)
  } catch (error) {
    console.error('Error fetching feedback:', error)
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    )
  }
}