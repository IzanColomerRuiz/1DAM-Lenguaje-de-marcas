<?php
// 1. Recogemos los datos enviados desde el formulario HTML
$usuario      = $_POST['usuario'];
$departamento = $_POST['departamento'];
$descripcion  = $_POST['descripcion'];
$password     = $_POST['password'];

?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Incidencia Procesada</title>
</head>
<body>
    <h2>Resumen de la incidencia recibida</h2>

    <p><strong>Usuario:</strong> <?php echo htmlspecialchars($usuario); ?></p>
    <p><strong>Departamento:</strong> <?php echo htmlspecialchars($departamento); ?></p>
    <p><strong>Descripción:</strong> <?php echo htmlspecialchars($descripcion); ?></p>

    <!-- Por seguridad, no mostramos la contraseña en texto plano -->
    <p><strong>Contraseña recibida:</strong> ********</p>
</body>
</html>