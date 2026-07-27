import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("New Inquiry Received:", data);
    
    // Simulate network delay for UI transition
    await new Promise(resolve => setTimeout(resolve, 1500));

    return NextResponse.json({ success: true, message: "Inquiry received successfully." }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to process inquiry." }, { status: 400 });
  }
}
