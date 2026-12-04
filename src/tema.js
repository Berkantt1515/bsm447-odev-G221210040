// Uygulamanın bütün renkleri ve yazı tipleri tek yerde.
// Bir rengi buradan değiştirince her ekranda değişir.
// Tasarım fikri: gece açık bir plak dükkânı. Krem kâğıt plak kılıfları,
// mürekkep siyahı yazılar, bordo kadife ve pirinç (saksafon) sarısı.

export const renkler = {
  krem: '#F2E8D5', // arka plan (eski kâğıt)
  kremKoyu: '#E8DBC2', // kart / kutu arka planı
  murekkep: '#1C1712', // ana yazı ve plak siyahı
  murekkepSoluk: '#6B5E4F', // ikinci derece yazılar (sıcak kahve)
  bordo: '#6E1E1E', // karşılama ekranı, vurgu
  pirinc: '#D49A2A', // düğmeler, seçili sekme, numaralar
  cizgi: '#D9CBB2', // satır ayraçları
};

export const yazilar = {
  baslik: 'DMSerifDisplay_400Regular', // büyük, tırnaklı başlık yazısı
  baslikItalik: 'DMSerifDisplay_400Regular_Italic',
  etiket: 'SpaceMono_400Regular', // daktilo gibi küçük etiketler, numaralar
  etiketKalin: 'SpaceMono_700Bold',
};
