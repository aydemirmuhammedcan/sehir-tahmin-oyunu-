const SEHIRLER = [
  { ad: "ADANA", ipucu: "Çukurova'nın merkezi, kebabı ve Sabancı Camii." },
  { ad: "ADIYAMAN", ipucu: "Nemrut Dağı heykelleriyle ünlü Güneydoğu ili." },
  { ad: "AFYONKARAHİSAR", ipucu: "Termalleri, kaymağı ve mermeri ile bilinir." },
  { ad: "AĞRI", ipucu: "Türkiye'nin en yüksek zirvesine ev sahipliği yapar." },
  { ad: "AKSARAY", ipucu: "Ihlara Vadisi ve Hasan Dağı ile tanınır." },
  { ad: "AMASYA", ipucu: "Yeşilırmak kıyısındaki yalı boyu evleri ve elması." },
  { ad: "ANKARA", ipucu: "Türkiye'nin başkenti ve Anıtkabir." },
  { ad: "ANTALYA", ipucu: "Kaleiçi, şelaleleri ve Akdeniz sahilleri." },
  { ad: "ARDAHAN", ipucu: "Çıldır Gölü ve kuzeydoğu sınır kenti." },
  { ad: "ARTVİN", ipucu: "Çoruh Nehri, Borçka Karagöl ve Kafkasör." },
  { ad: "AYDIN", ipucu: "Efes'e komşu Ege ili, inciri ve Afrodisias." },
  { ad: "BALIKESİR", ipucu: "Kaz Dağları, Ayvalık ve Cunda Adası." },
  { ad: "BARTIN", ipucu: "Amasra ve Batı Karadeniz kıyı kenti." },
  { ad: "BATMAN", ipucu: "Hasankeyf ve petrol üretimiyle bilinir." },
  { ad: "BAYBURT", ipucu: "Çoruh Vadisi'nde yer alan sakin Doğu Karadeniz ili." },
  { ad: "BİLECİK", ipucu: "Söğüt ve Osmanlı'nın kuruluş coğrafyası." },
  { ad: "BİNGÖL", ipucu: "Yüzen adaları ve kaplıcalarıyla tanınır." },
  { ad: "BİTLİS", ipucu: "Ahlat kümbetleri ve Nemrut Krater Gölü." },
  { ad: "BOLU", ipucu: "Abant, Yedigöller ve Kartalkaya." },
  { ad: "BURDUR", ipucu: "Salda Gölü ve Sagalassos Antik Kenti." },
  { ad: "BURSA", ipucu: "Uludağ, İskender kebabı ve ilk başkent." },
  { ad: "ÇANAKKALE", ipucu: "Boğazı, Truva ve Gelibolu Yarımadası." },
  { ad: "ÇANKIRI", ipucu: "Tuz Mağarası ve Ilgaz etekleri." },
  { ad: "ÇORUM", ipucu: "Leblebisi ve Hattuşaş Antik Kenti." },
  { ad: "DENİZLİ", ipucu: "Pamukkale travertenleri ve Hierapolis." },
  { ad: "DİYARBAKIR", ipucu: "Tarihi surları, Hevsel Bahçeleri ve karpuzu." },
  { ad: "DÜZCE", ipucu: "Samandere ve Güzeldere şelaleleri." },
  { ad: "EDİRNE", ipucu: "Selimiye Camii ve Kırkpınar yağlı güreşleri." },
  { ad: "ELAZIĞ", ipucu: "Hazar Gölü ve Harput Kalesi." },
  { ad: "ERZİNCAN", ipucu: "Kemaliye, Girlevik Şelalesi ve tulum peyniri." },
  { ad: "ERZURUM", ipucu: "Palandöken, Oltu taşı ve cağ kebabı." },
  { ad: "ESKİŞEHİR", ipucu: "Porsuk Çayı, Odunpazarı ve lületaşı." },
  { ad: "GAZİANTEP", ipucu: "Zeugma Mozaik Müzesi, baklava ve fıstık." },
  { ad: "GİRESUN", ipucu: "Fındığı ve Giresun Adası." },
  { ad: "GÜMÜŞHANE", ipucu: "Karaca Mağarası ve pestil-kömesi." },
  { ad: "HAKKARİ", ipucu: "Cilo Dağları ve yüksek zirveler kenti." },
  { ad: "HATAY", ipucu: "Antakya mutfağı, Habib-i Neccar ve Asi." },
  { ad: "IĞDIR", ipucu: "Ağrı Dağı'nın eteklerindeki Doğu ili." },
  { ad: "ISPARTA", ipucu: "Gülleri ve Eğirdir Gölü." },
  { ad: "İSTANBUL", ipucu: "İki kıtayı birleştiren boğaz kenti." },
  { ad: "İZMİR", ipucu: "Saat Kulesi, Kordon ve Ege'nin incisi." },
  { ad: "KAHRAMANMARAŞ", ipucu: "Dondurması ve biberiyle ünlü il." },
  { ad: "KARABÜK", ipucu: "Safranbolu evleri ile UNESCO mirası." },
  { ad: "KARAMAN", ipucu: "Türkçenin başkenti ve Karadağ." },
  { ad: "KARS", ipucu: "Ani Harabeleri ve Kars kaşarı." },
  { ad: "KASTAMONU", ipucu: "Ilgaz Dağı, Kastamonu Kalesi ve çekme helva." },
  { ad: "KAYSERİ", ipucu: "Erciyes Dağı, mantı ve pastırma." },
  { ad: "KIRIKKALE", ipucu: "Kızılırmak kıyısında İç Anadolu ili." },
  { ad: "KIRKLARELİ", ipucu: "İğneada Longoz Ormanları ve Dupnisa." },
  { ad: "KIRŞEHİR", ipucu: "Ahi Evran ve Seyfe Gölü." },
  { ad: "KİLİS", ipucu: "Güney sınırındaki zeytinyağı ve tava kenti." },
  { ad: "KOCAELİ", ipucu: "İzmit Körfezi ve Kartepe." },
  { ad: "KONYA", ipucu: "Mevlana Müzesi ve Çatalhöyük." },
  { ad: "KÜTAHYA", ipucu: "Çiniciliği ve Frig Vadisi." },
  { ad: "MALATYA", ipucu: "Kayısısı ve Nemrut'un batı yakası." },
  { ad: "MANİSA", ipucu: "Spil Dağı ve mesir macunu." },
  { ad: "MARDİN", ipucu: "Taş evleri ve Mezopotamya manzarası." },
  { ad: "MERSİN", ipucu: "Kızkalesi ve uzun Akdeniz sahili." },
  { ad: "MUĞLA", ipucu: "Bodrum, Marmaris, Fethiye ve Ölüdeniz." },
  { ad: "MUŞ", ipucu: "Malazgirt Ovası ve Muş lalesi." },
  { ad: "NEVŞEHİR", ipucu: "Kapadokya, Göreme ve peri bacaları." },
  { ad: "NİĞDE", ipucu: "Aladağlar ve Gümüşler Manastırı." },
  { ad: "ORDU", ipucu: "Boztepe teleferiği ve fındık bahçeleri." },
  { ad: "OSMANİYE", ipucu: "Karatepe-Aslantaş ve yer fıstığı." },
  { ad: "RİZE", ipucu: "Çay bahçeleri ve Ayder Yaylası." },
  { ad: "SAKARYA", ipucu: "Sapanca Gölü ve Sakarya Nehri." },
  { ad: "SAMSUN", ipucu: "Bandırma Vapuru ve Karadeniz'in incisi." },
  { ad: "SİİRT", ipucu: "Botan Vadisi ve büryan kebabı." },
  { ad: "SİNOP", ipucu: "İnceburun ve tarihi cezaevi." },
  { ad: "SİVAS", ipucu: "Divriği Ulu Camii ve kangal köpeği." },
  { ad: "ŞANLIURFA", ipucu: "Balıklıgöl ve Göbeklitepe." },
  { ad: "ŞIRNAK", ipucu: "Cudi ve Gabar dağları arasında sınır ili." },
  { ad: "TEKİRDAĞ", ipucu: "Marmara sahili ve köftesi." },
  { ad: "TOKAT", ipucu: "Ballıca Mağarası ve Tokat kebabı." },
  { ad: "TRABZON", ipucu: "Sümela Manastırı ve Uzungöl." },
  { ad: "TUNCELİ", ipucu: "Munzur Vadisi ve doğal kaynakları." },
  { ad: "UŞAK", ipucu: "Ulubey Kanyonu ve ilk elektrikli şehir." },
  { ad: "VAN", ipucu: "Van Gölü, Akdamar Adası ve Van kedisi." },
  { ad: "YALOVA", ipucu: "Termal kaplıcaları ve Marmara kıyısı." },
  { ad: "YOZGAT", ipucu: "Çamlık Milli Parkı ve arabaşı." },
  { ad: "ZONGULDAK", ipucu: "Taş kömürü madenciliği ve Ereğli." }
];

