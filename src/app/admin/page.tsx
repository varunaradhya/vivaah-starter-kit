import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, CreditCard, FileText, Users, Wallet } from 'lucide-react';

const rows = [
  { customer: 'Demo customer', couple: 'Aarav & Meera', created: '27 Nov 2026', state: 'Draft', paid: '—' },
  { customer: 'Demo customer', couple: 'Ishita & Rohan', created: '26 Nov 2026', state: 'Published', paid: '₹499' },
  { customer: 'Demo customer', couple: 'Ananya & Kabir', created: '25 Nov 2026', state: 'Payment pending', paid: '—' },
];
export default function AdminPage() {
  return <main className="min-h-screen bg-[#f7f2eb]">
    <header className="border-b border-[#e5d8cb] bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"><Link href="/" className="serif text-2xl">vivaah<span className="text-rose">.</span></Link><span className="rounded-full bg-[#f3e8dc] px-3 py-1 text-xs text-[#8b6848]">ADMIN CONSOLE · PREVIEW</span></div></header>
    <div className="mx-auto max-w-7xl px-6 py-12"><p className="text-xs tracking-[.22em] text-rose">OPERATIONS</p><h1 className="serif mt-3 text-4xl">Platform overview</h1><p className="mt-3 text-sm text-[#75645c]">A first look at the tools for managing the Vivaah platform.</p>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Metric icon={<Users size={18}/>} label="Customers" value="—" detail="Connect Supabase to populate"/><Metric icon={<FileText size={18}/>} label="Invitations" value="3" detail="Illustrative sample records"/><Metric icon={<Wallet size={18}/>} label="Gross revenue" value="₹499" detail="Illustrative only"/><Metric icon={<CreditCard size={18}/>} label="Pending payments" value="1" detail="Illustrative only"/></div>
      <section className="mt-10 rounded-3xl border border-[#e5d8cb] bg-white p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="serif text-2xl">Recent invitations</h2><p className="mt-1 text-xs text-[#8b776c]">Sample rows — not customer records</p></div><button className="rounded-full border border-[#d9c6ad] px-4 py-2 text-xs">Export report <ArrowUpRight className="ml-1 inline" size={13}/></button></div><div className="mt-6 overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b border-[#eee4da] text-xs text-[#8b776c]"><tr><th className="pb-3 font-medium">Customer</th><th className="pb-3 font-medium">Couple</th><th className="pb-3 font-medium">Created</th><th className="pb-3 font-medium">Status</th><th className="pb-3 text-right font-medium">Payment</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i} className="border-b border-[#f1e9e1]"><td className="py-4">{r.customer}</td><td className="py-4 serif text-base">{r.couple}</td><td className="py-4 text-[#75645c]">{r.created}</td><td className="py-4">{r.state}</td><td className="py-4 text-right">{r.paid}</td></tr>)}</tbody></table></div></section>
      <div className="mt-7 grid gap-4 md:grid-cols-2"><Info title="Admin security" body="Before launch, this route must be protected by server-verified admin roles and Supabase Row Level Security. Hiding a link is not access control."/><Info title="Payment operations" body="Only verified Razorpay webhook events may mark a payment paid or publish an invitation. Refund and reconciliation actions need audit logs."/></div>
      <p className="mt-8 text-center text-xs text-[#9b8b80]">Admin UI prototype only. No live customer data, payment controls or admin authorization are connected.</p>
    </div>
  </main>;
}
function Metric({icon,label,value,detail}:{icon:ReactNode;label:string;value:string;detail:string}) {return <div className="rounded-2xl border border-[#e5d8cb] bg-white p-5"><div className="flex items-center gap-2 text-rose">{icon}<span className="text-sm text-[#75645c]">{label}</span></div><p className="serif mt-3 text-3xl">{value}</p><p className="mt-1 text-xs text-[#9b8b80]">{detail}</p></div>}
function Info({title,body}:{title:string;body:string}) {return <div className="rounded-2xl bg-[#f0e6db] p-5"><h3 className="serif text-xl">{title}</h3><p className="mt-2 text-sm leading-6 text-[#75645c]">{body}</p></div>}
