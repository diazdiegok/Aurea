import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteSettings, setChristmasMode } from "@/lib/site-settings";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  return NextResponse.json(await getSiteSettings());
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  if (typeof body.christmasMode !== "boolean") {
    return NextResponse.json(
      { error: "Indicá si el modo Navidad va activado o desactivado" },
      { status: 400 }
    );
  }

  const settings = await setChristmasMode(body.christmasMode);
  revalidatePath("/", "layout");
  return NextResponse.json(settings);
}
