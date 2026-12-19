/* Sitedeki tüm içerik tek yerde: metin değişikliği için bileşenlere dokunmak gerekmez. */

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "#hero", label: "Ana Sayfa" },
  { href: "#nasil-calisir", label: "Nasıl Çalışır" },
  { href: "#mekanlar", label: "Mekânlar" },
  { href: "#paketler", label: "Paketler" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

export const steps = [
  { title: "Keşif", text: "Rafın ölçülerini ve mekânın fotoğraflarını paylaşın; tarzınızı ve kitlenizi birlikte belirleyelim." },
  { title: "Kürasyon", text: "Renk paletinize ve ziyaretçi profilinize göre roman, sanat, spor ya da iş kitapları seçiyoruz." },
  { title: "Yerleşim", text: "Ekibimiz kitapları dekor objeleriyle birlikte yerleştirir; tek bir boşluk bırakmaz." },
  { title: "Yenileme", text: "Abonelikte kitaplar dönemsel olarak değişir; köşeniz her mevsim taze kalır." },
];

export type SpaceCategory = "ev" | "ofis" | "spor" | "kafe";
export type SpaceFilter = "all" | SpaceCategory;

export const spaceFilters: { value: SpaceFilter; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "ev", label: "Ev" },
  { value: "ofis", label: "Ofis" },
  { value: "spor", label: "Spor Salonu" },
  { value: "kafe", label: "Kafe & Otel" },
];

export const spaces: { category: SpaceCategory; tag: string; title: string; text: string }[] = [
  { category: "ev", tag: "Ev", title: "Salon Kitaplığı", text: "TV ünitesi ve duvar raflarındaki boşluklar için sıcak, kişisel bir koleksiyon." },
  { category: "ev", tag: "Ev", title: "Çocuk Odası Köşesi", text: "Yaşa uygun, renkli resimli kitaplarla merak uyandıran okuma alanı." },
  { category: "ofis", tag: "Ofis", title: "Toplantı Odası", text: "İş, liderlik ve tasarım kitaplarıyla prestijli ve ilham veren bir arka plan." },
  { category: "ofis", tag: "Ofis", title: "Resepsiyon Rafı", text: "Marka renklerinizle uyumlu kitap sırtları ile güçlü bir ilk izlenim." },
  { category: "spor", tag: "Spor Salonu", title: "Bekleme Alanı", text: "Beslenme, motivasyon ve sporcu biyografileriyle anlamlı bekleme süreleri." },
  { category: "spor", tag: "Spor Salonu", title: "Dinlenme Lounge'u", text: "Yoga ve wellness alanlarına sakinlik katan, mindfulness temalı seçki." },
  { category: "kafe", tag: "Kafe & Otel", title: "Kafe Okuma Duvarı", text: "Müşterilerin kahvesini yudumlarken alıp okuyabileceği yaşayan bir kitaplık." },
  { category: "kafe", tag: "Kafe & Otel", title: "Otel Lobisi", text: "Şehir rehberleri ve yerel yazarlarla misafirlere özel bir karşılama." },
];

export const planNames = ["Raf", "Köşe", "Kütüphane"] as const;
export type PlanName = (typeof planNames)[number];

export const plans: {
  name: PlanName;
  desc: string;
  once: string;
  monthly: string;
  features: string[];
  featured?: boolean;
}[] = [
  { name: "Raf", desc: "Tek bir raf veya küçük nişler için", once: "2.900", monthly: "490", features: ["1 metreye kadar raf", "~40 kitap", "Renk uyumlu yerleşim"] },
  { name: "Köşe", desc: "Kitaplık ve TV ünitesi gibi orta alanlar", once: "7.500", monthly: "1.250", features: ["3 metreye kadar raf", "~120 kitap", "Dekor objeleri dahil", "Ücretsiz kurulum"], featured: true },
  { name: "Kütüphane", desc: "İşletmeler ve geniş duvarlar için", once: "Teklif", monthly: "Teklif", features: ["Sınırsız raf alanı", "Kurumsal kürasyon", "Marka renklerine özel seçki", "Yerinde keşif"] },
];

export const testimonials = [
  { quote: "Ofisimizin toplantı odası artık müşterilerimizin fotoğraf çektiği bir yer oldu. Kitap seçimi tam bizim sektörümüze göreydi.", author: "Elif K. — Mimarlık Ofisi, İstanbul" },
  { quote: "Salonumuzun bekleme alanındaki boş raflar için harika bir çözüm. Üyeler antrenman öncesi kitap karıştırıyor.", author: "Murat D. — Fitness Stüdyosu, İzmir" },
  { quote: "Taşındığımız evdeki dev kitaplık bomboştu. İki günde, renk paletimize uygun ve gerçekten okunacak kitaplarla doldu.", author: "Zeynep & Can — Ev, Ankara" },
];

export const faqs = [
  { q: "Kitaplar gerçek mi, yoksa sadece dekoratif kutular mı?", a: "Tamamı gerçek ve okunabilir kitaplardır. İkinci el ve yeni kitapları karma kullanarak hem bütçeyi hem çevreyi koruyoruz." },
  { q: "Kitap türlerini ben seçebilir miyim?", a: "Elbette. Sevdiğiniz türleri, yazarları veya kaçınmak istediğiniz konuları keşif aşamasında belirtmeniz yeterli." },
  { q: "Abonelikte kitaplar ne sıklıkla değişiyor?", a: "Varsayılan olarak üç ayda bir rafların yaklaşık üçte biri yenilenir. İsterseniz aylık rotasyon da planlayabiliriz." },
  { q: "Hangi şehirlerde hizmet veriyorsunuz?", a: "İstanbul, Ankara ve İzmir'de yerinde kurulum yapıyoruz. Diğer şehirlere kargoyla yerleşim planı ve kitap gönderiyoruz." },
  { q: "Kurulum ne kadar sürüyor?", a: "Onaydan sonra kürasyon 3–5 iş günü, yerleşim ise çoğu mekânda yarım gün sürer." },
];

export const spaceOptions = ["Ev", "Ofis", "Spor Salonu", "Kafe & Otel", "Diğer"];