const BASLANGIC_SURE = 120;
const BASLANGIC_HAK = 5;
const SONRAKI_IL_GECIKMESI = 1800;

const el = {
  btnYeniOyun: document.getElementById("btnYeniOyun"),
  harfKutulari: document.getElementById("harfKutulari"),
  ipucuMetni: document.getElementById("ipucuMetni"),
  durumBanner: document.getElementById("durumBanner"),
  puanKutusu: document.getElementById("puanKutusu"),
  sureKutusu: document.getElementById("sureKutusu"),
  seriKutusu: document.getElementById("seriKutusu"),
  inputHarf: document.getElementById("inputHarf"),
  inputSehir: document.getElementById("inputSehir"),
  btnHarfGir: document.getElementById("btnHarfGir"),
  btnTahminEt: document.getElementById("btnTahminEt"),
  btnIpucuAl: document.getElementById("btnIpucuAl"),
  girilenHarflerKutusu: document.getElementById("girilenHarflerKutusu"),
  kalanHakKutusu: document.getElementById("kalanHakKutusu"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  modalBaslik: document.getElementById("modalBaslik"),
  modalMesaj: document.getElementById("modalMesaj"),
  modalTamam: document.getElementById("modalTamam")
};

let state = {
  aktif: false,
  gecisBekleniyor: false,
  sehir: null,
  kullanilanIndeksler: [],
  acikHarfler: [],
  girilenHarfler: [],
  puan: 0,
  sure: BASLANGIC_SURE,
  kalanHak: BASLANGIC_HAK,
  bilenIl: 0,
  ipucuAcildi: false,
  timerId: null,
  nextCityTimerId: null
};

function trUpper(str) {
  return str.trim().toLocaleUpperCase("tr-TR");
}

function uyariGoster(mesaj, baslik = "Uyarı") {
  el.modalBaslik.textContent = baslik;
  el.modalMesaj.textContent = mesaj;
  el.modalBackdrop.classList.remove("hidden");
  el.modalTamam.focus();
}

function uyariKapat() {
  el.modalBackdrop.classList.add("hidden");
  if (state.aktif && !state.gecisBekleniyor) {
    el.inputHarf.focus();
  }
}

function zamanlayicilariTemizle() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  if (state.nextCityTimerId !== null) {
    clearTimeout(state.nextCityTimerId);
    state.nextCityTimerId = null;
  }
}

