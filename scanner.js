import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

async function onScanSuccess(decodedText){

    let name =
    document.getElementById("name").value.trim();

    if(name === ""){
        alert("Enter your name!");
        return;
    }

    let today =
    new Date().toISOString().split("T")[0];

    let qrDate =
    decodedText.split("_")[1];

    if(qrDate !== today){
        alert("❌ Invalid QR (Wrong Date)");
        return;
    }

    const q = query(
        collection(db,"attendance"),
        where("name","==",name),
        where("date","==",today)
    );

    const snapshot = await getDocs(q);

    if(!snapshot.empty){
        alert("❌ Attendance Already Marked!");
        return;
    }

    await addDoc(collection(db,"attendance"),{

        name:name,
        qr_data:decodedText,
        date:today,
        timestamp:new Date()

    });

    alert("✅ Attendance Marked Successfully!");
}

window.onload = function(){

    let scanner = new Html5QrcodeScanner(
        "reader",
        {
            fps:10,
            qrbox:250
        }
    );

    scanner.render(onScanSuccess);
}