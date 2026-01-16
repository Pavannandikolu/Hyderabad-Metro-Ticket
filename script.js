const stations = [
    "LBnagar","Victoria_memorial","chaitanyapuri","Dilshukhnagar","moosrambagh",
    "NewMarket","malakpet","MGbusstation","Osmania_medical","Gandhibhavan",
    "Nampally","Assembly","Lakdikapool","Khairtabad","Irrummanzil","Panjagutta",
    "Ameerpet","SRnagar","ESIhospital","Erragadda","Bharatnagar","Moosapet",
    "DR_BRambedkar","Kukatpally","KPHBcolony","JNTUcollege","Miyapur",
    "Sultanbazar","Narayanguda","Chikkadpali","RTCxroads","Musheerabad",
    "Gandhihospital","Secbadwest","Paradeground","Nagole","Uppal","stadium",
    "NGRI","Habsiguda","Tarnaka","Mettuguda","Secbadeast","Paradise",
    "Rasoolpura","PrakashNagar","Begumpet","MathuraNagar","Yusufguda",
    "Jubliehills","JH-checkpost","Peddamagudi","Madhapur","Dugamcheruvu",
    "Hitechcity","raidurg"
];

function calculateFare() {
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let msg = document.getElementById("msg");

    if (from === "" || to === "") {
        msg.innerText = "Please select both stations";
        msg.style.color = "red";
        return false;
    }

    if (from === to) {
        msg.innerText = "Source and destination cannot be same";
        return false;
    }

    let distance = Math.abs(
        stations.indexOf(from) - stations.indexOf(to)
    );

    let fare = distance * 5; // ₹5 per station

    localStorage.setItem("from", from);
    localStorage.setItem("to", to);
    localStorage.setItem("fare", fare);

    window.location.href = "ticket.html";
    return false;
}
