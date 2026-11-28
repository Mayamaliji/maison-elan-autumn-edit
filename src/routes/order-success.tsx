
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/order-success")({
  validateSearch: (search: Record<string, unknown>) => ({
    order: typeof search.order === "string" ? search.order : "",
  }),
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const { order } = Route.useSearch();

  const savedOrder = (() => {
    try {
      const raw = localStorage.getItem("maison-elan-last-order");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const isValidOrder =
    savedOrder && savedOrder.orderNumber === order && order.length > 0;

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      <CheckCircle2 className="size-16 text-primary" strokeWidth={1} />

      <p className="mt-8 eyebrow-kicker text-primary">
        Maison Élan · Order Confirmation
      </p>

      <h1 className="mt-4 font-serif text-5xl font-light">
        Thank You
      </h1>

      <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Your order details have been saved. Thank you for choosing Maison Élan.
      </p>

      {isValidOrder ? (
        <div className="mt-10 w-full border border-border bg-card p-7 text-left">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Order Number
            </span>
            <span className="font-medium">{order}</span>
          </div>

          <div className="mt-5 flex justify-between text-sm">
            <span className="text-muted-foreground">Customer</span>
            <span>{savedOrder.customer.firstName} {savedOrder.customer.lastName}</span>
          </div>

          <div className="mt-4 flex justify-between text-sm">
            <span className="text-muted-foreground">Payment</span>
            <span>
              {savedOrder.payment === "cod"
                ? "Cash on Delivery"
                : "Online Payment – Pending"}
            </span>
          </div>

          <div className="mt-4 flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            <span>{savedOrder.customer.city}</span>
          </div>

          <div className="mt-5 flex justify-between border-t border-border pt-5 font-serif text-xl">
            <span>Total</span>
            <span>€{savedOrder.total}</span>
          </div>
        </div>
      ) : (
        <p className="mt-8 text-sm text-muted-foreground">
          No order details were found in this browser.
        </p>
      )}

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Button variant="editorial" size="editorial" asChild>
          <Link to="/sales">
            Continue Shopping <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>

        <Button variant="editorialOutline" size="editorial" asChild>
          <Link to="/">
            Back to Home
          </Link>
        </Button>
      </div>
    </main>
  );
}
