const RECIPIENT_EMAIL = 'farispeters8@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed. Please submit the enquiry form.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (error) {
      return res.status(400).json({ success: false, message: 'Invalid enquiry data.' });
    }
  }

  body = body || {};

  if (clean(body.website, 200)) {
    return res.status(200).json({ success: true, message: 'Enquiry received.' });
  }

  const enquiry = {
    name: clean(body.name, 120),
    email: clean(body.email, 180),
    whatsapp: clean(body.whatsapp, 60),
    company: clean(body.company, 160),
    enquiryType: clean(body.enquiryType, 120),
    preferredContact: clean(body.preferredContact, 80),
    message: clean(body.message, 4000)
  };

  if (!enquiry.name || !enquiry.email || !enquiry.enquiryType || !enquiry.preferredContact || !enquiry.message) {
    return res.status(400).json({
      success: false,
      message: 'Please complete your name, email, enquiry type, preferred contact method and message.'
    });
  }

  if (!isValidEmail(enquiry.email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  const payload = {
    name: enquiry.name,
    email: enquiry.email,
    whatsapp: enquiry.whatsapp || 'Not supplied',
    company: enquiry.company || 'Not supplied',
    enquiry_type: enquiry.enquiryType,
    preferred_contact: enquiry.preferredContact,
    message: enquiry.message,
    _subject: `Portfolio enquiry from ${enquiry.name}`,
    _template: 'table',
    _captcha: 'false'
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const result = await response.json().catch(() => ({}));
    const forwarded = response.ok && (result.success === true || result.success === 'true');

    if (!forwarded) {
      return res.status(502).json({
        success: false,
        message: 'The enquiry could not be forwarded by email. Please use WhatsApp or Gmail instead.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you. Your enquiry has been sent to Peter.'
    });
  } catch (error) {
    return res.status(502).json({
      success: false,
      message: 'The enquiry could not be forwarded by email. Please use WhatsApp or Gmail instead.'
    });
  } finally {
    clearTimeout(timeout);
  }
};
