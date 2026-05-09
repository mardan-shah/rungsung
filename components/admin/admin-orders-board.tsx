"use client";

import { useState } from "react";
import { X } from "lucide-react";

type OrderStatus = "In Progress" | "In Shipment" | "Delivered" | "Cancelled";

type OrderRecord = {
  id: string;
  line: string;
  client: string;
  status: OrderStatus;
  amount: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

const statusTone: Record<OrderStatus, string> = {
  "In Progress": "bg-accent-soft/55 text-accent",
  "In Shipment": "bg-brand-soft/65 text-brand",
  Delivered: "bg-[#e6f4ea] text-[#1c6b3c]",
  Cancelled: "bg-[#fce8e6] text-[#a53030]",
};

const initialOrders: OrderRecord[] = [
  {
    id: "#RS-1044",
    line: "Luxury Pret",
    client: "Nadia A.",
    status: "In Progress",
    amount: "Rs. 68,000",
    phone: "+92 301 4456789",
    email: "nadia.a@clientmail.com",
    address: "41-B Gulberg III, Lahore, Punjab, Pakistan",
    notes: "Awaiting finishing inspection before dispatch.",
  },
  {
    id: "#RS-1043",
    line: "Bridal Consultation",
    client: "Misha S.",
    status: "In Shipment",
    amount: "Rs. 240,000",
    phone: "+92 333 8819900",
    email: "misha.studio@clientmail.com",
    address: "Penthouse 9, Ocean Towers, Clifton Block 5, Karachi, Sindh, Pakistan",
    notes: "Courier booked with garment insurance and signature required.",
  },
  {
    id: "#RS-1042",
    line: "Formal Edit",
    client: "Sara K.",
    status: "Delivered",
    amount: "Rs. 56,000",
    phone: "+92 300 7102233",
    email: "sara.k@clientmail.com",
    address: "12 Canal View, Model Town, Lahore, Punjab, Pakistan",
    notes: "Client confirmed receipt and fit.",
  },
  {
    id: "#RS-1041",
    line: "Custom Occasionwear",
    client: "Areeba H.",
    status: "Cancelled",
    amount: "Rs. 135,000",
    phone: "+92 321 5534400",
    email: "areeba.h@clientmail.com",
    address: "House 88, F-7/2, Islamabad Capital Territory, Pakistan",
    notes: "Order cancelled after consultation revision request expired.",
  },
];

export function AdminOrdersBoard() {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedOrder = orders.find((order) => order.id === selectedId) ?? null;

  function updateStatus(id: string, nextStatus: OrderStatus) {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status: nextStatus } : order)),
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-outline-soft/35 text-ink-muted">
            <tr>
              <th className="py-3 font-medium">Order</th>
              <th className="py-3 font-medium">Line</th>
              <th className="py-3 font-medium">Client</th>
              <th className="py-3 font-medium">Status</th>
              <th className="py-3 text-right font-medium">Value</th>
              <th className="py-3 text-right font-medium">Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-outline-soft/20 last:border-b-0">
                <td className="py-4 font-medium text-ink">{order.id}</td>
                <td className="py-4 text-ink-muted">{order.line}</td>
                <td className="py-4 text-ink-muted">{order.client}</td>
                <td className="py-4">
                  <select
                    aria-label={`${order.id} status`}
                    className={`rounded-full border-0 px-3 py-1 text-xs font-medium focus:outline-none ${statusTone[order.status]}`}
                    onChange={(event) => updateStatus(order.id, event.target.value as OrderStatus)}
                    value={order.status}
                  >
                    <option>In Progress</option>
                    <option>In Shipment</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
                <td className="py-4 text-right text-ink">{order.amount}</td>
                <td className="py-4 text-right">
                  <button
                    className="text-sm font-medium text-brand transition-colors hover:text-brand-strong"
                    onClick={() => setSelectedId(order.id)}
                    type="button"
                  >
                    View client
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-[0.5rem] bg-paper p-6 shadow-[0_30px_80px_rgba(30,27,19,0.18)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">{selectedOrder.id}</p>
                <h3 className="mt-2 font-heading text-2xl text-ink">{selectedOrder.client}</h3>
                <p className="mt-1 text-sm text-ink-muted">{selectedOrder.line}</p>
              </div>
              <button
                aria-label="Close client details"
                className="rounded-full bg-paper-soft p-2 text-ink-muted transition-colors hover:text-ink"
                onClick={() => setSelectedId(null)}
                type="button"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[0.4rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Phone</p>
                <p className="mt-2 text-sm text-ink">{selectedOrder.phone}</p>
              </div>
              <div className="rounded-[0.4rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Email</p>
                <p className="mt-2 text-sm text-ink">{selectedOrder.email}</p>
              </div>
              <div className="rounded-[0.4rem] bg-paper-soft p-4 sm:col-span-2">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Address</p>
                <p className="mt-2 text-sm leading-7 text-ink">{selectedOrder.address}</p>
              </div>
              <div className="rounded-[0.4rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Status</p>
                <p className="mt-2 text-sm text-ink">{selectedOrder.status}</p>
              </div>
              <div className="rounded-[0.4rem] bg-paper-soft p-4">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Order Value</p>
                <p className="mt-2 text-sm text-ink">{selectedOrder.amount}</p>
              </div>
            </div>

            <div className="mt-6 rounded-[0.4rem] border border-outline-soft/35 p-4">
              <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">Internal Note</p>
              <p className="mt-3 text-sm leading-7 text-ink-muted">{selectedOrder.notes}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
