const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "https://agide-portfolio-website.vercel.app"
}));
app.use(express.json());


app.get("/contact", (req, res) => {
    res.send("hello agidachew")
})
app.post("/contact", async (req, res) => {
    const { name, email, message } = req.body;
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            replyTo: email,
            to: process.env.EMAIL_USER,
            subject: `New message from ${name}`,
            text: message,
        });
        res.json({
            success: true,
            message: "Email sent successfully!"
        });
    } catch (error) {
        console.error(error); res.status(500).json({
            success: false, message: "Failed to send email"

        });
    }
})



app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});