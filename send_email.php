<?php
header('Content-Type: application/json; charset=utf-8');

// Hanya izinkan metode POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan']);
    exit;
}

// Terima data baik dari JSON (fetch API) maupun form POST biasa
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!is_array($data)) {
    $data = $_POST;
}

// Ambil dan bersihkan spasi di awal/akhir
$name    = trim($data['name'] ?? '');
$email   = trim($data['email'] ?? '');
$subject = trim($data['subject'] ?? '');
$message = trim($data['message'] ?? '');

// Validasi input kosong
if ($name === '' || $email === '' || $subject === '' || $message === '') {
    echo json_encode(['success' => false, 'message' => 'Semua field wajib diisi']);
    exit;
}

// Validasi format email & cegah Email Header Injection
$email = filter_var($email, FILTER_SANITIZE_EMAIL);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) {
    echo json_encode(['success' => false, 'message' => 'Alamat email tidak valid']);
    exit;
}

// Sanitasi teks agar aman dari XSS dan Header Injection
$cleanName    = htmlspecialchars(preg_replace('/[\r\n]/', ' ', $name), ENT_QUOTES, 'UTF-8');
$cleanSubject = preg_replace('/[\r\n]/', ' ', $subject);
$cleanMessage = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

// Email tujuan
$to = "hackae72@gmail.com";
$emailSubject = "[Portofolio Hackae 72] " . $cleanSubject;

// Persiapkan isi pesan email
$emailContent  = "Pesan baru dari form kontak portofolio:\n\n";
$emailContent .= "Nama    : $cleanName\n";
$emailContent .= "Email   : $email\n";
$emailContent .= "Subjek  : $cleanSubject\n";
$emailContent .= "Pesan   :\n$cleanMessage\n";

// Header email (gunakan alamat server di From agar tidak masuk spam)
$headers  = "From: Portofolio Hackae 72 <noreply@hackae72.com>\r\n";
$headers .= "Reply-To: $cleanName <$email>\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Kirim email
if (mail($to, $emailSubject, $emailContent, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Pesan berhasil dikirim!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Server gagal mengirim email. Pastikan layanan mail aktif.']);
}
?>
