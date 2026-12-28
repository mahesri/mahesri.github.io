(() => {
  const words = {
    "Language":"Bahasa","Home":"Beranda","About Me":"Tentang Saya","Services":"Layanan","Contact":"Kontak",
    "PHP DEVELOPER · CONTENT CREATOR · TECH ENTHUSIAST":"PHP DEVELOPER · CONTENT CREATOR · PENGGEMAR TEKNOLOGI",
    "I Build for the Web.":"Bikin website.","I Create for People.":"Bercerita lewat konten.",
    "Hello, I'm Readi — a PHP developer and content creator. I build web experiences and create content, sharing ideas shaped by technology and creativity.":"Hai, saya Readi, PHP developer sekaligus content creator. Sehari-hari saya membuat website dan konten seputar teknologi dan kreativitas.",
    "Explore My Services":"Lihat Layanan","More About Me":"Kenalan Yuk","Contact Me":"Hubungi Saya",
    "GET TO KNOW ME":"KENALAN YUK","Code, Content & Curiosity":"Ngoding, Ngonten, Ngulik",
    "Readi here. I am a PHP developer, content creator, and tech enthusiast with more than six years of experience in social media. My work in the creative industry has also helped me develop skills in copywriting, digital content, and communication.":"Saya Readi, PHP developer dan content creator yang sudah lebih dari enam tahun berkecimpung di media sosial. Dari industri kreatif, saya belajar banyak soal copywriting, konten digital, dan komunikasi.",
    "I hold a bachelor's degree in Informatics Engineering. My interest in technology began in 2019, when I started exploring how to build web-based systems.":"Saya lulusan S1 Teknik Informatika. Ketertarikan pada teknologi dimulai tahun 2019, waktu pertama kali belajar membuat sistem berbasis web.",
    "I enjoy combining creative ideas with technical solutions to create meaningful digital experiences.":"Yang paling saya suka: mengubah ide kreatif menjadi karya digital yang benar-benar berguna.","Let's connect":"Yuk, ngobrol",
    "WHAT I CAN DO":"YANG BISA SAYA BANTU","My Services":"Layanan","Creative services designed to bring your ideas to life.":"Dari website sampai konten, saya siap bantu mewujudkan idemu.",
    "Web Development":"Pembuatan Website","Custom, responsive websites built for your personal brand or business.":"Website untuk personal brand atau bisnismu, nyaman dibuka di HP maupun laptop.",
    "Videography & Content":"Videografi & Konten","Video content for personal profiles, product presentations, and social media.":"Video profil, promosi produk, dan konten media sosial.",
    "Social Media Management":"Kelola Media Sosial","Content planning and account management for Instagram, TikTok, and Facebook.":"Perencanaan konten dan pengelolaan akun Instagram, TikTok, dan Facebook.",
    "Photography & Event Coverage":"Foto & Dokumentasi Acara","Photography for products, weddings, and event documentation.":"Foto produk, pernikahan, dan dokumentasi berbagai acara.",
    "Pricing varies with project scope and deliverables; contact me for a custom quote.":"Harga menyesuaikan kebutuhan proyek. Hubungi saya untuk penawaran yang pas.",
    "HAVE A PROJECT IN MIND?":"PUNYA RENCANA PROYEK?","Let's Talk":"Yuk, Ngobrol","Have an idea or project? I'd love to hear from you.":"Ceritakan idemu, nanti kita bahas bareng.",
    "Let's create something meaningful.":"Mulai dari obrolan dulu.","Tell me about your idea, project, or collaboration. We can discuss how to bring it to life.":"Mau bikin proyek atau kolaborasi? Kirim gambaran singkatnya, lalu kita cari cara terbaik untuk mewujudkannya.",
    "I’m currently based in Yogyakarta, Indonesia. Here are a few selected projects from my portfolio.":"Based di Yogyakarta. Ini beberapa project yang pernah digarap.",
    "01 · WEB DEVELOPMENT":"01 · WEBSITE","Career Recommendation System":"Sistem Rekomendasi Karier","A web-based decision support system that helps you explore and rank career options using the Analytic Hierarchy Process (AHP).":"Sistem berbasis web yang membantu membandingkan dan mengurutkan pilihan karier dengan metode Analytic Hierarchy Process (AHP).",
    "02 · VIDEOGRAPHY":"02 · VIDEOGRAFI","Video & Content":"Video & Konten","Video storytelling for personal profiles, products, and social media.":"Video profil, produk, dan cerita untuk media sosial.",
    "03 · SOCIAL MEDIA":"03 · MEDIA SOSIAL","Social Content":"Konten Media Sosial","Creative content and account support for Instagram, TikTok, and Facebook.":"Konten kreatif dan pengelolaan akun Instagram, TikTok, dan Facebook.",
    "04 · PHOTOGRAPHY":"04 · FOTOGRAFI","Photo & Event Work":"Foto & Acara","Product, wedding, and event photography documentation.":"Foto produk, pernikahan, dan dokumentasi acara.",
    "Your Name":"Nama","Enter your name":"Nama kamu","Email Address":"Email","Phone Number (Optional)":"Nomor HP (opsional)","Enter your phone number":"Contoh: 0812 3456 7890","Your Message":"Pesan","Tell me about your project":"Ceritakan proyekmu di sini","Send a Message":"Kirim Pesan",
    "Creative ideas. Thoughtful solutions. Meaningful experiences.":"Ide kreatif, solusi yang tepat, hasil yang berkesan.",
    "Sending your message…":"Sedang mengirim pesan…","Thanks! Your message was sent. I’ll get back to you soon.":"Terima kasih! Pesanmu sudah terkirim. Saya akan segera membalas.",
    "Sorry, your message could not be sent. Please try again in a moment.":"Maaf, pesanmu gagal terkirim. Coba lagi sebentar, ya.","The email service is unavailable right now. Please try again later.":"Layanan email sedang bermasalah. Coba lagi nanti, ya.",
    "IDR 2.000.000–10.000.000":"Rp2 juta–Rp10 juta","IDR 300.000–1.000.000":"Rp300 ribu–Rp1 juta","IDR 300.000–1.500.000":"Rp300 ribu–Rp1,5 juta","you@example.com":"nama@email.com",
    "Riyadi. All rights reserved.":"Riyadi. Semua hak dilindungi.",
    "Open navigation menu":"Buka menu navigasi","Close navigation menu":"Tutup menu navigasi","Main navigation":"Navigasi utama","Scroll to About Me":"Gulir ke Tentang Saya",
    "Selected project work":"Pilihan proyek","Previous project":"Proyek sebelumnya","Choose a project":"Pilih proyek","Show project 1":"Tampilkan proyek 1","Show project 2":"Tampilkan proyek 2","Show project 3":"Tampilkan proyek 3","Show project 4":"Tampilkan proyek 4","Pause slideshow":"Jeda tayangan","Play slideshow":"Putar tayangan"
  };
  const attrs={"Open navigation menu":"Buka menu navigasi","Close navigation menu":"Tutup menu navigasi","Main navigation":"Navigasi utama","Riyadi Home":"Beranda Riyadi","Scroll to About Me":"Gulir ke Tentang Saya","Selected project work":"Pilihan proyek","Previous project":"Proyek sebelumnya","Choose a project":"Pilih proyek","Show project 1":"Tampilkan proyek 1","Show project 2":"Tampilkan proyek 2","Show project 3":"Tampilkan proyek 3","Show project 4":"Tampilkan proyek 4","Pause slideshow":"Jeda tayangan","Play slideshow":"Putar tayangan","Next project":"Lihat proyek berikutnya"};
  const saved=localStorage.getItem("site-language");
  let lang=(saved==="id"||saved==="en")?saved:((navigator.language||"").toLowerCase().startsWith("id")?"id":"en");
  const english=new WeakMap();
  const collect=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const out=[];while(w.nextNode())out.push(w.currentNode);return out;};
  const label=document.createElement("label");label.className="language-switch";label.innerHTML='<span>Language</span><select aria-label="Choose language"><option value="en">English</option><option value="id">Bahasa Indonesia</option></select>';
  const select=label.querySelector("select");select.value=lang;
  const nav=document.getElementById("navbar-nav");if(nav)nav.parentNode.insertBefore(label,nav);
  const apply=()=>{
    document.documentElement.lang=lang;
    collect().forEach(node=>{let original=english.get(node);if(original===undefined){original=node.nodeValue.replace(/\s+/g," ").trim();english.set(node,original);}if(words[original]){const lead=node.nodeValue.match(/^\s*/)?.[0]||"";const tail=node.nodeValue.match(/\s*$/)?.[0]||"";node.nodeValue=lead+(lang==="id"?words[original]:original)+tail;}});
    document.querySelectorAll("[aria-label]").forEach(el=>{if(!el.dataset.englishAria)el.dataset.englishAria=el.getAttribute("aria-label");const v=el.dataset.englishAria;if(attrs[v])el.setAttribute("aria-label",lang==="id"?attrs[v]:v);});
    document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el=>{if(!el.dataset.englishPlaceholder)el.dataset.englishPlaceholder=el.placeholder;const v=el.dataset.englishPlaceholder;const pair=Object.entries(words).find(([k])=>k===v);if(pair)el.placeholder=lang==="id"?pair[1]:v;});
    document.title=lang==="id"?"Riyadi — PHP Developer & Content Creator":"Ready me by Riyadi.dev";
    const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=lang==="id"?"Portofolio Riyadi, PHP developer dan content creator di Yogyakarta. Melayani pembuatan website, video, foto, dan pengelolaan media sosial.":"Riyadi is a PHP developer, content creator, and tech enthusiast building for the web and sharing creative ideas.";
    select.setAttribute("aria-label",lang==="id"?"Pilih bahasa":"Choose language");
    label.querySelector("span").textContent=lang==="id"?"Bahasa":"Language";
  };
  select.addEventListener("change",()=>{lang=select.value;localStorage.setItem("site-language",lang);apply();});
  apply();
  // script.js sets these labels in English whenever their state changes
  document.querySelectorAll("#hamburger-menu,[data-project-pause]").forEach(el=>new MutationObserver(()=>{const v=el.getAttribute("aria-label");if(!attrs[v])return;el.dataset.englishAria=v;if(lang==="id")el.setAttribute("aria-label",attrs[v]);}).observe(el,{attributes:true,attributeFilter:["aria-label"]}));
  const status=document.getElementById("form-status");if(status)new MutationObserver(()=>{const raw=status.textContent.trim();if(lang==="id"){const match=Object.entries(words).find(([en])=>en===raw);if(match&&match[1]!==raw)status.textContent=match[1];}else{const match=Object.entries(words).find(([,id])=>id===raw);if(match)status.textContent=match[0];}}).observe(status,{childList:true,characterData:true,subtree:true});
})();
