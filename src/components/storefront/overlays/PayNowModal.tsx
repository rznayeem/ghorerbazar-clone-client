"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { apiRequest } from "@/lib/api";
import { formatTaka } from "@/lib/formatters";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface PaymentGatewayOption {
  id: "BKASH" | "NAGAD" | "SSLCOMMERZ";
  name: string;
  description: string;
  color: string;
}

export default function PayNowModal() {
  const { payNowOrderNo, closePayNowModal, showToast } = useStore();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [amount, setAmount] = useState(0);
  const [gateways, setGateways] = useState<PaymentGatewayOption[]>([]);
  const [selectedGateway, setSelectedGateway] = useState<"BKASH" | "NAGAD" | "SSLCOMMERZ">("BKASH");
  const [successRef, setSuccessRef] = useState<string | null>(null);

  useEffect(() => {
    if (!payNowOrderNo) {
      setSuccessRef(null);
      return;
    }
    setLoading(true);
    apiRequest<{ success: boolean; totalAmount: number; gateways: PaymentGatewayOption[] }>(
      `/api/orders/${encodeURIComponent(payNowOrderNo)}/payment-options`
    )
      .then((res) => {
        setAmount(res.totalAmount);
        setGateways(res.gateways || []);
        if (res.gateways?.[0]) setSelectedGateway(res.gateways[0].id);
      })
      .catch((err) => {
        showToast(err instanceof Error ? err.message : "Could not load payment options", "error");
        closePayNowModal();
      })
      .finally(() => setLoading(false));
  }, [payNowOrderNo, closePayNowModal, showToast]);

  const handleConfirmPayNow = async () => {
    if (!payNowOrderNo) return;
    setSubmitting(true);
    try {
      const res = await apiRequest<{
        success: boolean;
        redirectUrl?: string;
        paymentRef: string;
        message: string;
      }>(`/api/orders/${encodeURIComponent(payNowOrderNo)}/pay-now`, {
        method: "POST",
        skipRevalidate: true,
        body: JSON.stringify({ gateway: selectedGateway }),
      });
      if (res.redirectUrl) {
        window.location.href = res.redirectUrl;
        return;
      }
      setSuccessRef(res.paymentRef);
      showToast(res.message, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Payment failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={Boolean(payNowOrderNo)} onOpenChange={(open) => !open && closePayNowModal()}>
      <DialogContent className="max-w-md p-0">
        <DialogHeader className="bg-[#1e1e1e] text-white">
          <DialogTitle className="flex items-center gap-2 text-sm text-white">
            <CreditCard className="w-5 h-5 text-[#ff9149]" />
            Pay Online — {payNowOrderNo}
          </DialogTitle>
        </DialogHeader>

        <div className="p-5">
          {loading ? (
            <div className="py-8 text-center text-sm text-[#78716c]">
              Loading payment gateways...
            </div>
          ) : successRef ? (
            <div className="py-4 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#34be82] mx-auto" />
              <h4 className="text-lg font-bold text-[#1e1e1e]">Payment Confirmed!</h4>
              <p className="text-xs text-[#5a5550]">
                Reference: <strong className="text-[#1e1e1e]">{successRef}</strong>
              </p>
              <Button type="button" variant="primary" onClick={closePayNowModal} className="w-full">
                Done
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 bg-[#fdf6ee] rounded-xl flex items-center justify-between border border-[#ede2d6]">
                <span className="text-xs font-semibold text-[#5a5550]">Payable Amount</span>
                <span className="text-lg font-extrabold text-[#b84e0a]">{formatTaka(amount)}</span>
              </div>

              <div className="space-y-2">
                {gateways.map((gw) => (
                  <label
                    key={gw.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedGateway === gw.id
                        ? "border-[var(--primary-color)] bg-[#fff4eb]"
                        : "border-[#ede2d6] hover:border-[#ff9149]/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay_gw"
                      checked={selectedGateway === gw.id}
                      onChange={() => setSelectedGateway(gw.id)}
                      className="accent-[#ff9149]"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-[#1e1e1e]">{gw.name}</div>
                      <div className="text-[11px] text-[#78716c]">{gw.description}</div>
                    </div>
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: gw.color }} />
                  </label>
                ))}
              </div>

              <Button
                type="button"
                variant="primary"
                size="lg"
                disabled={submitting || gateways.length === 0}
                onClick={handleConfirmPayNow}
                className="w-full"
              >
                {submitting ? "Connecting Gateway..." : `Pay ${formatTaka(amount)} via ${selectedGateway}`}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
