const path = require("path");
const nodemailer = require(nodemailer)


const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.ethereal.email",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.USER,
    pass: process.env.PASS,
  },
});

const mailOption = {
    from: {
        name: "PAPA JOSH",
        address: process.env.USER
    },
    to: ["EDDKALUWAG"],
    subject: "Hello MESSAGE EDKALUWAG for ghost hunting",
    text: "Hello world?", // plain‑text body
    html: "<b>Hello world?</b>", // HTML body
    attachment:[
        {
            filename: "",
            path: path.join(__dirname, ""),
            contentType: 'image/jpg'
        },
        {
            filename: "",
            path: path.join(__dirname, ""),
            contentType: 'image/jpg'
        }
    ]

}


const sendEmail = async(transporter, mailOption)=>{
    try {
        await transporter.sendEmail(mailOption)
        console.log("Send Mail was SuccessFully")
    } catch (error) {
        console.error(error)
    }
}

sendEmail(transporter,mailOption)