import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users as UsersIcon,
  Shield,
  Mail,
  Phone,
  Building,
  PlusCircle,
  Edit2,
  Trash2,
  Search,
  UserCheck,
  UserCog,
  GraduationCap,
} from 'lucide-react';
import { authService } from '../services/sarprasService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { formatDate } from '../utils/formatters';

const roleConfig = {
  admin: {
    label: 'Administrator',
    bg: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: Shield,
  },
  staff: {
    label: 'Staff Sarpras',
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: UserCog,
  },
  peminjam: {
    label: 'Peminjam',
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: GraduationCap,
  },
};

const getAvatarColor = (name) => {
  const colors = [
    'bg-indigo-100 text-indigo-700 border-indigo-200',
    'bg-sky-100 text-sky-700 border-sky-200',
    'bg-violet-100 text-violet-700 border-violet-200',
    'bg-pink-100 text-pink-700 border-pink-200',
    'bg-teal-100 text-teal-700 border-teal-200',
    'bg-orange-100 text-orange-700 border-orange-200',
  ];
  const idx = name ? name.charCodeAt(0) % colors.length : 0;
  return colors[idx];
};

const emptyForm = {
  full_name: '',
  username: '',
  email: '',
  password: '',
  role: 'peminjam',
  department: '',
  phone: '',
};

