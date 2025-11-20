// server.js
const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Заменить путём к JSON-файлу ниже
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

app.post('/delete-user', async (req, res) => {
  const { uid, collectionPath } = req.body;
  try {
    await admin.auth().deleteUser(uid);
    await admin.firestore().doc(`${collectionPath}/${uid}`).delete();
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/', (req, res) => res.send('API работает'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
