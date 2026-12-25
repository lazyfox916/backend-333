const nodemailer = require("nodemailer");
const { SMTP_USER, SMTP_PASS } = require("../config/env");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

const sendMail = async ({ to, subject, html }) => {
  try {
    const result = await transporter.sendMail({
      to: to,
      subject: subject,
      html: html,
    });

    console.log("Mail sent");
  } catch (error) {
    throw new Error(`Error sending mail ${error.message}`);
  }
};

module.exports = sendMail;
