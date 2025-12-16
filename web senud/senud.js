// Konfigurasi Firebase
const firebaseConfig = {
      apiKey:"AIzaSyDrpqXUCbjO6zDDFlyD4K19eYcMsX5WAsA", //harusnya ada api key
      authDomain: "sen-ud-bd913.firebaseapp.com",
      databaseURL: "https://sen-ud-bd913-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "sen-ud-bd913",
      storageBucket: "sen-ud-bd913.firebasestorage.app",
      messagingSenderId: "1067130819886",
      appId: "1:1067130819886:web:5ce9962530c53e3a3a96bf"
    };

// Init Firebase
    firebase.initializeApp(firebaseConfig);
    const db = firebase.database();


function createChart(ctx, labelNama, warna) {
      return new Chart(ctx, {
        type: "line",
        data: {
          labels: [],
          datasets: [{
            label: labelNama,
            data: [],
            borderColor: warna,
            borderWidth: 2,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: false } }
        }
      });
    }

const chartSuhu = createChart(
      document.getElementById("chartSuhu"),
      "Suhu (°C)",
      "red"
    );

const chartPH = createChart(
      document.getElementById("chartPH"),
      "pH",
      "blue"
    );

const chartDO = createChart(
      document.getElementById("chartDO"),
      "DO (mg/L)",
      "green"
    );


//      SUHU
db.ref("sensor/suhu").on("value", (snapshot) => {
  const suhu = snapshot.val();
  document.getElementById("nilaiSuhu").innerText = suhu + " °C";

  const waktu = new Date().toLocaleTimeString();

  chartSuhu.data.labels.push(waktu);
  chartSuhu.data.datasets[0].data.push(suhu);
  chartSuhu.update();

  if (nilaisuhu > 10) {showNotif("Peringatan! suhu melebihi batas aman.")}
});


//       DUMMY DATA
function dummyLoop1() {
  const waktu = new Date().toLocaleTimeString();

  const ph = (7 + Math.random() * 0.5).toFixed(2);
  document.getElementById("nilaiPH").innerText = ph;
  chartPH.data.labels.push(waktu);
  chartPH.data.datasets[0].data.push(ph);
  chartPH.update();

}

setInterval(dummyLoop1, 5000);

function dummyLoop2() {
  const waktu = new Date().toLocaleTimeString();

  const doo = (5 + Math.random() * 0.8).toFixed(2);
  document.getElementById("nilaiDO").innerText = doo + " mg/L";

  chartDO.data.labels.push(waktu);
  chartDO.data.datasets[0].data.push(doo);
  chartDO.update();
}
setInterval(dummyLoop2, 5000);

const notifDiv = document.getElementById("notif");

db.ref("sensor/suhu").on("value", (snapshot) => {
  const suhu = snapshot.val();
  document.getElementById("nilaiSuhu").innerText = suhu + " °C";

  const waktu = new Date().toLocaleTimeString();

  if (suhu > 30) {
    notifDiv.innerHTML = "PERINGATAN! SUHU DI ATAS 30°C";
    notifDiv.style.background = "#ffb3b3";
  } else {
    notifDiv.innerHTML = "Suhu Normal";
    notifDiv.style.background = "#b3ffb3";
  }
});


