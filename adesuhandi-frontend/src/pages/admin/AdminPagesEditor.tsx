import React, { useEffect, useState } from 'react';
import { Save, Upload, CheckCircle2 } from 'lucide-react';
import { api, uploadAdminImage } from '../../lib/api';
import { useSite } from '../../context/SiteContext';

interface PageRecord {
  page_key: string;
  title: string;
  content: Record<string, unknown>;
}

export const AdminPagesEditor: React.FC = () => {
  const { refreshSite } = useSite();
  const [pages, setPages] = useState<PageRecord[]>([]);
  const [activeKey, setActiveKey] = useState('home');
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [uploadingField, setUploadingField] = useState('');

  useEffect(() => {
    api.get<PageRecord[]>('/admin/pages').then((res) => {
      setPages(res.data);
      const found = res.data.find((p) => p.page_key === activeKey) || res.data[0];
      if (found) {
        setActiveKey(found.page_key);
        setDraft(found.content || {});
      }
    });
  }, []);

  const selectPage = (key: string) => {
    setActiveKey(key);
    setSavedMsg('');
    const found = pages.find((p) => p.page_key === key);
    setDraft(found?.content || {});
  };

  const handleField = (key: string, value: unknown) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleUploadPhoto = async (fieldKey: string, file?: File) => {
    if (!file) return;
    setUploadingField(fieldKey);
    try {
      const url = await uploadAdminImage(file);
      handleField(fieldKey, url);
    } finally {
      setUploadingField('');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg('');
    try {
      const current = pages.find((p) => p.page_key === activeKey);
      await api.put(`/admin/pages/${activeKey}`, {
        title: current?.title || activeKey,
        content: draft,
      });
      setPages((prev) =>
        prev.map((p) => (p.page_key === activeKey ? { ...p, content: draft } : p))
      );
      await refreshSite();
      setSavedMsg('Perubahan halaman berhasil disimpan dan langsung live di website.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="border-b border-[#DDD5C7] pb-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
            Editorial Page Editor
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#17353C]">
            Kelola Konten Halaman Statis
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
        </button>
      </div>

      {/* Page Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {pages.map((p) => (
          <button
            key={p.page_key}
            type="button"
            onClick={() => selectPage(p.page_key)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border cursor-pointer ${
              activeKey === p.page_key
                ? 'border-[#17353C] bg-[#17353C] text-[#F5F0E6]'
                : 'border-[#D5CCB9] bg-[#FAF8F4] text-[#49575A] hover:border-[#17353C]'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {savedMsg && (
        <div className="mb-6 border border-[#758B7D] bg-[#FAF8F4] px-4 py-3 text-xs text-[#17353C] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#758B7D]" />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Dynamic Form Fields */}
      <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-6 md:p-8 space-y-6">
        {Object.entries(draft).map(([key, val]) => {
          const isPhotoField = key.toLowerCase().includes('photo');
          const isLongString =
            typeof val === 'string' && (val.length > 90 || key.toLowerCase().includes('body') || key.toLowerCase().includes('bio') || key.toLowerCase().includes('quote') || key.toLowerCase().includes('subtitle'));

          if (typeof val === 'string') {
            return (
              <div key={key}>
                <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#49575A] mb-2">
                  {key}
                </label>
                {isPhotoField ? (
                  <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => handleField(key, e.target.value)}
                      placeholder="/uploads/images/..."
                      className="flex-1 w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-2.5 text-sm text-[#1C2628]"
                    />
                    <label className="inline-flex items-center gap-2 border border-[#17353C] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#17353C] cursor-pointer hover:bg-[#17353C] hover:text-[#F5F0E6]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>
                        {uploadingField === key ? 'Mengunggah...' : 'Upload Foto'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUploadPhoto(key, e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>
                ) : isLongString ? (
                  <textarea
                    rows={3}
                    value={val}
                    onChange={(e) => handleField(key, e.target.value)}
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-2.5 text-sm text-[#1C2628]"
                  />
                ) : (
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => handleField(key, e.target.value)}
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-2.5 text-sm text-[#1C2628]"
                  />
                )}
              </div>
            );
          }

          if (Array.isArray(val) && val.every((x) => typeof x === 'string')) {
            return (
              <div key={key}>
                <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#49575A] mb-2">
                  {key} (1 baris = 1 item)
                </label>
                <textarea
                  rows={Math.max(3, val.length + 1)}
                  value={(val as string[]).join('\n')}
                  onChange={(e) =>
                    handleField(
                      key,
                      e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-2.5 text-sm text-[#1C2628]"
                />
              </div>
            );
          }

          return (
            <div key={key}>
              <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#49575A] mb-2">
                {key} (Daftar Terstruktur / JSON)
              </label>
              <textarea
                rows={6}
                value={JSON.stringify(val, null, 2)}
                onChange={(e) => {
                  try {
                    handleField(key, JSON.parse(e.target.value));
                  } catch {
                    // Wait until valid JSON
                  }
                }}
                className="w-full font-mono border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-2.5 text-xs text-[#1C2628]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
