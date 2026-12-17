
import { useState } from "react";
import {
  Table,
  Input,
  Form,
  message,
  Select,
  Switch,
  Tag,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import Button from "./components/Button";

type User = {
  key: number;
  nama: string;
  email: string;
  peran: string;
  aktif: boolean;
};

type UserFormValues = {
  nama: string;
  email: string;
  password?: string;
  peran: string;
  aktif: boolean;
};

function App() {
  const [users, setUsers] = useState<User[]>([
    { key: 1, nama: "Arif Wijaya", email: "arif.wijaya@gmail.com", peran: "Admin", aktif: true },
    { key: 2, nama: "Budi Santoso", email: "budi.santoso@gmail.com", peran: "Editor", aktif: true },
    { key: 3, nama: "Citra Lestari", email: "citra.lestari@gmail.com", peran: "Editor", aktif: false },
    { key: 4, nama: "Dimas Pratama", email: "dimas.pratama@gmail.com", peran: "Viewer", aktif: true },
    { key: 5, nama: "Eka Putri", email: "eka.putri@gmail.com", peran: "Viewer", aktif: true },
    { key: 6, nama: "Fajar Nugroho", email: "fajar.nugroho@gmail.com", peran: "Admin", aktif: false },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form] = Form.useForm();

  const openAddForm = () => {
    setEditingUser(null);
    form.resetFields();
    form.setFieldsValue({ peran: "Viewer", aktif: true });
    setShowForm(true);
  };

  const openEditForm = (user: User) => {
    setEditingUser(user);
    form.setFieldsValue({
      nama: user.nama,
      email: user.email,
      peran: user.peran,
      aktif: user.aktif,
      password: "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingUser(null);
    form.resetFields();
  };

  const handleSubmit = (values: UserFormValues) => {
    if (editingUser) {
      setUsers((previous) =>
        previous.map((user) =>
          user.key === editingUser.key
            ? {
                ...user,
                nama: values.nama,
                email: values.email,
                peran: values.peran,
                aktif: values.aktif,
              }
            : user
        )
      );
      message.success("Data pengguna berhasil diperbarui!");
    } else {
      const newUser: User = {
        key: Date.now(),
        nama: values.nama,
        email: values.email,
        peran: values.peran,
        aktif: values.aktif,
      };

      setUsers((previous) => [...previous, newUser]);
      message.success("Data berhasil disimpan!");
    }

    closeForm();
  };

  const handleDelete = (user: User) => {
    if (window.confirm(`Yakin ingin menghapus ${user.nama}?`)) {
      setUsers((previous) =>
        previous.filter((item) => item.key !== user.key)
      );
      message.success("Pengguna berhasil dihapus!");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.nama.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns: ColumnsType<User> = [
    {
      title: "NAMA",
      dataIndex: "nama",
      key: "nama",
      render: (nama: string) => (
        <span className="font-semibold text-slate-800">{nama}</span>
      ),
    },
    {
      title: "EMAIL",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "PERAN",
      dataIndex: "peran",
      key: "peran",
      render: (peran: string) => <Tag color="blue">{peran}</Tag>,
    },
    {
      title: "STATUS",
      dataIndex: "aktif",
      key: "aktif",
      render: (aktif: boolean) => (
        <Tag color={aktif ? "success" : "default"}>
          {aktif ? "Aktif" : "Nonaktif"}
        </Tag>
      ),
    },
    {
      title: "AKSI",
      key: "aksi",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="!px-3 !py-1.5 text-xs"
            onClick={() => openEditForm(record)}
          >
            Edit
          </Button>
          <Button
            variant="secondary"
            className="!px-3 !py-1.5 text-xs !text-red-600"
            onClick={() => handleDelete(record)}
          >
            Hapus
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="hidden min-h-screen w-60 shrink-0 bg-slate-950 px-5 py-7 text-white md:block">
        <h1 className="mb-10 text-xl font-bold">CodeLabs</h1>

        <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500">
          MENU UTAMA
        </p>

        <nav className="space-y-2">
          <div className="rounded-lg px-4 py-3 text-sm text-slate-400">
            ▦ Dashboard
          </div>
          <div className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold">
            ▣ Pengguna
          </div>
          <div className="rounded-lg px-4 py-3 text-sm text-slate-400">
            ◈ Peran & Akses
          </div>
          <div className="rounded-lg px-4 py-3 text-sm text-slate-400">
            ⚙ Pengaturan
          </div>
        </nav>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between bg-slate-950 px-5 py-4 text-white md:hidden">
          <h1 className="font-bold">CodeLabs</h1>
          <span>☰</span>
        </header>

        <div className="mx-auto max-w-7xl p-5 md:p-9">
          {showForm ? (
            <>
              <div className="mb-6 text-xs text-slate-500">
                Pengguna / {editingUser ? "Edit Pengguna" : "Tambah Pengguna"}
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  {editingUser ? "Edit Pengguna" : "Tambah Pengguna"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Isi data pengguna untuk menambahkan pengguna baru.
                </p>
              </div>

              <div className="max-w-2xl rounded-xl bg-white p-5 shadow-sm md:p-8">
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSubmit}
                  initialValues={{ peran: "Viewer", aktif: true }}
                >
                  <Form.Item
                    label="Nama Lengkap"
                    name="nama"
                    rules={[
                      { required: true, message: "Nama wajib diisi!" },
                    ]}
                  >
                    <Input size="large" placeholder="Masukkan nama lengkap" />
                  </Form.Item>

                  <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                      { required: true, message: "Email wajib diisi!" },
                      { type: "email", message: "Format email tidak valid!" },
                    ]}
                  >
                    <Input size="large" placeholder="Masukkan alamat email" />
                  </Form.Item>

                  {!editingUser && (
                    <Form.Item
                      label="Password"
                      name="password"
                      rules={[
                        { required: true, message: "Password wajib diisi!" },
                        { min: 6, message: "Password minimal 6 karakter!" },
                      ]}
                    >
                      <Input.Password
                        size="large"
                        placeholder="Masukkan password"
                      />
                    </Form.Item>
                  )}

                  <Form.Item
                    label="Peran"
                    name="peran"
                    rules={[
                      { required: true, message: "Silakan pilih peran!" },
                    ]}
                  >
                    <Select
                      size="large"
                      placeholder="Pilih peran"
                      options={[
                        { value: "Admin", label: "Admin" },
                        { value: "Editor", label: "Editor" },
                        { value: "Viewer", label: "Viewer" },
                      ]}
                    />
                  </Form.Item>

                  <Form.Item
                    label="Akun Aktif"
                    name="aktif"
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="Aktif" unCheckedChildren="Nonaktif" />
                  </Form.Item>

                  <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                    <Button
                      variant="secondary"
                      onClick={closeForm}
                    >
                      Batal
                    </Button>

                    <Button type="submit">
                      {editingUser ? "Simpan Perubahan" : "Simpan"}
                    </Button>
                  </div>
                </Form>
              </div>
            </>
          ) : (
            <>
              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">
                    Daftar Pengguna
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Kelola data pengguna dan hak akses di sini.
                  </p>
                </div>

                <Button onClick={openAddForm}>
                  + Tambah Pengguna
                </Button>
              </div>

              <div className="mb-5">
                <Input
                  size="large"
                  placeholder="Cari nama atau email pengguna..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="max-w-md"
                />
              </div>

              <div className="hidden overflow-hidden rounded-xl bg-white p-5 shadow-sm md:block">
                <Table
                  columns={columns}
                  dataSource={filteredUsers}
                  pagination={{
                    pageSize: 5,
                    showSizeChanger: false,
                    showTotal: (total) => `Menampilkan ${total} pengguna`,
                  }}
                  locale={{ emptyText: "Belum ada pengguna" }}
                  scroll={{ x: 700 }}
                />
              </div>

              <div className="space-y-3 md:hidden">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <div
                      key={user.key}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-slate-800">
                            {user.nama}
                          </h3>
                          <p className="mt-1 break-all text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                        <Tag color={user.aktif ? "success" : "default"}>
                          {user.aktif ? "Aktif" : "Nonaktif"}
                        </Tag>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                        <Tag color="blue">{user.peran}</Tag>
                        <div className="flex gap-2">
                          <Button
                            variant="secondary"
                            className="!px-3 !py-1.5 text-xs"
                            onClick={() => openEditForm(user)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="secondary"
                            className="!px-3 !py-1.5 text-xs !text-red-600"
                            onClick={() => handleDelete(user)}
                          >
                            Hapus
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl bg-white py-8 text-center text-sm text-slate-500">
                    {users.length === 0
                      ? "Belum ada pengguna"
                      : "Pengguna tidak ditemukan."}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
