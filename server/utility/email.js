import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Configure transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  }
});

// Function to send email
export async function sendFacultyEmail(toEmail, firstName, password) {
  const mailOptions = {
    from: `"WiseConnect" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Your Faculty Account Has Been Created',
    html: `
      <h3>Hello ${firstName},</h3>
      <p>Your faculty account has been created successfully.</p>
      <p>You can login with the following credentials:</p>
      <ul>
        <li><strong>Email:</strong> ${toEmail}</li>
        <li><strong>Password:</strong> ${password}</li>
      </ul>
      <p>Please log in and complete your profile.</p>
      <p>Thank you!</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error('Error sending email:', err);
  }
}

export async function sendStudentEmail(toEmail, firstName, password) {
  const mailOptions = {
    from: '"WiseConnect" wiseconnect111@gmail.com',
    to: toEmail,
    subject: 'Your Student Account Has Been Created',
    html: `
      <h3>Hello ${firstName},</h3>
      <p>Your student account has been created successfully.</p>
      <p>You can login with the following credentials:</p>
      <ul>
        <li><strong>Email:</strong> ${toEmail}</li>
        <li><strong>Password:</strong> ${password}</li>
      </ul>
      <p>Please log in and complete your profile.</p>
      <p>Thank you!</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error('Error sending email:', err);
  }
}

export async function sendAlumniEmail(toEmail, firstName, password) {
  const mailOptions = {
    from: '"WiseConnect" wiseconnect111@gmail.com',
    to: toEmail,
    subject: 'Your Alumni Account Has Been Created',
    html: `
      <h3>Hello ${firstName},</h3>
      <p>Your Alumni account has been created successfully.</p>
      <p>You can login with the following credentials:</p>
      <ul>
        <li><strong>Email:</strong> ${toEmail}</li>
        <li><strong>Password:</strong> ${password}</li>
      </ul>
      <p>Please log in and complete your profile.</p>
      <p>Thank you!</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error('Error sending email:', err);
  }
}

export async function sendAlumniEventRegistrationEmail(toEmail, firstName, eventDetails) {
  const {
    title,
    startDate,
    startTime,
    endTime,
    venue,
    organizer,
  } = eventDetails;

  const mailOptions = {
    from: '"WiseConnect" wiseconnect111@gmail.com',
    to: toEmail,
    subject: `Registration Confirmed: ${title}`,
    html: `
      <h3>Hello ${firstName},</h3>
      <p>You have been invited for the following event:</p>
      <ul>
        <li><strong>Event:</strong> ${title}</li>
        <li><strong>Date:</strong> ${new Date(startDate).toLocaleDateString()}</li>
        <li><strong>Time:</strong> ${startTime} - ${endTime || 'N/A'}</li>
        <li><strong>Venue:</strong> ${venue || 'TBD'}</li>
        <li><strong>Organizer:</strong> ${organizer}</li>
      </ul>
      <p>We look forward to your participation. Thank you!</p>
      <p>Best regards,<br/>WiseConnect Team</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error('Error sending event registration email:', err);
  }
}
