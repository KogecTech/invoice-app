import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInvoices } from '../context/useInvoices';
import type { Invoice, InvoiceItem } from '../types/invoice';
import type { FormErrors } from '../types/form';
import FormField from '../components/ui/FormField';
import FormInput from '../components/ui/FormInput';
import FormSelect from '../components/ui/FormSelect';
import DatePicker from '../components/ui/DatePicker';

function blankItem(): InvoiceItem {
  return {
    id: Math.random().toString(36).slice(2),
    name: '',
    quantity: 1,
    price: 0,
    total: 0,
  };
}

function computePaymentDue(dateStr: string, terms: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + terms);
  return d.toISOString().split('T')[0];
}

export default function InvoiceFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getInvoice, addInvoice, updateInvoice } = useInvoices();

  const isEdit = Boolean(id);
  const existing = isEdit ? getInvoice(id!) : undefined;

  const [senderStreet,   setSenderStreet]   = useState(existing?.senderAddress.street   ?? '');
  const [senderCity,     setSenderCity]     = useState(existing?.senderAddress.city     ?? '');
  const [senderPostCode, setSenderPostCode] = useState(existing?.senderAddress.postCode ?? '');
  const [senderCountry,  setSenderCountry]  = useState(existing?.senderAddress.country  ?? '');
  const [clientName,     setClientName]     = useState(existing?.clientName   ?? '');
  const [clientEmail,    setClientEmail]    = useState(existing?.clientEmail  ?? '');
  const [clientStreet,   setClientStreet]   = useState(existing?.clientAddress.street   ?? '');
  const [clientCity,     setClientCity]     = useState(existing?.clientAddress.city     ?? '');
  const [clientPostCode, setClientPostCode] = useState(existing?.clientAddress.postCode ?? '');
  const [clientCountry,  setClientCountry]  = useState(existing?.clientAddress.country  ?? '');
  const [invoiceDate,    setInvoiceDate]    = useState(existing?.createdAt ?? new Date().toISOString().split('T')[0]);
  const [paymentTerms,   setPaymentTerms]   = useState(existing?.paymentTerms ?? 30);
  const [description,    setDescription]    = useState(existing?.description  ?? '');
  const [items,          setItems]          = useState<InvoiceItem[]>(existing?.items ?? [blankItem()]);
  const [errors,         setErrors]         = useState<FormErrors>({});

  function updateItem(index: number, field: keyof InvoiceItem, value: string | number) {
    setItems(prev => prev.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, [field]: value };
      updated.total = Number(updated.quantity) * Number(updated.price);
      return updated;
    }));
  }

  function addItem() {
    setItems(prev => [...prev, blankItem()]);
  }

  function removeItem(index: number) {
    setItems(prev => prev.filter((_, i) => i !== index));
  }

  const total = items.reduce((sum, item) => sum + item.total, 0);

  function validate(isDraft: boolean): boolean {
    if (isDraft) return true;
    const e: FormErrors = {};
    if (!senderStreet.trim())   e.senderStreet   = "can't be empty";
    if (!senderCity.trim())     e.senderCity     = "can't be empty";
    if (!senderPostCode.trim()) e.senderPostCode = "can't be empty";
    if (!senderCountry.trim())  e.senderCountry  = "can't be empty";
    if (!clientName.trim())     e.clientName     = "can't be empty";
    if (!clientEmail.trim())    e.clientEmail    = "can't be empty";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail))
                                e.clientEmail    = "must be valid email";
    if (!clientStreet.trim())   e.clientStreet   = "can't be empty";
    if (!clientCity.trim())     e.clientCity     = "can't be empty";
    if (!clientPostCode.trim()) e.clientPostCode = "can't be empty";
    if (!clientCountry.trim())  e.clientCountry  = "can't be empty";
    if (!description.trim())    e.description    = "can't be empty";
    if (items.length === 0)     e.items          = "Add at least one item";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function buildInvoice(status: 'draft' | 'pending'): Omit<Invoice, 'id'> {
    return {
      createdAt: invoiceDate,
      paymentDue: computePaymentDue(invoiceDate, paymentTerms),
      description,
      paymentTerms,
      clientName,
      clientEmail,
      status,
      senderAddress: {
        street: senderStreet,
        city: senderCity,
        postCode: senderPostCode,
        country: senderCountry,
      },
      clientAddress: {
        street: clientStreet,
        city: clientCity,
        postCode: clientPostCode,
        country: clientCountry,
      },
      items,
      total,
    };
  }

  function handleSaveDraft() {
    if (!validate(true)) return;
    const data = buildInvoice('draft');
    if (isEdit && existing) {
      updateInvoice({ ...data, id: existing.id });
      navigate(`/invoices/${existing.id}`);
    } else {
      addInvoice(data);
      navigate('/');
    }
  }

  function handleSaveAndSend() {
    if (!validate(false)) return;
    const data = buildInvoice('pending');
    if (isEdit && existing) {
      updateInvoice({ ...data, id: existing.id });
      navigate(`/invoices/${existing.id}`);
    } else {
      addInvoice(data);
      navigate('/');
    }
  }

  function handleDiscard() {
    if (isEdit && existing) navigate(`/invoices/${existing.id}`);
    else navigate('/');
  }

  const TrashIcon = () => (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="none">
      <path
        d="M11.583 3.556h-2.39l-.77-1.667A.694.694 0 007.79 1.5H5.208a.694.694 0 00-.631.389l-.77 1.667H1.416a.694.694 0 000 1.388h.417L2.75 13.61a.694.694 0 00.693.64h6.111a.694.694 0 00.694-.64l.916-8.666h.417a.694.694 0 000-1.389zm-7.48-1.25h3.795l.32.694H3.782l.32-.694zm4.674 10.555H4.222L3.333 4.944h6.333l-.889 7.917z"
        fill="currentColor"
      />
    </svg>
  );

  return (
    <>
      {/* Backdrop — full screen always */}
<div
  className="fixed inset-0 z-30 bg-black/50"
  onClick={handleDiscard}
/>

{/* Form drawer */}
<div className="
  fixed inset-0
  md:top-0 md:left-[103px] md:right-auto md:bottom-0
  z-40
  w-full md:max-w-[616px] lg:max-w-[719px]
  bg-white dark:bg-[#141625]
  flex flex-col
  overflow-hidden
  md:rounded-tr-[20px] md:rounded-br-[20px]
">
  {/* Go back link — mobile only */}
  <div className="md:hidden px-[24px] pt-[32px] pb-0">
    <button
      onClick={handleDiscard}
      className="flex items-center gap-[24px] font-bold text-[15px] text-[#0C0E16] dark:text-white"
    >
      <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
        <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      Go back
    </button>
  </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-[24px] py-[32px] md:px-[56px] md:py-[56px]">

          {/* Title */}
          <h2 className="font-bold text-[24px] text-[#0C0E16] dark:text-white mb-[46px]">
            {isEdit
              ? <><span className="text-[#888EB0]">#</span>{existing?.id}</>
              : 'New Invoice'
            }
          </h2>

          {/* BILL FROM */}
          <fieldset className="mb-[41px] border-none p-0">
            <legend className="font-bold text-[15px] text-[#7C5DFA] mb-[24px]">
              Bill From
            </legend>
            <div className="flex flex-col gap-[24px]">
              <FormField label="Street Address" error={errors.senderStreet}>
                <FormInput
                  value={senderStreet}
                  onChange={e => setSenderStreet(e.target.value)}
                  error={!!errors.senderStreet}
                />
              </FormField>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-[24px]">
                <FormField label="City" error={errors.senderCity}>
                  <FormInput
                    value={senderCity}
                    onChange={e => setSenderCity(e.target.value)}
                    error={!!errors.senderCity}
                  />
                </FormField>
                <FormField label="Post Code" error={errors.senderPostCode}>
                  <FormInput
                    value={senderPostCode}
                    onChange={e => setSenderPostCode(e.target.value)}
                    error={!!errors.senderPostCode}
                  />
                </FormField>
                <FormField label="Country" error={errors.senderCountry}>
                  <FormInput
                    value={senderCountry}
                    onChange={e => setSenderCountry(e.target.value)}
                    error={!!errors.senderCountry}
                    className="col-span-2 md:col-span-1"
                  />
                </FormField>
              </div>
            </div>
          </fieldset>

          {/* BILL TO */}
          <fieldset className="mb-[41px] border-none p-0">
            <legend className="font-bold text-[15px] text-[#7C5DFA] mb-[24px]">
              Bill To
            </legend>
            <div className="flex flex-col gap-[24px]">
              <FormField label="Client's Name" error={errors.clientName}>
                <FormInput
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  error={!!errors.clientName}
                />
              </FormField>
              <FormField label="Client's Email" error={errors.clientEmail}>
                <FormInput
                  type="email"
                  placeholder="e.g. email@example.com"
                  value={clientEmail}
                  onChange={e => setClientEmail(e.target.value)}
                  error={!!errors.clientEmail}
                />
              </FormField>
              <FormField label="Street Address" error={errors.clientStreet}>
                <FormInput
                  value={clientStreet}
                  onChange={e => setClientStreet(e.target.value)}
                  error={!!errors.clientStreet}
                />
              </FormField>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-[24px]">
                <FormField label="City" error={errors.clientCity}>
                  <FormInput
                    value={clientCity}
                    onChange={e => setClientCity(e.target.value)}
                    error={!!errors.clientCity}
                  />
                </FormField>
                <FormField label="Post Code" error={errors.clientPostCode}>
                  <FormInput
                    value={clientPostCode}
                    onChange={e => setClientPostCode(e.target.value)}
                    error={!!errors.clientPostCode}
                  />
                </FormField>
                <FormField label="Country" error={errors.clientCountry}>
                  <FormInput
                    value={clientCountry}
                    onChange={e => setClientCountry(e.target.value)}
                    error={!!errors.clientCountry}
                    className="col-span-2 md:col-span-1"
                  />
                </FormField>
              </div>
            </div>
          </fieldset>

          {/* DATES + DESCRIPTION */}
          <div className="flex flex-col gap-[24px] mb-[41px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              <FormField label="Invoice Date">
                <DatePicker
                  value={invoiceDate}
                  onChange={setInvoiceDate}
                  disabled={isEdit}
                />
              </FormField>
              <FormField label="Payment Terms">
                <FormSelect
                  value={paymentTerms}
                  onChange={e => setPaymentTerms(Number(e.target.value))}
                >
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </FormSelect>
              </FormField>
            </div>
            <FormField label="Project Description" error={errors.description}>
              <FormInput
                placeholder="e.g. Graphic Design Service"
                value={description}
                onChange={e => setDescription(e.target.value)}
                error={!!errors.description}
              />
            </FormField>
          </div>

          {/* ITEM LIST */}
          <div>
            <h3 className="font-bold text-[18px] text-[#777F98] mb-[16px]">
              Item List
            </h3>

            {/* Column headers desktop */}
            {items.length > 0 && (
              <div className="hidden md:grid grid-cols-[1fr_64px_100px_64px_18px] gap-[16px] mb-[8px]">
                <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA]">Item Name</p>
                <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] text-center">Qty.</p>
                <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA]">Price</p>
                <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA]">Total</p>
                <span />
              </div>
            )}

            <div className="flex flex-col gap-[16px]">
              {items.map((item, index) => (
                <div key={item.id}>
                  {/* Mobile layout */}
                  <div className="md:hidden flex flex-col gap-[24px]">
                    <FormField label="Item Name">
                      <FormInput
                        value={item.name}
                        onChange={e => updateItem(index, 'name', e.target.value)}
                      />
                    </FormField>
                    <div className="grid grid-cols-[64px_1fr_1fr_18px] gap-[16px] items-end">
                      <FormField label="Qty.">
                        <FormInput
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={e => updateItem(index, 'quantity', Number(e.target.value))}
                          className="text-center"
                        />
                      </FormField>
                      <FormField label="Price">
                        <FormInput
                          type="number"
                          min={0}
                          step={0.01}
                          value={item.price}
                          onChange={e => updateItem(index, 'price', Number(e.target.value))}
                        />
                      </FormField>
                      <FormField label="Total">
                        <div className="h-[48px] flex items-center font-bold text-[15px] text-[#888EB0] dark:text-[#DFE3FA]">
                          {item.total.toFixed(2)}
                        </div>
                      </FormField>
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="mb-[4px] text-[#888EB0] hover:text-[#EC5757] transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-[1fr_64px_100px_64px_18px] gap-[16px] items-center">
                    <FormInput
                      value={item.name}
                      onChange={e => updateItem(index, 'name', e.target.value)}
                      placeholder="Item name"
                    />
                    <FormInput
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={e => updateItem(index, 'quantity', Number(e.target.value))}
                      className="text-center px-2"
                    />
                    <FormInput
                      type="number"
                      min={0}
                      step={0.01}
                      value={item.price}
                      onChange={e => updateItem(index, 'price', Number(e.target.value))}
                    />
                    <div className="font-bold text-[15px] text-[#888EB0] dark:text-[#DFE3FA]">
                      {item.total.toFixed(2)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-[#888EB0] hover:text-[#EC5757] transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add item */}
            <button
              type="button"
              onClick={addItem}
              className="
                w-full mt-[16px] py-[18px] rounded-full
                bg-[#F9FAFE] dark:bg-[#252945]
                text-[#7E88C3] dark:text-[#DFE3FA]
                font-bold text-[15px]
                hover:bg-[#DFE3FA] dark:hover:bg-[#0C0E16]
                transition-colors duration-200
                cursor-pointer
              "
            >
              + Add New Item
            </button>

            {errors.items && (
              <p className="mt-[8px] text-[10px] text-[#EC5757] font-semibold italic">
                {errors.items}
              </p>
            )}

            {Object.keys(errors).length > 0 && (
              <p className="mt-[8px] text-[10px] text-[#EC5757] font-semibold italic">
                — All fields must be added
              </p>
            )}
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="
          flex-shrink-0
          bg-white dark:bg-[#1E2139]
          px-[24px] py-[22px] md:px-[56px]
          shadow-[0px_-10px_10px_-10px_rgba(72,84,159,0.10)]
        ">
          {isEdit ? (
            <div className="flex items-center justify-end gap-[8px]">
              <button
                type="button"
                onClick={handleDiscard}
                className="
                  px-[24px] py-[17px] rounded-full
                  bg-[#F9FAFE] dark:bg-[#252945]
                  text-[#7E88C3] dark:text-[#DFE3FA]
                  font-bold text-[15px]
                  hover:bg-[#DFE3FA] dark:hover:bg-[#DFE3FA] dark:hover:text-[#7E88C3]
                  transition-colors cursor-pointer
                "
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAndSend}
                className="
                  px-[24px] py-[17px] rounded-full
                  bg-[#7C5DFA] hover:bg-[#9277FF]
                  text-white font-bold text-[15px]
                  transition-colors cursor-pointer
                "
              >
                Save Changes
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-[8px]">
              <button
                type="button"
                onClick={handleDiscard}
                className="
                  px-[16px] py-[17px] rounded-full
                  bg-[#F9FAFE] dark:bg-[#252945]
                  text-[#7E88C3] dark:text-[#DFE3FA]
                  font-bold text-[15px]
                  hover:bg-[#DFE3FA] dark:hover:bg-[#DFE3FA] dark:hover:text-[#7E88C3]
                  transition-colors cursor-pointer
                  whitespace-nowrap
                "
              >
                Discard
              </button>
              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="
                    px-[16px] py-[17px] rounded-full
                    bg-[#373B53] hover:bg-[#0C0E16]
                    dark:bg-[#252945] dark:hover:bg-[#0C0E16]
                    text-[#888EB0] dark:text-[#DFE3FA]
                    font-bold text-[15px]
                    transition-colors cursor-pointer
                    whitespace-nowrap
                  "
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndSend}
                  className="
                    px-[16px] py-[17px] rounded-full
                    bg-[#7C5DFA] hover:bg-[#9277FF]
                    text-white font-bold text-[15px]
                    transition-colors cursor-pointer
                    whitespace-nowrap
                  "
                >
                  Save &amp; Send
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </>
  );
}