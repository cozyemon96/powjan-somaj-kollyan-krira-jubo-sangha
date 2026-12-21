import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, ShieldCheck, Users, CalendarDays, Trophy, Megaphone, Settings, LogOut } from "lucide-react";

const modules = [
  { icon: Users, title: "Members", subtitle: "Member records and committee" },
  { icon: Megaphone, title: "Notices", subtitle: "Publish bilingual announcements" },
  { icon: CalendarDays, title: "Events", subtitle: "Community events and calendar" },
  { icon: Trophy, title: "Sports", subtitle: "Teams, fixtures and results" },
  { icon: Settings, title: "Settings", subtitle: "Roles and platform configuration" },
];

export default function Admin() {
  const [, navigate] = useLocation();
  const overview = trpc.admin.overview.useQuery(undefined, { retry: false });
  const logout = trpc.auth.logout.useMutation({
    onSuccess: () => { window.location.href = "/"; },
  });

  if (overview.isLoading) return <main className="min-h-screen grid place-items-center bg-[#f7f8f2] text-[#123b2e]">Checking secure access…</main>;

  if (overview.isError || !overview.data) {
    return <main className="min-h-screen grid place-items-center bg-[#f7f8f2] px-5 text-[#123b2e]">
      <section className="w-full max-w-md border border-[#dce3d8] bg-white p-8 text-center shadow-sm">
        <ShieldCheck className="mx-auto mb-4" size={34}/>
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#7c8b7d]">Powjan secure access</p>
        <h1 className="mt-3 text-2xl font-semibold">Admin Dashboard</h1>
        <p className="mt-3 text-sm leading-6 text-[#6c786e]">Sign in with a Google account that has been approved by the platform owner.</p>
        <a href="/api/auth/google" className="mt-7 flex min-h-11 items-center justify-center rounded-full bg-[#123b2e] px-5 text-sm font-semibold text-white">Continue with Google</a>
        <button onClick={() => navigate("/")} className="mt-4 inline-flex items-center gap-2 text-sm text-[#6c786e]"><ArrowLeft size={15}/> Back to website</button>
      </section>
    </main>;
  }

  return <main className="min-h-screen bg-[#f7f8f2] text-[#123b2e]">
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e0e5dc] bg-white px-6 py-4 md:px-10">
      <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#839080]">Powjan / Management</p><h1 className="mt-1 text-xl font-semibold">Admin Dashboard</h1></div>
      <div className="flex items-center gap-3"><span className="hidden text-right text-xs sm:block"><b className="block">{overview.data.name}</b><span className="text-[#788477]">{overview.data.email}</span></span><button onClick={() => logout.mutate()} className="inline-flex items-center gap-2 rounded-full border border-[#dce3d8] px-4 py-2 text-xs"><LogOut size={14}/> Sign out</button></div>
    </header>
    <section className="mx-auto max-w-6xl px-6 py-10 md:px-10">
      <div className="mb-8 flex items-center gap-3"><ShieldCheck size={23}/><div><h2 className="text-lg font-semibold">Management workspace</h2><p className="text-xs text-[#788477]">Signed in · {overview.data.role}</p></div></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{modules.map(item => <article key={item.title} className="border border-[#dce3d8] bg-white p-6"><item.icon size={22}/><h3 className="mt-5 font-semibold">{item.title}</h3><p className="mt-1 text-xs text-[#788477]">{item.subtitle}</p><span className="mt-5 inline-block border-t border-[#e6eae3] pt-3 text-[10px] uppercase tracking-wider text-[#899588]">Coming in next module</span></article>)}</div>
      <p className="mt-8 max-w-2xl text-xs leading-6 text-[#788477]">The secure sign-in foundation is connected. Content editing will be enabled after the production database and API host are configured and verified.</p>
    </section>
  </main>;
}
