<?php
/**
 * Formulario de contacto de Grupo Kegma (cPanel, PHP 8+). Responde JSON.
 * Configuración en api/config.php (ver config.example.php).
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');

function reply(int $code, array $data): never {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'Método no permitido']);

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) reply(500, ['ok' => false, 'error' => 'Formulario sin configurar']);
$config = require $configFile;

// Trampa anti-spam
if (!empty($_POST['website'])) reply(200, ['ok' => true]);

// Límite simple: 1 envío cada 30 s por IP
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$lock = sys_get_temp_dir() . '/kegma_' . md5($ip);
if (is_file($lock) && time() - filemtime($lock) < 30) reply(429, ['ok' => false, 'error' => 'Espera unos segundos antes de reenviar']);
touch($lock);

$clean = fn(string $k, int $max = 200) => trim(mb_substr(str_replace(["\r", "\n"], ' ', strip_tags((string)($_POST[$k] ?? ''))), 0, $max));
$name     = $clean('name');
$company  = $clean('company');
$email    = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL) ?: '';
$phone    = $clean('phone', 40);
$industry = $clean('industry', 80);
$country  = $clean('country', 80);
$message  = trim(mb_substr(strip_tags((string)($_POST['message'] ?? '')), 0, 5000));

if ($name === '' || $email === '' || $message === '') reply(422, ['ok' => false, 'error' => 'Completa nombre, correo y mensaje']);

$body = "Nombre: $name\nEmpresa: $company\nCorreo: $email\nTeléfono: $phone\nIndustria: $industry\nPaís: $country\n\nMensaje:\n$message\n";
$headers = [
    'From' => $config['from'],
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
];
$subject = '=?UTF-8?B?' . base64_encode($config['subject'] . ' · ' . $name) . '?=';

if (!mail($config['to'], $subject, $body, $headers)) reply(500, ['ok' => false, 'error' => 'No se pudo enviar']);
reply(200, ['ok' => true]);
