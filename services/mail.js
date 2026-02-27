import nodemailer from 'nodemailer';

const {
    MAIL_HOST,
    MAIL_PORT,
    MAIL_USER,
    MAIL_PASSWORD
} = process.env;

const transporter = nodemailer.createTransport({
    host: MAIL_HOST,
    port: MAIL_PORT,
    secure: false,
    auth: {
        user: MAIL_USER,
        pass: MAIL_PASSWORD,
    },

});

export async function sendMail(to, subject, html,attachments = []) {
    try {
        const info = await transporter.sendMail({
            from: '"bdhsbh" <lfcana111@mail.com>',
            to,
            subject,
            html,
            attachments,
        });

        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        return info;
    } catch (error) {
        console.error("Ethereal Mail Error:", error.message);
        throw error;
    }
}

export default sendMail;