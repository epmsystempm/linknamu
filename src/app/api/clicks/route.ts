import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/profile";

export const dynamic = "force-dynamic";

// 모든 링크의 현재 클릭 수를 한 번에 돌려준다: { [linkId]: count }
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts: Record<string, number> = {};
    for (const link of links) counts[link.id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다" }, { status: 500 });
  }
}
