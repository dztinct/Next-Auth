import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface SendEmailValues {
    to: string,
    subject: string,
    text: string
}

export const sendEmail = async ({to, subject, text}: SendEmailValues) => {
    await resend.emails.send({
        from: "name_of_choice@domain_purchased.com",
        to,
        subject,
        text
    })
}
