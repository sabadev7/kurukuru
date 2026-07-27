import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import Pledge from "@/models/pledgeModel";
import jwt from "jsonwebtoken";

connect();

export async function GET() {
  try {
    const count = await Pledge.countDocuments();
    return NextResponse.json({ count });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value || "";

    if (!token) {
      return NextResponse.json({ error: "not logged in" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, process.env.TOKEN_SECRET!);
    const userId = decoded.id;

    const existing = await Pledge.findOne({ userId });
    if (existing) {
      return NextResponse.json({ error: "already pledged" }, { status: 400 });
    }

    await new Pledge({ userId }).save();
    const count = await Pledge.countDocuments();
    return NextResponse.json({ count });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}