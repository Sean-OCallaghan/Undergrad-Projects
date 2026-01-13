const express = require('express')
const app = express();
var cors = require("cors")
app.use(cors());
app.use(express.json());

app.listen(5000, () => {console.log("Server Started on Port 5000")})



const oracledb = require('oracledb');
try {
  oracledb.initOracleClient({libDir: 'instantclient_21_6'});
} catch (err) {
  console.error('Whoops!');
  console.error(err);
  process.exit(1);
}
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
const mypw = "gu11yb0y!"  // set mypw to the hr schema password
const conDetails = {
  user          : "CAPTAR",
  password      : mypw,
  connectString : "localhost:31521/SLACQA"
}




app.get("/searchCable", async (req,res) => {
  let CableNum = req.query.cableNum;
  
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
   
    const result = await db.execute(
      `SELECT * FROM CABLEINV WHERE CABLENUM = '${CableNum}'`
    );
    
    res.json({cables: result.rows})
   console.log(result.rows)
    
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})

app.get("/getCables", async (req,res) => {
  let offset = req.query.offset;
  let table = req.query.table;
  console.log("GET CABLES");
console.log(table)
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
   if(table == 'CABLEINV'){
    const result = await db.execute(
      `SELECT * FROM ${table} INNER JOIN CONNINV ON CABLEINV.CABLENUM = CONNINV.CABLENUM OFFSET ${offset} ROWS FETCH FIRST 10 ROWS ONLY`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(*) as count FROM ${table}`
    );
    res.json({cables: result.rows,total:resultCount.rows[0].COUNT})
   }else if(table == 'SMARTCAPTAR_UPLOAD'){
    // Add Pending from queue, Cannot update only Cancel.
    // INNER JOIN SMARTCAPTAR_QUEUE ON SMARTCAPTAR_UPLOAD.CABLENUM = SMARTCAPTAR_QUEUE.CABLENUM
    const result = await db.execute(
      `SELECT * FROM ${table} UNION SELECT * FROM SMARTCAPTAR_QUEUE WHERE ENTEREDBY = 'seano'`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(*) as count FROM ${table}`
    );

    let cables = result.rows;
    for(var i = 0; i < cables.length; i++){
      const QAResult = await db.execute(
        `SELECT CABLENUM FROM ${table} WHERE CABLETYPE = '${cables[i].CABLETYPE}'
        AND JOBNUM = '${cables[i].JOBNUM}'
        AND ENTEREDBY = '${cables[i].ENTEREDBY}'
        AND DATEENT = '${cables[i].DATEENT}'
        AND FUNC = '${cables[i].FUNC}'
        AND ACTIONREQ = '${cables[i].ACTIONREQ}'
        AND SYSTEM = '${cables[i].SYSTEM}'
        AND LENGTH = '${cables[i].LENGTH}'
        AND ROUTING = '${cables[i].ROUTING}'
        AND LIST_NO = '${cables[i].LIST_NO}'
        AND DWGNUM = '${cables[i].DWGNUM}'
        AND DRAWING_TITLE = '${cables[i].DRAWING_TITLE}'
        AND AREACODE = '${cables[i].AREACODE}'`
      );
      cables[i].DUPLICATES = QAResult.rows
      cables[i].TYPEERR = true;

    }
    console.log(cables)
    res.json({cables: cables,total:resultCount.rows[0].COUNT})
   }else{
    const result = await db.execute(
      `SELECT * FROM ${table}  OFFSET ${offset} ROWS FETCH FIRST 10 ROWS ONLY`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(*) as count FROM ${table}`
    );
    let cables = result.rows;
    for(var i = 0; i < cables.length; i++){
      const QAResult = await db.execute(
        `SELECT CABLENUM FROM ${table} WHERE CABLETYPE = '${cables[i].CABLETYPE}'
        AND JOBNUM = '${cables[i].JOBNUM}'
        AND ENTEREDBY = '${cables[i].ENTEREDBY}'
        AND DATEENT = '${cables[i].DATEENT}'
        AND FUNC = '${cables[i].FUNC}'
        AND ACTIONREQ = '${cables[i].ACTIONREQ}'
        AND SYSTEM = '${cables[i].SYSTEM}'
        AND LENGTH = '${cables[i].LENGTH}'
        AND ROUTING = '${cables[i].ROUTING}'
        AND LIST_NO = '${cables[i].LIST_NO}'
        AND DWGNUM = '${cables[i].DWGNUM}'
        AND DRAWING_TITLE = '${cables[i].DRAWING_TITLE}'
        AND AREACODE = '${cables[i].AREACODE}'`
      );
      cables[i].DUPLICATES = QAResult.rows
      cables[i].TYPEERR = false;

    }
    res.json({cables: cables,total:resultCount.rows[0].COUNT})
   }
    
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})
app.get("/getUser", async (req,res) => {
  let user = req.query.user;

    let db;
  try {
    db = await oracledb.getConnection(conDetails);
   
    const result = await db.execute(
      `SELECT * FROM SMARTCAPTAR_USERS WHERE USERNAME = '${user}'`
    );
    console.log(result.rows[0])
    res.json({user: result.rows})
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})
app.get("/getAllUsers", async (req,res) => {
    let db;
      let offset = req.query.offset;

  try {
    db = await oracledb.getConnection(conDetails);
   
    const result = await db.execute(
      `SELECT * FROM SMARTCAPTAR_USERS OFFSET ${offset} ROWS FETCH FIRST 5 ROWS ONLY`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(*) as count FROM SMARTCAPTAR_USERS`
    );
    res.json({users: result.rows,total:resultCount.rows[0].COUNT})
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})

app.get("/getHistory", async (req,res) => {
  let offset = req.query.offset
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
    const result = await db.execute(
      `SELECT DISTINCT(CABLENUM) FROM SMARTCAPTAR_HISTORY OFFSET ${offset} ROWS FETCH FIRST 10 ROWS ONLY`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(DISTINCT(CABLENUM)) as count FROM SMARTCAPTAR_HISTORY`
    );
    console.log(result.rows)
    res.json({cables: result.rows,total:resultCount.rows[0].COUNT})
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})

app.get("/getAllProjects", async (req,res) => {
  let offset = req.query.offset
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
    const result = await db.execute(
      `SELECT * FROM SMARTCAPTAR_PROJECTS OFFSET ${offset} ROWS FETCH FIRST 5 ROWS ONLY`
    );
    const resultCount = await db.execute(
      `SELECT COUNT(*) as count FROM SMARTCAPTAR_PROJECTS`
    );
    console.log(result.rows)
    res.json({projects: result.rows,total:resultCount.rows[0].COUNT})
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 
})
app.get("/getCableHistory", async (req,res) => {
  let cable = req.query.cable;
  let offset = req.query.offset;
  let db;
try {
  db = await oracledb.getConnection(conDetails);
  const result = await db.execute(
    `SELECT * FROM SMARTCAPTAR_HISTORY WHERE CABLENUM = '${cable}'`
  );
  const resultCount = await db.execute(
    `SELECT COUNT(*) as count FROM SMARTCAPTAR_HISTORY`
  );
  
  res.json({cables: result.rows,total:resultCount.rows[0].COUNT})
 
} catch (err) {
  console.error(err);
}

if (db) {
  try {
    await db.close();
  } catch (err) {
    console.error(err);
  }
}

})
app.post("/uploadCables", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesUpload = req.body.cables
  let user= req.body.user
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
     for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `INSERT INTO SMARTCAPTAR_UPLOAD (STATUS,CABLENUM,CABLETYPE,JOBNUM,ENTEREDBY,DATEENT,FUNC,ACTIONREQ,SYSTEM,LENGTH,ROUTING,AREACODE)
        VALUES 
        ('NEW',
        '${cablesUpload[i].CableNumber}',
        '${cablesUpload[i].CableType}',
        '${cablesUpload[i].Job}',
        '${user}',
        TO_TIMESTAMP_TZ(CURRENT_TIMESTAMP, 'DD-MON-RR HH.MI.SSXFF PM TZH:TZM'),
        '${cablesUpload[i].CableFunction}',
        '',
        '',
        '${cablesUpload[i].Length}',
        '${cablesUpload[i].Routing}',
        '${cablesUpload[i].AreaCode}'
       )`);
    }
    res.json({msg: "SUCCESS"})
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
})
app.post("/addToWorkspace", async (req,res) => {
  //New variable for cables taht are being sent 
  
  let cable = req.body.cable
  console.log(cable)
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    const check = await db.execute(
      `SELECT CABLENUM FROM SMARTCAPTAR_UPLOAD WHERE CABLENUM = '${cable.CABLENUM}' UNION SELECT CABLENUM FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cable.CABLENUM}'`);
      console.log(check.rows)
      if(check.rows.length > 0){
        res.status(400).send({message: "Cable is Already Being Edited"})
      }else{
      const result = await db.execute(
        `INSERT INTO SMARTCAPTAR_UPLOAD (STATUS,CABLENUM,CABLETYPE,JOBNUM,ENTEREDBY,DATEENT,FUNC,ACTIONREQ,SYSTEM,LENGTH,ROUTING)
        VALUES 
        ('NEW',
        '${cable.CABLENUM}',
        '${cable.CABLETYPE}',
        '${cable.JOBNUM}',
        'seano',
        TO_TIMESTAMP_TZ(CURRENT_TIMESTAMP, 'DD-MON-RR HH.MI.SSXFF PM TZH:TZM'),
        '${cable.FUNC}',
        '',
        '',
        '${cable.LENGTH}',
        '${cable.ROUTING}'
       )`);
    

    res.json({msg: "SUCCESS"})
      }
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
})
app.post("/checkCables", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesUpload = req.body.cables
  let duplicateCables = [];
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    //CHECK WHICH CABLES EXISTS ALREADY
    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(`SELECT CABLENUM FROM SMARTCAPTAR_UPLOAD WHERE CABLENUM = '${cablesUpload[i].CableNumber}'`);
     if(result.rows.length > 0){
      duplicateCables.push(cablesUpload[i].CableNumber);
     }
    }
    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(`SELECT CABLENUM FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesUpload[i].CableNumber}'`);
     if(result.rows.length > 0){
      duplicateCables.push(cablesUpload[i].CableNumber);
     }
    }
    res.json({duplicateCables: duplicateCables})
  
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
})
const logHistory = async (cable) => {

  let db;
  try {   
    db = await oracledb.getConnection(conDetails);
      const result = await db.execute(
        `INSERT INTO SMARTCAPTAR_HISTORY (CABLENUM,CABLETYPE,JOBNUM,ENTEREDBY,DATEENT,FUNC,ACTIONREQ,SYSTEM,LENGTH,ROUTING)
        VALUES 
        ('${cable.CABLENUM}',
        '${cable.CABLETYPE}',
        '${cable.JOBNUM}',
        'seano',
        '',
        '${cable.FUNC}',
        '',
        '',
        '${cable.LENGTH}',
        '${cable.ROUTING}'
       )`);
    
  
  } catch (err) {
    console.error(err);
  }

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }

}
app.post("/queueCables", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesUpload = req.body.cables
  console.log("QUEUED CABLES");
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `INSERT INTO SMARTCAPTAR_QUEUE
        SELECT * FROM SMARTCAPTAR_UPLOAD WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }

    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `DELETE FROM SMARTCAPTAR_UPLOAD WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }

    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `UPDATE SMARTCAPTAR_QUEUE SET STATUS = 'PENDING' WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }
  } catch (err) {
    console.error(err);
  }
  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 res.json({ms: "Completed"})
})

app.get("/getRejectedCables", async (req,res) => {
  //New variable for cables taht are being sent
  console.log("REJECTED CABLES");
  oracledb.autoCommit = true;
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
      const result = await db.execute(
        `SELECT * FROM SMARTCAPTAR_UPLOAD WHERE STATUS = 'REJECTED' FETCH FIRST 3 ROWS ONLY`);
        res.json({cables: result.rows})
  } catch (err) {
    console.error(err);
  }
  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
})
app.get("/getPendingCables", async (req,res) => {
  //New variable for cables taht are being sent
  console.log("PENDING CABLES");
  oracledb.autoCommit = true;
    let db;
  try {
    db = await oracledb.getConnection(conDetails);
      const result = await db.execute(
        `SELECT * FROM SMARTCAPTAR_QUEUE WHERE STATUS = 'PENDING' FETCH FIRST 3 ROWS ONLY`);
        res.json({cables: result.rows})
  } catch (err) {
    console.error(err);
  }
  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
})
app.post("/rejectCables", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesUpload = req.body.cables
  console.log("REJECTED CABLES");
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `INSERT INTO SMARTCAPTAR_UPLOAD
        SELECT * FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }

    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `DELETE FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }

    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `UPDATE SMARTCAPTAR_UPLOAD SET STATUS = 'REJECTED' WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }
  } catch (err) {
    console.error(err);
  }
  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 res.json({ms: "Completed"})
})
app.post("/cancelQueue", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesNum = req.body.cableNum
  console.log("REJECTED CABLES");
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    
      const resultOne = await db.execute(
        `INSERT INTO SMARTCAPTAR_UPLOAD
        SELECT * FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesNum}'`);
    

   
      const resultTwo = await db.execute(
        `DELETE FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesNum}'`);
    

    
      const resultThree = await db.execute(
        `UPDATE SMARTCAPTAR_UPLOAD SET STATUS = 'NEW' WHERE CABLENUM = '${cablesNum}'`);
    
  } catch (err) {
    console.error(err);
  }
  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 res.json({ms: "Completed"})
})

