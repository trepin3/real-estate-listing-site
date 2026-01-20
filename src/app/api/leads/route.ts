import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyNewLead } from "@/lib/notifications";
import { formatPrice } from "@/lib/utils";

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      include: {
        property: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(leads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.name || !data.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Get property details if propertyId is provided
    let property = null;
    if (data.propertyId) {
      property = await prisma.property.findUnique({
        where: { id: data.propertyId },
        select: {
          id: true,
          title: true,
          address: true,
          city: true,
          state: true,
          price: true,
        },
      });
    }

    // Create the lead
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        message: data.message || null,
        propertyId: data.propertyId || null,
        source: data.source || "website",
      },
      include: {
        property: true,
      },
    });

    // Get notification settings
    const settings = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    // Send notifications (email and optionally SMS)
    if (settings) {
      const notificationData = {
        leadName: lead.name,
        leadEmail: lead.email,
        leadPhone: lead.phone || undefined,
        message: lead.message || undefined,
        propertyTitle: property?.title,
        propertyAddress: property
          ? `${property.address}, ${property.city}, ${property.state}`
          : undefined,
        propertyPrice: property
          ? formatPrice(property.price.toString())
          : undefined,
        timestamp: lead.createdAt,
      };

      // Override notification recipients if set in settings
      if (settings.notificationEmail && settings.enableEmailNotifications) {
        process.env.NOTIFICATION_EMAIL = settings.notificationEmail;
      }
      if (settings.notificationPhone && settings.enableSmsNotifications) {
        process.env.NOTIFICATION_PHONE_NUMBER = settings.notificationPhone;
      }

      // Send notifications asynchronously (don't block the response)
      notifyNewLead(notificationData).catch((err) => {
        console.error("Failed to send notifications:", err);
      });
    }

    return NextResponse.json(lead);
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}
