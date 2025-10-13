const { CustomRequest } = require("../models");
const { sendMail } = require("../utils/mailer");

async function createRequest(req, res) {
  try {
    const { name, email, details } = req.body;
    const userId = req.user?.id || null;
    const request = await CustomRequest.create({
      name,
      email,
      details,
      UserId: userId,
    });

    if (process.env.EMAIL_USER) {
      await sendMail({
        to: process.env.EMAIL_USER,
        subject: "New Custom Travel Request",
        text: `Name: ${name}\nEmail: ${email}\nDetails: ${details}`,
      });
    }

    res.json({ message: "Request submitted", request });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = { createRequest };
