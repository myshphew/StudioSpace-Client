"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api, ApiError, errorMessage } from "@/lib/api";
import type { ListingStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Target {
  id: string;
  name: string;
  status: ListingStatus;
}

const NEWS: Record<ListingStatus, { title: string; description: string }> = {
  active: { title: "Your studio is live.", description: "Creators can find it and send requests." },
  paused: {
    title: "Studio paused.",
    description: "It takes no new booking requests until you reopen it.",
  },
  archived: {
    title: "Studio archived.",
    description: "Only you can see it now. Restore it whenever you like.",
  },
  draft: { title: "Moved to drafts.", description: "Only you can see it now." },
};

/** Publish, pause, reopen or archive a studio, with a toast for the result. */
export function useStatusChange(onDone: () => Promise<unknown>) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const change = async (studio: Target, status: ListingStatus) => {
    setBusy(true);
    try {
      await api(`/studios/${studio.id}`, { method: "PATCH", body: { status } });
      await onDone();
      toast.success(NEWS[status].title, { description: NEWS[status].description });
    } catch (error) {
      const missing = error instanceof ApiError ? Object.values(error.fields)[0] : undefined;
      if (missing) {
        toast.error(`${studio.name} isn't ready to publish.`, {
          description: missing,
          action: { label: "Update", onClick: () => router.push(`/studios/edit/${studio.id}`) },
        });
      } else {
        toast.error(errorMessage(error));
      }
    }
    setBusy(false);
  };

  return { change, busy };
}

/** Asks first, because a deleted studio can't be brought back. */
export function DeleteStudioDialog({
  studio,
  open,
  onOpenChange,
  onDeleted,
}: {
  studio: Target;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const remove = async () => {
    setBusy(true);
    setProblem("");
    try {
      await api(`/studios/${studio.id}`, { method: "DELETE" });
      onOpenChange(false);
      toast.success("Studio deleted.", { description: `${studio.name} is gone for good.` });
      await onDeleted();
    } catch (error) {
      setProblem(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        setProblem("");
        onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this studio?</DialogTitle>
          <DialogDescription>
            <strong className="font-semibold text-neutral-950">{studio.name}</strong> and its
            reviews will be removed for good, and requests still waiting for an answer will be
            cancelled. This can&rsquo;t be undone.
          </DialogDescription>
        </DialogHeader>
        {problem ? (
          <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
            {problem}
          </p>
        ) : null}
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={busy}>
            Keep Studio
          </Button>
          <Button variant="dark" onClick={remove} disabled={busy}>
            {busy ? "Deleting..." : "Delete Studio"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
