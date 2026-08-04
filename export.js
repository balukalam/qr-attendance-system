import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

async function exportToExcel(){

    const q = query(
        collection(db,"attendance"),
        orderBy("timestamp","desc")
    );

    const snapshot = await getDocs(q);

    let data = [
        ["Name","QR Data","Date","Time","Present"]
    ];

    snapshot.forEach(doc=>{

        let d = doc.data();

        let qrDate = d.qr_data.split("_")[1];

        let status =
        (qrDate===d.date)
        ? "P"
        : "A";

        let time =
        d.timestamp?.seconds
        ? new Date(
            d.timestamp.seconds*1000
          ).toLocaleTimeString()
        : "N/A";

        data.push([
            d.name,
            d.qr_data,
            d.date,
            time,
            status
        ]);

    });

    let csv =
    data.map(row=>row.join(","))
    .join("\n");

    let blob = new Blob(
        [csv],
        {type:"text/csv"}
    );

    let link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "attendance.csv";

    link.click();

}

document.getElementById("downloadBtn").onclick =
exportToExcel;