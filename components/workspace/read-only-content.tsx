"use client";

// ─────────────────────────────────────────────────────────────
// Read-only document body for public share links
// ─────────────────────────────────────────────────────────────
//
// Stored page HTML is rendered through the same Tiptap schema as
// the editor instead of being injected as raw HTML. Tiptap only
// keeps the nodes and attributes the editor supports, so scripts,
// event handlers (onerror, onclick…) and unknown tags are dropped.
// ─────────────────────────────────────────────────────────────

import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import { getExtensions } from "@/components/editor/extensions";
import "@/components/editor/editor.css";

export default function ReadOnlyContent({ html }: { html: string }) {
    const editor = useEditor({
        extensions: getExtensions(),
        content: html,
        editable: false,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: "prose prose-lg prose-gray max-w-none focus:outline-none",
            },
        },
    });

    return <EditorContent editor={editor} />;
}
