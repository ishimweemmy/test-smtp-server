import nodemailer from 'nodemailer';

const SMTP_EMAIL = '<smtp-email@rp.ac.rw>';
const SMTP_PASSWORD = '<smtp-password>';
const TEST_RECIPIENT = '<recipient-email@example.com>';

const smtpConfig = {
  host: 'smtp-host.example.com',
  port: 587,
  secure: false,
  auth: {
    user: SMTP_EMAIL,
    pass: SMTP_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 10000,
  debug: true,
  logger: true,
};

console.log('SMTP Configuration Test');
console.log('='.repeat(50));
console.log(`Host: ${smtpConfig.host}`);
console.log(`Port: ${smtpConfig.port}`);
console.log(`Email: ${SMTP_EMAIL}`);
console.log(`Password: ${SMTP_PASSWORD}`);
console.log(`Test Recipient: ${TEST_RECIPIENT}`);
console.log('='.repeat(50));

async function testSMTPConnection() {
  console.log('Step 1: Testing SMTP Connection...');

  try {
    const transporter = nodemailer.createTransport(smtpConfig);

    console.log('   Verifying SMTP connection...');
    await transporter.verify();
    console.log('   SMTP connection successful!');
    console.log('');

    console.log('Step 2: Testing Email Send...');
    const testEmail = {
      from: `"SMTP Test" <${SMTP_EMAIL}>`,
      to: TEST_RECIPIENT,
      subject: 'SMTP Test - ' + new Date().toISOString(),
      text: 'This is a test email to verify SMTP configuration.',
      html: `
        <h2>SMTP Configuration Test</h2>
        <p>This is a test email sent at <strong>${new Date().toISOString()}</strong></p>
        <p>If you received this email, your SMTP configuration is working correctly!</p>
        <hr>
        <p><small>Test sent from: ${smtpConfig.host}:${smtpConfig.port}</small></p>
      `,
    };

    const info = await transporter.sendMail(testEmail);

    console.log(`Email sent successfully! Message ID: ${info.messageId}`);

    return true;
  } catch (error) {
    if (error.code === 'EAUTH') {
      console.error('This appears to be an authentication error.');
    }

    return false;
  }
}

testSMTPConnection()
  .then((success) => {
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('Unexpected error:', error);
    process.exit(1);
  });
