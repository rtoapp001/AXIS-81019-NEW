const { JWT } = require('google-auth-library');

// Ye values aapke diye huye Service Account JSON se hain
const serviceAccount = {
  "client_email": "firebase-adminsdk-fbsvc@axis-81019-apcd006.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDf+8o1V79yAJTz\niQT6l2NwbxbdYYOSbyQoUxiPdzpIstlo6/mCMqAFxldD9CkVW+jt+liZrwcBswdf\njGU4fGE+pfWHggIoQPYU3D4q9iPVbFQdwaWnMwS1mzB/foy6LeHAGTtZAd+KFTPY\n5EgPj9lPoBA9h/lbsbhDMX+u/dyo2rIwy/ktnw8hmcJSHt1jRE4lYnsQC+FX1lWm\n5o565NE7yeBm4tZ/m4q4LJnY4iHV6zmAW1RPP1zXj4WtgxZbb49009+uIa8LzZgi\n106EhLdmjDBDYAW6tTvYuDaEaTBzTb/dRGf7qzLvpeIGW1/+eypuBKIFRCBXgYhL\nesOSKHVXAgMBAAECggEAAmluyEh25/tB0oxRELVTNxfTI+e6NKtcTpzac/NuN4mW\nSSI+9qjYS64F+Yk/05paQnNcKeEWTu154/MAkgbXPm2OD8f8GvZCg0xkO2H/Vi7k\n8JV87nVG4ZrxGKZcGiy6GuK93o7957nW6/wSGvmX3Vru+29v5XQr9Kx44GfQACqm\nV8MEfbPt6r4/hG2Er1BGSjadtuKUaY+NIfUgIcUSZzIDOWTKTp8G3OY5cWRV96zO\nmPIUbCyaUp0XTHNyO71iJ8qtqKhD1HwokflsUeuIamwNxLUbbgmdfytGxwgWU64j\nHl09Jhjcr7vlEXPunvF7NBLky1+D+2DBv/MqZ98HqQKBgQDvrkb/e8LPTa0zkKE4\nOJ/ZvkS8rDoyqVkKF1jx36S9KyOvyZN8TOAQvwjC2JsliVkKtw7f+snBwew39ENw\nzFtLYyqptAMxEObanrCMhoL4vqdWlRKXLER7GJ1q7+Hi1OTZl4ronS0ntKAHfWhS\ntoUvpVMMIFGnz9hfqsjd+1de+QKBgQDvO+eEqS7Xub7T8WYGX/JWjVAMa1SRNfUU\nvpUEEUE/wNYRMnjHfmRPl+N4iEirQSdAQJUgefWpTHt30ytyV5tlV9fFXP+8EQis\ntWFhxcKArSo/9QNqS7+tWTMCwMxQtszgbnEV+WMYw1GY5PICaD7p7pEhR2WOAfgx\nsb0x3UB6zwKBgAn+vY037wbQGXH2DRMYIWpmKd2oXQDx2Pm3wYjMp8UPwHw7LsBX\nQFzSap4dhFLLaIAu5BrpDXLcEGrA7/MLQp9hMk1DaYKpTsc9KOWjUmDnKnlM3Cqb\nuPtdKmtkN4pLEIQWcr+Clnh6atYFH82bOPCkt1LhIiaaX06WA6xmJ92ZAoGARjYM\nkpCcoM9ww/8a9FAAbYp3rc1qOlvdm8L7NQBjZ/SOXumzLMlZY0quhddpjGlIvcC2\ng5uHj7JUoiwlmh9AChQnzVKn82gEZbut4uYJWX544eBkqjOlA5kkMXCoBiBALLX9\nFnfkr4XTUs4OgMpbfIh5q4yqr2zAjMUfQ50tqV0CgYBA0uu2gPqdwkkVgF7RDmdI\nZuLZ5kI4C6E40GlyJhSG9CIB/WPn7B2mk8mrDpTGWB7zyshlRj4LJW7k/OdchV8D\nbxB/uaqesPAwK+DgYMDqnENZctN4J08ZBvr63y9HojSsJoZb+4boJxHbtNqRGWje\ngHNyOGmBuunaEuMr13O01Q==\n-----END PRIVATE KEY-----\n",
  };

async function getAccessToken() {
  const client = new JWT({
    email: serviceAccount.client_email,
    key: serviceAccount.private_key,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  try {
    const tokens = await client.authorize();
    console.log('\n--- AAPKA NAYA FCM ACCESS TOKEN ---');
    console.log(tokens.access_token);
    console.log('------------------------------------\n');
    console.log('Is token ko copy karein aur script.js mein FCM_ACCESS_TOKEN ki jagah paste karein.');
    console.log('Yaad rahe: Ye token 1 ghante baad expire ho jayega.');
  } catch (error) {
    console.error('Error fetching access token:', error);
  }
}

getAccessToken();