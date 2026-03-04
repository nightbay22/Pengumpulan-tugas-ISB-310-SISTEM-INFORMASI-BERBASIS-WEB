
document.addEventListener("DOMContentLoaded", function () {
  const tombolShout = document.getElementById("btn-shout");

  if (tombolShout) {
    tombolShout.addEventListener("click", function () {
      alert("Hai, Selamat datang di Sistem Sederhana");
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const tombolShout = document.getElementById("btn-shout");
  if (tombolShout) {
    tombolShout.addEventListener("click", function () {
      alert("Hai, Selamat datang di Sistem Sederhana");
    });
  }

  const qtyBakso = document.getElementById("qty-bakso");
  const qtySoto = document.getElementById("qty-soto");
  const qtyMie = document.getElementById("qty-mie");

  const fieldTotal = document.getElementById("jumlah-total");
  const fieldDiskon = document.getElementById("diskon");
  const fieldBayar = document.getElementById("jumlah-bayar");

  const btnReset = document.getElementById("btn-reset");

  if (qtyBakso) {
    alert("Input Jumlah Pesanan agar dihitung Otomatis oleh Sistem");

    const hargaBakso = 12000;
    const hargaSoto = 10000;
    const hargaMie = 15000;

    function hitungTotal() {
      let b = parseInt(qtyBakso.value) || 0;
      let s = parseInt(qtySoto.value) || 0;
      let m = parseInt(qtyMie.value) || 0;

      if (b < 0) {
        b = 0;
        qtyBakso.value = 0;
      }
      if (s < 0) {
        s = 0;
        qtySoto.value = 0;
      }
      if (m < 0) {
        m = 0;
        qtyMie.value = 0;
      }

      let total = b * hargaBakso + s * hargaSoto + m * hargaMie;

      let diskon = 0;
      if (total > 50000) {
        diskon = total * 0.1;
      }

      let bayar = total - diskon;

      fieldTotal.value = total;
      fieldDiskon.value = diskon;
      fieldBayar.value = bayar;
    }

    qtyBakso.addEventListener("input", hitungTotal);
    qtySoto.addEventListener("input", hitungTotal);
    qtyMie.addEventListener("input", hitungTotal);

    btnReset.addEventListener("click", function () {
      qtyBakso.value = 0;
      qtySoto.value = 0;
      qtyMie.value = 0;
      hitungTotal();
    });
  }
});

const calcIn1 = document.getElementById("calc-in1");
const calcIn2 = document.getElementById("calc-in2");
const calcOp = document.getElementById("calc-op");
const calcOut = document.getElementById("calc-out");
const btnHitung = document.getElementById("btn-hitung");
const btnResetCalc = document.getElementById("btn-reset-calc");

if (calcIn1) {
  btnHitung.addEventListener("click", function () {
    const val1 = calcIn1.value;
    const val2 = calcIn2.value;

    if (val1 === "" || val2 === "") {
      alert("Inputan tidak boleh kosong!");
      return;
    }

    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    if (num1 <= 0 || num2 <= 0) {
      alert("inputan pertama dan kedua harus lebih dari 0");
      return;
    }

    let result = 0;
    const op = calcOp.value;

    if (op === "*") {
      result = num1 * num2;
    } else if (op === "/") {
      result = num1 / num2;
    } else if (op === "+") {
      result = num1 + num2;
    } else if (op === "-") {
      result = num1 - num2;
    } else if (op === "%") {
      result = num1 % num2;
    } else if (op === "^") {
      result = num1 ** num2;
    }

    calcOut.value = result;
  });

  btnResetCalc.addEventListener("click", function () {
    calcIn1.value = "";
    calcIn2.value = "";
    calcOp.value = "*";
    calcOut.value = "";
  });
}

const ghTgl = document.getElementById("gh-tgl");
const ghBln = document.getElementById("gh-bln");
const ghThn = document.getElementById("gh-thn");
const btnKirimGh = document.getElementById("btn-kirim-gh");
const btnResetGh = document.getElementById("btn-reset-gh");
const ghOutputSection = document.getElementById("gh-output-section");

const outTgl = document.getElementById("out-tgl");
const outBln = document.getElementById("out-bln");
const outThn = document.getElementById("out-thn");
const outH1 = document.getElementById("out-h1");
const outH2 = document.getElementById("out-h2");
const outHAkhir = document.getElementById("out-hakhir");
const outNum = document.getElementById("out-num");
const ghResultDesc = document.getElementById("gh-result-desc");

if (ghTgl) {
  btnKirimGh.addEventListener("click", function () {
    const tglVal = ghTgl.value;
    const blnVal = ghBln.value;
    const thnVal = ghThn.value;

    if (tglVal === "" || thnVal === "") {
      alert("Mohon lengkapi tanggal dan tahun lahir!");
      return;
    }

    const rawString = String(tglVal) + String(blnVal) + String(thnVal);

    let sum1 = 0;
    for (let char of rawString) {
      sum1 += parseInt(char);
    }

    let sum2 = 0;
    if (sum1 > 9) {
      for (let char of String(sum1)) {
        sum2 += parseInt(char);
      }
    } else {
      sum2 = sum1;
    }

    let finalSum = 0;
    if (sum2 > 9) {
      for (let char of String(sum2)) {
        finalSum += parseInt(char);
      }
    } else {
      finalSum = sum2;
    }

    outTgl.value = tglVal;
    outBln.value = blnVal;
    outThn.value = thnVal;
    outH1.value = sum1;
    outH2.value = sum2;
    outHAkhir.value = finalSum;
    outNum.textContent = finalSum;

    let desc = "";
    switch (finalSum) {
      case 1:
        desc =
          "Angka 1 melambangkan awal yang baru dan energi penciptaan. Anda memiliki jiwa pejuang yang tak kenal lelah dan selalu ingin menjadi yang terdepan dalam segala hal. Kreativitas dan keunikan adalah senjata utama Anda dalam menghadapi tantangan kehidupan. Anda cenderung lebih suka bekerja sendiri daripada dalam tim karena memiliki standar tinggi.\n\nPotensi terbesar Anda adalah kemampuan untuk memulai proyek-proyek besar dan menginspirasi orang lain dengan visi Anda. Warna keberuntungan Anda adalah merah dan emas. Bidang karier yang cocok meliputi wirausaha, penemu, direktur, atau profesi yang membutuhkan keputusan cepat. Tantangan Anda adalah belajar mendengarkan masukan orang lain.";
        break;
      case 2:
        desc =
          "Angka 2 adalah simbol keseimbangan dan dualitas alam semesta. Anda dikaruniai kemampuan untuk merasakan emosi orang lain dengan sangat dalam, menjadikan Anda teman curhat yang ideal. Kehadiran Anda membawa kedamaian di tengah konflik. Anda adalah penyeimbang dalam setiap hubungan dan komunitas.\n\nPotensi terbesar Anda terletak pada kemampuan negosiasi dan membangun jembatan antar pihak yang berselisih. Warna keberuntungan Anda adalah biru muda dan perak. Bidang karier yang cocok meliputi konselor, diplomat, seniman musik, atau pekerjaan di bidang sosial. Tantangan Anda adalah membangun kepercayaan diri dan tidak terlalu bergantung pada validasi orang lain.";
        break;
      case 3:
        desc =
          "Angka 3 merepresentasikan energi komunikasi dan imajinasi tanpa batas. Anda memiliki aura yang menarik dan kemampuan berbicara yang memikat siapa pun yang mendengar. Humor dan keceriaan adalah ciri khas yang membuat Anda disukai banyak orang. Ide-ide segar selalu mengalir dari pikiran Anda.\n\nPotensi terbesar Anda adalah dalam bidang seni dan hiburan, di mana Anda bisa mengekspresikan diri sepenuhnya. Warna keberuntungan Anda adalah kuning dan oranye. Bidang karier yang cocok meliputi penulis, komedian, desainer, atau pembawa acara. Tantangan Anda adalah fokus menyelesaikan satu proyek sebelum memulai yang baru dan menghindari pemborosan energi.";
        break;
      case 4:
        desc =
          "Angka 4 melambangkan empat penjuru mata angin dan kestabilan fondasi. Anda adalah arsitek kehidupan yang membangun segala sesuatu dengan perencanaan matang dan langkah-langkah sistematis. Ketelitian dan keandalan adalah kualitas yang membuat orang mempercayakan hal-hal penting kepada Anda.\n\nPotensi terbesar Anda adalah menciptakan sistem dan struktur yang bertahan lama untuk generasi mendatang. Warna keberuntungan Anda adalah hijau dan coklat tanah. Bidang karier yang cocok meliputi insinyur, akuntan, manajer proyek, atau arsitek. Tantangan Anda adalah belajar fleksibel terhadap perubahan dan tidak terjebak dalam rutinitas yang monoton.";
        break;
      case 5:
        desc =
          "Angka 5 adalah angka pergerakan dan transformasi konstan. Anda memiliki semangat petualang yang membawa Anda ke berbagai pengalaman hidup yang memperkaya jiwa. Kebosanan adalah musuh terbesar Anda, dan Anda selalu mencari stimulus baru. Kemampuan adaptasi Anda luar biasa dalam situasi apapun.\n\nPotensi terbesar Anda adalah menjadi agen perubahan yang membawa inovasi ke lingkungan yang stagnan. Warna keberuntungan Anda adalah biru elektrik dan ungu. Bidang karier yang cocok meliputi jurnalis, pemandu wisata, sales, atau profesi yang melibatkan perjalanan. Tantangan Anda adalah membangun komitmen jangka panjang dan tidak melarikan diri saat situasi menjadi sulit.";
        break;
      case 6:
        desc =
          "Angka 6 merupakan simbol keluarga dan tanggung jawab domestik. Anda memiliki naluri untuk merawat dan melindungi orang-orang yang Anda cintai dengan sepenuh hati. Rumah adalah istana Anda, dan Anda berusaha menciptakan suasana nyaman bagi semua penghuninya. Keadilan dan kesetiaan adalah nilai yang Anda junjung tinggi.\n\nPotensi terbesar Anda adalah dalam peran sebagai penyembuh dan penasihat yang dipercaya banyak orang. Warna keberuntungan Anda adalah pink dan biru laut. Bidang karier yang cocok meliputi dokter, guru, terapis, atau pekerjaan di bidang pelayanan sosial. Tantangan Anda adalah menjaga keseimbangan antara memberi dan menerima agar tidak mengalami kelelahan emosional.";
        break;
      case 7:
        desc =
          "Angka 7 adalah angka spiritual yang menghubungkan dunia nyata dengan dimensi yang lebih tinggi. Anda memiliki pikiran yang selalu bertanya dan mencari jawaban atas misteri kehidupan. Kesendirian bukan sesuatu yang Anda takuti, justru di sana Anda menemukan pencerahan. Intuisi Anda sangat kuat dan jarang salah.\n\nPotensi terbesar Anda adalah dalam penelitian mendalam dan penemuan kebenaran yang tersembunyi. Warna keberuntungan Anda adalah ungu tua dan putih. Bidang karier yang cocok meliputi ilmuwan, peneliti, filsuf, atau praktisi spiritual. Tantangan Anda adalah membuka diri terhadap hubungan sosial dan tidak terlalu tenggelam dalam dunia pemikiran sendiri.";
        break;
      case 8:
        desc =
          "Angka 8, jika dibaringkan, menjadi simbol tak terhingga yang merepresentasikan kelimpahan abadi. Anda memiliki magnetisme alami untuk menarik kesuksesan dan kekayaan material. Kemampuan Anda dalam mengelola sumber daya dan memimpin organisasi sangat mengagumkan. Anda berpikir dalam skala besar dan strategis.\n\nPotensi terbesar Anda adalah membangun kerajaan bisnis dan meninggalkan warisan finansial yang berarti. Warna keberuntungan Anda adalah hitam dan emas. Bidang karier yang cocok meliputi bankir, CEO, pengacara korporat, atau investor. Tantangan Anda adalah mengingat bahwa uang bukanlah segalanya dan hubungan manusiawi perlu dipelihara dengan baik.";
        break;
      case 9:
        desc =
          "Angka 9 adalah angka penyelesaian siklus dan kebijaksanaan yang diperoleh dari pengalaman. Anda memiliki pandangan hidup yang luas dan tidak terikat pada pandangan sempit. Kemurahan hati Anda tidak ada batasnya, dan Anda sering meletakkan kepentingan orang lain di atas diri sendiri. Anda adalah jiwa tua yang memahami kompleksitas kehidupan.\n\nPotensi terbesar Anda adalah menjadi pemimpin kemanusiaan yang menginspirasi perubahan sosial dalam skala global. Warna keberuntungan Anda adalah semua warna pelangi. Bidang karier yang cocok meliputi aktivis, seniman internasional, guru spiritual, atau pekerja kemanusiaan. Tantangan Anda adalah melepaskan luka masa lalu dan tidak memendam kekecewaan terlalu lama.";
        break;
    }

    ghResultDesc.innerText = desc;

    ghOutputSection.style.display = "block";
  });

  btnResetGh.addEventListener("click", function () {
    ghTgl.value = "";
    ghBln.value = "1";
    ghThn.value = "";
    ghOutputSection.style.display = "none";
  });
}
