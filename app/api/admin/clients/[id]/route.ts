import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Client from "@/models/Client";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id } = params;

    await dbConnect();

    // Verify client belongs to this admin
    const client = await Client.findOne({ _id: id, adminId: session.user.id });
    
    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    // Handle new remark
    if (body.newRemark) {
      client.remarks.push({
        text: body.newRemark,
        createdAt: new Date(),
      });
      delete body.newRemark;
    }

    // Update other fields
    Object.keys(body).forEach((key) => {
      if (key !== "remarks") {
        (client as any)[key] = body[key];
      }
    });

    await client.save();

    return NextResponse.json({ client });
  } catch (error) {
    console.error("Error updating client:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    await dbConnect();

    const client = await Client.findOneAndDelete({ 
      _id: id, 
      adminId: session.user.id 
    });

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Client deleted successfully" });
  } catch (error) {
    console.error("Error deleting client:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
