import { NextResponse } from "next/server";

interface EnquiryBody {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: EnquiryBody = await request.json();

    const { name, email, company, phone, message } = body;

    if (!name || !email || !company || !message) {
      return NextResponse.json(
        {
          message:
            "Name, email, company, and requirements are required.",
        },
        { status: 400 }
      );
    }

    console.log("New enterprise enquiry:", {
      name,
      email,
      company,
      phone,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        message: "Invalid request.",
      },
      { status: 400 }
    );
  }
}