export const Users = () => {
  const { user: currentUser } = useAuth();
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const { success, error: toastError } = useToast();

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await authService.getUsers();
      if (res.success && res.data) {
        setUserList(res.data);
      }
    } catch (err) {
      console.error(err);
      toastError('Gagal memuat data pengguna.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = userList.filter((u) => {
    const matchSearch =
      !search ||
      u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const normalizedRole = u.role === 'user' ? 'peminjam' : u.role;
    const matchRole = !roleFilter || normalizedRole === roleFilter;
    return matchSearch && matchRole;
  });

  const openAdd = () => {
    setEditingUser(null);
    setFormData(emptyForm);
    setIsFormOpen(true);
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setFormData({
      full_name: u.full_name || '',
      username: u.username || '',
      email: u.email || '',
      password: '',
      role: u.role || 'peminjam',
      department: u.department || '',
      phone: u.phone || '',
    });
    setIsFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.full_name || !formData.username || !formData.email) {
      toastError('Nama lengkap, username, dan email wajib diisi.');
      return;
    }
    if (!editingUser && !formData.password) {
      toastError('Password wajib diisi saat membuat akun baru.');
      return;
    }

    setActionLoading(true);
    try {
      if (editingUser) {
        // Update user - strip empty password
        const payload = { ...formData };
        if (!payload.password) delete payload.password;
        await authService.updateUser(editingUser.id, payload);
        success('Data pengguna berhasil diperbarui.');
      } else {
        await authService.register(formData);
        success('Akun pengguna baru berhasil dibuat.');
      }
      setIsFormOpen(false);
      fetchUsers();
    } catch (err) {
      toastError(err.message || 'Gagal menyimpan data pengguna.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    setActionLoading(true);
    try {
      await authService.deleteUser(deletingId);
      success('Akun pengguna berhasil dihapus.');
      setDeletingId(null);
      fetchUsers();
    } catch (err) {
      toastError(err.message || 'Gagal menghapus pengguna.');
    } finally {
      setActionLoading(false);
    }
  };

  const roleCounts = {
    admin: userList.filter((u) => u.role === 'admin').length,
    staff: userList.filter((u) => u.role === 'staff').length,
    peminjam: userList.filter((u) => u.role === 'peminjam' || u.role === 'user').length,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Kelola Pengguna & Hak Akses</h3>
          <p className="text-xs text-slate-500">
            Daftar staf pengelola sarana, dosen, dan peminjam sistem
          </p>
        </div>
        <Button variant="primary" icon={PlusCircle} onClick={openAdd}>
          Tambah Pengguna
        </Button>
      </div>

      {/* Role Summary Cards (iOS Frosted Widgets) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.entries(roleConfig).map(([role, cfg]) => {
          const Icon = cfg.icon;
          return (
            <button
              key={role}
              onClick={() => setRoleFilter(roleFilter === role ? '' : role)}
              className={`ios-glass-card p-4.5 rounded-[24px] text-left transition-all duration-200 select-none ${
                roleFilter === role
                  ? '!border-brand-500/80 !bg-white/80 shadow-md ring-2 ring-brand-500/20'
                  : 'hover:!bg-white/80 border-white/80'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${
                  role === 'admin' ? 'bg-rose-500/15 text-rose-600' : role === 'staff' ? 'bg-amber-500/15 text-amber-600' : 'bg-emerald-500/15 text-emerald-600'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-2xl font-black text-slate-900 tracking-tight">
                  {roleCounts[role]}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-700">{cfg.label}</p>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 min-w-0 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama, username, atau email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-2xl ios-glass-input outline-none"
          />
        </div>
        {roleFilter && (
          <button
            onClick={() => setRoleFilter('')}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 px-3.5 py-2 rounded-xl bg-white/60 hover:bg-white border border-white/80 backdrop-blur-md shadow-xs transition"
          >
            ✕ Hapus Filter Role
          </button>
        )}
      </div>

      {/* Users Table */}
      <div className="ios-glass-card rounded-[28px] border border-white/80 shadow-ios-card overflow-hidden">
        {loading ? (
          <div className="p-14 text-center">
            <div className="inline-flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-semibold text-slate-400">Memuat daftar pengguna...</p>
            </div>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-14 text-center text-slate-400 text-xs font-medium">
            Tidak ada pengguna yang sesuai dengan pencarian.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/50 backdrop-blur-md text-slate-500 uppercase font-extrabold text-[10px] tracking-wider border-b border-white/70">
                <tr>
                  <th className="py-4 px-4.5">Nama Lengkap & Akun</th>
                  <th className="py-4 px-4.5">Email & Kontak</th>
                  <th className="py-4 px-4.5">Unit / Departemen</th>
                  <th className="py-4 px-4.5">Role / Hak Akses</th>
                  <th className="py-4 px-4.5">Terdaftar Sejak</th>
                  <th className="py-4 px-4.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/60">
                {filteredUsers.map((u, index) => {
                  const cfg = roleConfig[u.role] || roleConfig.peminjam;
                  const avatarColor = getAvatarColor(u.full_name);
                  const RoleIcon = cfg.icon;
                  const isSelf = currentUser?.id === u.id;

                  return (
                    <motion.tr
                      key={u.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.25) }}
                      className="hover:bg-slate-50/60 transition"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 ${avatarColor}`}
                          >
                            {u.full_name ? u.full_name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 flex items-center gap-1.5">
                              {u.full_name}
                              {isSelf && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 bg-brand-100 text-brand-600 rounded-full uppercase">
                                  Anda
                                </span>
                              )}
                            </p>
                            <p className="text-[11px] text-slate-400 font-mono">@{u.username}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 space-y-0.5">
                        <p className="text-slate-700 flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span>{u.email}</span>
                        </p>
                        {u.phone && (
                          <p className="text-slate-500 text-[11px] flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{u.phone}</span>
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <Building className="w-3 h-3 text-slate-400 flex-shrink-0" />
                          {u.department || 'Umum'}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${cfg.bg}`}
                        >
                          <RoleIcon className="w-3 h-3" />
                          {cfg.label}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500">{formatDate(u.created_at)}</td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEdit(u)}
                            title="Edit Pengguna"
                            className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {!isSelf && (
                            <button
                              onClick={() => setDeletingId(u.id)}
                              title="Hapus Pengguna"
                              className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit User Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingUser ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}
        subtitle={
          editingUser
            ? `Mengubah profil akun: @${editingUser.username}`
            : 'Buat akun baru untuk staf, dosen, atau peminjam'
        }
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Input
                label="Nama Lengkap"
                id="full_name"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                placeholder="Contoh: Dr. Ahmad Fadhil, M.Kom"
                required
              />
            </div>
            <Input
              label="Username"
              id="username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="Unik, tanpa spasi"
              required
            />
            <Input
              type="email"
              label="Email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="email@domain.com"
              required
            />
            <Input
              type="password"
              label={editingUser ? 'Password Baru (kosongkan jika tidak diubah)' : 'Password'}
              id="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Min. 8 karakter"
              required={!editingUser}
            />
            <Select
              label="Role / Hak Akses"
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              options={[
                { value: 'admin', label: '🛡️ Administrator' },
                { value: 'staff', label: '⚙️ Staff Sarpras' },
                { value: 'peminjam', label: '🎓 Peminjam (Dosen/Mahasiswa)' },
              ]}
            />
            <Input
              label="Departemen / Unit Kerja"
              id="department"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="Contoh: Teknik Informatika"
            />
            <div className="col-span-2">
              <Input
                label="No. Telepon (Opsional)"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+62..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button variant="outline" type="button" onClick={() => setIsFormOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary" loading={actionLoading}>
              {editingUser ? 'Simpan Perubahan' : 'Buat Akun'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Hapus Akun Pengguna"
        message="Akun pengguna ini akan dihapus secara permanen. Histori transaksi yang terkait masih akan tersimpan."
        confirmText="Hapus Akun"
        variant="danger"
        loading={actionLoading}
      />
    </div>
  );
};
