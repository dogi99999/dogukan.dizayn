import React, { createContext, useState, useContext, useEffect } from 'react';
import { Code, Monitor, Smartphone, Globe, Server, Megaphone, Search, Share2, Mail, Rocket, Layers } from 'lucide-react';

const LanguageContext = createContext();

const translations = {
    tr: {
        seo: {
            title: "Doğukan Dizayn | Profesyonel Web Tasarım ve Geliştirme Ajansı",
            description: "Dönüşüm odaklı web siteleri, UI/UX tasarımı ve premium dijital çözümler. Markanızı dijitalde zirveye taşıyalım.",
            keywords: "web tasarım, web geliştirme, ui/ux tasarımı, dijital ajans, e-ticaret çözümleri, seo"
        },
        banner: "Hizmetlerimiz global olarak sunulmaktadır. Teslim süreleri tüm ülkeler için aynıdır.",
        nav: {
            problems: "Analiz",
            plans: "Planlar",
            faq: "SSS",
            services: "Hizmetler",
            contact: "İletişim",
            talkToUs: "Bizimle Konuşun",
            portfolio: "Projeler",
            founder: "Hakkımda"
        },
        mobileMenu: {
            followUs: "Takip Et",
            languageSelector: "Dil Seçimi"
        },
        leadPopup: {
            title: "İşletmenizi Birlikte Büyütelim",
            subtitle: "Projenizden bahsedin, size özel bir strateji ile dönüş yapalım.",
            name: "Adınız & Soyadınız",
            phone: "Telefon Numaranız",
            company: "Şirket Adınız",
            optional: "(Opsiyonel)",
            service: "İlgilendiğiniz Hizmet",
            placeholderName: "Ad Soyad",
            placeholderPhone: "0555 555 55 55",
            placeholderCompany: "Şirket Adı",
            cta: "Mesajı Gönder",
            emailSubject: "Yeni Proje Talebi: ",
            emailBody: "Ad-Soyad: ",
            emailPhone: "Telefon: ",
            emailCompany: "Şirket: ",
            emailService: "İlgilenilen Hizmet: ",
            services: {
                web: "Web Geliştirme",
                design: "UI/UX Tasarımı",
                ecommerce: "E-Ticaret Çözümleri",
                brand: "Marka Stratejisi",
                seo: "SEO & Büyüme"
            }
        },
        search: {
            placeholder: "Proje veya hizmet arayın...",
            noResults: "Sonuç bulunamadı.",
            projects: "Projeler",
            services: "Hizmetler"
        },
        whatsappMessage: "Sayın Doğukan Bey,\n\nDoğukan Dizayn web siteniz üzerinden size ulaşıyorum. Mevcut bir projemiz için dijital çözüm ortaklığı ve profesyonel hizmetleriniz hakkında detaylı bir ön görüşme gerçekleştirmek istiyoruz.\n\nMüsait olduğunuzda projemizin detaylarını paylaşmak adına sizinle iletişime geçmekten memnuniyet duyarız.\n\nİyi çalışmalar dilerim.",
        emailTemplate: {
            subject: "Yeni Proje İş Birliği Talebi | Doğukan Dizayn",
            body: "Sayın Doğukan Bey,\n\nWeb siteniz üzerinden, profesyonel web tasarım ve geliştirme süreçleriniz hakkında bilgi almak amacıyla size ulaşıyorum.\n\nŞu an üzerinde çalıştığımız [Proje Adı/Sektör] projesi için sizin vizyonunuz ve teknik tecrübenizle değer katabileceğinizi düşünüyoruz.\n\nİş birliği modelleriniz ve çalışma prensipleriniz hakkında detaylı bir görüşme talep ediyoruz.\n\nİrtibat Bilgilerim:\nAd-Soyad: \nTelefon: \nŞirket (Varsa): \n\nDeğerli dönüşlerinizi bekliyoruz.\n\nSaygılarımla."
        },
        whatsappButton: {
            popup: "Dijital projenizi başlatalım 🔥"
        },
        marquee: {
            strategy: "Dijital Strateji",
            design: "UI/UX Tasarımı",
            web: "Web Geliştirme",
            branding: "Marka Kimliği",
            mobile: "Mobil Uygulamalar",
            seo: "SEO Optimizasyonu",
            content: "İçerik Üretimi",
            growth: "Büyüme Odaklı Pazarlama"
        },
        technologies: "Hizmet Alanlarımız & Teknolojilerimiz",
        hero: {
            agencyTitle: "Web Tasarım & Geliştirme Ajansı",
            deliveryTime: "Ortalama proje teslim süresi: 14–21 gün",
            badge: "Sertifikalı Dijital Partner",
            trustedBy: "Güvenenler",
            founders: "25+ Kurucu & Lider bizi tercih etmektedir",
            headline: "Markanız İçin Dijital Deneyimler İnşa Ediyoruz",
            subheadline: "Stratejik tasarım ve premium geliştirme ile işletmenizi dönüştürüyoruz.",
            cta: "Projeye Başla",
            secondaryCta: "İşlerimizi Görün",
            carousel: {
                item1: "UX Odaklı Tasarım",
                item2: "Dönüşüm Odaklı Yaklaşım",
                item3: "Performans & Hız Optimizasyonu",
                item4: "Modern Web Teknolojileri",
                item5: "Güvenli & Ölçeklenebilir Yapı",
                item6: "Global Hizmet Standardı",
                item7: "Uzun Vadeli İş Ortaklığı"
            }
        },
        services: [
            {
                title: 'UI/UX Tasarımı',
                description: 'Maksimum etkileşim için estetiği işlevsellikle birleştiren kullanıcı odaklı arayüzler.'
            },
            {
                title: 'Web Geliştirme',
                description: 'Hız ve ölçeklenebilirlik için React ve Tailwind CSS ile oluşturulmuş yüksek performanslı web siteleri.'
            },
            {
                title: 'Marka Stratejisi',
                description: 'Markanızı sektörünüzde lider konuma getirmek için veri odaklı stratejiler.'
            },
            {
                title: 'Ürün Tasarımı',
                description: 'Prototiplemeden nihai yüksek sadakatli uygulamaya kadar uçtan uca ürün tasarımı.'
            }
        ],
        features: {
            title: "Büyüme Planınızı Seçin",
            subtitle: "Dönüşümleri Artırın & Girişiminizi Ölçeklendirin",
            desc: "Hedeflerinize uygun paketi seçin. Her plan, yüksek dönüşüm sağlayan sitenizi verimli bir şekilde başlatmak için tasarlanmıştır.",
            plan1: {
                title: "Tasarım & Geliştirme",
                desc: "Tasarım mükemmelliği ile tam kapsamlı web sitesi yenileme. Güçlü bir temele ihtiyaç duyan girişimler için mükemmel.",
                items: [
                    "Etkileyici React/Tailwind Web Sitesi",
                    "Tamamen Duyarlı Mobil Tasarım",
                    "SEO Temel Kurulumu",
                    "Yüksek Hız Performans Optimizasyonu",
                    "İçerik Yönetim Sistemi Entegrasyonu",
                    "30 Gün Lansman Sonrası Destek"
                ],
                promise: "Sözümüz: 30 gün içinde piksel mükemmelliğinde, hatasız bir lansman sağlıyoruz veya ek ücret almadan çalışmaya devam ediyoruz.",
                cta: "Teklif Alın"
            },
            plan2: {
                title: "Büyüme & Ölçeklendirme",
                desc: "Pazarı domine etmeye hazır yerleşik işletmeler için. İleri düzey optimizasyon ve sürekli büyüme.",
                items: [
                    "Tasarım & Geliştirme'deki Her Şey",
                    "İleri Düzey A/B Testi & Analiz",
                    "Dönüşüm Oranı Optimizasyonu (CRO)",
                    "Özel Analitik Paneli",
                    "Aylık Performans Raporları",
                    "Öncelikli 7/24 Destek"
                ],
                promise: "Sözümüz: Dönüşüm metrikleriniz iyileşene kadar çalışıyoruz. Başarımızı sizinkine endeksliyoruz.",
                cta: "Teklif Alın"
            },
            modal: {
                title: "Dönüşümü Başlatmaya Hazır mısın?",
                subtitle: "Hemen iletişime geç, projen için en iyi teklifi sana özel hazırlayalım.",
                email: "E-posta ile Gönder",
                emailCopy: "Mail Adresini Kopyala",
                emailCopied: "Kopyalandı!",
                whatsapp: "WhatsApp'ta Hazır Mesaj ile Başla"
            }
        },
        stats: [
            { value: "25+", label: "Hizmet Verilen Kurucu" },
            { value: "50+", label: "Tamamlanan Web Sitesi" },
            { value: "200%+", label: "Ort. Dönüşüm Artışı" },
            { value: "$5M+", label: "Yönlendirilen Müşteri Geliri" }
        ],
        faq: {
            title: "Sıkça Sorulan Sorular",
            subtitle: "Kapsamlı web sitesi tekliflerimiz hakkında bilmeniz gereken her şey.",
            items: [
                {
                    question: "Ne kadar zaman ayırmam gerekecek?",
                    answer: "Çok az. Zor işi biz üstleniyoruz. İlk strateji görüşmesi ve tasarımlara hızlı geri bildirim için yaklaşık 1 saate ihtiyacımız olacak. Zamanınıza saygı duyuyoruz."
                },
                {
                    question: "Sonuçları ne zaman görürüm?",
                    answer: "Genellikle 14 gün içinde yayına alıyoruz. Yayına girdikten sonra performans iyileştirmeleri (hız, kullanıcı deneyimi) anında gerçekleşir. SEO ve dönüşüm artışı genellikle ilk 30-60 gün içinde başlar."
                },
                {
                    question: "Ödeme planları sunuyor musunuz?",
                    answer: "Evet, nakit akışını yönetmek için esnek ödeme seçenekleri sunuyoruz. Genellikle %50 peşin ve %50 lansman sonrası, ancak daha büyük projeler için özel düzenlemeler görüşebiliriz."
                },
                {
                    question: "Sürekli desteğe ihtiyacım olursa?",
                    answer: "Sitenizin büyümeye devam etmesini sağlamak için içerik güncellemeleri, güvenlik izleme ve sürekli dönüşüm optimizasyonu içeren kapsamlı lansman sonrası destek paketleri sunuyoruz."
                }
            ]
        },
        contactModal: {
            title: "Projeyi Hayata Geçirelim",
            whatsapp: "WhatsApp'ta Hızlı Başlat",
            email: "E-posta Gönder",
            emailCopy: "Mail Adresini Kopyala",
            emailCopied: "Kopyalandı!",
            or: "VEYA",
            cancel: "İptal"
        },
        ctaSection: {
            title: "Bu Ay Dönüşümleri",
            titleHighlight: "Artırmaya",
            titleEnd: "Hazır Mısını?",
            subtitle: "Çoğu marka %1-2 oranında dönüşüm sağlar. Bakalım sizinki neler yapabilir.",
            cta: "Ücretsiz Web Sitesi Denetimimi Ayırtın",
            whatsappMessage: "Merhaba Doğukan Bey, ücretsiz web sitesi denetimi talebim için sizinle iletişime geçiyorum."
        },
        problemSolution: {
            titlePart1: "Trafik Alıyorsunuz Ama",
            titlePart2: "Web Siteniz Dönüştürmüyor.",
            subtitle: "Ziyaretçi sayınız iyi, ürünleriniz harika. Ancak dönüşüm oranınız %1-2 seviyesinde sıkışıp kaldı. Reklamları optimize ettiniz, başlıkları test ettiniz ama bir şeyler hala eksik.",
            closing: "Sorun trafiğinizde değil. Sorun web sitenizin dönüşüm için optimize edilmemiş olmasında.",
            step1Title: "Sıradanlaşmış Kimlik",
            step1Desc: "Rakiplerinizden farksız görünmek, potansiyel müşterilerin sizi tercih etmesi için hiçbir sebep bırakmaz.",
            step2Title: "Sürtünmeli Süreçler",
            step2Desc: "Karmaşık ödeme adımları ve yavaş yüklenen sayfalar, her saniye müşteri kaybetmenize yol açar.",
            step3Title: "Zayıf Güven Algısı",
            step3Desc: "Modern ve profesyonel görünmeyen bir arayüz, ziyaretçide şüphe uyandırır ve satışı engeller.",
            cta: "Ücretsiz Dönüşüm Analizi Alın"
        },
        portfolio: {
            title: "Seçilmiş İşler",
            subtitle: "Dijital mükemmeliyet arayışımızdan örnekler.",
            casesLabel: "SEÇİLMİŞ PROJELER",
            viewCase: "Projeyi İncele",
            cta: "Benzer Bir Proje Başlat",
            promiseTitle: "Ticaret Şirketinizin Büyümesini 30 Günde Güçlendiren Bir Web Sitesi Başlatın",
            promiseDesc: "Sadece güzel web siteleri yapmıyoruz. Tüm huninizi denetliyor, en büyük 3-5 pürüz noktasını belirliyor ve bunları sistematik olarak test edip iyileştiriyoruz.",
            overview: "Genel Bakış",
            problem: "Problem",
            solution: "Çözüm",
            implementation: "Uygulama",
            items: [
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "Güvenlik / Endüstriyel",
                    image: "/images/portfolio/orano.jpg",
                    overview: "Nükleer endüstri güvenlik sistemleri için dijital arayüz.",
                    problem: "Kritik güvenlik protokolleri statik kılavuzlarda kayboluyordu.",
                    solution: "İnteraktif 3D eğitim ve doğrulama platformu.",
                    implementation: ["3D Simülasyon", "Güvenli Erişim", "Teknik Arayüz"],
                    outcome: "Güvenlik eğitimi verimliliğinde %40 artış."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "E-Ticaret / Lüks",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "Görsel tutkunları için premium online kitapçı.",
                    problem: "Online kitapçılar fiziksel mağaza gezinme hissinden yoksundu.",
                    solution: "Görsel açıdan zengin, editoryal tarzda e-ticaret deneyimi.",
                    implementation: ["Yüksek Çözünürlüklü Görseller", "Editoryal Düzenler", "Yumuşak Geçişler"],
                    outcome: "Yüksek fiyatlı kitaplar için sınıfının en iyisi dönüşüm oranları."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "Otomotiv / Teknoloji",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "Formula 1 için yüksek performanslı dijital ortaklık vitrini.",
                    problem: "Karmaşık telemetri verilerini hayranlar için görselleştirmek zordu.",
                    solution: "Sürükleyici, veri odaklı hikaye anlatımı deneyimi.",
                    implementation: ["Gerçek Zamanlı Veri", "WebGL 3D", "İnteraktif Panel"],
                    outcome: "Artan hayran etkileşimi ve ortak görünürlüğü."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "Araştırma / İnteraktif",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "Markaları insan içgörüleriyle buluşturan canlı platform.",
                    problem: "Pazar araştırmaları steril ve kurumsal hissettiriyordu.",
                    solution: "Renkli illüstrasyonlarla oyuncu, insan odaklı tasarım.",
                    implementation: ["Özel İllüstrasyonlar", "Dinamik Renkler", "Kullanıcı Dostu UX"],
                    outcome: "Katılımcı kayıtlarında 3 kat artış."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "Kripto dünyası için immersive 3D web deneyimi.",
                    problem: "On-chain topluluğu için etkileyici ve modern bir kimlik eksikliği.",
                    solution: "Minimalist ve fütüristik bir 3D dünya yaratıldı.",
                    implementation: ["WebGL 3D Render", "İnteraktif Scroll", "Atmosferik Ses Tasarımı"],
                    outcome: "Kullanıcıların keşfetmekten keyif aldığı benzersiz bir dijital alan."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "İnteraktif / Oyun",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "Renkli ve eğlenceli interaktif bir web çizgi romanı.",
                    problem: "Geleneksel web içeriklerinin sıkıcılığı ve düşük etkileşim.",
                    solution: "Oyunlaştırılmış bir okuma deneyimi sunuldu.",
                    implementation: ["Canvas Animasyonları", "Karakter Etkileşimleri", "Renkli UI"],
                    outcome: "Yüksek etkileşim süresi ve viral paylaşım potansiyeli."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "Tasarım / Kartlar",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "Tasarım odaklı oyun kartları için vitrin sitesi.",
                    problem: "Ürünlerin detaylarını ve sanatını dijitalde yansıtma zorluğu.",
                    solution: "Kartları ön plana çıkaran grid yapısı ve detay zoom özellikleri.",
                    implementation: ["Yüksek Çözünürlüklü Galeri", "Yumuşak Geçişler", "Koleksiyon Filtreleme"],
                    outcome: "Ürünlerin sanatsal değerini vurgulayan premium bir sunum."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "E-Ticaret",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "Dönüşüm odaklı e-ticaret web sitesi yenileme.",
                    problem: "Ürünler güçlüydü ancak site yapısı dağınıktı. Mobil kullanıcılar için satın alma süreci karmaşıktı.",
                    solution: "Ürün hiyerarşisi sadeleştirildi. Satın alma akışı daha kısa ve net hale getirildi.",
                    implementation: ["Mobile-first tasarım", "Net CTA yerleşimi", "Hız ve okunabilirlik odaklı UI"],
                    outcome: "Daha anlaşılır bir alışveriş deneyimi. Marka daha profesyonel ve güven veren bir yapıya kavuştu."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "Kurumsal",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "Kurumsal finans platformu için güven odaklı web deneyimi.",
                    problem: "Karmaşık içerik yapısı kullanıcı güvenini zedeliyordu. İlk bakışta marka yeterince kurumsal görünmüyordu.",
                    solution: "Sade ve düzenli bir içerik hiyerarşisi oluşturuldu. Veri anlatımı görsel olarak güçlendirildi.",
                    implementation: ["Grid tabanlı kurumsal layout", "Tipografi odaklı tasarım", "Net servis anlatımı"],
                    outcome: "Daha profesyonel marka algısı. Ziyaretçiler için daha anlaşılır bir yapı."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "Merhaba, ben Doğukan.",
            body: "Vizyonunuz ne kadar büyük olursa olsun, onu hayata geçirecek teknik yetkinliğe ve tasarım vizyonuna sahibim. Kurumsal web sitelerinden karmaşık e-ticaret sistemlerine kadar her türlü dijital ihtiyacınızda, size özel, performans odaklı ve prestijli çözümler üretiyorum. Sınır tanımayan bir yaklaşımla, projenizi en üst seviyeye taşıyorum.",
            bullets: [
                "Her ölçekte proje için kusursuz uygulama",
                "İleri teknoloji ve modern tasarımın birleşimi",
                "Sonuç odaklı, ölçülebilir büyüme stratejileri"
            ],
            cta: "Vizyonunuzu Konuşalım"
        },
        serviceCategories: {
            title: "Hizmet Kategorilerimize Göz Atın",
            cta: "Özel Teklif Alın",
            whatsappInterest: "Sayın Doğukan Bey,\n\nDoğukan Dizayn web siteniz üzerinden, özellikle şu hizmetinizle ilgili profesyonel çözüm desteği almak amacıyla size ulaşıyorum: ",
            items: {
                software: {
                    label: "Yazılım Geliştirme",
                    list: [
                        { name: "Web Uygulaması Geliştirme", desc: "Modern teknolojilerle (React, Node.js) ölçeklenebilir, hızlı ve kullanıcı dostu web uygulamaları geliştiriyoruz. İşletmenizin dijital süreçlerini optimize ediyoruz." },
                        { name: "Mobil Uygulama (iOS/Android)", desc: "Hem iOS hem de Android platformları için yüksek performanslı native ve hybrid (React Native/Flutter) uygulamalar tasarlıyor ve geliştiriyoruz." },
                        { name: "SaaS Çözümleri", desc: "Yazılımı servis olarak sunan (SaaS) modeller için güvenli, çok kiracılı (multi-tenant) ve ölçeklenebilir bulut mimarileri kuruyoruz." },
                        { name: "E-Ticaret Altyapıları", desc: "Shopify, Webflow veya tamamen özel kodlamayla, yüksek trafik kaldırabilen ve dönüşüm odaklı e-ticaret sistemleri oluşturuyoruz." },
                        { name: "Kurumsal CRM/ERP Yazılımları", desc: "Şirketinize özel müşteri yönetimi ve kaynak planlama yazılımları geliştirerek verimliliğinizi maksimuma çıkarıyoruz." },
                        { name: "API Entegrasyonları", desc: "Farklı yazılımların birbirleriyle kusursuz çalışması için güvenli ve hızlı API katmanları geliştiriyoruz." },
                        { name: "Siber Güvenlik Analizi", desc: "Web ve mobil uygulamalarınızın siber saldırılara karşı güvenliğini test ediyor ve iyileştirme çözümleri sunuyoruz." },
                        { name: "Yapay Zeka (AI) Entegrasyonu", desc: "İş süreçlerinize zeka katmak için ChatGPT, görsel işleme veya özel veri modelleri entegre ediyoruz." },
                        { name: "DevOps & Otomasyon", desc: "Yazılım süreçlerinizi hızlandırmak için CI/CD hatları kuruyor ve sunucu yönetimini otomatikleştiriyoruz." }
                    ]
                },
                design: {
                    label: "Web Tasarım",
                    list: [
                        { name: "UI/UX Tasarımı", desc: "Kullanıcı deneyimini ön planda tutan, estetik ve işlevsel arayüz tasarımları oluşturuyoruz. Figma ile profesyonel prototipler hazırlıyoruz." },
                        { name: "Landing Page Tasarımı", desc: "Reklam kampanyalarınız için yüksek dönüşüm sağlayan, etkileyici ve hızlı tek sayfa tasarımları yapıyoruz." },
                        { name: "Kurumsal Web Tasarımı", desc: "Markanızın prestijini yansıtan, modern ve güven veren kurumsal web siteleri tasarlıyoruz." },
                        { name: "Responsive Tasarım", desc: "Tüm cihazlarda (mobil, tablet, desktop) kusursuz görünen esnek web yapıları inşa ediyoruz." },
                        { name: "Tasarım Sistemleri", desc: "Markanız için sürdürülebilir bir görsel dil oluşturan, modüler tasarım kütüphaneleri kuruyoruz." },
                        { name: "Logo & Kurumsal Kimlik", desc: "Dijital dünyadaki imzanızı oluşturacak logo ve kurumsal kimlik elementlerini tasarlıyoruz." }
                    ]
                },
                marketing: {
                    label: "Pazarlama",
                    list: [
                        { name: "Dijital Pazarlama Stratejisi", desc: "Hedef kitlenize ulaşmanız için veriye dayalı bütüncül bir dijital büyüme yol haritası çiziyoruz." },
                        { name: "Google Ads (SEM)", desc: "Arama motoru reklamlarıyla potansiyel müşterilerinize en hızlı ve etkili şekilde ulaşmanızı sağlıyoruz." },
                        { name: "İçerik Pazarlaması", desc: "Markanız için değer yaratan, bilgilendirici ve ikna edici blog yazıları, makaleler ve içerikler üretiyoruz." },
                        { name: "E-posta Pazarlama", desc: "Mevcut ve potansiyel müşterilerinizle bağı güçlendiren, yüksek geri dönüşlü e-posta senaryoları tasarlıyoruz." },
                        { name: "Dönüşüm Oranı Optimizasyonu (CRO)", desc: "Web sitenizi ziyaret eden kullanıcıların daha fazla satışa veya aksiyona dönüşmesi için verileri analiz edip iyileştirmeler yapıyoruz." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "Teknik SEO Denetimi", desc: "Sitenizin arama motorları tarafından daha iyi taranması için teknik hataları buluyor ve gideriyoruz." },
                        { name: "Site İçi (On-Page) SEO", desc: "İçeriklerinizi ve sayfa yapılarınızı hedef anahtar kelimelere göre optimize ederek sıralamanızı yükseltiyoruz." },
                        { name: "Yerel (Local) SEO", desc: "Bölgenizdeki müşterilerin sizi Google Haritalar'da ve yerel aramalarda kolayca bulmasını sağlıyoruz." },
                        { name: "Sayfa Hızı Optimizasyonu", desc: "Kullanıcı deneyimini ve SEO skorlarını artırmak için sitenizin yüklenme sürelerini milisaniyelere indiriyoruz." },
                        { name: "Rakip SEO Analizi", desc: "Rakiplerinizin dijital stratejilerini analiz ederek önlerine geçmeniz için fırsat alanları belirliyoruz." }
                    ]
                },
                social: {
                    label: "Sosyal Medya",
                    list: [
                        { name: "Sosyal Medya Yönetimi", desc: "Instagram, LinkedIn ve diğer platformlardaki varlığınızı profesyonelce yönetiyor, etkileşiminizi artırıyoruz." },
                        { name: "Hesap Kurulumu & Optimizasyonu", desc: "Sosyal medya profillerinizi profesyonel bir görünüme kavuşturarak markanızın güvenilirliğini artırıyoruz." },
                        { name: "İçerik Planlama & Takvim", desc: "Markanızın sürekli aktif kalması için düzenli ve stratejik içerik takvimleri oluşturuyoruz." },
                        { name: "Sosyal Medya Reklamcılığı", desc: "Meta ve LinkedIn reklamlarıyla hedef kitlenize doğru bütçeyle en yüksek erişimi sağlıyoruz." },
                        { name: "Analiz & Raporlama", desc: "Sosyal medya performansınızı düzenli olarak analiz ediyor ve şeffaf raporlarla gelişimizi sunuyoruz." }
                    ]
                }
            }
        },
        footer: {
            benefits: "Faydalar",
            results: "Sonuçlar",
            caseStudies: "İşler",
            blog: "Blog",
            contact: "İletişim",
            rights: "Tüm Hakları Saklıdır",
            tagline: "DesignRush'ta En İyi Tasarımlar",
            company: "Şirket",
            about: "Hakkımızda",
            portfolio: "Portföy",
            servicesTitle: "Hizmetler",
            quickLinks: "Hızlı Bağlantılar",
            plans: "Planlar",
            faq: "SSS",
            getInTouch: "İletişime Geçin",
            email: "E-posta",
            phone: "Telefon",
            address: "Adres",
            addressValue: "Türkiye",
            followUs: "Bizi Takip Edin",
            newsletter: "Bülten",
            newsletterDesc: "En son projeler ve dijital ipuçları için abone olun.",
            subscribe: "Abone Ol",
            emailPlaceholder: "E-posta adresiniz"
        },
        testimonials: {
            title: "Müşterilerimiz Ne Diyor",
            subtitle: "Gerçek müşterilerimizden gelen geri bildirimler",
            items: [
                {
                    name: "Mehmet Yılmaz",
                    position: "Kurucu, TechStart",
                    image: "/images/testimonials/customer_turkish_male.png",
                    rating: 5,
                    text: "Doğukan ile çalışmak harika bir deneyimdi. Web sitemiz sadece 3 haftada tamamlandı ve dönüşüm oranlarımız %180 arttı. Profesyonel yaklaşımı ve teknik uzmanlığı mükemmel."
                },
                {
                    name: "Ayşe Demir",
                    position: "Pazarlama Müdürü, ModaPlus",
                    image: "/images/testimonials/customer_turkish_female.png",
                    rating: 5,
                    text: "E-ticaret sitemiz için aldığımız en iyi karar Doğukan ile çalışmak oldu. Tasarım harika, hız mükemmel ve müşteri deneyimi çok gelişti. Kesinlikle tavsiye ediyorum!"
                },
                {
                    name: "Can Özkan",
                    position: "CEO, FinanceHub",
                    image: "/images/testimonials/customer_turkish_male_2.png",
                    rating: 5,
                    text: "Kurumsal web sitemizi yeniledik ve sonuç beklentilerimizin çok üzerinde çıktı. Doğukan'ın detaylara verdiği önem ve yaratıcı çözümleri işimizi bir üst seviyeye taşıdı."
                },
                {
                    name: "Zeynep Kaya",
                    position: "Kurucu, BeautyBox",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "Landing page'imiz artık gerçekten dönüştürüyor! Doğukan'ın UX/UI uzmanlığı sayesinde kullanıcılarımız siteyi çok daha kolay kullanıyor ve satışlarımız katlandı."
                },
                {
                    name: "Burak Arslan",
                    position: "Ürün Müdürü, SaaSify",
                    image: "/images/testimonials/customer_turkish_male_3.png",
                    rating: 5,
                    text: "SaaS platformumuz için harika bir iş çıkardı. Modern tasarım, hızlı performans ve kullanıcı dostu arayüz tam istediğimiz gibiydi. Çok memnunuz!"
                }
            ]
        }
    },
    en: {
        seo: {
            title: "Doğukan Dizayn | Professional Web Design & Development Agency",
            description: "Conversion-focused websites, UI/UX design, and premium digital solutions. Let's elevate your brand in the digital world.",
            keywords: "web design, web development, ui/ux design, digital agency, e-commerce solutions, seo"
        },
        banner: "Our services are provided globally.",
        nav: {
            problems: "Analysis",
            plans: "Plans",
            faq: "FAQ",
            services: "Services",
            contact: "Contact",
            talkToUs: "Talk to us",
            portfolio: "Projects",
            founder: "About Me"
        },
        mobileMenu: {
            followUs: "Follow Us",
            languageSelector: "Language Selection"
        },
        leadPopup: {
            title: "Let's Grow Your Business Together",
            subtitle: "Tell us about your project, and we'll get back to you with a custom strategy.",
            name: "Name & Surname",
            phone: "Phone Number",
            company: "Company Name",
            optional: "(Optional)",
            service: "Service Interested In",
            placeholderName: "John Doe",
            placeholderPhone: "+1 (555) 000-0000",
            placeholderCompany: "Your Company Ltd.",
            cta: "Send Message",
            emailSubject: "New Project Inquiry: ",
            emailBody: "Name: ",
            emailPhone: "Phone: ",
            emailCompany: "Company: ",
            emailService: "Service Interested In: ",
            services: {
                web: "Web Development",
                design: "UI/UX Design",
                ecommerce: "E-commerce Solutions",
                brand: "Brand Strategy",
                seo: "SEO & Growth"
            }
        },
        search: {
            placeholder: "Search projects or services...",
            noResults: "No results found.",
            projects: "Projects",
            services: "Services"
        },
        whatsappMessage: "Dear Mr. Doğukan,\n\nI am contacting you via the Doğukan Dizayn website. We would like to have a professional preliminary meeting regarding a digital partnership and your professional services for an ongoing project.\n\nWe would be pleased to get in touch with you to share the details of our project at your earliest convenience.\n\nBest regards.",
        emailTemplate: {
            subject: "New Project Collaboration Request | Doğukan Dizayn",
            body: "Dear Mr. Doğukan,\n\nI am reaching out to you through your website to inquire about your professional web design and development processes.\n\nWe believe that you can add value to our current [Project Name/Sector] project with your vision and technical expertise.\n\nWe request a detailed meeting about your collaboration models and working principles.\n\nContact Information:\nName-Surname: \nPhone: \nCompany (If any): \n\nLooking forward to your valuable feedback.\n\nSincerely."
        },
        whatsappButton: {
            popup: "Let's start your digital project 🔥"
        },
        marquee: {
            strategy: "Digital Strategy",
            design: "UI/UX Design",
            web: "Web Development",
            branding: "Branding",
            mobile: "Mobile Apps",
            seo: "SEO Optimization",
            content: "Content Creation",
            growth: "Growth Hacking"
        },
        technologies: "Technologies & Expertise",
        hero: {
            agencyTitle: "Web Design & Development Agency",
            deliveryTime: "Average project delivery time: 14–21 days",
            badge: "Certified Digital Partner",
            trustedBy: "Trusted by",
            founders: "25+ Founders & Leaders",
            headline: "We Build Digital Experiences For Your Brand",
            subheadline: "Transforming your business through strategic design and premium development.",
            cta: "Start Project",
            secondaryCta: "View Our Work",
            carousel: {
                item1: "UX Focused Design",
                item2: "Conversion Driven Approach",
                item3: "Performance & Speed Optimization",
                item4: "Modern Web Technologies",
                item5: "Secure & Scalable Architecture",
                item6: "Global Service Standard",
                item7: "Long Term Partnership"
            }
        },
        services: [
            {
                title: 'UI/UX Design',
                description: 'User-centric interfaces that blend aesthetics with functionality for maximum engagement.'
            },
            {
                title: 'Web Development',
                description: 'High-performance websites built with React and Tailwind CSS for speed and scalability.'
            },
            {
                title: 'Brand Strategy',
                description: 'Data-driven strategies to position your brand as a market leader in your industry.'
            },
            {
                title: 'Product Design',
                description: 'End-to-end product design from prototyping to final high-fidelity implementation.'
            }
        ],
        features: {
            title: "Choose Your Growth Plan",
            subtitle: "Boost Conversions & Scale Your Startup",
            desc: "Pick the package that fits your goals. Each plan is designed to launch your high-converting site efficiently.",
            plan1: {
                title: "Design & Development",
                desc: "A complete website overhaul with design excellence. Perfect for startups needing a strong foundation.",
                items: [
                    "Captivating React/Tailwind Website",
                    "Fully Responsive Mobile Design",
                    "SEO Foundation Setup",
                    "High-Speed Performance Optimization",
                    "Content Management System Integration",
                    "30 Days Post-Launch Support"
                ],
                promise: "Our Promise: Within 30 days, we ensure a pixel-perfect, bug-free launch or we continue working at no additional cost.",
                cta: "Get Quote"
            },
            plan2: {
                title: "Growth & Scale",
                desc: "For established businesses ready to dominate. Advanced optimization and continuous growth.",
                items: [
                    "Everything in Design & Development",
                    "Advanced A/B Testing & Analysis",
                    "Conversion Rate Optimization (CRO)",
                    "Custom Analytics Dashboard",
                    "Monthly Performance Reports",
                    "Priority 24/7 Support"
                ],
                promise: "Our Promise: We work until your conversion metrics improve. We align our success with yours.",
                cta: "Get Quote"
            },
            modal: {
                title: "Ready to Start Converting?",
                subtitle: "Contact us now for a custom quote tailored to your project.",
                email: "Send via Email",
                emailCopy: "Copy Mail Address",
                emailCopied: "Copied!",
                whatsapp: "Start with Pre-filled Message"
            }
        },
        stats: [
            { value: "25+", label: "Founders & Owners Served" },
            { value: "50+", label: "Websites Completed" },
            { value: "200%+", label: "Avg. Conversion Increase" },
            { value: "$5M+", label: "Clients Revenue Influenced" }
        ],
        faq: {
            title: "Frequently Asked Questions",
            subtitle: "Everything you need to know about our complete website offerings.",
            items: [
                {
                    question: "How much time will I need to invest?",
                    answer: "Very little. We handle the heavy lifting. We'll need about 1 hour for the initial strategy call and fast feedback on design drafts. We respect your time."
                },
                {
                    question: "How long until I see results?",
                    answer: "We typically launch within 14 days. Once live, performance improvements (speed, user experience) are instant. SEO and conversion growth typically follow within the first 30-60 days."
                },
                {
                    question: "Do you offer payment plans?",
                    answer: "Yes, we offer flexible payment splits to manage cash flow. Typically 50% upfront and 50% upon launch, but we can discuss custom arrangements for larger projects."
                },
                {
                    question: "What if I need ongoing support?",
                    answer: "We offer comprehensive post-launch support packages including content updates, security monitoring, and continuous conversion optimization to ensure your site keeps growing."
                }
            ]
        },
        contactModal: {
            title: "Let's Bring Your Project to Life",
            whatsapp: "Quick Start on WhatsApp",
            email: "Send an Email",
            emailCopy: "Copy Mail Address",
            emailCopied: "Copied!",
            or: "OR",
            cancel: "Cancel"
        },
        ctaSection: {
            title: "Ready To",
            titleHighlight: "Increase",
            titleEnd: "Conversions This Month?",
            subtitle: "Most brands convert at 1-2%. Let's see what yours can do.",
            cta: "Book My Free Website Audit",
            whatsappMessage: "Hello Mr. Doğukan, I am contacting you for my free website audit request."
        },
        problemSolution: {
            titlePart1: "You Have Traffic But",
            titlePart2: "Your Website Isn't Converting It.",
            subtitle: "You're getting solid traffic. Your products are good. But your conversion rate stagnates at 1-2%. You've optimized ad targeting, tested headlines, but something is missing.",
            closing: "The problem isn't your traffic. The problem is your website isn't optimized to convert it.",
            step1Title: "Generic Identity",
            step1Desc: "Looking identical to competitors leaves no reason for potential customers to choose you.",
            step2Title: "High Friction",
            step2Desc: "Complex checkout steps and slow loading pages cause you to lose customers every second.",
            step3Title: "Weak Trust Signals",
            step3Desc: "An interface that doesn't look modern and professional creates doubt and blocks sales.",
            cta: "Get Free Conversion Audit"
        },
        portfolio: {
            title: "Selected Works",
            subtitle: "Examples of our pursuit of digital excellence.",
            casesLabel: "SELECTED CASES",
            viewCase: "View Case",
            cta: "Start a Project Like This",
            promiseTitle: "Launch a Website That Powers Your Commerce Company's Growth in 30 Days",
            promiseDesc: "We don't just build beautiful websites. We audit your entire funnel, identify the 3-5 biggest friction points and systematically test and improve them.",
            overview: "Overview",
            problem: "Problem",
            solution: "Solution",
            implementation: "Implementation",
            items: [
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "Security / Industrial",
                    image: "/images/portfolio/orano.jpg",
                    overview: "Digital interface for nuclear industry security systems.",
                    problem: "Critical safety protocols were buried in static manuals.",
                    solution: "Interactive 3D training and validation platform.",
                    implementation: ["3D Simulation", "Secure Access", "Technical UI"],
                    outcome: "Enhanced safety training efficiency by 40%."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "E-Commerce / Luxury",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "Premium online bookstore for visual addicts.",
                    problem: "Online bookstores lacked the tactile, browsing feel of a shop.",
                    solution: "Visually rich, editorial-style e-commerce experience.",
                    implementation: ["High-res Imagery", "Editorial Layouts", "Smooth Transitions"],
                    outcome: "Best-in-class conversion rates for high-ticket books."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "Automotive / Tech",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "High-performance digital partnership showcase for Formula 1.",
                    problem: "Complex telemetry data was hard to visualize for fans.",
                    solution: "Immersive, data-driven storytelling experience.",
                    implementation: ["Real-time Data", "WebGL 3D", "Interactive Dashboard"],
                    outcome: "Increased fan engagement and partner visibility."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "Research / Interactive",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "Vibrant platform connecting brands with human insights.",
                    problem: "Market research felt sterile and corporate.",
                    solution: "Playful, human-centric design with colorful illustrations.",
                    implementation: ["Custom Illustrations", "Dynamic Colors", "Friendly UX"],
                    outcome: "3x increase in participant sign-ups."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "Immersive 3D web experience for the crypto world.",
                    problem: "Lack of an impressive and modern identity for the on-chain community.",
                    solution: "A minimalist and futuristic 3D world was created.",
                    implementation: ["WebGL 3D Render", "Interactive Scroll", "Atmospheric Sound Design"],
                    outcome: "A unique digital space that users enjoy exploring."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "Interactive / Game",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "Colorful and fun interactive web comic.",
                    problem: "Boredom of traditional web content and low interaction.",
                    solution: "A gamified reading experience was offered.",
                    implementation: ["Canvas Animations", "Character Interactions", "Colorful UI"],
                    outcome: "High engagement time and viral sharing potential."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "Design / Cards",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "Showcase site for design-focused playing cards.",
                    problem: "Difficulty reflecting product details and art digitally.",
                    solution: "Grid structure highlighting cards and detail zoom features.",
                    implementation: ["High Resolution Gallery", "Smooth Transitions", "Collection Filtering"],
                    outcome: "A premium presentation highlighting the artistic value of the products."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "E-Commerce",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "Conversion-focused e-commerce website redesign.",
                    problem: "Products were strong but the site structure was messy. The purchasing process was complex for mobile users.",
                    solution: "Product hierarchy was simplified. The purchasing flow was made shorter and clearer.",
                    implementation: ["Mobile-first design", "Clear CTA placement", "Speed and readability focused UI"],
                    outcome: "A clearer shopping experience. The brand gained a more professional and trustworthy structure."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "Corporate",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "Trust-focused web experience for a corporate finance platform.",
                    problem: "Complex content structure was damaging user trust. At first glance, the brand didn't look corporate enough.",
                    solution: "A simple and organized content hierarchy was created. Data storytelling was visually strengthened.",
                    implementation: ["Grid-based corporate layout", "Typography-focused design", "Clear service explanation"],
                    outcome: "More professional brand perception. A clearer structure for visitors."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "Hi, I'm Doğukan.",
            body: "No matter how ambitious your vision, I have the technical expertise and design prowess to bring it to life. From corporate websites to complex e-commerce systems, I deliver tailored, high-performance, and prestigious solutions. With a limitless approach, I take your project to the very top.",
            bullets: [
                "Flawless execution for projects of any scale",
                "Fusion of advanced technology and modern design",
                "Result-oriented, measurable growth strategies"
            ],
            cta: "Let's Discuss Your Vision"
        },
        serviceCategories: {
            title: "Browse Our Service Categories",
            cta: "Get Custom Quote",
            whatsappInterest: "Hi, I'm interested in: ",
            items: {
                software: {
                    label: "Software Development",
                    list: [
                        { name: "Web Application Development", desc: "We develop scalable, fast, and user-friendly web applications using modern technologies like React and Node.js. We optimize your business's digital processes." },
                        { name: "Mobile App (iOS/Android)", desc: "We design and develop high-performance native and hybrid (React Native/Flutter) applications for both iOS and Android platforms." },
                        { name: "SaaS Solutions", desc: "We build secure, multi-tenant, and scalable cloud architectures for Software as a Service (SaaS) models." },
                        { name: "E-Commerce Infrastructure", desc: "We create high-traffic, conversion-oriented e-commerce systems using Shopify, Webflow, or custom coding." },
                        { name: "Enterprise CRM/ERP Software", desc: "We maximize your efficiency by developing custom customer management and resource planning software for your company." },
                        { name: "API Integrations", desc: "We develop secure and fast API layers to ensure different software systems work together seamlessly." },
                        { name: "Cybersecurity Analysis", desc: "We test the security of your web and mobile applications against cyber attacks and provide improvement solutions." },
                        { name: "AI Integration", desc: "We integrate ChatGPT, image processing, or custom data models to add intelligence to your business processes." },
                        { name: "DevOps & Automation", desc: "We set up CI/CD pipelines to speed up your software processes and automate server management." }
                    ]
                },
                design: {
                    label: "Web Design",
                    list: [
                        { name: "UI/UX Design", desc: "We create aesthetic and functional interface designs that prioritize user experience. We prepare professional prototypes with Figma." },
                        { name: "Landing Page Design", desc: "We design impressive and fast landing pages that provide high conversion for your advertising campaigns." },
                        { name: "Corporate Web Design", desc: "We design modern and trustworthy corporate websites that reflect the prestige of your brand." },
                        { name: "Responsive Design", desc: "We build flexible web structures that look perfect on all devices (mobile, tablet, desktop)." },
                        { name: "Design Systems", desc: "We set up modular design libraries that create a sustainable visual language for your brand." },
                        { name: "Logo & Brand Identity", desc: "We design logo and brand identity elements that will form your signature in the digital world." }
                    ]
                },
                marketing: {
                    label: "Marketing",
                    list: [
                        { name: "Digital Marketing Strategy", desc: "We draw a data-driven holistic digital growth roadmap for you to reach your target audience." },
                        { name: "Google Ads (SEM)", desc: "We ensure you reach your potential customers in the fastest and most effective way with search engine advertisements." },
                        { name: "Content Marketing", desc: "We produce value-creating, informative, and persuasive blog posts, articles, and content for your brand." },
                        { name: "Email Marketing", desc: "We design high-return email scenarios that strengthen the bond with your existing and potential customers." },
                        { name: "Conversion Rate Optimization (CRO)", desc: "We analyze data and make improvements to ensure users visiting your website convert into more sales or actions." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "Technical SEO Audit", desc: "We find and fix technical errors for your site to be better crawled by search engines." },
                        { name: "On-Page SEO", desc: "We optimize your content and page structures according to target keywords to raise your rankings." },
                        { name: "Local SEO", desc: "We ensure that customers in your area can easily find you on Google Maps and in local searches." },
                        { name: "Page Speed Optimization", desc: "We reduce your site's loading times to milliseconds to increase user experience and SEO scores." },
                        { name: "Competitor SEO Analysis", desc: "We analyze the digital strategies of your competitors to identify opportunity areas for you to get ahead." }
                    ]
                },
                social: {
                    label: "Social Media",
                    list: [
                        { name: "Social Media Management", desc: "We professionally manage your presence on Instagram, LinkedIn, and other platforms, and increase your engagement." },
                        { name: "Account Setup & Optimization", desc: "We increase the credibility of your brand by giving your social media profiles a professional look." },
                        { name: "Content Planning & Calendar", desc: "We create regular and strategic content calendars to keep your brand active at all times." },
                        { name: "Social Media Advertising", desc: "We provide the highest reach to your target audience with the right budget using Meta and LinkedIn ads." },
                        { name: "Analysis & Reporting", desc: "We regularly analyze your social media performance and present our development with transparent reports." }
                    ]
                }
            }
        },
        footer: {
            benefits: "Benefits",
            results: "Results",
            caseStudies: "Case Studies",
            blog: "Blog",
            contact: "Contact Us",
            rights: "All Rights Reserved",
            tagline: "Best Designs on DesignRush",
            company: "Company",
            about: "About",
            portfolio: "Portfolio",
            servicesTitle: "Services",
            quickLinks: "Quick Links",
            plans: "Plans",
            faq: "FAQ",
            getInTouch: "Get In Touch",
            email: "Email",
            phone: "Phone",
            address: "Address",
            addressValue: "Turkey",
            followUs: "Follow Us",
            newsletter: "Newsletter",
            newsletterDesc: "Subscribe for latest projects and digital tips.",
            subscribe: "Subscribe",
            emailPlaceholder: "Your email address"
        },
        testimonials: {
            title: "What Our Clients Say",
            subtitle: "Real feedback from our valued customers",
            items: [
                {
                    name: "James Anderson",
                    position: "Founder, TechVenture",
                    image: "/images/testimonials/customer_english_male.png",
                    rating: 5,
                    text: "Working with Doğukan was an exceptional experience. Our website was completed in just 3 weeks and our conversion rates increased by 180%. His professional approach and technical expertise are outstanding."
                },
                {
                    name: "Sarah Mitchell",
                    position: "Marketing Director, StyleHub",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "The best decision we made for our e-commerce site was working with Doğukan. The design is beautiful, speed is excellent, and customer experience has improved dramatically. Highly recommended!"
                },
                {
                    name: "Michael Roberts",
                    position: "CEO, FinanceCore",
                    image: "/images/testimonials/customer_turkish_male_2.png",
                    rating: 5,
                    text: "We redesigned our corporate website and the results exceeded our expectations. Doğukan's attention to detail and creative solutions took our business to the next level."
                },
                {
                    name: "Emily Parker",
                    position: "Founder, WellnessPlus",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "Our landing page now truly converts! Thanks to Doğukan's UX/UI expertise, our users find the site much easier to navigate and our sales have multiplied."
                },
                {
                    name: "David Thompson",
                    position: "Product Manager, CloudScale",
                    image: "/images/testimonials/customer_turkish_male_3.png",
                    rating: 5,
                    text: "He did an amazing job for our SaaS platform. Modern design, fast performance, and user-friendly interface were exactly what we wanted. Very satisfied!"
                }
            ]
        }
    },
    // Placeholders for other languages to be filled next
    ar: {
        seo: {
            title: "دوغوكـان ديـزاين | وكالـة تصميـم وتطويـر ويب احترافيـة",
            description: "مواقع ويب تركز على التحويل، تصميم UI/UX وحلول رقمية متميزة. لنرفع علامتك التجارية في العالم الرقمي.",
            keywords: "تصميم ويب، تطوير ويب، تصميم UI/UX، وكالة رقمية، حلول التجارة الإلكترونية، SEO"
        },
        banner: "يتم تقديم الخدمات داخل تركيا فقط.",
        nav: {
            problems: "التحليل",
            plans: "الخطط",
            faq: "الأسئلة الشائعة",
            services: "الخدمات",
            contact: "اتصل بنا",
            talkToUs: "تحدث معنا",
            portfolio: "المشاريع",
            founder: "عني"
        },
        mobileMenu: {
            followUs: "تابعنا",
            languageSelector: "اختيار اللغة"
        },
        leadPopup: {
            title: "لننمِّ عملك معاً",
            subtitle: "أخبرنا عن مشروعك، وسنعود إليك باستراتيجية مخصصة.",
            name: "الاسم واللقب",
            phone: "رقم الهاتف",
            company: "اسم الشركة",
            optional: "(اختياري)",
            service: "الخدمة المهتم بها",
            placeholderName: "الاسم",
            placeholderPhone: "+966 50 123 4567",
            placeholderCompany: "اسم الشركة",
            cta: "إرسال الرسالة",
            emailSubject: "طلب مشروع جديد: ",
            emailBody: "الاسم: ",
            emailPhone: "الهاتف: ",
            emailCompany: "الشركة: ",
            emailService: "الخدمة المهتم بها: ",
            services: {
                web: "تطوير الويب",
                design: "تصميم UI/UX",
                ecommerce: "حلول التجارة الإلكترونية",
                brand: "استراتيجية العلامة التجارية",
                seo: "SEO والنمو"
            }
        },
        marquee: {
            strategy: "الاستراتيجية الرقمية",
            design: "تصميم واجهة المستخدم وتجربة المستخدم",
            web: "تطوير الويب",
            branding: "الهوية البصرية",
            mobile: "تطبيقات الجوال",
            seo: "تحسين محركات البحث",
            content: "صناعة المحتوى",
            growth: "اختراق النمو"
        },
        search: {
            placeholder: "ابحث عن المشاريع أو الخدمات...",
            noResults: "لا توجد نتائج.",
            projects: "المشاريع",
            services: "الخدمات"
        },
        whatsappMessage: "مرحباً، أود مناقشة مشروعي.",
        whatsappButton: {
            popup: "لنبدأ مشروعك الرقمي 🔥"
        },
        technologies: "التكنولوجيا والخبرات",
        hero: {
            agencyTitle: "وكالة تصميم وتطوير الويب",
            badge: "شريك رقمي معتمد",
            trustedBy: "موثوق به من قبل",
            founders: "25+ مؤسس وقائد",
            headline: "نحن نبني تجارب رقمية لعلامتك التجارية",
            subheadline: "تحويل عملك من خلال التصميم الاستراتيجي والتطوير المتميز.",
            cta: "ابدأ المشروع",
            secondaryCta: "شاهد أعمالنا",
            carousel: {
                item1: "تصميم يركز على تجربة المستخدم",
                item2: "نهج مدفوع بالتحويل",
                item3: "الأداء وتحسين السرعة",
                item4: "تقنيات الويب الحديثة",
                item5: "بنية آمنة وقابلة للتطوير",
                item6: "معيار الخدمة العالمية",
                item7: "شراكة طويلة الأمد"
            }
        },
        services: [
            {
                title: 'تصميم UI/UX',
                description: 'واجهات تركز على المستخدم وتمزج بين الجماليات والوظائف لتحقيق أقصى قدر من التفاعل.'
            },
            {
                title: 'تطوير الويب',
                description: 'مواقع ويب عالية الأداء تم إنشاؤها باستخدام React و Tailwind CSS للسرعة وقابلية التوسع.'
            },
            {
                title: 'استراتيجية العلامة التجارية',
                description: 'استراتيجيات تعتمد على البيانات لوضع علامتك التجارية كشركة رائدة في مجال عملك.'
            },
            {
                title: 'تصميم المنتج',
                description: 'تصميم المنتج من البداية إلى النهاية من النماذج الأولية إلى التنفيذ النهائي عالي الدقة.'
            }
        ],
        features: {
            title: "اختر خطة النمو الخاصة بك",
            subtitle: "زيادة التحويلات وتوسيع نطاق شركتك الناشئة",
            desc: "اختر الحزمة التي تناسب أهدافك. تم تصميم كل خطة لإطلاق موقعك عالي التحويل بكفاءة.",
            plan1: {
                title: "التصميم والتطوير",
                desc: "تجديد كامل للموقع بتميز التصميم. مثالي للشركات الناشئة التي تحتاج إلى أساس قوي.",
                items: [
                    "موقع React/Tailwind جذاب",
                    "تصميم متجاوب تمامًا للهاتف المحمول",
                    "إعداد أساسيات الـ SEO",
                    "تحسين الأداء للسرعة العالية",
                    "تكامل نظام إدارة المحتوى",
                    "دعم لمدة 30 يومًا بعد الإطلاق"
                ],
                promise: "وعدنا: في غضون 30 يومًا، نضمن إطلاقًا خاليًا من الأخطاء ومثاليًا، أو نواصل العمل دون تكلفة إضافية.",
                cta: "احصل على عرض"
            },
            plan2: {
                title: "النمو والتوسع",
                desc: "للشركات القائمة المستعدة للهيمنة. تحسين متقدم ونمو مستمر.",
                items: [
                    "كل شيء في التصميم والتطوير",
                    "اختبار A/B متقدم وتحليل",
                    "تحسين معدل التحويل (CRO)",
                    "لوحة تحكم تحليلات مخصصة",
                    "تقارير أداء شهرية",
                    "دعم ذو أولوية 24/7"
                ],
                promise: "وعدنا: نعمل حتى تتحسن مقاييس التحويل الخاصة بك. نربط نجاحنا بنجاحك.",
                cta: "احصل على عرض"
            },
            modal: {
                title: "هل أنت مستعد لبدء التحويل؟",
                subtitle: "تواصل معنا الآن للحصول على عرض مخصص لمشروعك.",
                email: "أرسل عبر البريد الإلكتروني",
                whatsapp: "ابدأ برسالة جاهزة"
            }
        },
        stats: [
            { value: "25+", label: "مؤسس ومالك تم خدمتهم" },
            { value: "50+", label: "موقع ويب مكتمل" },
            { value: "200%+", label: "متوسط زيادة التحويل" },
            { value: "$5M+", label: "تأثير إيرادات العملاء" }
        ],
        faq: {
            title: "الأسئلة الشائعة",
            subtitle: "كل ما تحتاج لمعرفته حول عروضنا الشاملة للمواقع الإلكترونية.",
            items: [
                {
                    question: "كم من الوقت سأحتاج للاستثمار؟",
                    answer: "قليل جداً. نحن نتولى العمل الشاق. سنحتاج إلى حوالي ساعة واحدة لمكالمة الاستراتيجية الأولية وملاحظات سريعة على مسودات التصميم. نحن نحترم وقتك."
                },
                {
                    question: "متى سأرى النتائج؟",
                    answer: "عادة ما نطلق الموقع في غضون 14 يومًا. بمجرد البث المباشر، تكون تحسينات الأداء (السرعة، تجربة المستخدم) فورية. عادة ما يتبع نمو الـ SEO والتحويل في غضون أول 30-60 يومًا."
                },
                {
                    question: "هل تقدمون خطط دفع؟",
                    answer: "نعم، نقدم تقسيمات دفع مرنة لإدارة التدفق النقدي. عادةً 50٪ مقدمًا و 50٪ عند الإطلاق، ولكن يمكننا مناقشة ترتيبات مخصصة للمشاريع الكبيرة."
                },
                {
                    question: "ماذا لو احتجت إلى دعم مستمر؟",
                    answer: "نقدم حزم دعم شاملة بعد الإطلاق تشمل تحديثات المحتوى، ومراقبة الأمان، وتحسين التحويل المستمر لضمان استمرار نمو موقعك."
                }
            ]
        },
        contactModal: {
            title: "لنبدأ مشروعك الآن",
            whatsapp: "بدء سريع على الواتساب",
            email: "إرسال بريد إلكتروني",
            or: "أو",
            cancel: "إلغاء"
        },
        ctaSection: {
            title: "هل أنت مستعد",
            titleHighlight: "لزيادة",
            titleEnd: "التحويلات هذا الشهر؟",
            subtitle: "معظم العلامات التجارية تحول بنسبة 1-2٪. لنرى ما يمكن لعلامتك فعله.",
            cta: "احجز تدقيق مجاني لموقعي",
            whatsappMessage: "مرحباً سيد دوغان، أنا أتواصل معك بخصوص طلبي لتدقيق الموقع المجاني."
        },
        problemSolution: {
            titlePart1: "لديك زيارات ولكن",
            titlePart2: "موقعك لا يحولها.",
            subtitle: "تحصل على زيارات جيدة. منتجاتك رائعة. لكن معدل التحويل يركد عند 1-2٪. لقد قمت بتحسين استهداف الإعلانات واختبار العناوين، لكن شيئًا ما لا يزال مفقودًا.",
            closing: "المشكلة ليست في الزيارات. المشكلة أن موقعك غير محسن لتحويلها.",
            step1Title: "هوية عامة",
            step1Desc: "الظهور بشكل مطابق للمنافسين لا يترك سبباً للعملاء المحتملين لاختيارك.",
            step2Title: "احتكاك عالي",
            step2Desc: "خطوات الدفع المعقدة والصفحات بطيئة التحميل تسبب خسارة العملاء في كل ثانية.",
            step3Title: "إشارات ثقة ضعيفة",
            step3Desc: "الواجهة التي لا تبدو حديثة واحترافية تثير الشك وتمنع المبيعات.",
            cta: "احصل على تدقيق تحويل مجاني"
        },
        portfolio: {
            title: "أعمال مختارة",
            subtitle: "أمثلة على سعينا للتميز الرقمي.",
            casesLabel: "اعمال مختارة",
            viewCase: "عرض الحالة",
            cta: "ابدأ مشروعاً مشابهاً",
            promiseTitle: "أطلق موقعاً إلكترونياً يعزز نمو شركتك التجارية في 30 يوماً",
            promiseDesc: "نحن لا نبني مواقع جميلة فحسب. نقوم بتدقيق قمع المبيعات بالكامل، وتحديد أكبر 3-5 نقاط احتكاك، واختبارها وتحسينها بشكل منهجي.",
            overview: "نظرة عامة",
            problem: "المشكلة",
            solution: "الحل",
            implementation: "التنفيذ",
            items: [
                {
                    id: 'new4',
                    title: "TechFlow",
                    category: "SaaS / أتمتة",
                    image: "/images/portfolio/terminal.jpg",
                    overview: "منصة إدارة من الجيل التالي لأتمتة سير العمل.",
                    problem: "العمليات اليدوية والأدوات المتناثرة قللت من الكفاءة.",
                    solution: "نظام يوحد جميع العمليات التجارية في لوحة تحكم ذكية واحدة.",
                    implementation: ["تكامل الذكاء الاصطناعي", "سير عمل بالسحب والإفلات", "تحليلات في الوقت الفعلي"],
                    outcome: "زيادة بنسبة 65٪ في الكفاءة التشغيلية."
                },
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "الأمن / الصناعة",
                    image: "/images/portfolio/orano.jpg",
                    overview: "واجهة رقمية لأنظمة الأمن في الصناعة النووية.",
                    problem: "كانت بروتوكولات السلامة الهامة مدفونة في كتيبات ثابتة.",
                    solution: "منصة تدريب وتحقق تفاعلية ثلاثية الأبعاد.",
                    implementation: ["محاكاة ثلاثية الأبعاد", "دخول آمن", "واجهة مستخدم تقنية"],
                    outcome: "تحسين كفاءة التدريب على السلامة بنسبة 40٪."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "تجارة إلكترونية / فاخرة",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "متجر كتب إلكتروني متميز لعشاق البصريات.",
                    problem: "تفتقر متاجر الكتب عبر الإنترنت إلى شعور التصفح الملموس.",
                    solution: "تجربة تجارة إلكترونية غنية بصرياً بأسلوب تحريري.",
                    implementation: ["صور عالية الدقة", "تخطيطات تحريرية", "انتقالات سلسة"],
                    outcome: "أفضل معدلات تحويل للكتب باهظة الثمن."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "السيارات / التكنولوجيا",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "واجهة عرض رقمية عالية الأداء لـ Formula 1.",
                    problem: "كان من الصعب تصور بيانات القياس عن بعد المعقدة للجماهير.",
                    solution: "تجربة قصصية غامرة تعتمد على البيانات.",
                    implementation: ["بيانات في الوقت الفعلي", "WebGL 3D", "لوحة تحكم تفاعلية"],
                    outcome: "زيادة تفاعل المشجعين ورؤية الشريك."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "أبحاث / تفاعلي",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "منصة حيوية تربط العلامات التجارية بالرؤى البشرية.",
                    problem: "كانت أبحاث السوق تبدو عقيمة ورسمية.",
                    solution: "تصميم مرح يركز على الإنسان مع رسوم توضيحية ملونة.",
                    implementation: ["رسوم توضيحية مخصصة", "ألوان ديناميكية", "تجربة مستخدم ودية"],
                    outcome: "زيادة 3 أضعاف في تسجيلات المشاركين."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "تجربة ويب ثلاثية الأبعاد غامرة لعالم العملات المشفرة.",
                    problem: "الافتقار إلى هوية مثيرة للإعجاب وحديثة لمجتمع 'on-chain'.",
                    solution: "تم إنشاء عالم ثلاثي الأبعاد بسيط ومستقبلي.",
                    implementation: ["WebGL 3D Render", "تمرير تفاعلي", "تصميم صوتي جوي"],
                    outcome: "مساحة رقمية فريدة يستمتع المستخدمون باستكشافها."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "تفاعلي / ألعاب",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "قصة مصورة تفاعلية ملونة وممتعة على الويب.",
                    problem: "ملل المحتوى التقليدي للويب وانخفاض التفاعل.",
                    solution: "تم تقديم تجربة قراءة تشبه الألعاب.",
                    implementation: ["رسوم متحركة Canvas", "تفاعلات الشخصيات", "واجهة مستخدم ملونة"],
                    outcome: "وقت تفاعل عالي وإمكانية مشاركة فيروسية."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "تصميم / بطاقات",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "موقع عرض لبطاقات اللعب التي تركز على التصميم.",
                    problem: "صعوبة عكس تفاصيل المنتج والفن رقمياً.",
                    solution: "هيكل شبكي يسلط الضوء على البطاقات وميزات تكبير التفاصيل.",
                    implementation: ["معرض عالي الدقة", "انتقالات سلسة", "تصفية المجموعة"],
                    outcome: "عرض متميز يسلط الضوء على القيمة الفنية للمنتجات."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "تجارة إلكترونية",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "إعادة تصميم موقع تجارة إلكترونية يركز على التحويل.",
                    problem: "كانت المنتجات قوية ولكن هيكل الموقع كان فوضوياً. عملية الشراء كانت معقدة لمستخدمي الهاتف المحمول.",
                    solution: "تم تبسيط تسلسل المنتجات. أصبح تدفق الشراء أقصر وأوضح.",
                    implementation: ["تصميم الهاتف أولاً", "وضع CTA واضح", "واجهة مستخدم تركز على السرعة والقراءة"],
                    outcome: "تجربة تسوق أكثر وضوحاً. اكتسبت العلامة التجارية هيكلاً أكثر احترافية وموثوقية."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "شركات",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "تجربة ويب تركز على الثقة لمنصة تمويل مؤسسية.",
                    problem: "هيكل المحتوى المعقد كان يضر بثقة المستخدم. في النظرة الأولى، لم تكن العلامة التجارية تبدو مؤسسية بما فيه الكفاية.",
                    solution: "تم إنشاء تسلسل هرمي بسيط ومنظم للمحتوى. تم تعزيز سرد البيانات بصرياً.",
                    implementation: ["تخطيط مؤسسي يعتمد على الشبكة", "تصميم يركز على التيبوغرافيا", "شرح خدمة واضح"],
                    outcome: "إدراك أكثر احترافية للعلامة التجارية. هيكل أكثر وضوحاً للزوار."
                },
                {
                    id: 3,
                    title: "Echo Valley",
                    category: "عقارات",
                    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop",
                    overview: "موقع ترويجي يركز على المرئيات لمشروع عقاري.",
                    problem: "المشروع كان عالي الجودة ولكن عرضه الرقمي كان غير كافٍ. لم يتم إنشاء رابط عاطفي مع الزائر.",
                    solution: "تم إنشاء سرد قصصي بصور واسعة ونصوص بسيطة.",
                    implementation: ["صور بالعرض الكامل", "تدفق محتوى بالتمرير", "استخدام الحد الأدنى من النصوص"],
                    outcome: "تم تعزيز التصور المتميز للمشروع. تم تحقيق انطباع أول أكثر إثارة للإعجاب."
                },
                {
                    id: 4,
                    title: "Oasis Spa",
                    category: "نمط حياة",
                    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop",
                    overview: "هوية رقمية هادئة ومتوازنة لعلامة تجارية للعافية.",
                    problem: "العلامة التجارية كانت مريحة ولكن الموقع لم يعكس ذلك.",
                    solution: "تم نقل شعور العلامة التجارية إلى الرقمية بلغة تصميم بسيطة.",
                    implementation: ["انتقالات لونية ناعمة", "واجهة مستخدم تركز على الفراغ والتوازن", "تفاعلات ناعمة"],
                    outcome: "تجربة مستخدم هادئة متوافقة مع العلامة التجارية. موقف رقمي أكثر جدارة بالثقة."
                },
                {
                    id: 5,
                    title: "TechFlow",
                    category: "SaaS",
                    image: "https://images.unsplash.com/photo-1467232031835-42091fb789cb?q=80&w=2000&auto=format&fit=crop",
                    overview: "صفحة هبوط واضحة وموجهة لمنتج SaaS.",
                    problem: "المنتج كان قوياً ولكن شرحه كان معقداً.",
                    solution: "تم إعادة بناء الميزات بطريقة تركز على الفائدة.",
                    implementation: ["تطابق الميزة ← الفائدة", "تدفق ترحيبي واضح", "هيكل يركز على الـ CTA"],
                    outcome: "أصبح المنتج أكثر قابلية للفهم. أصبح توجيه الزوار أكثر وضوحاً."
                },
                {
                    id: 6,
                    title: "Urban Bites",
                    category: "مأكولات ومشروبات",
                    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2000&auto=format&fit=crop",
                    overview: "تجربة ويب فاتحة للشهية وسريعة لعلامة تجارية للمطاعم.",
                    problem: "تجربة الهاتف المحمول كانت ضعيفة. الوصول إلى القائمة كان صعباً.",
                    solution: "تم تصميم هيكل يعتمد على الصور ويركز على الهاتف المحمول.",
                    implementation: ["استخدام صور كبيرة", "وصول سريع للقائمة", "التركيز على الموقع والاتصال"],
                    outcome: "عرض علامة تجارية أكثر فتحاً للشهية. تجربة أكثر راحة لمستخدمي الهاتف المحمول."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "مرحباً، أنا دوغوكان.",
            body: "أساعد العلامات التجارية على تقديم تجارب رقمية أوضح وأسرع وأكثر موثوقية. أجمع بين حرفية التصميم وأهداف الأداء والتحويل لإنشاء صفحات هبوط ومواقع تجارة إلكترونية ومواقع مؤسسية من البداية إلى النهاية.",
            bullets: [
                "تسلسل هرمي واضح، رسالة قوية، تحويل قابل للقياس",
                "بنية تحتية تركز على السرعة + واجهة مستخدم حديثة",
                "نظام قابل للتطوير وصيانة مستدامة"
            ],
            cta: "لنناقش رؤيتك"
        },
        serviceCategories: {
            title: "تصفح فئات خدماتنا",
            cta: "احصل على عرض مخصص",
            whatsappInterest: "مرحباً، أنا مهتم بـ: ",
            items: {
                software: {
                    label: "تطوير البرمجيات",
                    list: [
                        { name: "تطوير تطبيقات الويب", desc: "نطور تطبيقات ويب قابلة للتوسع وسريعة وسهلة الاستخدام باستخدام تقنيات حديثة مثل React و Node.js." },
                        { name: "تطبيقات الهاتف (iOS/Android)", desc: "نصمم ونطور تطبيقات عالية الأداء لكل من منصات iOS و Android." },
                        { name: "حلول SaaS", desc: "نبني بنى سحابية آمنة وقابلة للتوسع لنماذج البرمجيات كخدمة (SaaS)." },
                        { name: "البنية التحتية للتجارة الإلكترونية", desc: "ننشئ أنظمة تجارة إلكترونية موجهة نحو التحويل باستخدام Shopify أو Webflow أو البرمجة المخصصة." },
                        { name: "برمجيات CRM/ERP للمؤسسات", desc: "نزيد من كفاءتك من خلال تطوير برمجيات إدارة العملاء وتخطيط الموارد المخصصة لشركتك." },
                        { name: "تكامل API", desc: "نطور طبقات API آمنة وسريعة لضمان عمل الأنظمة البرمجية المختلفة معاً بسلاسة." },
                        { name: "تحليل الأمن السيبراني", desc: "نختبر أمان تطبيقات الويب والهاتف الخاصة بك ضد الهجمات السيبرانية ونقدم حلول التحسين." },
                        { name: "تكامل الذكاء الاصطناعي (AI)", desc: "ندمج ChatGPT أو معالجة الصور أو نماذج البيانات المخصصة لإضافة الذكاء إلى عمليات عملك." },
                        { name: "DevOps والأتمتة", desc: "ننشئ خطوط CI/CD لتسريع عمليات البرمجيات وأتمتة إدارة الخوادم." }
                    ]
                },
                design: {
                    label: "تصميم الويب",
                    list: [
                        { name: "تصميم UI/UX", desc: "نخلق تصاميم واجهات جمالية ووظيفية تعطي الأولوية لتجربة المستخدم." },
                        { name: "تصميم صفحات الهبوط", desc: "نصمم صفحات هبوط مثيرة وسريعة توفر تحويلاً عالياً لحملاتك الإعلانية." },
                        { name: "تصميم مواقع الشركات", desc: "نصمم مواقع ويب حديثة وجديرة بالثقة تعكس هيبة علامتك التجارية." },
                        { name: "التصميم المتجاوب", desc: "نبني هياكل ويب مرنة تبدو مثالية على جميع الأجهزة." },
                        { name: "أنظمة التصميم", desc: "ننشئ مكتبات تصميم معيارية تخلق لغة بصرية مستدامة لعلامتك التجارية." },
                        { name: "الشعار والهوية البصرية", desc: "نصمم عناصر الشعار والهوية البصرية التي ستشكل توقيعك في العالم الرقمي." }
                    ]
                },
                marketing: {
                    label: "التسويق",
                    list: [
                        { name: "استراتيجية التسويق الرقمي", desc: "نرسم خارطة طريق للنمو الرقمي الشامل القائم على البيانات لتصل إلى جمهورك المستهدف." },
                        { name: "إعلانات جوجل (SEM)", desc: "نضمن وصولك إلى عملائك المحتملين بأسرع وأكثر الطرق فعالية." },
                        { name: "تسويق المحتوى", desc: "ننتج مقالات ومحتوى يخلق قيمة لعلامتك التجارية." },
                        { name: "التسويق عبر البريد الإلكتروني", desc: "نصمم سيناريوهات بريد إلكتروني تعزز الارتباط مع عملائك الحاليين والمحتملين." },
                        { name: "تحسين معدل التحويل (CRO)", desc: "نحلل البيانات ونجري تحسينات لضمان تحول الزوار إلى مبيعات." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "تدقيق SEO التقني", desc: "نجد ونصلح الأخطاء التقنية حتى يتم زحف موقعك بشكل أفضل من قبل محركات البحث." },
                        { name: "SEO الداخلي (On-Page)", desc: "نحسن محتواك وهيكل صفحاتك وفقاً للكلمات المفتاحية المستهدفة." },
                        { name: "SEO المحلي", desc: "نضمن أن عملائك في منطقتك يمكنهم العثور عليك بسهولة على خرائط جوجل." },
                        { name: "تحسين سرعة الصفحة", desc: "نقلل أوقات تحميل موقعك إلى أجزاء من الثانية لزيادة تجربة المستخدم." },
                        { name: "تحليل المنافسين في SEO", desc: "نحلل الاستراتيجيات الرقمية لمنافسيك لتحديد فرص التفوق عليهم." }
                    ]
                },
                social: {
                    label: "وسائل التواصل الاجتماعي",
                    list: [
                        { name: "إدارة وسائل التواصل الاجتماعي", desc: "ندير تواجدك باحترافية على انستغرام ولينكد إن والمنصات الأخرى." },
                        { name: "إعداد الحسابات وتحسينها", desc: "نزيد من مصداقية علامتك التجارية من خلال منح ملفاتك الشخصية مظهراً احترافياً." },
                        { name: "تخطيط المحتوى وجدولته", desc: "ننشئ جداول محتوى استراتيجية ومنتظمة لتبقى علامتك التجارية نشطة دائماً." },
                        { name: "إعلانات التواصل الاجتماعي", desc: "نوفر أعلى وصول لجمهورك المستهدف من خلال إعلانات ميتا ولينكد إن." },
                        { name: "التحليل والتقارير", desc: "نحلل أداءك بانتظام ونقدم تقارير شفافة عن التطور." }
                    ]
                }
            }
        },
        footer: {
            benefits: "الفوائد",
            results: "النتائج",
            caseStudies: "دراسات الحالة",
            blog: "المدونة",
            contact: "اتصل بنا",
            rights: "جميع الحقوق محفوظة",
            tagline: "أفضل التصاميم على DesignRush",
            company: "الشركة",
            about: "من نحن",
            portfolio: "أعمالنا",
            servicesTitle: "خدماتنا",
            quickLinks: "روابط سريعة",
            plans: "الخطط",
            faq: "الأسئلة الشائعة",
            getInTouch: "تواصل معنا",
            email: "البريد الإلكتروني",
            phone: "الهاتف",
            address: "العنوان",
            addressValue: "تركيا",
            followUs: "تابعنا",
            newsletter: "النشرة البريدية",
            newsletterDesc: "اشترك للحصول على أحدث المشاريع والنصائح الرقمية.",
            subscribe: "اشترك",
            emailPlaceholder: "عنوان بريدك الإلكتروني"
        },
        testimonials: {
            title: "ماذا يقول عملاؤنا",
            subtitle: "آراء حقيقية من عملائنا الكرام",
            items: [
                {
                    name: "James Wilson",
                    position: "CEO, TechNova",
                    image: "/images/testimonials/customer_english_male.png",
                    rating: 5,
                    text: "العمل مع دوغوكان كان تجربة رائعة. تم الانتهاء من موقعنا في 3 أسابيع فقط وزادت معدلات التحويل بنسبة 180%."
                },
                {
                    name: "Sarah Jenkins",
                    position: "Marketing Director, Bloom",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "أفضل قرار اتخذناه لمتجرنا الإلكتروني. التصميم رائع والأداء سريع جداً."
                },
                {
                    name: "David Chen",
                    position: "Founder, Zenith",
                    image: "/images/testimonials/customer_english_male_2.png",
                    rating: 5,
                    text: "تجاوزت النتائج توقعاتنا. اهتمام دوغوكان بالتفاصيل نقل عملنا إلى مستوى آخر."
                },
                {
                    name: "Emily Parker",
                    position: "Co-Founder, Artisan",
                    image: "/images/testimonials/customer_english_female_2.png",
                    rating: 5,
                    text: "صفحة الهبوط الخاصة بنا تحقق تحويلات حقيقية الآن! بفضل خبرة دوغوكان في تجربة المستخدم."
                },
                {
                    name: "Michael Brown",
                    position: "Product Manager, Scalar",
                    image: "/images/testimonials/customer_english_male_3.png",
                    rating: 5,
                    text: "قام بعمل مذهل لمنصتنا. تصميم حديث وأداء سريع وواجهة سهلة الاستخدام."
                }
            ]
        }
    },
    de: {
        seo: {
            title: "Doğukan Dizayn | Professionelle Webdesign & Entwicklungsagentur",
            description: "Conversion-orientierte Websites, UI/UX-Design und erstklassige digitale Lösungen. Lassen Sie uns Ihre Marke digital aufwerten.",
            keywords: "webdesign, webentwicklung, ui/ux design, digitalagentur, e-commerce lösungen, seo"
        },
        banner: "Dienstleistungen werden nur innerhalb der Türkei angeboten.",
        nav: {
            problems: "Analyse",
            plans: "Pläne",
            faq: "FAQ",
            services: "Dienstleistungen",
            contact: "Kontakt",
            talkToUs: "Sprich mit uns",
            portfolio: "Projekte",
            founder: "Über mich"
        },
        mobileMenu: {
            followUs: "Folge uns",
            languageSelector: "Sprachauswahl"
        },
        leadPopup: {
            title: "Lassen Sie uns Ihr Geschäft gemeinsam ausbauen",
            subtitle: "Erzählen Sie uns von Ihrem Projekt, und wir melden uns mit einer maßgeschneiderten Strategie bei Ihnen.",
            name: "Vor- & Nachname",
            phone: "Telefonnummer",
            company: "Firmenname",
            optional: "(Optional)",
            service: "Interessierte Dienstleistung",
            placeholderName: "Max Mustermann",
            placeholderPhone: "+49 170 1234567",
            placeholderCompany: "Ihre Firma GmbH",
            cta: "Nachricht senden",
            emailSubject: "Neue Projektanfrage: ",
            emailBody: "Name: ",
            emailPhone: "Telefon: ",
            emailCompany: "Firma: ",
            emailService: "Interessierte Dienstleistung: ",
            services: {
                web: "Web-Entwicklung",
                design: "UI/UX Design",
                ecommerce: "E-Commerce-Lösungen",
                brand: "Markenstrategie",
                seo: "SEO & Wachstum"
            }
        },
        marquee: {
            strategy: "Digitale Strategie",
            design: "UI/UX Design",
            web: "Web-Entwicklung",
            branding: "Branding",
            mobile: "Mobile Apps",
            seo: "SEO-Optimierung",
            content: "Content-Erstellung",
            growth: "Growth Hacking"
        },
        search: {
            placeholder: "Projekte oder Dienstleistungen suchen...",
            noResults: "Keine Ergebnisse gefunden.",
            projects: "Projekte",
            services: "Dienstleistungen"
        },
        whatsappMessage: "Hallo, ich möchte mein Projekt besprechen.",
        whatsappButton: {
            popup: "Lass uns dein digitales Projekt starten 🔥"
        },
        technologies: "Technologien & Expertise",
        hero: {
            agencyTitle: "Webdesign & Entwicklungsagentur",
            badge: "Zertifizierter Digital Partner",
            trustedBy: "Vertraut von",
            founders: "25+ Gründern & Leitern",
            headline: "Wir bauen digitale Erlebnisse für Ihre Marke",
            subheadline: "Transformieren Sie Ihr Unternehmen durch strategisches Design und Premium-Entwicklung.",
            cta: "Projekt starten",
            secondaryCta: "Unsere Arbeiten ansehen",
            carousel: {
                item1: "UX-Fokussiertes Design",
                item2: "Conversion-Getriebener Ansatz",
                item3: "Leistung & Geschwindigkeitsoptimierung",
                item4: "Moderne Webtechnologien",
                item5: "Sichere & Skalierbare Architektur",
                item6: "Globaler Servicestandard",
                item7: "Langfristige Partnerschaft"
            }
        },
        services: [
            {
                title: 'UI/UX Design',
                description: 'Nutzerzentrierte Schnittstellen, die Ästhetik mit Funktionalität verbinden, für maximale Interaktion.'
            },
            {
                title: 'Web-Entwicklung',
                description: 'Hochleistungs-Websites, erstellt mit React und Tailwind CSS für Geschwindigkeit und Skalierbarkeit.'
            },
            {
                title: 'Markenstrategie',
                description: 'Datengetriebene Strategien, um Ihre Marke als Marktführer in Ihrer Branche zu positionieren.'
            },
            {
                title: 'Produktdesign',
                description: 'End-to-End-Produktdesign vom Prototyping bis zur finalen High-Fidelity-Implementierung.'
            }
        ],
        features: {
            title: "Wählen Sie Ihren Wachstumsplan",
            subtitle: "Konversionen steigern & Start-up skalieren",
            desc: "Wählen Sie das Paket, das Ihren Zielen entspricht. Jeder Plan ist darauf ausgelegt, Ihre hochkonvertierende Seite effizient zu launchen.",
            plan1: {
                title: "Design & Entwicklung",
                desc: "Eine komplette Website-Überarbeitung mit Design-Exzellenz. Perfekt für Start-ups, die ein starkes Fundament benötigen.",
                items: [
                    "Fesselnde React/Tailwind Website",
                    "Vollständig responsives Mobile-Design",
                    "SEO-Basis-Setup",
                    "High-Speed Leistungsoptimierung",
                    "Content-Management-System-Integration",
                    "30 Tage Support nach Launch"
                ],
                promise: "Unser Versprechen: Innerhalb von 30 Tagen sorgen wir für einen pixelgenauen, fehlerfreien Launch oder wir arbeiten ohne zusätzliche Kosten weiter.",
                cta: "Angebot einholen"
            },
            plan2: {
                title: "Wachstum & Skalierung",
                desc: "Für etablierte Unternehmen, die bereit sind zu dominieren. Fortgeschrittene Optimierung und kontinuierliches Wachstum.",
                items: [
                    "Alles aus Design & Entwicklung",
                    "Erweitertes A/B-Testing & Analyse",
                    "Konversionsratenoptimierung (CRO)",
                    "Benutzerdefiniertes Analyse-Dashboard",
                    "Monatliche Leistungsberichte",
                    "Bevorzugter 24/7 Support"
                ],
                promise: "Unser Versprechen: Wir arbeiten, bis sich Ihre Konversionsmetriken verbessern. Wir koppeln unseren Erfolg an Ihren.",
                cta: "Angebot einholen"
            },
            modal: {
                title: "Bereit für mehr Conversions?",
                subtitle: "Kontaktiere uns jetzt für ein individuelles Angebot.",
                email: "Per E-Mail senden",
                whatsapp: "Starte mit vorgefertigter Nachricht"
            }
        },
        stats: [
            { value: "25+", label: "Gründer & Inhaber betreut" },
            { value: "50+", label: "Websites fertiggestellt" },
            { value: "200%+", label: "Durchschn. Konversionssteigerung" },
            { value: "$5M+", label: "Beeinflusster Kundenumsatz" }
        ],
        faq: {
            title: "Häufig gestellte Fragen",
            subtitle: "Alles, was Sie über unsere umfassenden Website-Angebote wissen müssen.",
            items: [
                {
                    question: "Wie viel Zeit muss ich investieren?",
                    answer: "Sehr wenig. Wir übernehmen die schwere Arbeit. Wir benötigen etwa 1 Stunde für das erste Strategiegespräch und schnelles Feedback zu Designentwürfen. Wir respektieren Ihre Zeit."
                },
                {
                    question: "Wie lange dauert es bis zu Ergebnissen?",
                    answer: "Wir launchen typischerweise innerhalb von 14 Tagen. Sobald live, sind Leistungsverbesserungen (Geschwindigkeit, UX) sofort spürbar. SEO und Konversionswachstum folgen typischerweise in den ersten 30-60 Tagen."
                },
                {
                    question: "Bieten Sie Zahlungspläne an?",
                    answer: "Ja, wir bieten flexible Zahlungsaufteilungen an, um den Cashflow zu steuern. Typischerweise 50% im Voraus und 50% beim Launch, aber wir können individuelle Vereinbarungen für größere Projekte besprechen."
                },
                {
                    question: "Was, wenn ich laufenden Support benötige?",
                    answer: "Wir bieten umfassende Support-Pakete nach dem Launch, einschließlich Content-Updates, Sicherheitsüberwachung und kontinuierlicher Konversionsoptimierung, um sicherzustellen, dass Ihre Seite weiter wächst."
                }
            ]
        },
        contactModal: {
            title: "Lass uns dein Projekt starten",
            whatsapp: "Schnellstart auf WhatsApp",
            email: "E-Mail senden",
            or: "ODER",
            cancel: "Abbrechen"
        },
        ctaSection: {
            title: "Bereit,",
            titleHighlight: "Konversionen",
            titleEnd: "diesen Monat zu steigern?",
            subtitle: "Die meisten Marken konvertieren bei 1-2%. Lassen Sie uns sehen, was Ihre kann.",
            cta: "Mein kostenloses Website-Audit buchen",
            whatsappMessage: "Hallo Mr. Doğukan, ich kontaktiere Sie bezüglich meiner Anfrage für ein kostenloses Website-Audit."
        },
        problemSolution: {
            titlePart1: "Sie haben Traffic, aber",
            titlePart2: "Ihre Website konvertiert nicht.",
            subtitle: "Sie erhalten soliden Traffic. Ihre Produkte sind gut. Aber Ihre Konversionsrate stagniert bei 1-2%. Sie haben Anzeigen optimiert, Schlagzeilen getestet, aber etwas fehlt.",
            closing: "Das Problem ist nicht Ihr Traffic. Das Problem ist, dass Ihre Website nicht für Konversionen optimiert ist.",
            step1Title: "Generische Identität",
            step1Desc: "Wenn Sie identisch mit der Konkurrenz aussehen, gibt es keinen Grund für Kunden, Sie zu wählen.",
            step2Title: "Hohe Reibung",
            step2Desc: "Komplexe Checkout-Schritte und langsam ladende Seiten führen dazu, dass Sie jede Sekunde Kunden verlieren.",
            step3Title: "Schwache Vertrauenssignale",
            step3Desc: "Eine Schnittstelle, die nicht modern und professionell aussieht, weckt Zweifel und blockiert Verkäufe.",
            cta: "Kostenloses Konversions-Audit erhalten"
        },
        portfolio: {
            title: "Ausgewählte Arbeiten",
            subtitle: "Beispiele für unser Streben nach digitaler Exzellenz.",
            casesLabel: "AUSGEWÄHLTE FÄLLE",
            viewCase: "Fallstudie ansehen",
            cta: "Ein ähnliches Projekt starten",
            promiseTitle: "Starten Sie eine Website, die das Wachstum Ihres Handelsunternehmens in 30 Tagen fördert",
            promiseDesc: "Wir bauen nicht nur schöne Websites. Wir prüfen Ihren gesamten Funnel, identifizieren die 3-5 größten Reibungspunkte und testen und verbessern sie systematisch.",
            overview: "Überblick",
            problem: "Problem",
            solution: "Lösung",
            implementation: "Umsetzung",
            items: [
                {
                    id: 'new4',
                    title: "TechFlow",
                    category: "SaaS / Automatisierung",
                    image: "/images/portfolio/terminal.jpg",
                    overview: "Management-Plattform der nächsten Generation zur Workflow-Automatisierung.",
                    problem: "Manuelle Prozesse und verstreute Tools verringerten die Effizienz.",
                    solution: "System, das alle Geschäftsprozesse in einem intelligenten Dashboard vereint.",
                    implementation: ["KI-Integration", "Drag-and-Drop-Workflow", "Echtzeit-Analytik"],
                    outcome: "65% Steigerung der betrieblichen Effizienz."
                },
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "Sicherheit / Industrie",
                    image: "/images/portfolio/orano.jpg",
                    overview: "Digitale Schnittstelle für Sicherheitssysteme der Nuklearindustrie.",
                    problem: "Kritische Sicherheitsprotokolle waren in statischen Handbüchern versteckt.",
                    solution: "Interaktive 3D-Schulungs- und Validierungsplattform.",
                    implementation: ["3D-Simulation", "Sicherer Zugang", "Technische UI"],
                    outcome: "40% effizientere Sicherheitsschulungen."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "E-Commerce / Luxus",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "Premium-Online-Buchhandlung für visuelle Ästheten.",
                    problem: "Online-Buchhandlungen fehlte das haptische Stöbergefühl eines Ladens.",
                    solution: "Visuell reiches E-Commerce-Erlebnis im Editorial-Stil.",
                    implementation: ["Hochauflösende Bilder", "Editorial-Layouts", "Weiche Übergänge"],
                    outcome: "Erstklassige Konversionsraten für hochpreisige Bücher."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "Automobil / Tech",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "Hochleistungs-Digital-Showcase für die Formel 1.",
                    problem: "Komplexe Telemetriedaten waren für Fans schwer zu visualisieren.",
                    solution: "Immersives, datengesteuertes Storytelling-Erlebnis.",
                    implementation: ["Echtzeit-Daten", "WebGL 3D", "Interaktives Dashboard"],
                    outcome: "Erhöhtes Fan-Engagement und Partner-Sichtbarkeit."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "Forschung / Interaktiv",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "Lebendige Plattform, die Marken mit menschlichen Einblicken verbindet.",
                    problem: "Marktforschung wirkte steril und korporativ.",
                    solution: "Verspieltes, menschenzentriertes Design mit bunten Illustrationen.",
                    implementation: ["Individuelle Illustrationen", "Dynamische Farben", "Freundliche UX"],
                    outcome: "3-facher Anstieg der Teilnehmeranmeldungen."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "Immersives 3D-Web-Erlebnis für die Krypto-Welt.",
                    problem: "Mangel an einer beeindruckenden und modernen Identität für die On-Chain-Community.",
                    solution: "Eine minimalistische und futuristische 3D-Welt wurde geschaffen.",
                    implementation: ["WebGL 3D Render", "Interaktives Scrollen", "Atmosphärisches Sounddesign"],
                    outcome: "Ein einzigartiger digitaler Raum, den Nutzer gerne erkunden."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "Interaktiv / Spiel",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "Bunter und lustiger interaktiver Web-Comic.",
                    problem: "Langeweile bei traditionellen Webinhalten und geringe Interaktion.",
                    solution: "Ein gamifiziertes Leseerlebnis wurde angeboten.",
                    implementation: ["Canvas-Animationen", "Charakter-Interaktionen", "Bunte UI"],
                    outcome: "Hohe Engagement-Zeit und virales Teilen-Potenzial."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "Design / Karten",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "Schaufenster-Seite für designorientierte Spielkarten.",
                    problem: "Schwierigkeit, Produktdetails und Kunst digital widerzuspiegeln.",
                    solution: "Rasterstruktur, die Karten hervorhebt, und Detail-Zoom-Funktionen.",
                    implementation: ["Hochauflösende Galerie", "Weiche Übergänge", "Sammlungsfilter"],
                    outcome: "Eine Premium-Präsentation, die den künstlerischen Wert der Produkte hervorhebt."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "E-Commerce",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "Konversionsorientiertes E-Commerce-Website-Redesign.",
                    problem: "Produkte waren stark, aber die Seitenstruktur war chaotisch. Der Kaufprozess war für mobile Nutzer komplex.",
                    solution: "Produkthierarchie wurde vereinfacht. Der Kaufabfluss wurde kürzer und klarer gemacht.",
                    implementation: ["Mobile-First-Design", "Klare CTA-Platzierung", "Geschwindigkeit und Lesbarkeit im Fokus"],
                    outcome: "Ein klareres Einkaufserlebnis. Die Marke erhielt eine professionellere und vertrauenswürdigere Struktur."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "Corporate",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "Vertrauensorientiertes Web-Erlebnis für eine Corporate-Finance-Plattform.",
                    problem: "Komplexe Inhaltsstruktur schadete dem Nutzervertrauen. Auf den ersten Blick wirkte die Marke nicht corporate genug.",
                    solution: "Eine einfache und organisierte Inhaltshierarchie wurde erstellt. Daten-Storytelling wurde visuell gestärkt.",
                    implementation: ["Grid-basiertes Corporate-Layout", "Typografie-fokussiertes Design", "Klare Service-Erklärung"],
                    outcome: "Professionellere Markenwahrnehmung. Eine klarere Struktur für Besucher."
                },
                {
                    id: 3,
                    title: "Echo Valley",
                    category: "Immobilien",
                    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop",
                    overview: "Visuell ausgerichtete Werbeseite für ein Immobilienprojekt.",
                    problem: "Das Projekt war hochwertig, aber die digitale Präsentation war unzureichend. Keine emotionale Bindung zum Besucher wurde aufgebaut.",
                    solution: "Storytelling wurde mit breiten Bildern und einfachen Texten aufgebaut.",
                    implementation: ["Full-Width-Bilder", "Scrollender Inhaltsfluss", "Minimale Textnutzung"],
                    outcome: "Die Premium-Wahrnehmung des Projekts wurde gestärkt. Ein beeindruckenderer erster Eindruck wurde erzielt."
                },
                {
                    id: 4,
                    title: "Oasis Spa",
                    category: "Lifestyle",
                    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop",
                    overview: "Ruhige und ausgewogene digitale Identität für eine Wellness-Marke.",
                    problem: "Die Marke war entspannend, aber die Seite spiegelte das nicht wider.",
                    solution: "Das Markengefühl wurde mit einer minimalen Designsprache ins Digitale übertragen.",
                    implementation: ["Weiche Farbübergänge", "Raum und Balance fokussierte UI", "Weiche Interaktionen"],
                    outcome: "Eine ruhige Benutzererfahrung, die zur Marke passt. Eine vertrauenswürdigere digitale Haltung."
                },
                {
                    id: 5,
                    title: "TechFlow",
                    category: "SaaS",
                    image: "https://images.unsplash.com/photo-1467232031835-42091fb789cb?q=80&w=2000&auto=format&fit=crop",
                    overview: "Klare und wegweisende Landingpage für ein SaaS-Produkt.",
                    problem: "Das Produkt war stark, aber die Erklärung war komplex.",
                    solution: "Funktionen wurden nutzenorientiert neu aufgebaut.",
                    implementation: ["Feature → Nutzen Match", "Klarer Onboarding-Fluss", "CTA-zentrierte Struktur"],
                    outcome: "Das Produkt wurde verständlicher. Die Besucherführung wurde klarer."
                },
                {
                    id: 6,
                    title: "Urban Bites",
                    category: "Essen & Trinken",
                    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2000&auto=format&fit=crop",
                    overview: "Appetitanregendes und schnelles Web-Erlebnis für eine Restaurantmarke.",
                    problem: "Mobile Erfahrung war schwach. Menü zu erreichen war schwierig.",
                    solution: "Visuell lastige und mobile-first Struktur wurde entworfen.",
                    implementation: ["Große Bildernutzung", "Schneller Menüzugriff", "Standort- und Kontaktfokus"],
                    outcome: "Appetitanregendere Markenpräsentation. Angenehmere Erfahrung für mobile Nutzer."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "Hallo, ich bin Doğukan.",
            body: "Ich helfe Marken, klarere, schnellere und vertrauenswürdigere digitale Erlebnisse zu bieten. Ich kombiniere Design-Handwerk mit Performance- und Konversionszielen, um Landing Pages, E-Commerce- und Unternehmenswebsites von Grund auf zu erstellen.",
            bullets: [
                "Klare Hierarchie, starke Botschaft, messbare Konversion",
                "Performance-orientierte Bauweise + moderne UI",
                "Skalierbares System und nachhaltige Wartung"
            ],
            cta: "Lassen Sie uns Ihre Vision besprechen"
        },
        serviceCategories: {
            title: "Durchsuchen Sie unsere Servicekategorien",
            cta: "Individuelles Angebot erhalten",
            whatsappInterest: "Hallo, ich interessiere mich für: ",
            items: {
                software: {
                    label: "Softwareentwicklung",
                    list: [
                        { name: "Web-Anwendungsentwicklung", desc: "Wir entwickeln skalierbare, schnelle und benutzerfreundliche Webanwendungen mit modernen Technologien wie React und Node.js." },
                        { name: "Mobile App (iOS/Android)", desc: "Wir entwerfen und entwickeln leistungsstarke native und hybride Anwendungen für iOS und Android." },
                        { name: "SaaS-Lösungen", desc: "Wir bauen sichere, mandantenfähige und skalierbare Cloud-Architekturen für Software as a Service (SaaS) Modelle." },
                        { name: "E-Commerce-Infrastruktur", desc: "Wir erstellen hochfrequentierte, konversionsorientierte E-Commerce-Systeme mit Shopify, Webflow oder individueller Codierung." },
                        { name: "Unternehmens-CRM/ERP-Software", desc: "Wir maximieren Ihre Effizienz durch die Entwicklung maßgeschneiderter Kundenmanagement- und Ressourcenplanungssoftware." },
                        { name: "API-Integrationen", desc: "Wir entwickeln sichere und schnelle API-Layer, um eine nahtlose Zusammenarbeit verschiedener Softwaresysteme zu gewährleisten." },
                        { name: "Cybersecurity-Analyse", desc: "Wir testen die Sicherheit Ihrer Web- und mobilen Anwendungen gegen Cyberangriffe und bieten Verbesserungslösungen an." },
                        { name: "KI-Integration", desc: "Wir integrieren ChatGPT, Bildverarbeitung oder benutzerdefinierte Datenmodelle, um Ihre Geschäftsprozesse intelligenter zu gestalten." },
                        { name: "DevOps & Automatisierung", desc: "Wir richten CI/CD-Pipelines ein, um Ihre Softwareprozesse zu beschleunigen und das Servermanagement zu automatisieren." }
                    ]
                },
                design: {
                    label: "Webdesign",
                    list: [
                        { name: "UI/UX-Design", desc: "Wir erstellen ästhetische und funktionale Interfacedesigns, die die Benutzererfahrung in den Vordergrund stellen." },
                        { name: "Landingpage-Design", desc: "Wir entwerfen beeindruckende und schnelle Landingpages, die eine hohe Konversion für Ihre Werbekampagnen bieten." },
                        { name: "Corporate Webdesign", desc: "Wir gestalten moderne und vertrauenswürdige Unternehmenswebsites, die das Prestige Ihrer Marke widerspiegeln." },
                        { name: "Responsive Design", desc: "Wir bauen flexible Webstrukturen, die auf allen Geräten (Mobil, Tablet, Desktop) perfekt aussehen." },
                        { name: "Design-Systeme", desc: "Wir richten modulare Design-Bibliotheken ein, die eine nachhaltige visuelle Sprache für Ihre Marke schaffen." },
                        { name: "Logo & Markenidentität", desc: "Wir entwerfen Logo- und Markenidentitätselemente, die Ihre Signatur in der digitalen Welt bilden." }
                    ]
                },
                marketing: {
                    label: "Marketing",
                    list: [
                        { name: "Digitale Marketingstrategie", desc: "Wir zeichnen eine datengesteuerte ganzheitliche digitale Wachstums-Roadmap für Sie." },
                        { name: "Google Ads (SEM)", desc: "Wir sorgen dafür, dass Sie Ihre potenziellen Kunden auf dem schnellsten und effektivsten Weg erreichen." },
                        { name: "Content-Marketing", desc: "Wir produzieren wertschöpfende, informative und überzeugende Blogposts, Artikel und Inhalte für Ihre Marke." },
                        { name: "E-Mail-Marketing", desc: "Wir entwerfen E-Mail-Szenarien mit hoher Rendite, die die Bindung zu Ihren Kunden stärken." },
                        { name: "Conversion-Rate-Optimierung (CRO)", desc: "Wir analysieren Daten und nehmen Verbesserungen vor, damit Besucher zu Kunden werden." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "Technisches SEO-Audit", desc: "Wir finden und beheben technische Fehler, damit Ihre Seite besser von Suchmaschinen gecrawlt wird." },
                        { name: "On-Page SEO", desc: "Wir optimieren Ihre Inhalte und Seitenstrukturen nach Ziel-Keywords, um Ihr Ranking zu verbessern." },
                        { name: "Lokales SEO", desc: "Wir sorgen dafür, dass Kunden in Ihrer Nähe Sie leicht auf Google Maps finden." },
                        { name: "Pagespeed-Optimierung", desc: "Wir reduzieren die Ladezeiten Ihrer Seite auf Millisekunden, um die Nutzererfahrung zu steigern." },
                        { name: "Wettbewerber-SEO-Analyse", desc: "Wir analysieren die digitalen Strategien Ihrer Wettbewerber, um Chancen für Sie zu identifizieren." }
                    ]
                },
                social: {
                    label: "Social Media",
                    list: [
                        { name: "Social Media Management", desc: "Wir verwalten Ihre Präsenz auf Instagram, LinkedIn und anderen Plattformen professionell." },
                        { name: "Kontoeinrichtung & Optimierung", desc: "Wir steigern die Glaubwürdigkeit Ihrer Marke durch ein professionelles Erscheinungsbild Ihrer Profile." },
                        { name: "Content-Planung & Kalender", desc: "Wir erstellen strategische Inhaltskalender, damit Ihre Marke jederzeit aktiv bleibt." },
                        { name: "Social Media Werbung", desc: "Wir erreichen Ihre Zielgruppe mit dem richtigen Budget über Meta und LinkedIn Ads." },
                        { name: "Analyse & Reporting", desc: "Wir analysieren regelmäßig Ihre Social-Media-Performance und präsentieren die Entwicklung." }
                    ]
                }
            }
        },
        footer: {
            benefits: "Vorteile",
            results: "Ergebnisse",
            caseStudies: "Fallstudien",
            blog: "Blog",
            contact: "Kontakt",
            rights: "Alle Rechte vorbehalten",
            tagline: "Beste Designs auf DesignRush",
            company: "Unternehmen",
            about: "Über Uns",
            portfolio: "Portfolio",
            servicesTitle: "Dienstleistungen",
            quickLinks: "Schnelllinks",
            plans: "Pläne",
            faq: "FAQ",
            getInTouch: "Kontaktieren Sie uns",
            email: "E-Mail",
            phone: "Telefon",
            address: "Adresse",
            addressValue: "Türkei",
            followUs: "Folgen Sie uns",
            newsletter: "Newsletter",
            newsletterDesc: "Abonnieren Sie für die neuesten Projekte und digitale Tipps.",
            subscribe: "Abonnieren",
            emailPlaceholder: "Ihre E-Mail-Adresse"
        },
        testimonials: {
            title: "Was Unsere Kunden Sagen",
            subtitle: "Echtes Feedback von unseren geschätzten Kunden",
            items: [
                {
                    name: "James Wilson",
                    position: "CEO, TechNova",
                    image: "/images/testimonials/customer_english_male.png",
                    rating: 5,
                    text: "Die Zusammenarbeit mit Doğukan war eine fantastische Erfahrung. Unsere Website war in nur 3 Wochen fertig und die Konversionsraten stiegen um 180%."
                },
                {
                    name: "Sarah Jenkins",
                    position: "Marketing Director, Bloom",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "Die beste Entscheidung für unseren E-Commerce-Shop. Das Design ist großartig und die Leistung sehr schnell."
                },
                {
                    name: "David Chen",
                    position: "Founder, Zenith",
                    image: "/images/testimonials/customer_english_male_2.png",
                    rating: 5,
                    text: "Die Ergebnisse haben unsere Erwartungen übertroffen. Doğukans Liebe zum Detail hat unser Geschäft auf die nächste Stufe gehoben."
                },
                {
                    name: "Emily Parker",
                    position: "Co-Founder, Artisan",
                    image: "/images/testimonials/customer_english_female_2.png",
                    rating: 5,
                    text: "Unsere Landing Page konvertiert jetzt wirklich! Dank Doğukans UX/UI-Expertise."
                },
                {
                    name: "Michael Brown",
                    position: "Product Manager, Scalar",
                    image: "/images/testimonials/customer_english_male_3.png",
                    rating: 5,
                    text: "Er hat einen tollen Job für unsere Plattform gemacht. Modernes Design, schnelle Leistung und benutzerfreundliche Oberfläche."
                }
            ]
        }
    },
    it: {
        seo: {
            title: "Doğukan Dizayn | Agenzia Professionale di Web Design e Sviluppo",
            description: "Siti web orientati alla conversione, design UI/UX e soluzioni digitali premium. Eleviamo il tuo brand nel mondo digitale.",
            keywords: "web design, sviluppo web, design ui/ux, agenzia digitale, soluzioni e-commerce, seo"
        },
        banner: "I servizi sono forniti solo all'interno della Turchia.",
        nav: {
            problems: "Analisi",
            plans: "Piani",
            faq: "FAQ",
            services: "Servizi",
            contact: "Contatto",
            talkToUs: "Parla con noi",
            portfolio: "Progetti",
            founder: "Su di me"
        },
        mobileMenu: {
            followUs: "Seguici",
            languageSelector: "Selezione Lingua"
        },
        leadPopup: {
            title: "Facciamo crescere la tua attività insieme",
            subtitle: "Raccontaci del tuo progetto e ti risponderemo con una strategia personalizzata.",
            name: "Nome e Cognome",
            phone: "Numero di Telefono",
            company: "Nome dell'Azienda",
            optional: "(Opzionale)",
            service: "Servizio di Interesse",
            placeholderName: "Mario Rossi",
            placeholderPhone: "+39 333 1234567",
            placeholderCompany: "La Tua Azienda S.r.l.",
            cta: "Invia Messaggio",
            emailSubject: "Nuova richiesta di progetto: ",
            emailBody: "Nome: ",
            emailPhone: "Telefono: ",
            emailCompany: "Azienda: ",
            emailService: "Servizio di interesse: ",
            services: {
                web: "Sviluppo Web",
                design: "Design UI/UX",
                ecommerce: "Soluzioni E-commerce",
                brand: "Strategia del Brand",
                seo: "SEO & Crescita"
            }
        },
        marquee: {
            strategy: "Strategia Digitale",
            design: "UI/UX Design",
            web: "Sviluppo Web",
            branding: "Branding",
            mobile: "App Mobile",
            seo: "Ottimizzazione SEO",
            content: "Creazione di Contenuti",
            growth: "Growth Hacking"
        },
        search: {
            placeholder: "Cerca progetti o servizi...",
            noResults: "Nessun risultato trovato.",
            projects: "Progetti",
            services: "Servizi"
        },
        whatsappMessage: "Ciao, vorrei discutere del mio progetto.",
        whatsappButton: {
            popup: "Iniziamo il tuo progetto digitale 🔥"
        },
        technologies: "Tecnologie & Competenze",
        hero: {
            agencyTitle: "Agenzia di Web Design & Sviluppo",
            badge: "Partner Digitale Certificato",
            trustedBy: "Fidato da",
            founders: "25+ Fondatori e Leader",
            headline: "Costruiamo esperienze digitali per il tuo brand",
            subheadline: "Trasformiamo il tuo business attraverso design strategico e sviluppo premium.",
            cta: "Inizia Progetto",
            secondaryCta: "Vedi i nostri lavori",
            carousel: {
                item1: "Design incentrato sulla UX",
                item2: "Approccio orientato alla conversione",
                item3: "Ottimizzazione delle prestazioni e della velocità",
                item4: "Tecnologie Web Moderne",
                item5: "Architettura sicura e scalabile",
                item6: "Standard di servizio globale",
                item7: "Partnership a lungo termine"
            }
        },
        services: [
            {
                title: 'UI/UX Design',
                description: 'Interfacce incentrate sull\'utente che fondono estetica e funzionalità per il massimo coinvolgimento.'
            },
            {
                title: 'Sviluppo Web',
                description: 'Siti web ad alte prestazioni costruiti con React e Tailwind CSS per velocità e scalabilità.'
            },
            {
                title: 'Strategia del Brand',
                description: 'Strategie basate sui dati per posizionare il tuo brand come leader di mercato nel tuo settore.'
            },
            {
                title: 'Product Design',
                description: 'Design del prodotto end-to-end dalla prototipazione all\'implementazione finale ad alta fedeltà.'
            }
        ],
        features: {
            title: "Scegli il tuo piano di crescita",
            subtitle: "Aumenta le conversioni e scala la tua startup",
            desc: "Scegli il pacchetto che si adatta ai tuoi obiettivi. Ogni piano è progettato per lanciare il tuo sito ad alta conversione in modo efficiente.",
            plan1: {
                title: "Design & Sviluppo",
                desc: "Una revisione completa del sito web con eccellenza nel design. Perfetto per le startup che necessitano di una solida base.",
                items: [
                    "Sito web React/Tailwind accattivante",
                    "Design mobile completamente reattivo",
                    "Configurazione base SEO",
                    "Ottimizzazione delle prestazioni ad alta velocità",
                    "Integrazione del sistema di gestione dei contenuti",
                    "Supporto post-lancio di 30 giorni"
                ],
                promise: "La nostra promessa: Entro 30 giorni, garantiamo un lancio perfetto e senza bug o continuiamo a lavorare senza costi aggiuntivi.",
                cta: "Richiedi Preventivo"
            },
            plan2: {
                title: "Crescita & Scalabilità",
                desc: "Per aziende affermate pronte a dominare. Ottimizzazione avanzata e crescita continua.",
                items: [
                    "Tutto in Design & Sviluppo",
                    "Test A/B avanzati e analisi",
                    "Ottimizzazione del tasso di conversione (CRO)",
                    "Dashboard analitica personalizzata",
                    "Report mensili sulle prestazioni",
                    "Supporto prioritario 24/7"
                ],
                promise: "La nostra promessa: Lavoriamo finché le tue metriche di conversione non migliorano. Leghiamo il nostro successo al tuo.",
                cta: "Richiedi Preventivo"
            },
            modal: {
                title: "Pronto a convertire?",
                subtitle: "Contattaci ora per un preventivo personalizzato.",
                email: "Invia via Email",
                whatsapp: "Inizia con messaggio precompilato"
            }
        },
        stats: [
            { value: "25+", label: "Fondatori e Proprietari Serviti" },
            { value: "50+", label: "Siti Web Completati" },
            { value: "200%+", label: "Aumento Medio Conversione" },
            { value: "$5M+", label: "Entrate Clienti Influenzate" }
        ],
        faq: {
            title: "Domande Frequenti",
            subtitle: "Tutto ciò che devi sapere sulle nostre offerte complete di siti web.",
            items: [
                {
                    question: "Quanto tempo dovrò investire?",
                    answer: "Pochissimo. Ci occupiamo noi del lavoro pesante. Avremo bisogno di circa 1 ora per la chiamata strategica iniziale e un feedback rapido sulle bozze di design. Rispettiamo il tuo tempo."
                },
                {
                    question: "Quanto tempo ci vuole per vedere i risultati?",
                    answer: "Di solito lanciamo entro 14 giorni. Una volta online, i miglioramenti delle prestazioni (velocità, esperienza utente) sono istantanei. La crescita SEO e delle conversioni segue solitamente entro i primi 30-60 giorni."
                },
                {
                    question: "Offrite piani di pagamento?",
                    answer: "Sì, offriamo suddivisioni di pagamento flessibili per gestire il flusso di cassa. Di solito 50% in anticipo e 50% al lancio, ma possiamo discutere accordi personalizzati per progetti più grandi."
                },
                {
                    question: "E se avessi bisogno di supporto continuo?",
                    answer: "Offriamo pacchetti di supporto completi post-lancio inclusi aggiornamenti dei contenuti, monitoraggio della sicurezza e ottimizzazione continua della conversione per garantire che il tuo sito continui a crescere."
                }
            ]
        },
        contactModal: {
            title: "Diamo vita al tuo progetto",
            whatsapp: "Avvio rapido su WhatsApp",
            email: "Invia un'email",
            or: "O",
            cancel: "Annulla"
        },
        ctaSection: {
            title: "Pronto ad",
            titleHighlight: "Aumentare",
            titleEnd: "le Conversioni Questo Mese?",
            subtitle: "La maggior parte dei brand converte all'1-2%. Vediamo cosa può fare il tuo.",
            cta: "Prenota la mia verifica gratuita del sito web",
            whatsappMessage: "Buongiorno Mr. Doğukan, la contatto per la mia richiesta di audit gratuito del sito web."
        },
        problemSolution: {
            titlePart1: "Hai traffico ma",
            titlePart2: "Il tuo sito non converte.",
            subtitle: "Ottieni un buon traffico. I tuoi prodotti sono validi. Ma il tasso di conversione ristagna all'1-2%. Hai ottimizzato gli annunci, testato i titoli, ma manca qualcosa.",
            closing: "Il problema non è il traffico. Il problema è che il tuo sito non è ottimizzato per convertire.",
            step1Title: "Identità Generica",
            step1Desc: "Sembrare identici ai concorrenti non lascia motivo ai potenziali clienti per scegliere te.",
            step2Title: "Alto Attrito",
            step2Desc: "Passaggi di checkout complessi e pagine lente ti fanno perdere clienti ogni secondo.",
            step3Title: "Segnali di Fiducia Deboli",
            step3Desc: "Un'interfaccia che non sembra moderna e professionale crea dubbi e blocca le vendite.",
            cta: "Ottieni Audit di Conversione Gratuito"
        },
        portfolio: {
            title: "Lavori Selezionati",
            subtitle: "Esempi della nostra ricerca dell'eccellenza digitale.",
            casesLabel: "CASI SELEZIONATI",
            viewCase: "Visualizza Caso",
            cta: "Inizia un Progetto Simile",
            promiseTitle: "Lancia un sito web che alimenta la crescita della tua azienda commerciale in 30 giorni",
            promiseDesc: "Non costruiamo solo bellissimi siti web. Controlliamo l'intero funnel, identifichiamo i 3-5 maggiori punti di attrito e li testiamo e miglioriamo sistematicamente.",
            overview: "Panoramica",
            problem: "Problema",
            solution: "Soluzione",
            implementation: "Implementazione",
            items: [
                {
                    id: 'new4',
                    title: "TechFlow",
                    category: "SaaS / Automazione",
                    image: "/images/portfolio/terminal.jpg",
                    overview: "Piattaforma di gestione di nuova generazione per l'automazione dei flussi di lavoro.",
                    problem: "I processi manuali e gli strumenti sparsi riducevano l'efficienza.",
                    solution: "Sistema che unifica tutti i processi aziendali in una dashboard intelligente.",
                    implementation: ["Integrazione AI", "Workflow Drag-and-Drop", "Analisi in Tempo Reale"],
                    outcome: "Aumento del 65% dell'efficienza operativa."
                },
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "Sicurezza / Industriale",
                    image: "/images/portfolio/orano.jpg",
                    overview: "Interfaccia digitale per sistemi di sicurezza nucleare.",
                    problem: "I protocolli di sicurezza critici erano sepolti in manuali statici.",
                    solution: "Piattaforma interattiva di formazione e convalida 3D.",
                    implementation: ["Simulazione 3D", "Accesso Sicuro", "UI Tecnica"],
                    outcome: "Efficienza della formazione sulla sicurezza aumentata del 40%."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "E-Commerce / Lusso",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "Libreria online premium per appassionati di visual.",
                    problem: "Mancava l'esperienza tattile della libreria fisica.",
                    solution: "Esperienza e-commerce visivamente ricca in stile editoriale.",
                    implementation: ["Immagini ad Alta Risoluzione", "Layout Editoriali", "Transizioni Fluide"],
                    outcome: "Tassi di conversione migliori della categoria per libri di alto valore."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "Automotive / Tech",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "Vetrina digitale ad alte prestazioni per la Formula 1.",
                    problem: "I dati telemetrici complessi erano difficili da visualizzare per i fan.",
                    solution: "Esperienza di narrazione coinvolgente basata sui dati.",
                    implementation: ["Dati in Tempo Reale", "WebGL 3D", "Dashboard Interattiva"],
                    outcome: "Aumento del coinvolgimento dei fan e visibilità dei partner."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "Ricerca / Interattivo",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "Piattaforma vibrante che collega brand e insight umani.",
                    problem: "Le ricerche di mercato sembravano sterili e aziendali.",
                    solution: "Design giocoso e incentrato sull'uomo con illustrazioni colorate.",
                    implementation: ["Illustrazioni Personalizzate", "Colori Dinamici", "UX Amichevole"],
                    outcome: "Aumento di 3 volte delle iscrizioni dei partecipanti."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "Esperienza web 3D immersiva per il mondo crypto.",
                    problem: "Mancanza di un'identità impressionante e moderna per la comunità on-chain.",
                    solution: "È stato creato un mondo 3D minimalista e futuristico.",
                    implementation: ["WebGL 3D Render", "Scorrimento Interattivo", "Sound Design Atmosferico"],
                    outcome: "Uno spazio digitale unico che gli utenti amano esplorare."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "Interattivo / Gioco",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "Fumetto web interattivo colorato e divertente.",
                    problem: "Noia dei contenuti web tradizionali e bassa interazione.",
                    solution: "È stata offerta un'esperienza di lettura gamificata.",
                    implementation: ["Animazioni Canvas", "Interazioni Personaggi", "UI Colorata"],
                    outcome: "Alto tempo di coinvolgimento e potenziale di condivisione virale."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "Design / Carte",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "Sito vetrina per carte da gioco incentrate sul design.",
                    problem: "Difficoltà nel riflettere i dettagli del prodotto e l'arte digitalmente.",
                    solution: "Struttura a griglia che evidenzia le carte e funzioni di zoom dettagliato.",
                    implementation: ["Galleria ad Alta Risoluzione", "Transizioni Morbide", "Filtro Collezione"],
                    outcome: "Una presentazione premium che evidenzia il valore artistico dei prodotti."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "E-Commerce",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "Restyling del sito web e-commerce incentrato sulla conversione.",
                    problem: "I prodotti erano forti ma la struttura del sito era disordinata. Il processo di acquisto era complesso per gli utenti mobili.",
                    solution: "La gerarchia dei prodotti è stata semplificata. Il flusso di acquisto è stato reso più breve e chiaro.",
                    implementation: ["Design mobile-first", "Posizionamento chiaro della CTA", "UI focalizzata su velocità e leggibilità"],
                    outcome: "Un'esperienza di acquisto più chiara. Il brand ha acquisito una struttura più professionale e affidabile."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "Corporate",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "Esperienza web basata sulla fiducia per una piattaforma di finanza aziendale.",
                    problem: "La struttura complessa dei contenuti danneggiava la fiducia degli utenti. A prima vista, il brand non sembrava abbastanza aziendale.",
                    solution: "È stata creata una gerarchia dei contenuti semplice e organizzata. La narrazione dei dati è stata rafforzata visivamente.",
                    implementation: ["Layout aziendale basato su griglia", "Design incentrato sulla tipografia", "Spiegazione chiara del servizio"],
                    outcome: "Percezione del brand più professionale. Una struttura più chiara per i visitatori."
                },
                {
                    id: 3,
                    title: "Echo Valley",
                    category: "Immobiliare",
                    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop",
                    overview: "Sito promozionale incentrato sulla visuale per un progetto immobiliare.",
                    problem: "Il progetto era di alta qualità ma la sua presentazione digitale era insufficiente. Non è stato stabilito alcun legame emotivo con il visitatore.",
                    solution: "La narrazione è stata stabilita con ampie immagini e testi semplici.",
                    implementation: ["Immagini a tutta larghezza", "Flusso di contenuti a scorrimento", "Uso minimo del testo"],
                    outcome: "La percezione premium del progetto è stata rafforzata. È stata ottenuta una prima impressione più impressionante."
                },
                {
                    id: 4,
                    title: "Oasis Spa",
                    category: "Lifestyle",
                    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop",
                    overview: "Identità digitale calma ed equilibrata per un brand del benessere.",
                    problem: "Il brand era rilassante ma il sito non lo rifletteva.",
                    solution: "La sensazione del brand è stata trasferita al digitale con un linguaggio di design minimale.",
                    implementation: ["Transizioni di colore morbide", "UI focalizzata su spazio ed equilibrio", "Interazioni morbide"],
                    outcome: "Un'esperienza utente tranquilla compatibile con il brand. Una posizione digitale più affidabile."
                },
                {
                    id: 5,
                    title: "TechFlow",
                    category: "SaaS",
                    image: "https://images.unsplash.com/photo-1467232031835-42091fb789cb?q=80&w=2000&auto=format&fit=crop",
                    overview: "Landing page chiara e orientativa per un prodotto SaaS.",
                    problem: "Il prodotto era forte ma la sua spiegazione era complessa.",
                    solution: "Le funzionalità sono state ricostruite in modo incentrato sui benefici.",
                    implementation: ["Corrispondenza Funzionalità → Beneficio", "Flusso di onboarding chiaro", "Struttura centrata sulla CTA"],
                    outcome: "Il prodotto è diventato più comprensibile. La guida dei visitatori è diventata più chiara."
                },
                {
                    id: 6,
                    title: "Urban Bites",
                    category: "Cibo & Bevande",
                    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2000&auto=format&fit=crop",
                    overview: "Esperienza web appetitosa e veloce per un brand di ristoranti.",
                    problem: "L'esperienza mobile era debole. Raggiungere il menu era difficile.",
                    solution: "È stata progettata una struttura pesante visivamente e mobile-first.",
                    implementation: ["Grande uso di immagini", "Accesso rapido al menu", "Focalizzazione su posizione e contatti"],
                    outcome: "Presentazione del brand più appetitosa. Esperienza più confortevole per gli utenti mobili."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "Ciao, sono Doğukan.",
            body: "Aiuto i brand a offrire esperienze digitali più chiare, veloci e affidabili. Combino l'artigianato del design con obiettivi di performance e conversione per costruire landing page, e-commerce e siti web aziendali end-to-end.",
            bullets: [
                "Gerarchia chiara, messaggio forte, conversione misurabile",
                "Infrastruttura orientata alla velocità + UI moderna",
                "Sistema scalabile e manutenzione sostenibile"
            ],
            cta: "Discutiamo la tua visione"
        },
        serviceCategories: {
            title: "Sfoglia le nostre categorie di servizi",
            cta: "Richiedi un preventivo personalizzato",
            whatsappInterest: "Ciao, sono interessato a: ",
            items: {
                software: {
                    label: "Sviluppo Software",
                    list: [
                        { name: "Sviluppo Applicazioni Web", desc: "Sviluppiamo applicazioni web scalabili, veloci e user-friendly utilizzando tecnologie moderne come React e Node.js." },
                        { name: "App Mobile (iOS/Android)", desc: "Progettiamo e sviluppiamo applicazioni native e ibride ad alte prestazioni per iOS e Android." },
                        { name: "Soluzioni SaaS", desc: "Costruiamo architetture cloud sicure, multi-tenant e scalabili per modelli Software as a Service (SaaS)." },
                        { name: "Infrastruttura E-Commerce", desc: "Creiamo sistemi di e-commerce orientati alla conversione utilizzando Shopify, Webflow o codice personalizzato." },
                        { name: "Software CRM/ERP Aziendale", desc: "Massimizziamo la tua efficienza sviluppando software personalizzati per la gestione dei clienti e delle risorse." },
                        { name: "Integrazioni API", desc: "Sviluppiamo layer API sicuri e veloci per garantire che diversi sistemi software lavorino insieme senza problemi." },
                        { name: "Analisi di Sicurezza Informatica", desc: "Testiamo la sicurezza delle tue applicazioni web e mobile contro gli attacchi informatici." },
                        { name: "Integrazione AI", desc: "Integriamo ChatGPT, elaborazione delle immagini o modelli di dati personalizzati per aggiungere intelligenza ai tuoi processi." },
                        { name: "DevOps & Automazione", desc: "Configuriamo pipeline CI/CD per velocizzare i tuoi processi software e automatizzare la gestione dei server." }
                    ]
                },
                design: {
                    label: "Web Design",
                    list: [
                        { name: "UI/UX Design", desc: "Creiamo design di interfacce estetici e funzionali che danno priorità all'esperienza dell'utente." },
                        { name: "Design Landing Page", desc: "Progettiamo landing page impressionanti e veloci che offrono un'alta conversione per le tue campagne." },
                        { name: "Web Design Aziendale", desc: "Progettiamo siti web aziendali moderni e affidabili che riflettono il prestigio del tuo brand." },
                        { name: "Design Responsivo", desc: "Costruiamo strutture web flessibili che appaiono perfette su tutti i dispositivi." },
                        { name: "Sistemi di Design", desc: "Configuriamo librerie di design modulari che creano un linguaggio visivo sostenibile per il tuo brand." },
                        { name: "Logo & Identità di Marca", desc: "Progettiamo elementi di logo e identità di marca che formeranno la tua firma nel mondo digitale." }
                    ]
                },
                marketing: {
                    label: "Marketing",
                    list: [
                        { name: "Strategia di Marketing Digitale", desc: "Disegniamo una tabella di marcia per la crescita digitale basata sui dati per raggiungere il tuo pubblico." },
                        { name: "Google Ads (SEM)", desc: "Ti assicuriamo di raggiungere i tuoi potenziali clienti nel modo più rapido ed efficace." },
                        { name: "Content Marketing", desc: "Produciamo post sul blog, articoli e contenuti informativi e persuasivi per il tuo brand." },
                        { name: "Email Marketing", desc: "Progettiamo scenari email ad alto rendimento che rafforzano il legame con i tuoi clienti." },
                        { name: "Ottimizzazione del Tasso di Conversione (CRO)", desc: "Analizziamo i dati e apportiamo miglioramenti affinché i visitatori si trasformino in clienti." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "Audit SEO Tecnico", desc: "Troviamo e risolviamo errori tecnici affinché il tuo sito sia scansionato meglio dai motori di ricerca." },
                        { name: "SEO On-Page", desc: "Ottimizziamo i tuoi contenuti e le strutture delle pagine in base alle parole chiave target." },
                        { name: "SEO Locale", desc: "Assicuriamo che i clienti nella tua zona possano trovari facilmente su Google Maps." },
                        { name: "Ottimizzazione Velocità Pagina", desc: "Riduciamo i tempi di caricamento del tuo sito a millisecondi per migliorare l'esperienza utente." },
                        { name: "Analisi SEO dei Concorrenti", desc: "Analizziamo le strategie digitali dei tuoi concorrenti per identificare opportunità per te." }
                    ]
                },
                social: {
                    label: "Social Media",
                    list: [
                        { name: "Gestione Social Media", desc: "Gestiamo professionalmente la tua presenza su Instagram, LinkedIn e altre piattaforme." },
                        { name: "Configurazione e Ottimizzazione Account", desc: "Aumentiamo la credibilità del tuo brand dando ai tuoi profili un aspetto professionale." },
                        { name: "Pianificazione Content & Calendario", desc: "Creiamo calendari di contenuti strategici affinché il tuo brand rimanga sempre attivo." },
                        { name: "Pubblicità sui Social Media", desc: "Forniamo la massima copertura al tuo pubblico target con annunci Meta e LinkedIn." },
                        { name: "Analisi & Reportistica", desc: "Analizziamo regolarmente le tue performance sui social media e presentiamo i progressi." }
                    ]
                }
            }
        },
        footer: {
            benefits: "Benefici",
            results: "Risultati",
            caseStudies: "Casi di Studio",
            blog: "Blog",
            contact: "Contattaci",
            rights: "Tutti i diritti riservati",
            tagline: "Migliori Design su DesignRush",
            company: "Azienda",
            about: "Chi Siamo",
            portfolio: "Portfolio",
            servicesTitle: "Servizi",
            quickLinks: "Link Rapidi",
            plans: "Piani",
            faq: "FAQ",
            getInTouch: "Entra in Contatto",
            email: "Email",
            phone: "Telefono",
            address: "Indirizzo",
            addressValue: "Turchia",
            followUs: "Seguici",
            newsletter: "Newsletter",
            newsletterDesc: "Iscriviti per gli ultimi progetti e consigli digitali.",
            subscribe: "Iscriviti",
            emailPlaceholder: "Il tuo indirizzo email"
        },
        testimonials: {
            title: "Cosa Dicono i Nostri Clienti",
            subtitle: "Feedback reale dai nostri preziosi clienti",
            items: [
                {
                    name: "James Wilson",
                    position: "CEO, TechNova",
                    image: "/images/testimonials/customer_english_male.png",
                    rating: 5,
                    text: "Lavorare con Doğukan è stata un'esperienza fantastica. Il nostro sito web è stato completato in sole 3 settimane e i tassi di conversione sono aumentati del 180%."
                },
                {
                    name: "Sarah Jenkins",
                    position: "Marketing Director, Bloom",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "La migliore decisione per il nostro negozio e-commerce. Il design è ottimo e le prestazioni molto veloci."
                },
                {
                    name: "David Chen",
                    position: "Founder, Zenith",
                    image: "/images/testimonials/customer_english_male_2.png",
                    rating: 5,
                    text: "I risultati hanno superato le nostre aspettative. L'attenzione ai dettagli di Doğukan ha portato la nostra attività al livello successivo."
                },
                {
                    name: "Emily Parker",
                    position: "Co-Founder, Artisan",
                    image: "/images/testimonials/customer_english_female_2.png",
                    rating: 5,
                    text: "La nostra landing page ora converte davvero! Grazie all'esperienza UX/UI di Doğukan."
                },
                {
                    name: "Michael Brown",
                    position: "Product Manager, Scalar",
                    image: "/images/testimonials/customer_english_male_3.png",
                    rating: 5,
                    text: "Ha fatto un lavoro straordinario per la nostra piattaforma. Design moderno, prestazioni veloci e interfaccia facile da usare."
                }
            ]
        }
    },
    es: {
        seo: {
            title: "Doğukan Dizayn | Agencia Profesional de Diseño y Desarrollo Web",
            description: "Sitios web centrados en la conversión, diseño UI/UX y soluciones digitales premium. Elevemos su marca en el mundo digital.",
            keywords: "diseño web, desarrollo web, diseño ui/ux, agencia digital, soluciones de comercio electrónico, seo"
        },
        banner: "Los servicios se proporcionan solo dentro de Turquía.",
        nav: {
            problems: "Análisis",
            plans: "Planes",
            faq: "FAQ",
            services: "Servicios",
            contact: "Contacto",
            talkToUs: "Hable con nosotros",
            portfolio: "Proyectos",
            founder: "Sobre mí"
        },
        mobileMenu: {
            followUs: "Síguenos",
            languageSelector: "Selección de Idioma"
        },
        leadPopup: {
            title: "Hagamos Crecer tu Negocio Juntos",
            subtitle: "Cuéntanos sobre tu proyecto y te responderemos con una estrategia personalizada.",
            name: "Nombre y Apellido",
            phone: "Número de Teléfono",
            company: "Nombre de la Empresa",
            optional: "(Opcional)",
            service: "Servicio de Interés",
            placeholderName: "Juan Pérez",
            placeholderPhone: "+34 600 123 456",
            placeholderCompany: "Tu Empresa S.L.",
            cta: "Enviar Mensaje",
            emailSubject: "Nueva consulta de proyecto: ",
            emailBody: "Nombre: ",
            emailPhone: "Teléfono: ",
            emailCompany: "Empresa: ",
            emailService: "Servicio de interés: ",
            services: {
                web: "Desarrollo Web",
                design: "Diseño UI/UX",
                ecommerce: "Soluciones de Comercio Electrónico",
                brand: "Estrategia de Marca",
                seo: "SEO y Crecimiento"
            }
        },
        marquee: {
            strategy: "Estrategia Digital",
            design: "Diseño UI/UX",
            web: "Desarrollo Web",
            branding: "Branding",
            mobile: "Aplicaciones Móviles",
            seo: "Optimización SEO",
            content: "Creación de Contenido",
            growth: "Growth Hacking"
        },
        search: {
            placeholder: "Buscar proyectos o servicios...",
            noResults: "No se encontraron resultados.",
            projects: "Proyectos",
            services: "Servicios"
        },
        whatsappMessage: "Hola, me gustaría discutir mi proyecto.",
        whatsappButton: {
            popup: "Iniciemos tu proyecto digital 🔥"
        },
        technologies: "Tecnologías & Experiencia",
        hero: {
            agencyTitle: "Agencia de Diseño y Desarrollo Web",
            badge: "Socio Digital Certificado",
            trustedBy: "Confiado por",
            founders: "25+ Fundadores y Líderes",
            headline: "Construimos experiencias digitales para tu marca",
            subheadline: "Transformando tu negocio a través de diseño estratégico y desarrollo premium.",
            cta: "Iniciar Proyecto",
            secondaryCta: "Ver Nuestro Trabajo",
            carousel: {
                item1: "Diseño centrado en UX",
                item2: "Enfoque impulsado por la conversión",
                item3: "Rendimiento y optimización de velocidad",
                item4: "Tecnologías web modernas",
                item5: "Arquitectura segura y escalable",
                item6: "Estándar de servicio global",
                item7: "Asociación a largo plazo"
            }
        },
        services: [
            {
                title: 'Diseño UI/UX',
                description: 'Interfaces centradas en el usuario que combinan estética con funcionalidad para el máximo compromiso.'
            },
            {
                title: 'Desarrollo Web',
                description: 'Sitios web de alto rendimiento construidos con React y Tailwind CSS para velocidad y escalabilidad.'
            },
            {
                title: 'Estrategia de Marca',
                description: 'Estrategias basadas en datos para posicionar tu marca como líder del mercado en tu industria.'
            },
            {
                title: 'Diseño de Producto',
                description: 'Diseño de producto de extremo a extremo desde el prototipado hasta la implementación final de alta fidelidad.'
            }
        ],
        features: {
            title: "Elige Tu Plan de Crecimiento",
            subtitle: "Aumenta las Conversiones y Escala tu Startup",
            desc: "Elige el paquete que se adapte a tus objetivos. Cada plan está diseñado para lanzar tu sitio de alta conversión de manera eficiente.",
            plan1: {
                title: "Diseño y Desarrollo",
                desc: "Una revisión completa del sitio web con excelencia en diseño. Perfecto para startups que necesitan una base sólida.",
                items: [
                    "Sitio web cautivador en React/Tailwind",
                    "Diseño móvil totalmente receptivo",
                    "Configuración básica de SEO",
                    "Optimización de rendimiento de alta velocidad",
                    "Integración de Sistema de Gestión de Contenidos",
                    "Soporte de 30 días post-lanzamiento"
                ],
                promise: "Nuestra promesa: En 30 días, aseguramos un lanzamiento perfecto y sin errores o continuamos trabajando sin costo adicional.",
                cta: "Obtener Cotización"
            },
            plan2: {
                title: "Crecimiento y Escala",
                desc: "Para empresas establecidas listas para dominar. Optimización avanzada y crecimiento continuo.",
                items: [
                    "Todo en Diseño y Desarrollo",
                    "Pruebas A/B avanzadas y análisis",
                    "Optimización de Tasa de Conversión (CRO)",
                    "Panel de análisis personalizado",
                    "Informes mensuales de rendimiento",
                    "Soporte prioritario 24/7"
                ],
                promise: "Nuestra promesa: Trabajamos hasta que tus métricas de conversión mejoren. Vinculamos nuestro éxito al tuyo.",
                cta: "Obtener Cotización"
            },
            modal: {
                title: "¿Listo para convertir?",
                subtitle: "Contáctanos ahora para una cotización personalizada.",
                email: "Enviar por correo",
                whatsapp: "Iniciar con mensaje predefinido"
            }
        },
        stats: [
            { value: "25+", label: "Fundadores y Propietarios Servidos" },
            { value: "50+", label: "Sitios Web Completados" },
            { value: "200%+", label: "Aumento Promedio de Conversión" },
            { value: "$5M+", label: "Ingresos de Clientes Influenciados" }
        ],
        faq: {
            title: "Preguntas Frecuentes",
            subtitle: "Todo lo que necesitas saber sobre nuestras ofertas completas de sitios web.",
            items: [
                {
                    question: "¿Cuánto tiempo necesitaré invertir?",
                    answer: "Muy poco. Nosotros nos encargamos del trabajo pesado. Necesitaremos aproximadamente 1 hora para la llamada de estrategia inicial y comentarios rápidos sobre los borradores de diseño. Respetamos tu tiempo."
                },
                {
                    question: "¿Cuánto tiempo hasta ver resultados?",
                    answer: "Normalmente lanzamos en 14 días. Una vez en vivo, las mejoras de rendimiento (velocidad, experiencia de usuario) son instantáneas. El crecimiento de SEO y conversión generalmente sigue dentro de los primeros 30-60 días."
                },
                {
                    question: "¿Ofrecen planes de pago?",
                    answer: "Sí, ofrecemos divisiones de pago flexibles para gestionar el flujo de caja. Típicamente 50% por adelantado y 50% al lanzamiento, pero podemos discutir arreglos personalizados para proyectos más grandes."
                },
                {
                    question: "¿Qué pasa si necesito soporte continuo?",
                    answer: "Ofrecemos paquetes de soporte post-lanzamiento completos que incluyen actualizaciones de contenido, monitoreo de seguridad y optimización continua de conversión para asegurar que tu sitio siga creciendo."
                }
            ]
        },
        contactModal: {
            title: "Hagamos realidad tu proyecto",
            whatsapp: "Inicio rápido en WhatsApp",
            email: "Enviar un correo",
            or: "O",
            cancel: "Cancelar"
        },
        ctaSection: {
            title: "Listo Para",
            titleHighlight: "Aumentar",
            titleEnd: "las Conversiones Este Mes?",
            subtitle: "La mayoría de las marcas convierten al 1-2%. Veamos qué puede hacer la tuya.",
            cta: "Reservar mi auditoría gratuita del sitio web",
            whatsappMessage: "Hola Mr. Doğukan, me pongo en contacto con usted para mi solicitud de auditoría gratuita de sitio web."
        },
        problemSolution: {
            titlePart1: "Tienes tráfico pero",
            titlePart2: "Tu sitio no convierte.",
            subtitle: "Obtienes tráfico sólido. Tus productos son buenos. Pero tu tasa de conversión se estanca en 1-2%. Has optimizado anuncios, probado titulares, pero falta algo.",
            closing: "El problema no es tu tráfico. El problema es que tu sitio no está optimizado para convertir.",
            step1Title: "Identidad Genérica",
            step1Desc: "Parecer idéntico a la competencia no deja ninguna razón para que los clientes potenciales te elijan.",
            step2Title: "Alta Fricción",
            step2Desc: "Pasos de pago complejos y páginas de carga lenta hacen que pierdas clientes cada segundo.",
            step3Title: "Señales de Confianza Débiles",
            step3Desc: "Una interfaz que no parece moderna y profesional crea dudas y bloquea las ventas.",
            cta: "Obtener Auditoría de Conversión Gratuita"
        },
        portfolio: {
            title: "Trabajos Seleccionados",
            subtitle: "Ejemplos de nuestra búsqueda de la excelencia digital.",
            casesLabel: "CASOS SELECCIONADOS",
            viewCase: "Ver Caso",
            cta: "Iniciar un Proyecto Similar",
            promiseTitle: "Lanza un sitio web que impulse el crecimiento de tu empresa comercial en 30 días",
            promiseDesc: "No solo construimos sitios web hermosos. Auditamos todo tu embudo, identificamos los 3-5 puntos de fricción más grandes y los probamos y mejoramos sistemáticamente.",
            overview: "Resumen",
            problem: "Problema",
            solution: "Solución",
            implementation: "Implementación",
            items: [
                {
                    id: 'new4',
                    title: "TechFlow",
                    category: "SaaS / Automatización",
                    image: "/images/portfolio/terminal.jpg",
                    overview: "Plataforma de gestión de próxima generación para automatizar flujos de trabajo.",
                    problem: "Los procesos manuales y las herramientas dispersas reducían la eficiencia.",
                    solution: "Sistema que unifica todos los procesos comerciales en un panel inteligente.",
                    implementation: ["Integración de IA", "Flujo de trabajo de arrastrar y soltar", "Análisis en tiempo real"],
                    outcome: "Aumento del 65% en la eficiencia operativa."
                },
                {
                    id: 'new5',
                    title: "Orano Cyber",
                    category: "Seguridad / Industrial",
                    image: "/images/portfolio/orano.jpg",
                    overview: "Interfaz digital para sistemas de seguridad industrial nuclear.",
                    problem: "Los protocolos de seguridad críticos estaban ocultos en manuales estáticos.",
                    solution: "Plataforma interactiva de formación y validación 3D.",
                    implementation: ["Simulación 3D", "Acceso Seguro", "UI Técnica"],
                    outcome: "Eficiencia de formación en seguridad mejorada en un 40%."
                },
                {
                    id: 'new6',
                    title: "Mendo Books",
                    category: "Comercio Electrónico / Lujo",
                    image: "/images/portfolio/mendo.jpg",
                    overview: "Librería online premium para adictos a lo visual.",
                    problem: "A las librerías online les faltaba la sensación táctil de navegar en una tienda.",
                    solution: "Experiencia de comercio electrónico visualmente rica y estilo editorial.",
                    implementation: ["Imágenes de Alta Resolución", "Diseños Editoriales", "Transiciones Suaves"],
                    outcome: "Mejores tasas de conversión de su clase para libros de alto precio."
                },
                {
                    id: 'new7',
                    title: "Citrix Racing",
                    category: "Automotriz / Tecnología",
                    image: "/images/portfolio/citrix.jpg",
                    overview: "Escaparate digital de alto rendimiento para Fórmula 1.",
                    problem: "Los datos de telemetría complejos eran difíciles de visualizar para los fans.",
                    solution: "Experiencia narrativa inmersiva basada en datos.",
                    implementation: ["Datos en Tiempo Real", "WebGL 3D", "Panel Interactivo"],
                    outcome: "Mayor participación de los fans y visibilidad de los socios."
                },
                {
                    id: 'new8',
                    title: "MindMarket",
                    category: "Investigación / Interactivo",
                    image: "/images/portfolio/mindmarket.jpg",
                    overview: "Plataforma vibrante que conecta marcas con insights humanos.",
                    problem: "La investigación de mercado parecía estéril y corporativa.",
                    solution: "Diseño lúdico y centrado en el humano con ilustraciones coloridas.",
                    implementation: ["Ilustraciones Personalizadas", "Colores Dinámicos", "UX Amigable"],
                    outcome: "Aumento de 3x en registros de participantes."
                },
                {
                    id: 'new1',
                    title: "Igloo",
                    category: "Web3 / 3D",
                    image: "/images/portfolio/igloo.jpg",
                    overview: "Experiencia web 3D inmersiva para el mundo cripto.",
                    problem: "Falta de una identidad impresionante y moderna para la comunidad en cadena.",
                    solution: "Se creó un mundo 3D minimalista y futurista.",
                    implementation: ["Renderizado WebGL 3D", "Desplazamiento Interactivo", "Diseño de Sonido Atmosférico"],
                    outcome: "Un espacio digital único que los usuarios disfrutan explorar."
                },
                {
                    id: 'new2',
                    title: "Ponpon Mania",
                    category: "Interactivo / Juego",
                    image: "/images/portfolio/ponpon.jpg",
                    overview: "Cómic web interactivo colorido y divertido.",
                    problem: "Aburrimiento del contenido web tradicional y baja interacción.",
                    solution: "Se ofreció una experiencia de lectura gamificada.",
                    implementation: ["Animaciones Canvas", "Interacciones de Personajes", "UI Colorida"],
                    outcome: "Alto tiempo de participación y potencial de intercambio viral."
                },
                {
                    id: 'new3',
                    title: "The Cool Club",
                    category: "Diseño / Cartas",
                    image: "/images/portfolio/coolclub.jpg",
                    overview: "Sitio de exhibición para cartas de juego centradas en el diseño.",
                    problem: "Dificultad para reflejar los detalles del producto y el arte digitalmente.",
                    solution: "Estructura de cuadrícula que destaca las cartas y funciones de zoom detallado.",
                    implementation: ["Galería de Alta Resolución", "Transiciones Suaves", "Filtrado de Colecciones"],
                    outcome: "Una presentación premium que destaca el valor artístico de los productos."
                },
                {
                    id: 1,
                    title: "Neon Pulse",
                    category: "C comercio electrónico",
                    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
                    overview: "Rediseño de sitio web de comercio electrónico centrado en la conversión.",
                    problem: "Los productos eran fuertes pero la estructura del sitio era desordenada. El proceso de compra era complejo para los usuarios móviles.",
                    solution: "Se simplificó la jerarquía de productos. El flujo de compra se hizo más corto y claro.",
                    implementation: ["Diseño mobile-first", "Colocación clara de CTA", "UI enfocada en velocidad y legibilidad"],
                    outcome: "Una experiencia de compra más clara. La marca ganó una estructura más profesional y confiable."
                },
                {
                    id: 2,
                    title: "Apex Finance",
                    category: "Corporativo",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
                    overview: "Experiencia web centrada en la confianza para una plataforma de finanzas corporativas.",
                    problem: "La estructura de contenido compleja estaba dañando la confianza del usuario. A primera vista, la marca no parecía lo suficientemente corporativa.",
                    solution: "Se creó una jerarquía de contenido simple y organizada. La narración de datos se fortaleció visualmente.",
                    implementation: ["Diseño corporativo basado en cuadrícula", "Diseño centrado en la tipografía", "Explicación clara del servicio"],
                    outcome: "Percepción de marca más profesional. Una estructura más clara para los visitantes."
                },
                {
                    id: 3,
                    title: "Echo Valley",
                    category: "Bienes Raíces",
                    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2000&auto=format&fit=crop",
                    overview: "Sitio promocional centrado en lo visual para un proyecto inmobiliario.",
                    problem: "El proyecto era de alta calidad pero su presentación digital era insuficiente. No se estableció ningún vínculo emocional con el visitante.",
                    solution: "Se estableció la narración con imágenes amplias y texto simple.",
                    implementation: ["Imágenes de ancho completo", "Flujo de contenido con desplazamiento", "Uso mínimo de texto"],
                    outcome: "Se fortaleció la percepción premium del proyecto. Se logró una primera impresión más impresionante."
                },
                {
                    id: 4,
                    title: "Oasis Spa",
                    category: "Estilo de Vida",
                    image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop",
                    overview: "Identidad digital tranquila y equilibrada para una marca de bienestar.",
                    problem: "La marca era relajante pero el sitio no lo reflejaba.",
                    solution: "La sensación de la marca se trasladó a lo digital con un lenguaje de diseño minimalista.",
                    implementation: ["Transiciones de color suaves", "UI enfocada en espacio y equilibrio", "Interacciones suaves"],
                    outcome: "Una experiencia de usuario tranquila compatible con la marca. Una postura digital más confiable."
                },
                {
                    id: 5,
                    title: "TechFlow",
                    category: "SaaS",
                    image: "https://images.unsplash.com/photo-1467232031835-42091fb789cb?q=80&w=2000&auto=format&fit=crop",
                    overview: "Landing page clara y orientadora para un producto SaaS.",
                    problem: "El producto era fuerte pero su explicación era compleja.",
                    solution: "Las características se reconstruyeron de manera centrada en el beneficio.",
                    implementation: ["Coincidencia Característica → Beneficio", "Flujo de incorporación claro", "Estructura centrada en CTA"],
                    outcome: "El producto se volvió más comprensible. La orientación del visitante se volvió más clara."
                },
                {
                    id: 6,
                    title: "Urban Bites",
                    category: "Alimentos y Bebidas",
                    image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2000&auto=format&fit=crop",
                    overview: "Experiencia web apetitosa y rápida para una marca de restaurantes.",
                    problem: "La experiencia móvil era débil. Llegar al menú era difícil.",
                    solution: "Se diseñó una estructura visualmente pesada y mobile-first.",
                    implementation: ["Uso de imágenes grandes", "Acceso rápido al menú", "Enfoque en ubicación y contacto"],
                    outcome: "Presentación de marca más apetitosa. Experiencia más cómoda para usuarios móviles."
                }
            ]
        },
        founder: {
            eyebrow: "Doğukan.dizayn",
            title: "Hola, soy Doğukan.",
            body: "Ayudo a las marcas a ofrecer experiencias digitales más claras, rápidas y confiables. Combino la artesanía del diseño con objetivos de rendimiento y conversión para construir landing pages, comercio electrónico y sitios web corporativos de principio a fin.",
            bullets: [
                "Jerarquía clara, mensaje fuerte, conversión medible",
                "Construcción orientada al rendimiento + UI moderna",
                "Sistema escalable y mantenimiento sostenible"
            ],
            cta: "Discutamos tu visión"
        },
        serviceCategories: {
            title: "Explora nuestras categorías de servicios",
            cta: "Obtener Cotización Personalizada",
            whatsappInterest: "Hola, estoy interesado en: ",
            items: {
                software: {
                    label: "Desarrollo de Software",
                    list: [
                        { name: "Desarrollo de Aplicaciones Web", desc: "Desarrollamos aplicaciones web escalables, rápidas y fáciles de usar utilizando tecnologías modernas como React y Node.js." },
                        { name: "App Móvil (iOS/Android)", desc: "Diseñamos y desarrollamos aplicaciones nativas e híbridas de alto rendimiento para iOS y Android." },
                        { name: "Soluciones SaaS", desc: "Construimos arquitecturas en la nube seguras y escalables para modelos de Software como Servicio (SaaS)." },
                        { name: "Infraestructura de Comercio Electrónico", desc: "Creamos sistemas de comercio electrónico orientados a la conversión utilizando Shopify, Webflow o código personalizado." },
                        { name: "Software CRM/ERP Empresarial", desc: "Maximizamos su eficiencia desarrollando software personalizado de gestión de clientes y planificación de recursos." },
                        { name: "Integraciones de API", desc: "Desarrollamos capas de API seguras y rápidas para asegurar que diferentes sistemas de software funcionen perfectamente juntos." },
                        { name: "Análisis de Ciberseguridad", desc: "Probamos la seguridad de sus aplicaciones web y móviles contra ataques cibernéticos y ofrecemos soluciones de mejora." },
                        { name: "Integración de IA", desc: "Integramos ChatGPT o modelos de datos personalizados para añadir inteligencia a sus procesos de negocio." },
                        { name: "DevOps & Automatización", desc: "Configuramos pipelines de CI/CD para acelerar sus procesos de software y automatizar la gestión de servidores." }
                    ]
                },
                design: {
                    label: "Diseño Web",
                    list: [
                        { name: "Diseño UI/UX", desc: "Creamos diseños de interfaz estéticos y funcionales que priorizan la experiencia del usuario." },
                        { name: "Diseño de Landing Page", desc: "Diseñamos páginas de aterrizaje impresionantes y rápidas que ofrecen una alta conversión para sus campañas." },
                        { name: "Diseño Web Corporativo", desc: "Diseñamos sitios web corporativos modernos y confiables que reflejan el prestigio de su marca." },
                        { name: "Diseño Responsivo", desc: "Construimos estructuras web flexibles que se ven perfectas en todos los dispositivos." },
                        { name: "Sistemas de Diseño", desc: "Configuramos bibliotecas de diseño modulares que crean un lenguaje visual sostenible para su marca." },
                        { name: "Logo e Identidad de Marca", desc: "Diseñamos elementos de logo e identidad de marca que formarán su firma en el mundo digital." }
                    ]
                },
                marketing: {
                    label: "Marketing",
                    list: [
                        { name: "Estrategia de Marketing Digital", desc: "Dibujamos una hoja de ruta de crecimiento digital holística basada en datos para llegar a su audiencia." },
                        { name: "Google Ads (SEM)", desc: "Le aseguramos llegar a sus clientes potenciales de la manera más rápida y efectiva." },
                        { name: "Marketing de Contenidos", desc: "Producimos publicaciones de blog, artículos y contenido informativo y persuasivo para su marca." },
                        { name: "Email Marketing", desc: "Diseñamos escenarios de correo electrónico de alto rendimiento que fortalecen el vínculo con sus clientes." },
                        { name: "Optimización de la Tasa de Conversión (CRO)", desc: "Analizamos datos y realizamos mejoras para que los visitantes se conviertan en clientes." }
                    ]
                },
                seo: {
                    label: "SEO",
                    list: [
                        { name: "Auditoría SEO Técnica", desc: "Encontramos y solucionamos errores técnicos para que su sitio sea mejor rastreado por los motores de búsqueda." },
                        { name: "SEO On-Page", desc: "Optimizamos su contenido y estructuras de página según las palabras clave objetivo." },
                        { name: "SEO Local", desc: "Aseguramos que los clientes en su área puedan encontrarlo fácilmente en Google Maps." },
                        { name: "Optimización de Velocidad de Página", desc: "Reducimos los tiempos de carga de su sitio a milisegundos para mejorar la experiencia del usuario." },
                        { name: "Análisis SEO de la Competencia", desc: "Analizamos las estrategias digitales de sus competidores para identificar oportunidades para usted." }
                    ]
                },
                social: {
                    label: "Redes Sociales",
                    list: [
                        { name: "Gestión de Redes Sociales", desc: "Gestionamos profesionalmente su presencia en Instagram, LinkedIn y otras plataformas." },
                        { name: "Configuración y Optimización de Cuentas", desc: "Aumentamos la credibilidad de su marca dando a sus perfiles un aspecto profesional." },
                        { name: "Planificación de Contenido y Calendario", desc: "Creamos calendarios de contenido estratégicos para que su marca permanezca activa en todo momento." },
                        { name: "Publicidad en Redes Sociales", desc: "Brindamos el mayor alcance a su audiencia objetivo con anuncios de Meta y LinkedIn." },
                        { name: "Análisis e Informes", desc: "Analizamos regularmente su rendimiento en redes sociales y presentamos el progreso." }
                    ]
                }
            }
        },
        footer: {
            benefits: "Beneficios",
            results: "Resultados",
            caseStudies: "Casos de Estudio",
            blog: "Blog",
            contact: "Contáctanos",
            rights: "Todos los derechos reservados",
            tagline: "Mejores Diseños en DesignRush",
            company: "Empresa",
            about: "Sobre Nosotros",
            portfolio: "Portafolio",
            servicesTitle: "Servicios",
            quickLinks: "Enlaces Rápidos",
            plans: "Planes",
            faq: "FAQ",
            getInTouch: "Ponte en Contacto",
            email: "Correo",
            phone: "Teléfono",
            address: "Dirección",
            addressValue: "Turquía",
            followUs: "Síguenos",
            newsletter: "Boletín",
            newsletterDesc: "Suscríbete para los últimos proyectos y consejos digitales.",
            subscribe: "Suscribirse",
            emailPlaceholder: "Tu dirección de correo"
        },
        testimonials: {
            title: "Lo Que Dicen Nuestros Clientes",
            subtitle: "Comentarios reales de nuestros valiosos clientes",
            items: [
                {
                    name: "James Wilson",
                    position: "CEO, TechNova",
                    image: "/images/testimonials/customer_english_male.png",
                    rating: 5,
                    text: "Trabajar con Doğukan fue una experiencia fantástica. Nuestro sitio web se completó en solo 3 semanas y las tasas de conversión aumentaron un 180%."
                },
                {
                    name: "Sarah Jenkins",
                    position: "Marketing Director, Bloom",
                    image: "/images/testimonials/customer_english_female.png",
                    rating: 5,
                    text: "La mejor decisión para nuestra tienda de comercio electrónico. El diseño es genial y el rendimiento muy rápido."
                },
                {
                    name: "David Chen",
                    position: "Founder, Zenith",
                    image: "/images/testimonials/customer_english_male_2.png",
                    rating: 5,
                    text: "Los resultados superaron nuestras expectativas. La atención al detalle de Doğukan llevó nuestro negocio al siguiente nivel."
                },
                {
                    name: "Emily Parker",
                    position: "Co-Founder, Artisan",
                    image: "/images/testimonials/customer_english_female_2.png",
                    rating: 5,
                    text: "¡Nuestra landing page ahora realmente convierte! Gracias a la experiencia UX/UI de Doğukan."
                },
                {
                    name: "Michael Brown",
                    position: "Product Manager, Scalar",
                    image: "/images/testimonials/customer_english_male_3.png",
                    rating: 5,
                    text: "Hizo un trabajo increíble para nuestra plataforma. Diseño moderno, rendimiento rápido e interfaz fácil de usar."
                }
            ]
        }
    },
};

export const LanguageProvider = ({ children }) => {
    // Initialize from localStorage if available, otherwise default to 'tr'
    const [language, setLanguage] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('language') || 'tr';
        }
        return 'tr';
    });

    useEffect(() => {
        const detectLanguage = async () => {
            // If language is already set in localStorage, don't overwrite it automatically
            if (localStorage.getItem('language')) {
                return;
            }

            try {
                const response = await fetch('https://ipapi.co/json/');
                if (!response.ok) throw new Error('Location fetch failed');

                const data = await response.json();
                const countryCode = data.country_code;

                let detectedLang = 'en'; // Default fallback

                // Map country codes to languages
                if (countryCode === 'TR') {
                    detectedLang = 'tr';
                } else if (['DE', 'AT', 'LI', 'CH'].includes(countryCode)) {
                    detectedLang = 'de';
                } else if (countryCode === 'IT') {
                    detectedLang = 'it';
                } else if (['ES', 'MX', 'AR', 'CO', 'PE', 'CL', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY'].includes(countryCode)) {
                    detectedLang = 'es';
                } else if (['SA', 'AE', 'EG', 'QA', 'KW', 'BH', 'OM', 'LB', 'JO', 'IQ', 'YE', 'SY', 'PS', 'DZ', 'MA', 'TN', 'LY', 'SD', 'MR', 'SO', 'KM', 'DJ'].includes(countryCode)) {
                    detectedLang = 'ar';
                } else if (['US', 'GB', 'CA', 'AU', 'IE', 'NZ'].includes(countryCode)) {
                    detectedLang = 'en';
                }

                // Check if the detected language is actually supported
                if (translations[detectedLang]) {
                    setLanguage(detectedLang);
                    localStorage.setItem('language', detectedLang);
                } else {
                    // Fallback to English for unsupported countries
                    setLanguage('en');
                    localStorage.setItem('language', 'en');
                }

            } catch (error) {
                console.error('Auto-language detection failed:', error);
                // On error, we just stay with the default (or could fallback to EN)
            }
        };

        detectLanguage();
    }, []);

    // Wrapper to update both state and localStorage
    const updateLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem('language', lang);
    };

    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language];

        // Fallback to English if language key is empty or missing (simple fallback)
        if (!value || Object.keys(value).length === 0) {
            value = translations['en'];
        }

        for (let k of keys) {
            value = value?.[k];
        }

        // If value is missing and we are not in EN, try EN
        if (!value && language !== 'en') {
            let enValue = translations['en'];
            for (let k of keys) {
                enValue = enValue?.[k];
            }
            if (enValue) return enValue;
        }

        return value || key;
    };

    // Helper to get array/object data directly (for map operations)
    // Effectively t() can return objects/arrays too, so this is just semantic
    const getData = (key) => t(key);

    return (
        <LanguageContext.Provider value={{ language, setLanguage: updateLanguage, t, getData }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
