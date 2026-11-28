'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface Post {
  id: string;
  date: string;
  title: string;
  summary?: string;
  source?: string;
  href?: string;
  image?: string;
  body?: string;
}

const today = () => new Date().toISOString().slice(0, 10);
const blank = () => ({ date: today(), title: '', summary: '', source: 'VSG Announcement', href: '', image: '', body: '' });
const input = 'w-full border border-slate-300 px-3 py-2.5 text-base text-navy bg-white focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/20';
const label = 'block text-[11px] font-bold uppercase tracking-[0.15em] text-slate-500 mb-1.5';

export default function NewsAdminPage() {
  const passwordRef = useRef<HTMLInputElement>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState(blank());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const headers = useCallback(() => ({ 'x-admin-password': (passwordRef.current?.value ?? '').trim() }), []);

  const load = useCallback(async () => {
    setPosts(await (await fetch('/api/news', { cache: 'no-store' })).json());
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('vsg-admin-pw');
      if (saved && passwordRef.current && !passwordRef.current.value) passwordRef.current.value = saved;
    } catch {}
    load();
  }, [load]);

  const set = (k: keyof ReturnType<typeof blank>) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    if (!passwordRef.current?.value.trim()) return setMessage('Enter the admin password at the top first.');
    const res = await fetch(editingId ? `/api/news/${editingId}` : '/api/news', {
      method: editingId ? 'PUT' : 'POST',
      headers: { ...headers(), 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return setMessage(res.status === 401 ? 'Wrong admin password (or ADMIN_PASSWORD is not set on the server).' : data.error || 'Could not save.');
    }
    try {
      sessionStorage.setItem('vsg-admin-pw', passwordRef.current?.value.trim() ?? '');
    } catch {}
    setMessage(editingId ? 'Post updated.' : 'Post published.');
    setForm(blank());
    setEditingId(null);
    load();
  }

  async function upload(file: File | undefined) {
    if (!file) return;
    setMessage('Uploading image…');
    const body = new FormData();
    body.append('file', file);
    const res = await fetch('/api/news/upload', { method: 'POST', headers: headers(), body });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return setMessage(res.status === 401 ? 'Wrong admin password.' : data.error || 'Upload failed.');
    setForm((f) => ({ ...f, image: data.path }));
    setMessage('Image uploaded.');
  }

  async function remove(post: Post) {
    if (!window.confirm(`Delete "${post.title}"?`)) return;
    const res = await fetch(`/api/news/${post.id}`, { method: 'DELETE', headers: headers() });
    if (!res.ok) return setMessage('Could not delete (check the password).');
    setMessage('Post deleted.');
    load();
  }

  function edit(post: Post) {
    setEditingId(post.id);
    setForm({
      date: post.date,
      title: post.title,
      summary: post.summary ?? '',
      source: post.source ?? '',
      href: post.href ?? '',
      image: post.image ?? '',
      body: post.body ?? '',
    });
    window.scrollTo({ top: 0 });
  }

  return (
    <main className="min-h-screen bg-slate-100 pb-28">
      {/* header band */}
      <div className="bg-gradient-to-br from-navy-dark via-navy to-navy-dark border-b-4 border-orange pt-48 pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-display font-black text-4xl sm:text-5xl text-white uppercase leading-none">
            News <span className="text-orange">posts</span>
          </h1>
          <p className="text-white/70 mt-3 max-w-2xl">Publish, edit and remove the announcements shown on the Latest News page.</p>

          <div className="mt-6 max-w-xl">
            <label className="block text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-1.5" htmlFor="pw">Admin password</label>
            <input id="pw" ref={passwordRef} type="password" autoComplete="current-password" className={input} />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        {message && <p role="status" className="border-l-4 border-orange bg-white shadow-sm text-navy p-4 mb-6 text-sm">{message}</p>}

        {/* summary */}
        <div className="grid grid-cols-2 gap-3 mb-8 max-w-md">
          <div className="bg-white border border-slate-200 p-4 flex items-center gap-3 shadow-sm">
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            <div>
              <div className="font-display font-black text-2xl text-navy leading-none">{posts.length}</div>
              <div className="text-xs uppercase tracking-wider text-slate-500 mt-1">Published</div>
            </div>
          </div>
          <div className="bg-white border border-slate-200 p-4 flex items-center gap-3 shadow-sm">
            <span className={`h-3 w-3 rounded-full ${editingId ? 'bg-amber-500' : 'bg-slate-300'}`} />
            <div>
              <div className="font-display font-black text-2xl text-navy leading-none">{editingId ? 'Editing' : 'New'}</div>
              <div className="text-xs uppercase tracking-wider text-slate-500 mt-1">Current post</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-start">
          {/* form card */}
          <form id="news-form" onSubmit={save} className="lg:col-span-3 bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className={`h-1.5 ${editingId ? 'bg-amber-500' : 'bg-orange'}`} />
            <div className="p-5 sm:p-6 space-y-5">
              <div className="font-display font-black text-3xl text-navy uppercase leading-none">{editingId ? 'Edit post' : 'Create a post'}</div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Date</label>
                  <input type="date" className={input} value={form.date} onChange={set('date')} required />
                </div>
                <div>
                  <label className={label}>Source / tag</label>
                  <input className={input} value={form.source} onChange={set('source')} placeholder="VSG Announcement" />
                </div>
              </div>
              <div>
                <label className={label}>Title</label>
                <input className={input} value={form.title} onChange={set('title')} required />
              </div>
              <div>
                <label className={label}>Summary</label>
                <textarea className={input} rows={3} value={form.summary} onChange={set('summary')} />
              </div>
              <div>
                <label className={label}>Article (optional)</label>
                <textarea className={input} rows={12} value={form.body} onChange={set('body')} placeholder="Write your article here…" />
                <p className="text-xs text-slate-500 mt-1.5">
                  Leave a blank line between paragraphs. Start a line with ## for a heading. When an article is written, the card links to it on this site.
                </p>
              </div>
              <div>
                <label className={label}>External link (optional &ndash; only used when there is no article)</label>
                <input className={input} value={form.href} onChange={set('href')} placeholder="/morning-skate or https://…" />
              </div>
              <div>
                <label className={label}>Image (optional)</label>
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(e.target.files?.[0])} className="text-sm" />
                {form.image && (
                  <div className="mt-3 flex items-center gap-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.image} alt="" className="h-12 w-auto bg-navy p-1" />
                    <span className="truncate flex-1">{form.image}</span>
                    <button type="button" onClick={() => setForm((f) => ({ ...f, image: '' }))} className="text-red-600 font-semibold">
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>
          </form>

          {/* published posts */}
          <div className="lg:col-span-2 space-y-4">
            <div className="font-display font-black text-2xl text-navy uppercase">Published posts</div>
            {posts.length === 0 && <p className="text-slate-500 text-sm">No posts yet.</p>}
            {posts.map((p) => (
              <article key={p.id} className={`bg-white border shadow-sm overflow-hidden ${editingId === p.id ? 'border-amber-400' : 'border-slate-200'}`}>
                <div className={`h-1 ${editingId === p.id ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-orange">
                    {p.date}
                    {p.source ? ` · ${p.source}` : ''}
                  </div>
                  <div className="font-semibold text-navy mt-1 leading-snug">{p.title}</div>
                </div>
                <div className="flex border-t border-slate-200 text-sm font-semibold">
                  <button onClick={() => edit(p)} className="flex-1 py-2.5 text-navy hover:bg-slate-50 transition">Edit</button>
                  <button onClick={() => remove(p)} className="flex-1 py-2.5 text-red-600 hover:bg-red-50 border-l border-slate-200 transition">Delete</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* sticky action bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-navy-dark border-t-2 border-orange">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap gap-3 items-center">
          {editingId && (
            <button type="button" className="border border-white/30 text-white hover:bg-white/10 font-bold uppercase text-sm px-5 py-3 transition" onClick={() => { setEditingId(null); setForm(blank()); }}>
              Cancel edit
            </button>
          )}
          <div className="flex-1 text-sm text-white/70">{editingId ? 'Editing an existing post' : 'Fill in the form, then publish'}</div>
          <button type="submit" form="news-form" className="bg-orange hover:bg-orange-dark text-white font-bold uppercase tracking-wider text-sm px-8 py-3 transition">
            {editingId ? 'Save changes' : 'Publish'}
          </button>
        </div>
      </div>
    </main>
  );
}