function sonrakiSehriSec() {
  if (state.kullanilanIndeksler.length >= SEHIRLER.length) {
    state.kullanilanIndeksler = state.sehir
      ? [SEHIRLER.findIndex((s) => s.ad === state.sehir.ad)]
      : [];
  }

  const uygunIndeksler = SEHIRLER.map((_, i) => i).filter(
    (i) => !state.kullanilanIndeksler.includes(i)
  );
  const secilenIdx = uygunIndeksler[Math.floor(Math.random() * uygunIndeksler.length)];
  state.kullanilanIndeksler.push(secilenIdx);
  return SEHIRLER[secilenIdx];
}

function kutulariOlustur(uzunluk) {
  el.harfKutulari.innerHTML = "";
  for (let i = 0; i < uzunluk; i++) {
    const div = document.createElement("div");
    div.className = "harf-kutu";
    el.harfKutulari.appendChild(div);
  }
}

function arayuzuGuncelle(dogruTurStili = false) {
  el.puanKutusu.textContent = `PUAN : ${state.puan}`;
  el.sureKutusu.textContent = `SÜRE : ${state.sure} SN`;
  el.seriKutusu.textContent = `BİLEN İL : ${state.bilenIl} / ${SEHIRLER.length}`;
  el.kalanHakKutusu.textContent = `KALAN HAK : ${state.kalanHak}`;
  el.girilenHarflerKutusu.textContent = `GİRİLEN HARFLER : ${state.girilenHarfler.join(", ")}`;

  const kutular = el.harfKutulari.querySelectorAll(".harf-kutu");
  kutular.forEach((kutu, idx) => {
    const harf = state.sehir ? state.sehir.ad[idx] : "";
    const acik = state.acikHarfler[idx];
    kutu.textContent = acik ? harf : "";
    kutu.classList.toggle("acik", Boolean(acik));
    kutu.classList.toggle("dogru-tur", dogruTurStili && Boolean(acik));
  });

  const kilitli = !state.aktif || state.gecisBekleniyor;
  el.btnHarfGir.disabled = kilitli;
  el.btnTahminEt.disabled = kilitli;
  el.btnIpucuAl.disabled = kilitli || state.ipucuAcildi;
}

