import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { text } = await req.json();
        if (!text) {
            return NextResponse.json({ error: "Text is required" }, { status: 400 });
        }
        const newItem = await prisma.list.create({
            data: {
                text
            }
        })
        return NextResponse.json(newItem, { status: 201 });
    }
    catch (error) {
        console.error("Error creating item:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const items = await prisma.list.findMany({});
        return NextResponse.json(items, { status: 200 });
    }
    catch (error) {
        console.error("Error fetching items:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}