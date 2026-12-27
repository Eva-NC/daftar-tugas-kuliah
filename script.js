// Mengambil elemen-elemen HTML yang dibutuhkan
const form        = document.getElementById("tugas-form");
const list        = document.getElementById("tugas-list");
const idInput     = document.getElementById("tugas-id");
const judulInput  = document.getElementById("judul_tugas");
const matkulInput = document.getElementById("mata_kuliah");
const statusInput = document.getElementById("status");
const btnCancel   = document.getElementById("btn-cancel");
const formTitle   = document.getElementById("form-title");

// Menyimpan daftar tugas sementara untuk keperluan fitur Edit
let dataTugas = [];

// READ: Mengambil data tugas dari api.php dan menampilkannya ke tabel
async function loadTugas() {
    const res  = await fetch("api.php?action=read");
    const json = await res.json();
    dataTugas  = json.data || [];

    if (dataTugas.length === 0) {
        list.innerHTML = '<tr><td colspan="5">Belum ada tugas.</td></tr>';
        return;
    }

    list.innerHTML = dataTugas.map((t, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${t.judul_tugas}</td>
            <td>${t.mata_kuliah}</td>
            <td>${t.status}</td>
            <td>
                <button class="btn-edit" onclick="editTugas(${t.id})">Edit</button>
                <button class="btn-delete" onclick="hapusTugas(${t.id})">Hapus</button>
            </td>
        </tr>
    `).join("");
}

// CREATE & UPDATE: Mengirim data form ke api.php saat tombol Simpan ditekan
form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Mencegah halaman reload saat submit form

    const id     = idInput.value;
    const action = id ? "update" : "create"; // Jika ada ID berarti Edit, jika kosong berarti Tambah

    await fetch(`api.php?action=${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: Number(id),
            judul_tugas: judulInput.value,
            mata_kuliah: matkulInput.value,
            status: statusInput.value
        })
    });

    resetForm();
    loadTugas();
});

// Mengisi form dengan data tugas yang dipilih saat tombol Edit diklik
function editTugas(id) {
    const t = dataTugas.find((item) => Number(item.id) === Number(id));
    if (!t) return;

    idInput.value     = t.id;
    judulInput.value  = t.judul_tugas;
    matkulInput.value = t.mata_kuliah;
    statusInput.value = t.status;

    formTitle.textContent = "Edit Tugas";
    btnCancel.classList.remove("hidden");
}

// DELETE: Menghapus data tugas berdasarkan ID setelah konfirmasi
async function hapusTugas(id) {
    if (!confirm("Hapus tugas ini?")) return;

    await fetch("api.php?action=delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
    });

    loadTugas();
}

// Mengembalikan form ke kondisi awal (mode Tambah Tugas)
function resetForm() {
    form.reset();
    idInput.value = "";
    formTitle.textContent = "Tambah Tugas";
    btnCancel.classList.add("hidden");
}

// Menjalankan resetForm saat tombol Batal diklik
btnCancel.addEventListener("click", resetForm);

// Memuat data tugas pertama kali saat halaman dibuka
loadTugas();
