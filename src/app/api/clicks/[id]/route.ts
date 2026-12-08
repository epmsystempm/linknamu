import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/profile";

// 링크 하나의 클릭 수를 1 늘린다
export async function POST(_request: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  if (!links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "없는 링크입니다" }, { status: 404 });
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다" }, { status: 500 });
  }
}
