
import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";

import { AUTUMN_COLLECTION, formatEur } from "@/lib/collection";
import { useBag } from "@/lib/bag";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Maison Élan" },
      {
        name: "description",
        content: "Complete your Maison Élan order.",
      },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, totals } = useBag();
  const navigate = useNavigate();

  const [payment, setPayment] = useState("cod");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    area: "",
    address: "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = 5;
  const total = totals.saleSubtotal + deliveryFee;

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!items.length) {
      toast.error("Your shopping bag is empty.");
      return;
    }

    setSubmitting(true);

    const orderNumber = `ME-${Date.now().toString().slice(-8)}`;

    const order = {
      orderNumber,
      customer: form,
      payment,
      items: items.map((item) => {
        const piece = AUTUMN_COLLECTION.find(
          (product) => product.id === item.pieceId
        );

        return {
          name: piece?.name,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          price: piece?.salePrice,
        };
      }),
      subtotal: totals.saleSubtotal,
      deliveryFee,
      total,
      currency: "EUR",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        "maison-elan-last-order",
        JSON.stringify(order)
      );

      toast.success("Your order details have been saved.");

      navigate({
        to: "/order-success",
        search: { order: orderNumber },
      });
    } catch {
      toast.error("Unable to save your order. Please try again.");
      setSubmitting(false);
    }
  };

  if (!items.length) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <ShoppingBag className="mx-auto size-10 text-muted-foreground" />
        <h1 className="mt-6 font-serif text-4xl font-light">
          Your bag is empty
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Discover our Autumn Collection.
        </p>
        <Button asChild variant="editorial" className="mt-8">
          <Link to="/sales">Continue Shopping</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <Link
        to="/sales"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Continue Shopping
      </Link>

      <div className="mt-10">
        <p className="eyebrow-kicker text-primary">
          Maison Élan · Secure Checkout
        </p>
        <h1 className="mt-3 font-serif text-5xl font-light">
          Complete Your Order
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-12 grid gap-14 lg:grid-cols-12"
      >
        <div className="space-y-12 lg:col-span-7">

          <section>
            <h2 className="font-serif text-2xl">
              01. Contact Information
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className="checkout-input"
              />

              <input
                required
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className="checkout-input"
              />

              <input
                required
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="checkout-input sm:col-span-2"
              />

              <input
                required
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="checkout-input sm:col-span-2"
              />
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl">
              02. Delivery Address
            </h2>

            <div className="mt-6 space-y-4">
              <select
                required
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="checkout-input"
              >
                <option value="">Select Governorate</option>
                {[
                  "Beirut",
                  "Mount Lebanon",
                  "North Lebanon",
                  "Akkar",
                  "Bekaa",
                  "Baalbek-Hermel",
                  "South Lebanon",
                  "Nabatieh",
                ].map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>

              <input
                required
                placeholder="District / Area"
                value={form.area}
                onChange={(e) => updateField("area", e.target.value)}
                className="checkout-input"
              />

              <textarea
                required
                placeholder="Street, Building, Floor, Apartment..."
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                className="checkout-input min-h-28"
              />

              <textarea
                placeholder="Delivery notes (optional)"
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="checkout-input min-h-20"
              />
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl">
              03. Payment Method
            </h2>

            <div className="mt-6 space-y-3">

              <label className="flex cursor-pointer items-center gap-4 border border-border p-5">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={() => setPayment("cod")}
                />
                <div>
                  <p className="text-sm font-medium">
                    Cash on Delivery
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-center gap-4 border border-border p-5">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={payment === "online"}
                  onChange={() => setPayment("online")}
                />
                <div>
                  <p className="text-sm font-medium">
                    Online Payment
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Credit or debit card.
                  </p>
                </div>
              </label>

              {payment === "online" && (
                <p className="border border-border bg-surface-band p-4 text-xs leading-relaxed text-muted-foreground">
                  Online card payments will be available after connecting
                  a supported payment gateway.
                </p>
              )}
            </div>
          </section>
        </div>

        <aside className="h-fit border border-border bg-card p-6 lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="font-serif text-2xl">
            Order Summary
          </h2>

          <div className="mt-6 space-y-5">
            {items.map((item) => {
              const piece = AUTUMN_COLLECTION.find(
                (p) => p.id === item.pieceId
              );

              if (!piece) return null;

              return (
                <div
                  key={`${item.pieceId}-${item.size}-${item.color}`}
                  className="flex gap-4"
                >
                  <img
                    src={piece.image}
                    alt={piece.name}
                    className="h-24 w-20 object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-serif text-lg">{piece.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.color} · Size {item.size}
                    </p>
                    <p className="mt-2 text-sm">
                      Qty: {item.quantity}
                    </p>
                    <p className="mt-1 text-sm text-primary">
                      {formatEur(piece.salePrice * item.quantity)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 space-y-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatEur(totals.saleSubtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span>{formatEur(deliveryFee)}</span>
            </div>

            <div className="flex justify-between border-t border-border pt-4 font-serif text-xl">
              <span>Total</span>
              <span>{formatEur(total)}</span>
            </div>
          </div>

          <Button
            type="submit"
            variant="editorial"
            size="editorial"
            disabled={submitting}
            className="mt-7 w-full"
          >
            <Lock className="size-4" />
            {submitting ? "Processing..." : "Confirm Order"}
          </Button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            <Lock className="mr-1 inline size-3" />
            Your information is handled securely.
          </p>
        </aside>
      </form>
    </main>
  );
}
