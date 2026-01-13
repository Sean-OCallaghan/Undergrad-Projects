const functions = require("firebase-functions");
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccount/key.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://vistatracker-31f75-default-rtdb.firebaseio.com",
});
const db = admin.firestore();
const fetch = require("node-fetch");

const sendNotify = (code, title, body) => {
  const message = {
    to: code,
    sound: "default",
    title: title,
    body: body,
    data: {someData: "goes here"},
  };

  fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
  });
};
exports.sendNotification = functions.https.onRequest((request, response) => {
  db.collection("notifications")
      .get().then((snapshot) => {
        snapshot.forEach((doc) => {
          for (let i = 0; i < doc.data().notifications.length; i++) {
            if (doc.data().notifications[i].sendDate < Date.now()) {
              sendNotify(doc.data().notificationToken,
                  doc.data().notifications[i].title, "Due Today!");
            }
          }
        });
      });
});
exports.getAnalyticsBroker = functions.https.onRequest((request, response) => {
  db.collection("escrow")
      .get().then((snapshot) => {
        let countActiveEscrows = 0;
        let countPendingEscrows = 0;
        let totalIncome = 0;
        snapshot.forEach((doc) => {
          if (doc.data().escrow != undefined) {
            for (let i = 0; i < doc.data().escrow.length; i++) {
              if (doc.data().escrow[i].escrowStart === true) {
                countActiveEscrows = countActiveEscrows + 1;
                totalIncome = totalIncome +
              parseInt(doc.data().escrow[i].price.replace(",", "").substr(1));
              } else {
                countPendingEscrows = countPendingEscrows + 1;
              }
            }
          }
        });
        response.status(200).json({
          activeEscrows: countActiveEscrows,
          pendingEscrows: countPendingEscrows,
          totalIncome: totalIncome,
        });
      });
});
exports.getAnalyticsAgent = functions.https.onRequest((request, response) => {
  
});

