import React, { useEffect, useState } from 'react';
import { Save, UserPlus, Trash2, CheckCircle2 } from 'lucide-react';
import { api, getStoredUser } from '../../lib/api';
import { useSite } from '../../context/SiteContext';

interface SettingRow {
  setting_key: string;
  setting_group: string;
  label: string;
  setting_value: string;
}

interface UserRow {
  id: number;
  name: string;
  email: string;
  role: 'super_admin' | 'editor' | 'author' | 'content_admin';
  is_active: boolean;
}

export const AdminSettingsUsersPage: React.FC = () => {
  const { refreshSite } = useSite();
  const currentUser = getStoredUser();
  const isSuperAdmin = currentUser?.role === 'super_admin';

  const [settings, setSettings] = useState<SettingRow[]>([]);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [savedMsg, setSavedMsg] = useState('');
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'editor',
  });

  useEffect(() => {
    api.get<SettingRow[]>('/admin/settings').then((res) => setSettings(res.data));
    if (isSuperAdmin) {
      api.get<UserRow[]>('/admin/users').then((res) => setUsers(res.data));
    }
  }, [isSuperAdmin]);

  const handleSettingChange = (key: string, value: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.setting_key === key ? { ...s, setting_value: value } : s))
    );
  };

  const saveSettings = async () => {
    const payload: Record<string, string> = {};
    for (const s of settings) {
      payload[s.setting_key] = s.setting_value;
    }
    await api.put('/admin/settings', payload);
    await refreshSite();
    setSavedMsg('Pengaturan global berhasil disimpan.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/admin/users', newUser);
    setNewUser({ name: '', email: '', password: '', role: 'editor' });
    const { data } = await api.get<UserRow[]>('/admin/users');
    setUsers(data);
  };

  const deleteUser = async (id: number) => {
    if (!window.confirm('Hapus pengguna ini?')) return;
    await api.delete(`/admin/users/${id}`);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="space-y-12">
      {/* Site Settings */}
      <section>
        <div className="border-b border-[#DDD5C7] pb-6 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
              Global Configuration
            </p>
            <h1 className="mt-2 font-serif text-3xl text-[#17353C]">
              Pengaturan Website &amp; SEO
            </h1>
          </div>
          <button
            type="button"
            onClick={saveSettings}
            className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Simpan Settings</span>
          </button>
        </div>

        {savedMsg && (
          <div className="mb-6 border border-[#758B7D] bg-[#FAF8F4] px-4 py-3 text-xs text-[#17353C] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#758B7D]" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {settings.map((s) => (
            <div
              key={s.setting_key}
              className={s.setting_key.includes('json') || s.setting_key.includes('description') || s.setting_key.includes('about') ? 'md:col-span-2' : ''}
            >
              <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#49575A] mb-1.5">
                {s.label}
              </label>
              {s.setting_key.includes('json') || s.setting_key.includes('description') || s.setting_key.includes('about') ? (
                <textarea
                  rows={3}
                  value={s.setting_value || ''}
                  onChange={(e) => handleSettingChange(s.setting_key, e.target.value)}
                  className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                />
              ) : (
                <input
                  type="text"
                  value={s.setting_value || ''}
                  onChange={(e) => handleSettingChange(s.setting_key, e.target.value)}
                  className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Users & 4-Role Management */}
      {isSuperAdmin && (
        <section>
          <div className="border-b border-[#DDD5C7] pb-4 mb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
              Access Control (Super Admin)
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#17353C]">
              Manajemen Pengguna (4 Hak Akses)
            </h2>
          </div>

          <form
            onSubmit={createUser}
            className="mb-6 border border-[#DDD5C7] bg-[#FAF8F4] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
          >
            <input
              type="text"
              required
              placeholder="Nama Lengkap"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="border border-[#CFC6B4] bg-[#F5F0E6] px-3 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="border border-[#CFC6B4] bg-[#F5F0E6] px-3 py-2.5 text-sm"
            />
            <input
              type="password"
              required
              placeholder="Password (min 6)"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              className="border border-[#CFC6B4] bg-[#F5F0E6] px-3 py-2.5 text-sm"
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="border border-[#CFC6B4] bg-[#F5F0E6] px-3 py-2.5 text-sm"
            >
              <option value="super_admin">Super Admin</option>
              <option value="editor">Editor</option>
              <option value="author">Author</option>
              <option value="content_admin">Administrator Konten</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 border border-[#17353C] bg-[#17353C] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F5F0E6] cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Tambah</span>
            </button>
          </form>

          <div className="border border-[#DDD5C7] bg-[#FAF8F4] divide-y divide-[#E7E0D3]">
            {users.map((u) => (
              <div
                key={u.id}
                className="px-5 py-4 flex items-center justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-medium text-[#17353C]">{u.name}</p>
                  <p className="text-xs text-[#5A696C]">
                    {u.email} &middot;{' '}
                    <span className="uppercase text-[#C5A46D]">{u.role}</span>
                  </p>
                </div>
                {u.id !== currentUser?.id && (
                  <button
                    type="button"
                    onClick={() => deleteUser(u.id)}
                    className="border border-[#D5CCB9] p-2 text-[#7A2A2A] hover:border-[#7A2A2A] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
