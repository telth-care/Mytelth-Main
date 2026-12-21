import { useMemo, useRef, useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FileText, Files, LogOut, Search, Upload, X } from "lucide-react";
import logo from "../assets/telth-logo-name.png";
import { ROUTES } from "../lib/links";

const RESOURCE_SESSION_KEY = "telth-resources-preview-user";

export function ResourcesLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Prototype-only navigation. Replace with real server authentication before storing protected resources.
    sessionStorage.setItem(RESOURCE_SESSION_KEY, email.trim());
    navigate(ROUTES.resources);
  }

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-white px-8 py-12 lg:min-h-screen">
        <img src={logo} alt="MyTelth" className="absolute left-8 top-8 h-10 w-auto sm:left-12 sm:top-10 sm:h-12" />
        <div aria-hidden="true" className="relative mt-12 flex h-[260px] w-[300px] items-center justify-center sm:h-[340px] sm:w-[380px]">
          <div className="absolute h-[190px] w-[160px] -translate-x-8 -translate-y-5 rounded-[28px] bg-[#6817a8] shadow-[0_25px_60px_-30px_rgba(104,23,168,.45)] sm:h-[245px] sm:w-[205px]" />
          <div className="absolute h-[195px] w-[165px] translate-x-0 translate-y-2 rounded-[28px] bg-[#9846d1] sm:h-[250px] sm:w-[210px]" />
          <div className="relative flex h-[180px] w-[155px] translate-x-5 translate-y-5 flex-col items-center justify-center rounded-[26px] bg-[#dcbafa] text-[#7327b1] shadow-sm sm:h-[230px] sm:w-[195px]">
            <FileText className="h-12 w-12 sm:h-16 sm:w-16" strokeWidth={1.5} />
            <span className="mt-5 h-3 w-24 rounded-full bg-[#7327b1] sm:w-32" />
            <span className="mt-3 h-2.5 w-28 rounded-full bg-[#a256d2] sm:w-36" />
            <span className="mt-3 h-2.5 w-28 rounded-full bg-[#a256d2] sm:w-36" />
            <span className="mt-3 h-2.5 w-20 rounded-full bg-[#a256d2] sm:w-24" />
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-[#fbf5ff] px-6 py-14 sm:px-12 lg:min-h-screen lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-[27%] h-64 w-40 rotate-[-30deg] rounded-[54px] bg-[#f3e8fb] sm:right-0 sm:h-80 sm:w-52" />
        <div aria-hidden="true" className="pointer-events-none absolute right-[13%] top-[47%] h-20 w-20 rounded-full border-[12px] border-[#fffaff] opacity-80" />
        <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-[370px]">
          <h1 className="font-open text-[30px] font-normal tracking-[0.02em] text-[#101014]">LOGIN</h1>
          <label className="mt-5 block text-[14px] text-[#3e4050]" htmlFor="resource-email">E-mail</label>
          <input id="resource-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your E-mail" className="mt-3 h-11 w-full rounded-[9px] border border-[#eee8f1] bg-white px-3 text-[13px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#8e42c3] focus:ring-4 focus:ring-[#8e42c3]/10" />
          <label className="mt-6 block text-[14px] text-[#3e4050]" htmlFor="resource-password">Password</label>
          <input id="resource-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your Password" className="mt-3 h-11 w-full rounded-[9px] border border-[#eee8f1] bg-white px-3 text-[13px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#8e42c3] focus:ring-4 focus:ring-[#8e42c3]/10" />
          <button type="submit" className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-[9px] bg-[#6817a8] px-5 text-[15px] font-semibold text-white transition hover:bg-[#55118a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6817a8]">Login</button>
          <p className="mt-4 text-center text-xs leading-5 text-slate-500">Preview flow only. Secure account authentication is not connected yet.</p>
        </form>
      </section>
    </main>
  );
}

export function ResourcesDashboardPage() {
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState<File[]>([]);
  const email = sessionStorage.getItem(RESOURCE_SESSION_KEY);
  const displayName = email?.split("@")[0]?.replace(/[._-]+/g, " ") || "there";
  const filteredDocuments = useMemo(() => documents.filter((file) => file.name.toLowerCase().includes(query.toLowerCase())), [documents, query]);

  if (!email) return <Navigate to={ROUTES.resourcesLogin} replace />;

  function signOut() {
    sessionStorage.removeItem(RESOURCE_SESSION_KEY);
    navigate(ROUTES.resourcesLogin, { replace: true });
  }

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#25232b]">
      <header className="flex h-[76px] items-center justify-between border-b border-slate-100 bg-white px-5 sm:px-8 lg:px-12">
        <a href="#/" aria-label="MyTelth home"><img src={logo} alt="MyTelth" className="h-9 w-auto" /></a>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-slate-700 sm:inline">Welcome {displayName}</span>
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f2ed] text-sm font-semibold capitalize text-[#355948]">{displayName.slice(0, 1)}</span>
          <button onClick={signOut} type="button" className="ml-1 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900" aria-label="Log out"><LogOut className="h-4 w-4" /><span className="hidden sm:inline">Log out</span></button>
        </div>
      </header>
      <div className="grid min-h-[calc(100vh-76px)] lg:grid-cols-[205px_minmax(0,1fr)]">
        <aside className="border-b border-slate-100 bg-white p-4 lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-center gap-3 rounded-lg bg-[#5b168f] px-4 py-3 text-sm font-semibold text-white"><Files className="h-4 w-4" />Telth documents</div>
        </aside>
        <section className="flex min-w-0 flex-col p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full max-w-[400px]">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by document name" className="h-11 w-full rounded-full border border-transparent bg-[#f0f0f0] pl-11 pr-4 text-sm outline-none transition focus:border-[#d9c4e8] focus:bg-white" />
            </label>
            <input ref={fileInput} type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" multiple className="hidden" onChange={(event) => { if (event.target.files) setDocuments((current) => [...current, ...Array.from(event.target.files ?? [])]); event.currentTarget.value = ""; }} />
            <button type="button" onClick={() => fileInput.current?.click()} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#5b168f] px-5 text-sm font-semibold text-white transition hover:bg-[#481071]"><Upload className="h-4 w-4" />Upload doc</button>
          </div>
          <div className="mt-5 flex min-h-[420px] flex-1 items-center justify-center rounded-[18px] bg-white px-5 py-10 text-center">
            {filteredDocuments.length ? (
              <ul className="grid w-full gap-3 self-start text-left sm:grid-cols-2 xl:grid-cols-3">
                {filteredDocuments.map((file, index) => <li key={file.name + file.lastModified + index} className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm"><span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-[#f4ebfa] text-[#6a218f]"><FileText className="h-5 w-5" /></span><span className="min-w-0 flex-1 truncate text-sm text-slate-700">{file.name}</span><button type="button" aria-label={'Remove ' + file.name} onClick={() => setDocuments((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><X className="h-4 w-4" /></button></li>)}
              </ul>
            ) : (
              <div className="text-sm text-[#b4b4b4]">{query ? "No matching documents" : "No Documents to view"}</div>
            )}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">Uploaded files are only shown in this browser preview and are not stored.</p>
        </section>
      </div>
    </main>
  );
}
