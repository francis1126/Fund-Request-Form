import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async (
  to: string,
  subject: string,
  html: string
): Promise<void> => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || 'noreply@ftcc.com',
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

export const sendSubmissionNotification = async (
  approverEmail: string,
  requesterName: string,
  prfNo: string
): Promise<void> => {
  const html = `
    <h2>New Fund Request Submitted</h2>
    <p>A new fund request has been submitted by ${requesterName}.</p>
    <p><strong>PRF No:</strong> ${prfNo}</p>
    <p>Please review the request in the system.</p>
  `;
  await sendEmail(approverEmail, 'New Fund Request Submitted', html);
};

export const sendStatusChangeNotification = async (
  requesterEmail: string,
  prfNo: string,
  status: string
): Promise<void> => {
  const html = `
    <h2>Fund Request Status Update</h2>
    <p>Your fund request status has been updated.</p>
    <p><strong>PRF No:</strong> ${prfNo}</p>
    <p><strong>Status:</strong> ${status.toUpperCase()}</p>
  `;
  await sendEmail(requesterEmail, 'Fund Request Status Update', html);
};
