<?php
// Mengatur format respons menjadi JSON
header("Content-Type: application/json");

// Membuat koneksi ke database MySQL di XAMPP
$conn = mysqli_connect("localhost", "root", "", "db_tugas_kuliah");
if (!$conn) {
    die(json_encode([
        "status"  => "error",
        "message" => "Koneksi database gagal: " . mysqli_connect_error()
    ]));
}

// Mengambil parameter aksi dari URL (?action=...) dan data JSON dari request body
$action = $_GET["action"] ?? "";
$input  = json_decode(file_get_contents("php://input"), true) ?? [];

// READ: Mengambil seluruh data tugas dari database
if ($action === "read") {
    $res  = mysqli_query($conn, "SELECT * FROM tugas ORDER BY id DESC");
    $data = mysqli_fetch_all($res, MYSQLI_ASSOC);

    echo json_encode([
        "status" => "success",
        "data"   => $data
    ]);
    exit;
}

// Menyiapkan dan mengamankan input data untuk operasi Create, Update, dan Delete
$id     = (int)($input["id"] ?? 0);
$judul  = mysqli_real_escape_string($conn, trim($input["judul_tugas"] ?? ""));
$matkul = mysqli_real_escape_string($conn, trim($input["mata_kuliah"] ?? ""));
$status = mysqli_real_escape_string($conn, trim($input["status"] ?? "Belum"));

// Menentukan query SQL sesuai aksi yang diminta
if ($action === "create") {
    // CREATE: Menambahkan data tugas baru ke tabel
    $sql = "INSERT INTO tugas (judul_tugas, mata_kuliah, status)
            VALUES ('$judul', '$matkul', '$status')";
} elseif ($action === "update") {
    // UPDATE: Mengubah data tugas berdasarkan ID
    $sql = "UPDATE tugas
            SET judul_tugas = '$judul',
                mata_kuliah = '$matkul',
                status      = '$status'
            WHERE id = $id";
} elseif ($action === "delete") {
    // DELETE: Menghapus data tugas berdasarkan ID
    $sql = "DELETE FROM tugas WHERE id = $id";
} else {
    // Jika aksi tidak dikenali, kirim pesan error
    echo json_encode([
        "status"  => "error",
        "message" => "Aksi tidak valid"
    ]);
    exit;
}

// Menjalankan query dan mengirim hasil ke frontend
$ok = mysqli_query($conn, $sql);
echo json_encode([
    "status"  => $ok ? "success" : "error",
    "message" => $ok ? "Berhasil" : mysqli_error($conn)
]);
?>
