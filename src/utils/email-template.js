export const template = (name, resetLink) => {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Restablecer contraseña</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, Helvetica, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:6px; overflow:hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background-color:#6b4eff; padding:20px; text-align:center;">
              <h1 style="color:#ffffff; margin:0; font-size:24px;">
                Restablecer contraseña
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:30px; color:#333333; font-size:16px; line-height:1.5;">
              <p>Hola ${name} 👋,</p>

              <p>
                Recibimos una solicitud para restablecer la contraseña de tu cuenta.
                Hacé clic en el botón de abajo para crear una nueva contraseña.
              </p>

              <p style="text-align:center; margin:30px 0;">
                <a href="${resetLink}"
                   style="background-color:#6b4eff; color:#ffffff; padding:14px 24px;
                          text-decoration:none; border-radius:4px; display:inline-block;
                          font-weight:bold;">
                  Restablecer contraseña
                </a>
              </p>

              <p>
                Si no solicitaste este cambio, podés ignorar este correo.
                Tu contraseña no se modificará.
              </p>

              <p style="font-size:14px; color:#777777;">
                Este enlace expirará en 1 hora por razones de seguridad.
              </p>

              <p>
                Saludos,<br />
                <strong>El equipo de soporte</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#eeeeee; padding:15px; text-align:center; font-size:12px; color:#777777;">
              © ${new Date().getFullYear()} Entrega final Backend II Coderhouse.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
} 