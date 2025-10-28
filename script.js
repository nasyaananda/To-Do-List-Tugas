//getElementById itu dom selection: mengambil elemen html by id
const addBtn = document.getElementById("addTask"); 
const taskList = document.getElementById("taskList"); 
function formatTanggalIndonesia(tanggal) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const dateObj = new Date(tanggal); 
  const hari = dateObj.getDate(); 
  const namaBulan = bulan[dateObj.getMonth()]; 
  const tahun = dateObj.getFullYear(); 

  return `${hari} ${namaBulan} ${tahun}`; 
}

addBtn.addEventListener("click", () => {
  const subject = document.getElementById("subject").value.trim();
  const dueDate = document.getElementById("dueDate").value; 
  if (!subject || !title || !dueDate) {
    alert("Harap lengkapi semua data!"); 
    return;
  }

  //createElement adalah dom manipulation
  const li = document.createElement("li"); 
  li.className = "task"; 
  // innerHTML dom manipulation: mengubah isi html
  li.innerHTML = `
    <span class="status">Selesai</span>
    <div class="task-content">
      <input type="checkbox"  class="check" onchange="selesaiTugas(this)">
      <div class="info">
        <div class="subject">${subject}</div>
        <div class="title">Tugas ${title}</div>
        <div class="date">Due Date: ${formatTanggalIndonesia(dueDate)}</div>
      </div>
    </div>
    <div class="delete">
      <div class="icon">🗑</div>
      <div class="delete-text">Hapus</div>
    </div>
  `;

  // Event binding: mendeteksi interaksi pengguna
  li.addEventListener("click", function (e) {
    if (
      e.target.classList.contains("delete") || 
      e.target.closest(".delete") 
    ) {
      taskList.removeChild(li); //removeChild menghapus elemen dari DOM
    } else {
      li.classList.toggle("completed"); //class.Lis.toggle Manipulasi class CSS via DOM
      const status = li.querySelector(".status"); //quertSelector dom selection
      if (li.classList.contains("completed")) {
        status.style.display = "inline-block"; //style.display Manipulasi tampilan (CSS) via DOM
      } else {
        status.style.display = "none"; 
      }
    }
  });

  taskList.appendChild(li); //appenChild menghapus elemen dari dom


  document.getElementById("subject").value = "";
  document.getElementById("title").value = "";
  document.getElementById("dueDate").value = "";
});