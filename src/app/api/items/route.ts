import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import Item from "@/models/itemModel";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

connect();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// GET — fetch all approved items for Browse Treasures
export async function GET() {
  try {
    const items = await Item.find({ status: "approved" }).sort({ createdAt: -1 });
    return NextResponse.json({ items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST — submit a new item listing
export async function POST(request: NextRequest) {
  try {
    // check login
    const token = request.cookies.get("token")?.value || "";
    if (!token) {
      return NextResponse.json({ error: "Login required" }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, process.env.TOKEN_SECRET!);
    const userId = decoded.id;
    const username = decoded.username;

    // parse form data
    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const imageFile = formData.get("image") as File;

    if (!title || !description || !category || !imageFile) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    // upload image to cloudinary
    const imageBuffer = await imageFile.arrayBuffer();
    const imageArray = Array.from(new Uint8Array(imageBuffer));
    const imageData = Buffer.from(imageArray);
    const imageBase64 = imageData.toString("base64");
    const imageMime = imageFile.type;
    const imageUri = `data:${imageMime};base64,${imageBase64}`;

    const uploadResult = await cloudinary.uploader.upload(imageUri, {
      folder: "kuru-kuru",
    });

    // save item to MongoDB
    const newItem = new Item({
      title,
      description,
      category,
      imageUrl: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
      listedBy: userId,
      listedByUsername: username,
      status: "pending",
    });

    await newItem.save();

    return NextResponse.json({
      message: "Item submitted for review!",
      item: newItem,
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}