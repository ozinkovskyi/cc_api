const nodemailer = require('nodemailer')
const { promises: fs } = require('fs')
const path = require('path')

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

  async getRegistrationEmail(to, link) {
    const templatePath = path.join(
      __dirname,
      '../templates/registrationEmail.html'
    )

    let template = await fs.readFile(templatePath, 'utf-8')

    template = template.replace('{{email}}', to)
    template = template.replace('{{link}}', link)

    return template
  }

  async getResetPasswordEmail(link) {
    const templatePath = path.join(
      __dirname,
      '../templates/recoveryPassword.html'
    )

    let template = await fs.readFile(templatePath, 'utf-8')

    template = template.replace('{{link}}', link)

    return template
  }

  async sendActivationMail(to, link) {
    const html = await this.getRegistrationEmail(to, link)

    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `Be > Closer — Confirm your account`,
      text: '',
      html,
    })
  }

  async sendResetPasswordMail(to, link) {
    const html = await this.getResetPasswordEmail(link)

    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: `Be > Closer — Recovery password`,
      text: '',
      html,
    })
  }
}

module.exports = new MailService()
