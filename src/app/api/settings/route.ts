import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  try {
    let settings = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: { id: "default" },
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();

    const settings = await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {
        companyName: data.companyName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        ctaText: data.ctaText,
        aboutText: data.aboutText || null,
        address: data.address || null,
        facebookUrl: data.facebookUrl || null,
        instagramUrl: data.instagramUrl || null,
        notificationEmail: data.notificationEmail || null,
        notificationPhone: data.notificationPhone || null,
        enableEmailNotifications: data.enableEmailNotifications ?? true,
        enableSmsNotifications: data.enableSmsNotifications ?? false,
      },
      create: {
        id: "default",
        companyName: data.companyName,
        phoneNumber: data.phoneNumber,
        email: data.email,
        ctaText: data.ctaText,
        aboutText: data.aboutText,
        address: data.address,
        facebookUrl: data.facebookUrl,
        instagramUrl: data.instagramUrl,
        notificationEmail: data.notificationEmail,
        notificationPhone: data.notificationPhone,
        enableEmailNotifications: data.enableEmailNotifications ?? true,
        enableSmsNotifications: data.enableSmsNotifications ?? false,
      },
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Error updating settings:", error);
    return NextResponse.json(
      { error: "Failed to update settings" },
      { status: 500 }
    );
  }
}
