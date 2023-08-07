const nodemailer = require('nodemailer')

class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })
  }

  async sendActivationMail(to, link) {
    const html = `<div><a href='${link}'>click to confirm your account</a></div>`
    const hostname = process.env.HOSTNAME
    const PORT = process.env.PORT

    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `Server running at http://${hostname}:${PORT}/`,
      text: '',
      html,
    })
  }
}

module.exports = new MailService()
