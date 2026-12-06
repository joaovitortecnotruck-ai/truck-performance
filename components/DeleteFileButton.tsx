"use client";

import { Trash2 } from "lucide-react";

export function DeleteFileButton({
  action,
  orderNumber,
  orderId,
  fileId,
}: {
  action: (formData: FormData) => void;
  orderNumber: string;
  orderId: string;
  fileId: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Excluir este arquivo? Essa ação não pode ser desfeita.")) e.preventDefault();
      }}
    >
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="fileId" value={fileId} />
      <button type="submit" title="Excluir arquivo" className="flex items-center gap-1 text-ink-500 hover:text-red-400">
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
