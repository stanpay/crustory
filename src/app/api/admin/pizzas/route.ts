import { NextResponse } from "next/server";
import { PizzaKind } from "@prisma/client";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  kind: z.enum(["SIGNATURE", "MENU"]),
  name: z.string().trim().min(1, "이름을 입력해 주세요."),
  nameI18n: z.string().optional(),
  meta: z.string().optional(),
  metaI18n: z.string().optional(),
  description: z.string().optional(),
  descriptionI18n: z.string().optional(),
  priceLabel: z.string().optional(),
  priceLabelI18n: z.string().optional(),
  imageUrl: z.string().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(req.url);
    const kindRaw = searchParams.get("kind");
    const kind =
      kindRaw === "SIGNATURE" || kindRaw === "MENU" ? (kindRaw as PizzaKind) : undefined;

    const pizzas = await prisma.pizzaItem.findMany({
      where: kind ? { kind } : undefined,
      orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return NextResponse.json({ pizzas });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error(e);
    return NextResponse.json({ error: "피자 목록 조회 실패" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = createSchema.parse(await req.json());

    let sortOrder = body.sortOrder;
    if (sortOrder === undefined) {
      const last = await prisma.pizzaItem.findFirst({
        where: { kind: body.kind },
        orderBy: { sortOrder: "desc" },
        select: { sortOrder: true },
      });
      sortOrder = (last?.sortOrder ?? -1) + 1;
    }

    const pizza = await prisma.pizzaItem.create({
      data: {
        kind: body.kind,
        name: body.name.trim(),
        nameI18n: body.nameI18n?.trim() || "{}",
        meta: body.meta?.trim() || "",
        metaI18n: body.metaI18n?.trim() || "{}",
        description: body.description?.trim() || "",
        descriptionI18n: body.descriptionI18n?.trim() || "{}",
        priceLabel: body.priceLabel?.trim() || "",
        priceLabelI18n: body.priceLabelI18n?.trim() || "{}",
        imageUrl: body.imageUrl?.trim() || "",
        published: body.published ?? true,
        sortOrder,
      },
    });

    return NextResponse.json({ pizza }, { status: 201 });
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: e.issues[0]?.message || "입력값을 확인해 주세요." },
        { status: 400 },
      );
    }
    console.error(e);
    return NextResponse.json({ error: "피자 등록 실패" }, { status: 500 });
  }
}
