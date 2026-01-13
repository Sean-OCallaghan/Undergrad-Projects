 export const sendPushNotification = (code,title,body) => {
    const message = {
      to: code,
      sound: 'default',
      title: title,
      body: body,
      data: { someData: 'goes here' },
    };
  
     fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });
  }