function yeniIlYukle(ilkBaslangic = false) {
  const secilen = sonrakiSehriSec();
  state.sehir = secilen;
  state.acikHarfler = secilen.ad.split("").map(() => false);
  state.girilenHarfler = [];
  state.kalanHak = BASLANGIC_HAK;
  state.ipucuAcildi = false;
  state.gecisBekleniyor = false;

  el.ipucuMetni.textContent = "";
  el.durumBanner.textContent = ilkBaslangic
    ? "Yeni oyun başladı! 81 ilden biri seçildi."
    : `Yeni il yüklendi (${state.bilenIl} il bilindi).`;
  el.inputHarf.value = "";
  el.inputSehir.value = "";
  kutulariOlustur(secilen.ad.length);
  arayuzuGuncelle(false);
  el.inputHarf.focus();
}

function iliBildinGecisYap(sebep, bonusPuan) {
  state.bilenIl += 1;
  state.puan += bonusPuan;
  state.sure = Math.min(BASLANGIC_SURE, state.sure + 15);
  state.gecisBekleniyor = true;
  state.acikHarfler = state.sehir.ad.split("").map(() => true);

  el.durumBanner.textContent = `${sebep} (+${bonusPuan} puan, +15 sn) → Yeni il geliyor...`;
  arayuzuGuncelle(true);

  if (state.nextCityTimerId !== null) {
    clearTimeout(state.nextCityTimerId);
  }
  state.nextCityTimerId = setTimeout(() => {
    if (!state.aktif) return;
    yeniIlYukle(false);
  }, SONRAKI_IL_GECIKMESI);
}

function oyunuBitir(sebep) {
  state.aktif = false;
  state.gecisBekleniyor = false;
  zamanlayicilariTemizle();

  if (state.sehir) {
    state.acikHarfler = state.sehir.ad.split("").map(() => true);
  }
  el.durumBanner.textContent = `${sebep} Son şehir: ${state.sehir ? state.sehir.ad : "-"}`;
  arayuzuGuncelle(false);

  uyariGoster(
    `${sebep}\nŞehir: ${state.sehir.ad}\nBilen İl: ${state.bilenIl}\nToplam Puan: ${state.puan}`,
    "Oyun Bitti"
  );
}

function sayaciBaslat() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
  }
  state.timerId = setInterval(() => {
    if (!state.aktif || state.gecisBekleniyor) return;
    state.sure -= 1;
    el.sureKutusu.textContent = `SÜRE : ${state.sure} SN`;
    if (state.sure <= 0) {
      state.sure = 0;
      oyunuBitir("Süreniz doldu!");
    }
  }, 1000);
}

