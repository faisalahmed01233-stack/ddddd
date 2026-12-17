import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CartItem,
  FREE_DELIVERY_THRESHOLD_BDT,
  formatBdt,
  PlacedOrder,
  SHIPPING_ZONES,
} from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onOrderPlaced: (order: PlacedOrder) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderPlaced,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [zoneId, setZoneId] = useState<string>(SHIPPING_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'bKash' | 'Nagad'>(
    'Cash on Delivery'
  );
  const [trxId, setTrxId] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.priceBdt * item.quantity, 0);
  const selectedZone = SHIPPING_ZONES.find((z) => z.id === zoneId) ?? SHIPPING_ZONES[0];
  const qualifiesFreeDhaka =
    subtotal >= FREE_DELIVERY_THRESHOLD_BDT && selectedZone.id === 'dhaka-city';
  const shippingFee = items.length === 0 ? 0 : qualifiesFreeDhaka ? 0 : selectedZone.feeBdt;
  const total = subtotal + shippingFee;
  const remainingForFreeDhaka = Math.max(0, FREE_DELIVERY_THRESHOLD_BDT - subtotal);

  const resetAndClose = () => {
    setStep('bag');
    setFormError('');
    onClose();
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setFormError('Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (address.trim().length < 8) {
      setFormError('Please provide your full house, road, and area address.');
      return;
    }
    if ((paymentMethod === 'bKash' || paymentMethod === 'Nagad') && trxId.trim().length < 5) {
      setFormError(`Please enter your ${paymentMethod} Transaction ID (TrxID).`);
      return;
    }

    setFormError('');
    const orderNumber = `RP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: PlacedOrder = {
      orderNumber,
      createdAt: new Date().toLocaleString('en-BD', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: customerName.trim(),
      phone: cleanedPhone,
      zoneLabel: selectedZone.label,
      address: address.trim(),
      paymentMethod,
      trxId: paymentMethod === 'Cash on Delivery' ? undefined : trxId.trim(),
      items: [...items],
      subtotalBdt: subtotal,
      shippingBdt: shippingFee,
      totalBdt: total,
      status: 'Order Confirmed — Preparing Dispatch',
    };

    onOrderPlaced(newOrder);
    setConfirmedOrder(newOrder);
    setStep('confirmed');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setTrxId('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#12100E] text-[#EDE6DA] h-full flex flex-col shadow-2xl border-l border-[#26221D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#26221D] flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">
            {step === 'bag'
              ? 'Your Fragrance Bag'
              : step === 'checkout'
                ? 'Bangladesh Checkout'
                : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center rounded-md text-[#EDE6DA] hover:bg-[#221E1A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-5">
              <div className="p-5 bg-[#181512] border border-[#2C2620] rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C89D54] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#C89D54]">
                      {confirmedOrder.status}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#EDE6DA] mt-1">
                      {confirmedOrder.orderNumber}
                    </h3>
                    <p className="text-xs text-[#9C9385] mt-1">
                      Placed on {confirmedOrder.createdAt}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#26221D] space-y-2 text-xs text-[#B8B0A2]">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8F8678]">Recipient</span>
                    <span className="font-medium text-[#EDE6DA] text-right">
                      {confirmedOrder.customerName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8F8678]">Mobile</span>
                    <span className="font-medium text-[#EDE6DA] tabular-nums text-right">
                      {confirmedOrder.phone}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8F8678]">Zone</span>
                    <span className="font-medium text-[#EDE6DA] text-right">
                      {confirmedOrder.zoneLabel}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8F8678]">Address</span>
                    <span className="font-medium text-[#EDE6DA] text-right max-w-[220px]">
                      {confirmedOrder.address}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#8F8678]">Payment</span>
                    <span className="font-medium text-[#EDE6DA] text-right">
                      {confirmedOrder.paymentMethod}
                      {confirmedOrder.trxId ? ` (${confirmedOrder.trxId})` : ''}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#26221D] space-y-2">
                  {confirmedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex justify-between text-xs gap-2"
                    >
                      <span className="text-[#B8B0A2]">
                        {item.name} ({item.volume}) × {item.quantity}
                      </span>
                      <span className="font-medium text-[#EDE6DA] tabular-nums shrink-0">
                        {formatBdt(item.priceBdt * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between text-xs pt-2 border-t border-[#26221D]">
                    <span className="text-[#8F8678]">Delivery Fee</span>
                    <span className="tabular-nums text-[#EDE6DA]">
                      {confirmedOrder.shippingBdt === 0
                        ? 'Free'
                        : formatBdt(confirmedOrder.shippingBdt)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#C89D54] pt-2">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatBdt(confirmedOrder.totalBdt)}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#9C9385] leading-relaxed">
                Verify this order anytime in the Track Order section using{' '}
                <strong className="text-[#EDE6DA]">{confirmedOrder.orderNumber}</strong>.
              </p>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 bg-[#C89D54] text-[#0B0A09] text-sm font-semibold rounded-md hover:bg-[#D9B16A] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#1C1916] border border-[#2C2620] flex items-center justify-center text-[#C89D54] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#EDE6DA]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#9C9385] mt-2 max-w-xs">
                Explore our sealed 100ml Middle Eastern bottles or curate a 3×10ml Discovery Box.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 px-5 py-2.5 bg-[#C89D54] text-[#0B0A09] text-sm font-semibold rounded-md hover:bg-[#D9B16A] transition-colors cursor-pointer"
              >
                Browse Perfumes
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              <div className="p-3.5 bg-[#181512] border border-[#26221D] rounded-md text-xs text-[#B8B0A2]">
                {remainingForFreeDhaka === 0 ? (
                  <span>
                    Unlocked: <strong className="text-[#C89D54]">Free Inside-Dhaka delivery</strong>{' '}
                    on your order.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-[#EDE6DA] tabular-nums">
                      {formatBdt(remainingForFreeDhaka)}
                    </strong>{' '}
                    more for free Inside-Dhaka delivery.
                  </span>
                )}
              </div>

              <div className="divide-y divide-[#26221D]">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="py-4 flex gap-4 items-start"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded bg-[#0B0A09] border border-[#26221D] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-[#9C9385]">
                        {item.house} · {item.variantLabel}
                      </div>
                      <div className="text-sm font-semibold text-[#EDE6DA] mt-0.5 leading-snug">
                        {item.name}
                      </div>
                      <div className="text-sm font-semibold text-[#C89D54] mt-1 tabular-nums">
                        {formatBdt(item.priceBdt * item.quantity)}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#2C2620] bg-[#0B0A09] rounded">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#1E1B18] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#1E1B18] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-xs text-[#9C9385] hover:text-[#E07A5F] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form id="bd-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {formError && (
                <div className="p-3 rounded-md bg-[#E07A5F]/15 border border-[#E07A5F]/40 text-xs text-[#F2B5A4] font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="bd-name" className="block text-xs font-medium text-[#B8B0A2] mb-1">
                  Full Name
                </label>
                <input
                  id="bd-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tanvir Rahman"
                  className="w-full h-11 px-3.5 bg-[#0B0A09] border border-[#2C2620] rounded-md text-sm text-[#EDE6DA] placeholder:text-[#6B6358] focus:outline-none focus:border-[#C89D54]"
                />
              </div>

              <div>
                <label htmlFor="bd-phone" className="block text-xs font-medium text-[#B8B0A2] mb-1">
                  Bangladesh Mobile Number
                </label>
                <input
                  id="bd-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full h-11 px-3.5 bg-[#0B0A09] border border-[#2C2620] rounded-md text-sm text-[#EDE6DA] placeholder:text-[#6B6358] tabular-nums focus:outline-none focus:border-[#C89D54]"
                />
              </div>

              <div>
                <label htmlFor="bd-zone" className="block text-xs font-medium text-[#B8B0A2] mb-1">
                  Delivery Zone
                </label>
                <select
                  id="bd-zone"
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                  className="w-full h-11 px-3 bg-[#0B0A09] border border-[#2C2620] rounded-md text-sm text-[#EDE6DA] focus:outline-none focus:border-[#C89D54]"
                >
                  {SHIPPING_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label} — {z.eta} ({formatBdt(z.feeBdt)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bd-address"
                  className="block text-xs font-medium text-[#B8B0A2] mb-1"
                >
                  Full Delivery Address
                </label>
                <textarea
                  id="bd-address"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block/Sector, Area, District"
                  className="w-full p-3 bg-[#0B0A09] border border-[#2C2620] rounded-md text-sm text-[#EDE6DA] placeholder:text-[#6B6358] focus:outline-none focus:border-[#C89D54]"
                />
              </div>

              <div>
                <div className="block text-xs font-medium text-[#B8B0A2] mb-2">Payment Method</div>
                <div className="grid grid-cols-3 gap-2">
                  {(['Cash on Delivery', 'bKash', 'Nagad'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        paymentMethod === method
                          ? 'bg-[#C89D54] text-[#0B0A09] border-[#C89D54] font-semibold'
                          : 'bg-[#0B0A09] text-[#EDE6DA] border-[#2C2620] hover:border-[#C89D54]/60'
                      }`}
                    >
                      {method === 'Cash on Delivery' ? 'COD' : method}
                    </button>
                  ))}
                </div>
              </div>

              {(paymentMethod === 'bKash' || paymentMethod === 'Nagad') && (
                <div className="p-3.5 bg-[#181512] border border-[#2C2620] rounded-md space-y-2.5">
                  <p className="text-xs text-[#B8B0A2] leading-relaxed">
                    Send{' '}
                    <strong className="text-[#EDE6DA] tabular-nums">{formatBdt(total)}</strong> via{' '}
                    {paymentMethod} Send Money to{' '}
                    <strong className="text-[#C89D54] tabular-nums">01700-000000</strong> and enter
                    your TrxID below.
                  </p>
                  <input
                    type="text"
                    value={trxId}
                    onChange={(e) => setTrxId(e.target.value)}
                    placeholder={`${paymentMethod} Transaction ID (e.g. 9K4H2M8P)`}
                    className="w-full h-10 px-3 bg-[#0B0A09] border border-[#2C2620] rounded text-xs text-[#EDE6DA] uppercase focus:outline-none focus:border-[#C89D54]"
                  />
                </div>
              )}
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-4 border-t border-[#26221D] bg-[#161411] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#9C9385]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#EDE6DA]">
                  {formatBdt(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#9C9385]">
                <span>Delivery ({selectedZone.eta})</span>
                <span className="tabular-nums font-medium text-[#EDE6DA]">
                  {shippingFee === 0 ? 'Free' : formatBdt(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#EDE6DA] pt-1.5 border-t border-[#26221D]">
                <span>Total</span>
                <span className="tabular-nums text-[#C89D54]">{formatBdt(total)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 border border-[#2C2620] text-[#EDE6DA] text-xs font-semibold rounded-md hover:bg-[#221E1A] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="bd-checkout-form"
                  className="flex-1 py-3 bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Confirm Order · {formatBdt(total)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
