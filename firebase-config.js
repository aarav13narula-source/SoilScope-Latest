var fbDB = null;
  try {
    const firebaseConfig = {
      apiKey: "AIzaSyBuaOr7EPUuHfDUaL7pOAXqJt-ply0M8ag",
      authDomain: "soilscope-59fc4.firebaseapp.com",
      databaseURL: "https://soilscope-59fc4-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "soilscope-59fc4",
      storageBucket: "soilscope-59fc4.firebasestorage.app",
      messagingSenderId: "862699881512",
      appId: "1:862699881512:web:8ffefd74f3fe907590611d",
      measurementId: "G-R5T71023LC"
    };
    firebase.initializeApp(firebaseConfig);
    fbDB = firebase.database();
    console.log('Firebase initialized successfully, DB URL:', firebaseConfig.databaseURL);
    // Quick connectivity test
    fbDB.ref('.info/connected').on('value', function(snap){
      console.log('Firebase connected:', snap.val());
    });
  } catch(e) {
    console.warn('Firebase init failed — using localStorage only:', e.message);
  }