function yeniOyunaBasla() {
  zamanlayicilariTemizle();

  state = {
    aktif: true,
    gecisBekleniyor: false,
    sehir: null,
    kullanilanIndeksler: [],
    acikHarfler: [],
    girilenHarfler: [],
    puan: 0,
    sure: BASLANGIC_SURE,
    kalanHak: BASLANGIC_HAK,
    bilenIl: 0,
    ipucuAcildi: false,
    timerId: null,
    nextCityTimerId: null
  };

  yeniIlYukle(true);
  sayaciBaslat();
}

function harfGir() {
  if (!state.aktif || state.gecisBekleniyor) return;

  const harf = trUpper(el.inputHarf.value);
  el.inputHarf.value = "";

  if (!harf || harf.length !== 1 || !/^[A-ZÇĞİÖŞÜ]$/.test(harf)) {
    uyariGoster("Lütfen geçerli bir harf girin.");
    return;
  }

  if (state.girilenHarfler.includes(harf)) {
    uyariGoster(`"${harf}" harfini zaten girdiniz.`);
    return;
  }

  state.girilenHarfler.push(harf);

  let eslesen = 0;
  state.sehir.ad.split("").forEach((karakter, idx) => {
    if (karakter === harf && !state.acikHarfler[idx]) {
      state.acikHarfler[idx] = true;
      eslesen += 1;
    }
  });

  if (eslesen > 0) {
    state.puan += eslesen * 10;
    arayuzuGuncelle(false);

    if (state.acikHarfler.every(Boolean)) {
      iliBildinGecisYap(`${state.sehir.ad} ilini bildiniz!`, 30);
    }
  } else {
    state.kalanHak -= 1;
    state.puan = Math.max(0, state.puan - 10);
    arayuzuGuncelle(false);

    if (state.kalanHak <= 0) {
      oyunuBitir("Kalan hakkınız bitti!");
    }
  }
}

function tahminEt() {
  if (!state.aktif || state.gecisBekleniyor) return;

  const harfDegeri = trUpper(el.inputHarf.value);
  const sehirDegeri = trUpper(el.inputSehir.value);

  if (!harfDegeri && !sehirDegeri) {
    uyariGoster("Lütfen bir harf veya şehir adı girin.");
    return;
  }

  if (!sehirDegeri && harfDegeri) {
    harfGir();
    return;
  }

  el.inputSehir.value = "";

  if (sehirDegeri === state.sehir.ad) {
    const kapaliSayisi = state.acikHarfler.filter((x) => !x).length;
    const bonus = Math.max(40, kapaliSayisi * 25);
    iliBildinGecisYap(`${state.sehir.ad} tahmininiz doğru!`, bonus);
  } else {
    state.kalanHak -= 1;
    state.puan = Math.max(0, state.puan - 20);
    arayuzuGuncelle(false);

    if (state.kalanHak <= 0) {
      oyunuBitir("Kalan hakkınız bitti!");
    } else {
      uyariGoster("Yanlış şehir tahmini! Kalan hakkınız azaldı.");
    }
  }
}

function ipucuAl() {
  if (!state.aktif || state.gecisBekleniyor || state.ipucuAcildi) return;

  state.ipucuAcildi = true;
  state.puan = Math.max(0, state.puan - 15);
  el.ipucuMetni.textContent = `İpucu: ${state.sehir.ipucu}`;
  arayuzuGuncelle(false);
}

el.btnYeniOyun.addEventListener("click", yeniOyunaBasla);
el.btnHarfGir.addEventListener("click", harfGir);
el.btnTahminEt.addEventListener("click", tahminEt);
el.btnIpucuAl.addEventListener("click", ipucuAl);
el.modalTamam.addEventListener("click", uyariKapat);

el.inputHarf.addEventListener("keydown", (e) => {
  if (e.key === "Enter") harfGir();
});

el.inputSehir.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tahminEt();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !el.modalBackdrop.classList.contains("hidden")) {
    uyariKapat();
  }
});

kutulariOlustur(6);
arayuzuGuncelle(false);