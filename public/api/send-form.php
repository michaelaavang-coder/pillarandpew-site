<?php
/**
 * Contact and submission handler for Hostinger.
 * The recipient address lives only in config.php, which deploy writes from a secret.
 */
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

const MAX_ATTACHMENT_BYTES = 5242880;
const RATE_LIMIT = 5;
const RATE_WINDOW = 3600;
const ALLOWED_EXTENSIONS = [
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'doc' => 'application/msword',
    'pdf' => 'application/pdf',
    'txt' => 'text/plain',
    'md' => 'text/markdown',
];
const PILLARS = ['Philosophy', 'Culture', 'Mysticism', 'Tradition'];

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

function field(string $key, int $max): string
{
    $value = isset($_POST[$key]) ? (string) $_POST[$key] : '';
    $value = trim(str_replace("\0", '', $value));
    if (strlen($value) > $max) {
        $value = substr($value, 0, $max);
    }
    return $value;
}

function header_safe(string $value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d", "%0A", "%0D"], '', $value));
}

function rate_limited(string $ip): bool
{
    $path = sys_get_temp_dir() . '/pillar-form-' . hash('sha256', $ip);
    $now = time();
    $handle = fopen($path, 'c+');
    if ($handle === false) {
        return false;
    }
    flock($handle, LOCK_EX);
    $raw = stream_get_contents($handle);
    $stamps = [];
    foreach (preg_split('/\s+/', (string) $raw) ?: [] as $part) {
        if ($part === '') {
            continue;
        }
        $stamp = (int) $part;
        if ($now - $stamp < RATE_WINDOW) {
            $stamps[] = $stamp;
        }
    }
    $blocked = count($stamps) >= RATE_LIMIT;
    if (!$blocked) {
        $stamps[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, implode("\n", $stamps));
        fflush($handle);
    }
    flock($handle, LOCK_UN);
    fclose($handle);
    return $blocked;
}

/**
 * @return array{name: string, bytes: string, type: string}|null
 */
