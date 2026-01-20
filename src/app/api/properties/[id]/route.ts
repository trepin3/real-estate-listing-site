import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const property = await prisma.property.findUnique({
      where: { id: params.id },
      include: {
        images: {
          orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
        },
      },
    });

    if (!property) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(property);
  } catch (error) {
    console.error("Error fetching property:", error);
    return NextResponse.json(
      { error: "Failed to fetch property" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();
    const { images, ...propertyData } = data;

    // Update property
    const property = await prisma.property.update({
      where: { id: params.id },
      data: propertyData,
    });

    // Handle images: Delete existing and recreate
    if (images) {
      // Delete existing images not in the new list
      const existingImageIds = images
        .filter((img: any) => img.id)
        .map((img: any) => img.id);

      await prisma.propertyImage.deleteMany({
        where: {
          propertyId: params.id,
          id: { notIn: existingImageIds },
        },
      });

      // Upsert images
      for (const img of images) {
        if (img.id) {
          await prisma.propertyImage.update({
            where: { id: img.id },
            data: {
              url: img.url,
              altText: img.altText,
              isPrimary: img.isPrimary,
              sortOrder: img.sortOrder,
            },
          });
        } else {
          await prisma.propertyImage.create({
            data: {
              propertyId: params.id,
              url: img.url,
              altText: img.altText,
              isPrimary: img.isPrimary,
              sortOrder: img.sortOrder,
            },
          });
        }
      }
    }

    const updatedProperty = await prisma.property.findUnique({
      where: { id: params.id },
      include: { images: true },
    });

    return NextResponse.json(updatedProperty);
  } catch (error) {
    console.error("Error updating property:", error);
    return NextResponse.json(
      { error: "Failed to update property" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Images will be cascade deleted due to schema relation
    await prisma.property.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting property:", error);
    return NextResponse.json(
      { error: "Failed to delete property" },
      { status: 500 }
    );
  }
}
