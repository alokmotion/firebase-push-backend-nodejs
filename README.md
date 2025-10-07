# Firebase Push Notification Backend 🚀

A simple Node.js backend server for sending Firebase push notifications to Android and iOS devices.

## Features ✨

- 🔥 Firebase Admin SDK integration
- 📱 Send push notifications to Android/iOS devices
- 🛡️ Error handling and validation
- 📊 Health check endpoints
- 🧪 Test endpoints for easy testing
- 📝 Detailed logging

## Prerequisites 📋

- Node.js (v14 or higher)
- Firebase project with FCM enabled
- Firebase Service Account Key (JSON file)

## Installation 🛠️

1. **Clone or download this project**
   ```bash
   git clone <your-repo-url>
   cd notification-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Firebase Service Account**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Go to Project Settings → Service Accounts
   - Click "Generate new private key"
   - Download the JSON file
   - Rename it to `serviceAccountKey.json` and place it in the project root

4. **Start the server**
   ```bash
   npm start
   # or
   node index.js
   ```

## API Endpoints 📡

### 1. Home Page
```
GET http://localhost:3001/
```
Returns server status and available endpoints.

### 2. Health Check
```
GET http://localhost:3001/health
```
Returns server health status.

### 3. Test Endpoint
```
GET http://localhost:3001/test
```
Shows example usage and curl commands.

### 4. Send Notification
```
POST http://localhost:3001/send-notification
Content-Type: application/json

{
  "token": "YOUR_DEVICE_TOKEN",
  "title": "Notification Title",
  "body": "Notification message body",
  "data": {
    "custom_key": "custom_value"
  }
}
```

## Usage Examples 💡

### Using cURL
```bash
curl -X POST http://localhost:3001/send-notification \
  -H "Content-Type: application/json" \
  -d '{
    "token": "YOUR_DEVICE_TOKEN_HERE",
    "title": "Hello World!",
    "body": "This is a test notification from your server!"
  }'
```

### Using PowerShell
```powershell
$body = @{
    token = "YOUR_DEVICE_TOKEN_HERE"
    title = "Hello World!"
    body = "This is a test notification from your server!"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/send-notification" -Method POST -ContentType "application/json" -Body $body
```

### Using JavaScript/Fetch
```javascript
const sendNotification = async () => {
  const response = await fetch('http://localhost:3001/send-notification', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: 'YOUR_DEVICE_TOKEN_HERE',
      title: 'Hello World!',
      body: 'This is a test notification!'
    })
  });
  
  const result = await response.json();
  console.log(result);
};
```

### Using Postman
1. Create a new POST request
2. URL: `http://localhost:3001/send-notification`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "token": "YOUR_DEVICE_TOKEN_HERE",
  "title": "Hello World!",
  "body": "This is a test notification!"
}
```

## Getting Device Token 📱

### Android (Kotlin/Java)
```kotlin
FirebaseMessaging.getInstance().token.addOnCompleteListener { task ->
    if (!task.isSuccessful) {
        Log.w(TAG, "Fetching FCM registration token failed", task.exception)
        return@addOnCompleteListener
    }

    // Get new FCM registration token
    val token = task.result
    Log.d(TAG, "FCM Registration Token: $token")
    
    // Send this token to your server
    sendTokenToServer(token)
}
```

### iOS (Swift)
```swift
Messaging.messaging().token { token, error in
  if let error = error {
    print("Error fetching FCM registration token: \(error)")
  } else if let token = token {
    print("FCM registration token: \(token)")
    // Send this token to your server
    sendTokenToServer(token)
  }
}
```

## Response Format 📄

### Success Response
```json
{
  "success": true,
  "message": "Notification sent successfully!",
  "messageId": "projects/your-project/messages/1234567890",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error sending notification.",
  "error": "Invalid registration token",
  "errorCode": "invalid-registration-token",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Common Error Codes 🚨

- `MISSING_TOKEN`: Device token is required but not provided
- `invalid-registration-token`: The device token is invalid or expired
- `registration-token-not-registered`: The device is not registered for notifications
- `invalid-package-name`: Package name doesn't match Firebase project

## Testing Your Setup 🧪

1. **Start the server**
   ```bash
   node index.js
   ```

2. **Check server status**
   ```bash
   curl http://localhost:3001/
   ```

3. **Get test instructions**
   ```bash
   curl http://localhost:3001/test
   ```

4. **Send a test notification** (replace `YOUR_TOKEN` with real device token)
   ```bash
   curl -X POST http://localhost:3001/send-notification \
     -H "Content-Type: application/json" \
     -d '{"token":"YOUR_TOKEN","title":"Test","body":"Hello World!"}'
   ```

## Troubleshooting 🔧

### Port Already in Use
If you get `EADDRINUSE` error:
```bash
# Kill existing Node processes
taskkill /f /im node.exe

# Or use a different port
set PORT=3002 && node index.js
```

### Firebase Authentication Error
- Make sure `serviceAccountKey.json` is in the correct location
- Verify the service account has proper permissions
- Check if the Firebase project is active

### Invalid Token Error
- Ensure device token is up-to-date
- Check if the app is properly configured with Firebase
- Verify package name matches Firebase project

## Project Structure 📁

```
notification-backend/
├── index.js                 # Main server file
├── serviceAccountKey.json   # Firebase service account (keep secret!)
├── package.json            # Dependencies
├── package-lock.json       # Lock file
└── README.md              # This file
```

## Security Notes 🔒

- ⚠️ **Never commit `serviceAccountKey.json` to version control**
- 🔐 Keep your Firebase credentials secure
- 🌐 Use environment variables in production
- 🛡️ Implement rate limiting for production use

## Environment Variables 🌍

You can set these environment variables:

```bash
PORT=3001                    # Server port (default: 3001)
NODE_ENV=production         # Environment mode
```

## Production Deployment 🚀

For production deployment:

1. Use environment variables for configuration
2. Implement proper logging
3. Add rate limiting
4. Use HTTPS
5. Implement authentication
6. Monitor server health

## License 📜

This project is open source and available under the [MIT License](LICENSE).

## Support 💬

If you need help:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Check server logs for detailed error messages
4. Ensure your device token is valid and up-to-date

---

**Happy Coding! 🎉**

Made with ❤️ for Firebase Push Notifications
