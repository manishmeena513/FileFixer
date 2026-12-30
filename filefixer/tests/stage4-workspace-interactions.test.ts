import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { useFileStore } from "../src/stores/fileStore.js";
import {
  isAcceptedWorkspaceFile,
  describePlannedOperation,
  getTabCompatibleWithFile,
} from "../src/components/workspace/workspaceTypes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

function makeDummyFile(name: string, type: string, bytes = 256): File {
  const payload = new Uint8Array(bytes).fill(65);
  return new File([payload], name, { type });
}

describe("Stage 4: Workspace & File Interactions Verification", () => {
  beforeEach(() => {
    useFileStore.getState().clearFiles();
    useFileStore.getState().clearDownloads();
    useFileStore.getState().setActiveProjectId(null);
  });

  describe("1. FileStore Queue, Selection, Reordering, Error & Undo/Redo", () => {
    it("1.1 stages multiple files, tracks activeFileId, and reorders up/down within bounds", () => {
      const store = useFileStore.getState();
      const added = store.addFiles([
        makeDummyFile("alpha.png", "image/png"),
        makeDummyFile("beta.jpg", "image/jpeg"),
        makeDummyFile("gamma.pdf", "application/pdf"),
      ]);

      assert.strictEqual(added.length, 3);
      assert.strictEqual(useFileStore.getState().activeFileId, added[0].id);

      // Reorder second file up -> [beta, alpha, gamma]
      store.moveFile(added[1].id, "up");
      assert.deepStrictEqual(
        useFileStore.getState().files.map((f) => f.name),
        ["beta.jpg", "alpha.png", "gamma.pdf"]
      );

      // Boundary move-up on index 0 is a no-op
      store.moveFile(added[1].id, "up");
      assert.deepStrictEqual(
        useFileStore.getState().files.map((f) => f.name),
        ["beta.jpg", "alpha.png", "gamma.pdf"]
      );

      // Move alpha down -> [beta, gamma, alpha]
      store.moveFile(added[0].id, "down");
      assert.deepStrictEqual(
        useFileStore.getState().files.map((f) => f.name),
        ["beta.jpg", "gamma.pdf", "alpha.png"]
      );

      // Removing active file transfers selection cleanly and clearFiles empties queue
      store.setActiveFileId(added[1].id);
      store.removeFile(added[1].id);
      assert.strictEqual(useFileStore.getState().files.length, 2);
      assert.strictEqual(useFileStore.getState().activeFileId, added[2].id);

      store.clearFiles();
      assert.strictEqual(useFileStore.getState().files.length, 0);
      assert.strictEqual(useFileStore.getState().activeFileId, null);
    });

    it("1.2 updates processing/error states, resets failed items, and supports undo/redo history", () => {
      const store = useFileStore.getState();
      const [item] = store.addFiles([makeDummyFile("photo.jpg", "image/jpeg", 1024)]);

      store.updateStatus(item.id, "processing");
      assert.strictEqual(useFileStore.getState().files[0].status, "processing");

      store.updateStatus(item.id, "error", "Corrupt JPEG marker");
      assert.strictEqual(useFileStore.getState().files[0].status, "error");
      assert.strictEqual(
        useFileStore.getState().files[0].error,
        "Corrupt JPEG marker"
      );

      store.retryFailed();
      assert.strictEqual(useFileStore.getState().files[0].status, "idle");
      assert.strictEqual(useFileStore.getState().files[0].error, undefined);

      // History push + undo + redo
      const nextFile = makeDummyFile("photo.webp", "image/webp", 400);
      store.pushFileHistory(item.id, "Convert to WEBP", nextFile, nextFile, "photo.webp", 800, 600);
      store.setOutput(item.id, nextFile, "photo.webp", 400, 800, 600);

      assert.strictEqual(store.undo(item.id), true);
      assert.strictEqual(useFileStore.getState().files[0].name, "photo.jpg");

      assert.strictEqual(store.redo(item.id), true);
      assert.strictEqual(useFileStore.getState().files[0].name, "photo.webp");
      assert.strictEqual(useFileStore.getState().files[0].outputSize, 400);
    });
  });

  describe("2. Workspace Format Validation & Planned Operation Summaries", () => {
    it("2.1 accepts supported images and PDFs (even without MIME) while rejecting unsupported types", () => {
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "hero.png", type: "image/png" }), true);
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "scan.webp", type: "image/webp" }), true);
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "icon.svg", type: "image/svg+xml" }), true);
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "doc.pdf", type: "" }), true);

      assert.strictEqual(isAcceptedWorkspaceFile({ name: "notes.txt", type: "text/plain" }), false);
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "archive.zip", type: "application/zip" }), false);
      assert.strictEqual(isAcceptedWorkspaceFile({ name: "script.exe", type: "application/x-msdownload" }), false);
    });

    it("2.2 prevents silent no-ops on PDFs across image-only tabs while allowing Optimize", () => {
      const pdfFile = useFileStore
        .getState()
        .addFiles([makeDummyFile("contract.pdf", "application/pdf", 2048)])[0];

      assert.strictEqual(getTabCompatibleWithFile("optimize", pdfFile), true);
      assert.strictEqual(getTabCompatibleWithFile("deliver", pdfFile), true);
      assert.strictEqual(getTabCompatibleWithFile("transform", pdfFile), false);
      assert.strictEqual(getTabCompatibleWithFile("convert", pdfFile), false);
      assert.strictEqual(getTabCompatibleWithFile("privacy", pdfFile), false);

      const optPlan = describePlannedOperation({
        activeFile: pdfFile,
        activeTab: "optimize",
        qualityPct: 82,
        useTargetSize: false,
        targetSizeMB: 1,
        targetWidth: 1920,
        targetHeight: 1080,
        targetFormat: "image/webp",
      });
      assert.strictEqual(optPlan.canExecute, true);
      assert.match(optPlan.ctaLabel, /Compress PDF/i);

      for (const tab of ["transform", "convert", "privacy"] as const) {
        const plan = describePlannedOperation({
          activeFile: pdfFile,
          activeTab: tab,
          qualityPct: 82,
          useTargetSize: false,
          targetSizeMB: 1,
          targetWidth: 1920,
          targetHeight: 1080,
          targetFormat: "image/webp",
        });
        assert.strictEqual(plan.canExecute, false, `PDF should not silently execute ${tab}`);
        assert.ok(plan.incompatibleReason, `PDF ${tab} must explain incompatibleReason`);
      }
    });
  });

  describe("3. Anti-AI Cleanup, Accessibility & Modular Bench Standards", () => {
    const workspaceFiles = [
      "src/components/workspace/WorkspaceView.tsx",
      "src/components/workspace/WorkspaceFileTray.tsx",
      "src/components/workspace/WorkspaceCanvas.tsx",
      "src/components/workspace/WorkspaceOperationsDock.tsx",
      "src/components/workspace/WorkspaceDrawer.tsx",
    ];

    it("3.1 removes all Sparkles icons across Workspace components", () => {
      for (const rel of workspaceFiles) {
        const src = fs.readFileSync(path.join(rootDir, rel), "utf-8");
        assert.ok(!src.includes("Sparkles"), `${rel} must not contain decorative Sparkles icon`);
      }
    });

    it("3.2 eliminates sub-12px (text-[10px]/text-[11px]) labels in Drawer, FileCard, and BeforeAfter", () => {
      for (const rel of [
        "src/components/workspace/WorkspaceDrawer.tsx",
        "src/components/upload/FileCard.tsx",
        "src/components/results/BeforeAfter.tsx",
      ]) {
        const src = fs.readFileSync(path.join(rootDir, rel), "utf-8");
        assert.ok(!src.includes("text-[10px]"), `${rel} must not use text-[10px]`);
        assert.ok(!src.includes("text-[11px]"), `${rel} must not use text-[11px]`);
      }
    });

    it("3.3 DropZone avoids nested Link+Button elements and exposes aria-live error feedback", () => {
      const src = fs.readFileSync(path.join(rootDir, "src/components/upload/DropZone.tsx"), "utf-8");
      assert.ok(!src.includes("<Link href={browseHref}>\n            <Button"), "DropZone must not nest Button inside Link");
      assert.ok(src.includes('aria-live="polite"'), "DropZone validation alert must set aria-live='polite'");
    });

    it("3.4 WorkspaceOperationsDock implements accessible tablist/tab/tabpanel keyboard semantics", () => {
      const src = fs.readFileSync(
        path.join(rootDir, "src/components/workspace/WorkspaceOperationsDock.tsx"),
        "utf-8"
      );
      assert.ok(src.includes('role="tablist"'));
      assert.ok(src.includes('role="tab"'));
      assert.ok(src.includes('role="tabpanel"'));
      assert.ok(src.includes("ArrowRight") && src.includes("ArrowLeft"));
    });
  });
});
