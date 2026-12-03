import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FileDown, Trash2 } from 'lucide-react';
import { api } from '../../lib/api';

type InboxTab = 'collaborations' | 'messages' | 'registrations' | 'subscribers';

export const AdminInboxPage: React.FC = () => {
  const { tab = 'messages' } = useParams<{ tab: string }>();
  const [activeTab, setActiveTab] = useState<InboxTab>(
    tab === 'collaborations' ? 'collaborations' : 'messages'
  );
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    if (tab === 'collaborations' || tab === 'messages') {
      setActiveTab(tab);
    }
  }, [tab]);

  const loadData = async (current: InboxTab) => {
    const endpointMap: Record<InboxTab, string> = {
      collaborations: '/admin/collaborations',
      messages: '/admin/messages',
      registrations: '/admin/academy-registrations',
      subscribers: '/admin/subscribers',
    };
    const { data } = await api.get(endpointMap[current]);
    setRows(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadData(activeTab).catch(() => setRows([]));
  }, [activeTab]);

  const updateStatus = async (id: unknown, status: string) => {
    const map: Record<InboxTab, string> = {
      collaborations: `/admin/collaborations/${id}`,
      messages: `/admin/messages/${id}`,
      registrations: `/admin/academy-registrations/${id}`,
      subscribers: '',
    };
    if (!map[activeTab]) return;
    await api.patch(map[activeTab], { status });
    await loadData(activeTab);
  };

  const deleteRow = async (id: unknown) => {
    if (!window.confirm('Hapus data ini?')) return;
    const map: Record<InboxTab, string> = {
      collaborations: `/admin/collaborations/${id}`,
      messages: `/admin/messages/${id}`,
      registrations: '',
      subscribers: `/admin/subscribers/${id}`,
    };
    if (!map[activeTab]) return;
    await api.delete(map[activeTab]);
    await loadData(activeTab);
  };

  const tabs: { key: InboxTab; label: string }[] = [
    { key: 'collaborations', label: 'Collaborations' },
    { key: 'messages', label: 'Contact Messages' },
    { key: 'registrations', label: 'Academy Registrations' },
    { key: 'subscribers', label: 'Newsletter Subscribers' },
  ];

  return (
    <div>
      <div className="border-b border-[#DDD5C7] pb-6 mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
          Inbox &amp; Leads
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#17353C]">
          Pesan, Kolaborasi &amp; Pendaftar
        </h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
              activeTab === t.key
                ? 'border-[#17353C] bg-[#17353C] text-[#F5F0E6]'
                : 'border-[#D5CCB9] bg-[#FAF8F4] text-[#49575A]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {rows.length === 0 ? (
          <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-10 text-center text-sm text-[#5A696C]">
            Belum ada data masuk pada tab ini.
          </div>
        ) : (
          rows.map((r) => (
            <div
              key={String(r.id)}
              className="border border-[#DDD5C7] bg-[#FAF8F4] p-6 flex flex-col md:flex-row md:items-start justify-between gap-5"
            >
              <div className="space-y-1.5 text-sm">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#758B7D]">
                  <span className="text-[#C5A46D] font-medium">
                    {String(r.collab_type || r.category || r.program_title || r.status || 'Active')}
                  </span>
                  {Boolean(r.status) && (
                    <>
                      <span>&middot;</span>
                      <span>Status: {String(r.status)}</span>
                    </>
                  )}
                </div>
                <p className="font-serif text-lg text-[#17353C]">
                  {String(r.name || r.email)}
                  {r.organization ? ` — ${String(r.organization)}` : ''}
                </p>
                {Boolean(r.email) && Boolean(r.name) && (
                  <p className="text-xs text-[#5A696C]">
                    {String(r.email)} {r.whatsapp ? `• WA: ${String(r.whatsapp)}` : ''}
                  </p>
                )}
                {Boolean(r.description || r.message || r.notes) && (
                  <p className="pt-2 text-sm text-[#3B494C] leading-relaxed max-w-2xl">
                    {String(r.description || r.message || r.notes)}
                  </p>
                )}
                {Boolean(r.proposal_file) && (
                  <a
                    href={String(r.proposal_file)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-[0.14em] text-[#17353C] underline"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    <span>Unduh Proposal Lampiran</span>
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeTab !== 'subscribers' && (
                  <select
                    value={String(r.status || 'new')}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="border border-[#CFC6B4] bg-[#F5F0E6] px-3 py-1.5 text-xs text-[#17353C]"
                  >
                    {activeTab === 'messages' ? (
                      <>
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </>
                    ) : activeTab === 'collaborations' ? (
                      <>
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="in_progress">In Progress</option>
                        <option value="archived">Archived</option>
                      </>
                    ) : (
                      <>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="archived">Archived</option>
                      </>
                    )}
                  </select>
                )}

                {activeTab !== 'registrations' && (
                  <button
                    type="button"
                    onClick={() => deleteRow(r.id)}
                    className="border border-[#D5CCB9] p-2 text-[#7A2A2A] hover:border-[#7A2A2A] cursor-pointer"
                    title="Hapus"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
