const express = require('express');
const admin = require('firebase-admin');

// --- START: Firebase Admin SDK का सेटअप ---
// सुनिश्चित करें कि 'serviceAccountKey.json' फाइल इसी फोल्डर में है
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

console.log('Firebase Admin SDK सफलतापूर्वक शुरू हो गया है।');
// --- END: Firebase Admin SDK का सेटअप ---


const app = express();
// यह सर्वर को JSON डेटा समझने में मदद करता है
app.use(express.json());

const PORT = 3000;

// एक वेलकम मैसेज ताकि पता चले सर्वर चल रहा है
app.get('/', (req, res) => {
  res.json({
    message: 'Firebase Notification Server is running!',
    status: 'active',
    endpoints: {
      send: 'POST /send-notification',
      test: 'GET /test',
      health: 'GET /health'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    firebase: 'connected'
  });
});

// Test endpoint with sample data
app.get('/test', (req, res) => {
  res.json({
    message: 'Test endpoint - This shows how to send notifications',
    example: {
      url: 'POST /send-notification',
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        token: 'YOUR_DEVICE_TOKEN_HERE',
        title: 'Test Notification',
        body: 'This is a test notification from your server!'
      }
    },
    sample_curl: `curl -X POST http://localhost:${PORT}/send-notification \\
  -H "Content-Type: application/json" \\
  -d '{"token":"YOUR_DEVICE_TOKEN","title":"Test","body":"Hello World!"}'`
  });
});


// --- मुख्य API: नोटिफिकेशन भेजने के लिए ---
app.post('/send-notification', (req, res) => {
  try {
    // हम रिक्वेस्ट की body से ये तीन चीजें लेंगे
    const { token, title, body, data } = req.body;

    // चेक करें कि डिवाइस का टोकन भेजा गया है या नहीं
    if (!token) {
      return res.status(400).json({ 
        success: false, 
        message: 'Device token is required!',
        error: 'MISSING_TOKEN'
      });
    }

    // नोटिफिकेशन का पेलोड (Payload) बनाएँ
    const message = {
      notification: {
        title: title || 'Default Title', // अगर title नहीं भेजा तो यह दिखेगा
        body: body || 'This is the default body.', // अगर body नहीं भेजी तो यह दिखेगा
      },
      token: token, // यह वो डिवाइस टोकन है जिस पर नोटिफिकेशन भेजना है
      data: data || {} // Additional custom data (optional)
    };

    console.log('📱 Sending notification:', JSON.stringify(message, null, 2));

    // Firebase को नोटिफिकेशन भेजने के लिए कहें
    admin.messaging().send(message)
      .then(response => {
        // भेजने में सफल होने पर
        console.log('✅ Successfully sent message:', response);
        res.status(200).json({ 
          success: true, 
          message: 'Notification sent successfully!', 
          messageId: response,
          timestamp: new Date().toISOString()
        });
      })
      .catch(error => {
        // भेजने में कोई एरर आने पर
        console.error('❌ Error sending message:', error);
        res.status(500).json({ 
          success: false, 
          message: 'Error sending notification.', 
          error: error.message,
          errorCode: error.code,
          timestamp: new Date().toISOString()
        });
      });
  } catch (error) {
    console.error('❌ Server error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});


// सर्वर को शुरू करें
app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} पर चल रहा है`);
});