app.post("/approveCables", async (req,res) => {
  //New variable for cables taht are being sent 
  let cablesUpload = req.body.cables
  console.log("APPROVED CABLES");
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
    for(var i = 0; i < cablesUpload.length; i++){
        logHistory(cablesUpload[i])
    }

    for(var i = 0; i < cablesUpload.length; i++){
      const result = await db.execute(
        `DELETE FROM SMARTCAPTAR_QUEUE WHERE CABLENUM = '${cablesUpload[i].CABLENUM}'`);
    }

    
    
  
  } catch (err) {
    console.error(err);
  }
 

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 res.json({ms: "Completed"})

})

app.post("/updateCable", async (req,res) => {
  //New variable for cables taht are being sent 
  let cable = req.body.cable
  let user = req.body.user;
  oracledb.autoCommit = true;
    let db;
  try {   
    db = await oracledb.getConnection(conDetails);
     
      const result = await db.execute(`UPDATE ${req.query.table} SET 
      CABLETYPE = '${cable.CABLETYPE}',
      JOBNUM = '${cable.JOBNUM}',
      FUNC = '${cable.FUNC}',
      SYSTEM = '${cable.SYSTEM}',
      LENGTH = '${cable.LENGTH}',
      ROUTING = '${cable.ROUTING}',
      LIST_NO = '${cable.LIST_NO}',
      DWGNUM = '${cable.DWGNUM}',
      MODIFIED_BY = '${user}',
      MODIFIED_DATE = TO_TIMESTAMP_TZ(CURRENT_TIMESTAMP, 'DD-MON-RR HH.MI.SSXFF PM TZH:TZM'),
      DRAWING_TITLE = '${cable.DRAWING_TITLE}',
      AREACODE = '${cable.AREACODE}' 
      WHERE CABLENUM = '${cable.CABLENUM}'`);
  } catch (err) {
    console.error(err);
  }
 

  if (db) {
    try {
      await db.close();
    } catch (err) {
      console.error(err);
    }
  }
 res.json({ms: "Completed"})

})