function uploaded_manuscript(): ?array
{
    if (!isset($_FILES['manuscript']) || !is_array($_FILES['manuscript'])) {
        return null;
    }
    $file = $_FILES['manuscript'];
    $error = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
    if ($error === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if ($error !== UPLOAD_ERR_OK) {
        respond(400, ['ok' => false, 'error' => 'The file could not be uploaded. Please try a smaller file.']);
    }
    $size = (int) ($file['size'] ?? 0);
    if ($size <= 0 || $size > MAX_ATTACHMENT_BYTES) {
        respond(400, ['ok' => false, 'error' => 'Attachments must be 5 MB or smaller.']);
    }
    $original = basename(str_replace(["\0", "\r", "\n"], '', (string) ($file['name'] ?? 'draft')));
    $extension = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if (!isset(ALLOWED_EXTENSIONS[$extension])) {
        respond(400, ['ok' => false, 'error' => 'Attach a .docx, .doc, .pdf, .txt, or .md file.']);
    }
    $tmp = (string) ($file['tmp_name'] ?? '');
    if ($tmp === '' || !is_uploaded_file($tmp)) {
        respond(400, ['ok' => false, 'error' => 'The file could not be uploaded.']);
    }
    $bytes = file_get_contents($tmp);
    if ($bytes === false) {
        respond(400, ['ok' => false, 'error' => 'The file could not be read.']);
    }
    $safeName = preg_replace('/[^A-Za-z0-9._-]/', '_', $original) ?: ('draft.' . $extension);
    return [
        'name' => $safeName,
        'bytes' => $bytes,
        'type' => ALLOWED_EXTENSIONS[$extension],
    ];
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

if (empty($_POST) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_ATTACHMENT_BYTES) {
    respond(413, ['ok' => false, 'error' => 'That upload is too large.']);
}

if (trim((string) ($_POST['company_website'] ?? '')) !== '') {
    respond(200, ['ok' => true, 'message' => 'Thank you. Your message has been sent.']);
}

$configPath = __DIR__ . '/config.php';
$config = is_file($configPath) ? require $configPath : null;
$recipient = is_array($config) ? (string) ($config['recipient'] ?? '') : '';
$recipient = header_safe($recipient);
if ($recipient === '' || filter_var($recipient, FILTER_VALIDATE_EMAIL) === false) {
    respond(503, ['ok' => false, 'error' => 'This form is not available right now. Please try again later.']);
}

$formType = field('form_type', 20);
if (!in_array($formType, ['contact', 'submission'], true)) {
    respond(400, ['ok' => false, 'error' => 'This form could not be recognized.']);
}

$name = field('name', 120);
$email = header_safe(field('email', 200));
if ($name === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(400, ['ok' => false, 'error' => 'Please enter your name and a valid email address.']);
}

$lines = ["Name: {$name}", "Email: {$email}"];
$subjectText = '';

if ($formType === 'contact') {
    $subjectText = field('subject', 200);
    $message = field('message', 8000);
    if ($subjectText === '' || $message === '') {
        respond(400, ['ok' => false, 'error' => 'Please enter a subject and a message.']);
    }
    $lines[] = "Subject: {$subjectText}";
    $lines[] = '';
    $lines[] = $message;
    $mailSubject = 'Contact: ' . $subjectText;
} else {
    $pillar = field('pillar', 40);
    $title = field('title', 200);
    $draftLink = field('draft_link', 500);
    $draftText = field('draft_text', 200000);
    $bio = field('bio', 4000);
    if (!in_array($pillar, PILLARS, true) || $title === '') {
        respond(400, ['ok' => false, 'error' => 'Please choose a pillar and enter the article title.']);
    }
    if ($draftLink !== '' && filter_var($draftLink, FILTER_VALIDATE_URL) === false) {
        respond(400, ['ok' => false, 'error' => 'The draft link must be a full web address.']);
    }
    if ($draftLink !== '' && !preg_match('#\Ahttps?://#i', $draftLink)) {
        respond(400, ['ok' => false, 'error' => 'The draft link must start with http:// or https://.']);
    }
    $attachment = uploaded_manuscript();
    if ($draftLink === '' && $draftText === '' && $attachment === null) {
        respond(400, ['ok' => false, 'error' => 'Add a draft link, paste the draft, or attach a manuscript.']);
    }
    $lines[] = "Pillar: {$pillar}";
    $lines[] = "Title: {$title}";
    if ($draftLink !== '') {
        $lines[] = "Draft link: {$draftLink}";
    }
    if ($bio !== '') {
        $lines[] = '';
        $lines[] = 'Author note:';
        $lines[] = $bio;
    }
    if ($draftText !== '') {
        $lines[] = '';
        $lines[] = 'Pasted draft:';
        $lines[] = $draftText;
    }
    $mailSubject = 'Submission: ' . $title;
}

$plain = implode("\n", $lines);
$boundary = 'pillar_' . bin2hex(random_bytes(12));
$encodedSubject = '=?UTF-8?B?' . base64_encode(header_safe($mailSubject)) . '?=';
$headers = implode("\r\n", [
    'From: Pillar & Pew <noreply@pillarandpew.com>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
]);

$body = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: base64\r\n\r\n";
$body .= chunk_split(base64_encode($plain));

if ($formType === 'submission' && isset($attachment) && $attachment !== null) {
    $body .= "--{$boundary}\r\n";
    $body .= 'Content-Type: ' . $attachment['type'] . '; name="' . $attachment['name'] . "\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n";
    $body .= 'Content-Disposition: attachment; filename="' . $attachment['name'] . "\"\r\n\r\n";
    $body .= chunk_split(base64_encode($attachment['bytes']));
}
$body .= "--{$boundary}--\r\n";

$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (rate_limited($ip)) {
    respond(429, ['ok' => false, 'error' => 'Too many messages from this network. Please wait and try again.']);
}

$sent = mail($recipient, $encodedSubject, $body, $headers, '-f noreply@pillarandpew.com');
if ($sent !== true) {
    respond(500, ['ok' => false, 'error' => 'Your message could not be sent. Please try again later.']);
}

$message = $formType === 'submission'
    ? 'Thank you. Your submission has been sent.'
    : 'Thank you. Your message has been sent.';
respond(200, ['ok' => true, 'message' => $message]);
