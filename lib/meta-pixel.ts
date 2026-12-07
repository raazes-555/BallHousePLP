type PurchaseEvent = {
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  value: number;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackMetaPurchase({
  orderId,
  productId,
  productName,
  quantity,
  value,
}: PurchaseEvent) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  window.fbq(
    "track",
    "Purchase",
    {
      content_ids: [productId],
      content_name: productName,
      content_type: "product",
      currency: "NPR",
      num_items: quantity,
      value,
    },
    { eventID: orderId },
  );
}
