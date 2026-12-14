// ─────────────────────────────────────────────────────────────
// Workspace access checks for pages and layouts
// ─────────────────────────────────────────────────────────────
//
// Server Actions already check membership before writing. This
// helper does the same for READS, so a signed-in user can only
// see workspaces they belong to.
//
// It shows a 404 (not a 403) so outsiders can't tell which
// workspace names exist.
// ─────────────────────────────────────────────────────────────

import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getAuthFromCookies } from "@/lib/auth";

export async function requireWorkspaceMember(workspaceSlug: string) {
    const userId = await getAuthFromCookies();
    if (!userId) notFound();

    const member = await db.member.findFirst({
        where: {
            userId,
            organization: { slug: workspaceSlug },
        },
        select: { userId: true, organizationId: true, role: true },
    });
    if (!member) notFound();

    return member;
}
