import React from "react";
import SidebarServer from "@/components/workspace/sidebar-server";
import { requireWorkspaceMember } from "@/lib/access";

export default async function WorkspaceIdLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ workspaceId: string }>;
}) {
    const { workspaceId } = await params;

    // Only members of this workspace can open it (404 otherwise)
    await requireWorkspaceMember(workspaceId);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar (Notion style) */}
            <SidebarServer workspaceId={workspaceId} />

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
