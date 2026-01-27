
import nodemailer from 'nodemailer';

export const sendRecoveryEmail = async (email, link) => {
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        port: 587,
        auth: {
            user: process.env.MAILING_USER,
            pass: process.env.MAILING_PASSWORD
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    try {
        
        if (!process.env.MAILING_USER || !process.env.MAILING_PASSWORD) {
            throw new Error("Las credenciales de correo no están definidas en el .env");
        }

        await transporter.sendMail({
            from: `E-commerce Coder <${process.env.MAILING_USER}>`,
            to: email,
            subject: 'Restablecer contraseña',
            html: `
                <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px;">
                    <h2>Restablecer tu contraseña</h2>
                    <p>Haz clic en el botón de abajo. Este enlace expirará en 1 hora.</p>
                    <a href="${link}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Restablecer contraseña</a>
                </div>
            `
        });
        return { status: "success" };
    } catch (error) {
        console.error("Error detallado en mailing service:", error.message);
        throw error;
    }
};