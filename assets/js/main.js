document.addEventListener('DOMContentLoaded',function(){
  // year in footer
  var y=new Date().getFullYear();
  ['year','year-2','year-3','year-4','year-5'].forEach(function(id){
    var el=document.getElementById(id); if(el) el.textContent=y;
  });

  // responsive nav
  var btn=document.querySelector('.nav-toggle');
  var nav=document.querySelector('.site-nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      if(nav.style.display==='flex'){nav.style.display='none';btn.textContent='☰'}
      else{nav.style.display='flex';nav.style.flexDirection='column';btn.textContent='✕'}
    });
  }

  // simple form handling (local)
  var form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=form.name.value.trim();
      var phone=form.phone.value.trim();
      var email=form.email.value.trim();
      var msg=form.message.value.trim();
      if(!name||!phone||!msg){alert('Пожалуйста, заполните обязательные поля.');return}
      alert('Спасибо, сообщение принято. Мы свяжемся с вами в ближайшее время.');
      form.reset();
    });
  }

  /* Language switcher: update text nodes with data-i18n attributes */
  var translations = {
    et: {
      'nav.home':'Kodu','nav.about':'Meist','nav.services':'Teenused','nav.projects':'Projektid','nav.contact':'Kontakt',
      'hero.title':'Ehitus ja remont võtmed kätte — Dysmas Ehitus OÜ','hero.lead':'Täisteenus ehitus- ja viimistlustööd kogu Eestis: alustades vundamendist kuni objekti üleandmiseni.','hero.cta':'Võta ühendust',
      'advantages.title':'Meie eelised','advantages.p1.title':'Professionaalsus','advantages.p1.lead':'Kogenud meeskond tagab kvaliteedi ja tähtajaks.','advantages.p2.title':'Võtmed kätte','advantages.p2.lead':'Alates projektist kuni lõpliku üleandmiseni.','advantages.p3.title':'Garantii','advantages.p3.lead':'Kasutame sertifitseeritud materjale ja anname garantiid.','advantages.p4.title':'Kogu Eesti','advantages.p4.lead':'Tegutseme nii Tallinnas kui ka regioonides.',
      'services.title':'Lühike teenuste ülevaade','page.services.title':'Lühike teenuste ülevaade','page.services.lead':'Täielik teenuste nimekiri.','services.s1.title':'Ehitustööd','services.s1.lead':'Vundamendid, müürid, betoon ja puitkonstruktsioonid.','services.s1.li1':'Ehitus- ja viimistlustööd','services.s1.li2':'Hoone rekonstrueerimine','services.s1.li3':'Korterite remont','services.s1.li4':'Vundamendid','services.s1.li5':'Kladka','services.s1.li6':'Betoonitööd','services.s1.li7':'Fassaadi soojustamine','services.s1.li8':'Katuse tööd','services.s1.li9':'Puitkonstruktsioonid','services.s1.li10':'Ehitise laiendused','services.s2.title':'Sisemised tööd','services.s2.lead':'Viimistlus, värvimine, plaatimine ja põrandad.','services.s2.li1':'Värvimine','services.s2.li2':'Plaaditööd','services.s2.li3':'Vannitoa remont','services.s2.li4':'Aknad ja uksed','services.s2.li5':'Põrandad','services.s2.li6':'Terrassid','services.s2.li7':'Saunad','services.s2.li8':'Varjualused ja abiruumid','services.s3.title':'Sanitaartehnika','services.s3.lead':'Paigaldus, remont ja hädaolukorra tööd.','services.s3.li1':'Toru paigaldus ja vahetus','services.s3.li2':'Avarii-tööd','services.s3.li3':'Veearvesti vahetus','services.s3.li4':'Vee- ja kanalisatsioonisüsteemid','services.cta':'Kõik teenused',
      'projects.title':'Valitud projektid','page.projects.title':'Valitud projektid','page.projects.lead':'Galerii lõpetatud töödest ja projektikirjeldused.','projects.p1.title':'Elamu rekonstrueerimine','projects.p1.lead':'Täielik rekonstrueerimine ja uuendus.','projects.p1.meta':'Tallinn — 2024','projects.p2.title':'Korteri remont','projects.p2.lead':'Disainilahendustega sisekujundus.','projects.p2.meta':'Tartu ��� 2023','projects.p3.title':'Vundament ja terrass','projects.p3.lead':'Vundamendi valamine ja terrassi paigaldus.','projects.p3.meta':'Harju maakond — 2024','projects.cta':'Vaata kõiki projekte',
      'page.about.title':'Meist','page.about.lead':'Professionaalne ehitusettevõte täisteenusega.','page.about.h2.info':'Ettevõtte info','page.about.p1':'Dysmas Ehitus OÜ on kvalifitseeritud spetsialistide meeskond, mis pakub terviklikke ehitus- ja remondilahendusi. Me teenindame eraisikuid ja ettevõtteid ning tagame kvaliteedikontrolli igal etapil.','page.about.h3.experience':'Kogemus','page.about.p2':'Suur kogemus hoonete rekonstrueerimisel, uute objektide ehitamisel ja siseviimistlusel. Paljud edukad projektid Tallinnas ja üle Eesti.','page.about.h3.values':'Meie väärtused','page.about.li1':'Kvaliteet ja vastutus','page.about.li2':'Ausus ja läbipaistvus','page.about.li3':'Tähtaegadest kinnipidamine','page.about.li4':'Individuaalne lähenemine igale projektile','page.about.p3':'Me teostame töid alates vundamendist kuni lõpliku üleandmiseni, sealhulgas projekteerimine ja lõppviimistlus.','page.about.h3.regions':'Töö üle kogu Eesti','page.about.p4':'Võtame projekte vastu igas piirkonnas. Meie logistika ja mobiilsed meeskonnad võimaldavad kiiret tööde alustamist.',
      'page.contact.title':'Kontaktid','page.contact.lead':'Võtke meiega ühendust, et saada hinnapakkumine ja konsultatsioon.','contact.info.h2':'Kontaktandmed','contact.info.address':'Aadress: Mahtra 2-15 Tallinn, 13811','contact.info.phone':'Martin: 55908490','contact.info.email':'Email: dismasehitus@gmail.com','contact.hours.h3':'Lahtiolekuajad','contact.hours.schedule':'E-R: 08:00 — 18:00','contact.form.h2':'Kontaktvorm','contact.form.label.name':'Teie nimi','contact.form.label.phone':'Telefon','contact.form.label.email':'Email','contact.form.label.message':'Sõnum','contact.form.submit':'Saada','contact.form.note':'Kohaliku vormi puhul seadistage saatmiseks server või kasutage välisteenust.',
      'footer.company':'Dysmas Ehitus OÜ','footer.address':'Aadress: Mahtra 2-15 Tallinn, 13811','footer.phone':'Martin: 55908490','footer.email':'Email: dismasehitus@gmail.com'
    },
    ru: {
      'nav.home':'Главная','nav.about':'О нас','nav.services':'Услуги','nav.projects':'Проекты','nav.contact':'Контакты',
      'hero.title':'Строительство и ремонт под ключ — Dysmas Ehitus OÜ','hero.lead':'Полный спектр строительно-отделочных работ по всей Эстонии: от фундамента до сдачи объекта.','hero.cta':'Связаться с нам��',
      'advantages.title':'Наши преимущества','advantages.p1.title':'Профессионализм','advantages.p1.lead':'Опытная команда мастеров и менеджеров обеспечивает высокое качество в срок.','advantages.p2.title':'Работа под ключ','advantages.p2.lead':'От проектирования и фундамента до финальной отделки и сдачи объекта.','advantages.p3.title':'Гарантия','advantages.p3.lead':'Используем сертифицированные материалы. Гарантия на выполненные работы.','advantages.p4.title':'Работа по всей Эстонии','advantages.p4.lead':'Проекты в Таллинне и регионах — мобильная и оперативная бригада.',
      'services.title':'Краткий обзор услуг','page.services.title':'Краткий обзор услуг','page.services.lead':'Полный перечень направлений работ.','services.s1.title':'Общестроительные работы','services.s1.lead':'Фундаменты, кладка, бетонные работы, деревянные конструкции и пристройки.','services.s1.li1':'Строительные и отде��очные работы','services.s1.li2':'Реконструкция зданий','services.s1.li3':'Ремонт квартир','services.s1.li4':'Фундаменты','services.s1.li5':'Кладка','services.s1.li6':'Бетонные работы','services.s1.li7':'Утепление фасадов','services.s1.li8':'Кровельные работы','services.s1.li9':'Деревянные конструкции','services.s1.li10':'Пристройки','services.s2.title':'Внешняя и внутренняя отделка','services.s2.lead':'Внутренняя и внешняя отделка: малярные, плиточные и другие финишные работы.','services.s2.li1':'Малярные работы','services.s2.li2':'Плиточные работы','services.s2.li3':'Ремонт ванных комнат','services.s2.li4':'Установка окон и дверей','services.s2.li5':'Полы','services.s2.li6':'Террасы','services.s2.li7':'Сауны','services.s2.li8':'Навесы и хозяйственные постройки','services.s3.title':'Сантехнические работы','services.s3.lead':'Монтаж и замена труб, аварийные работы, водоснабжение и канализация.','services.s3.li1':'Монтаж и замена труб','services.s3.li2':'Аварийные сантехнические работы','services.s3.li3':'Замена водомеров','services.s3.li4':'Системы водоснабжения и канализации','services.cta':'Все услуги',
      'projects.title':'Выборочные проекты','page.projects.title':'Выборочные проекты','page.projects.lead':'Галерея выполненных работ и описание проектов.','projects.p1.title':'Реконструкция жилого дома','projects.p1.lead':'Полная реконструкция: замена коммуникаций, утепление фасада, новая кровля и внутренняя отделка.','projects.p1.meta':'Таллинн — 2024','projects.p2.title':'Ремонт квартиры','projects.p2.lead':'Дизайнерская отделка, демонтаж перегородок, новая сантехника и плитка.','projects.p2.meta':'Тарту — 2023','projects.p3.title':'Фундамент и терраса','projects.p3.lead':'Заливка фундамента, армирование и монтаж террасы из термодерева.','projects.p3.meta':'Харьюмаа — 2024','projects.cta':'Смотреть все проекты',
      'page.about.title':'О компании','page.about.lead':'Профессиональная строительная компания с полным циклом работ.','page.about.h2.info':'Информация о компании','page.about.p1':'Dysmas Ehitus OÜ — команда квалифицированных специалистов, предлагающая комплексные решения в строительстве и ремонте. Мы работаем с частными и коммерческими объектами, обеспечивая контроль качества на каждом этапе.','page.about.h3.experience':'Опыт работы','page.about.p2':'Большой опыт в реконструкции зданий, строительстве новых объектов, внутренней отделке и инженерных системах. Реализовано множество успешных проектов в Таллинне и по всей Эстонии.','page.about.h3.values':'Наши ценности','page.about.li1':'Качество и ответственность','page.about.li2':'Честность и прозрачность','page.about.li3':'Соблюдение сроков','page.about.li4':'Индивидуальный подход к каждому проекту','page.about.p3':'Мы выполняем раб��ты от фундамента до сдачи «под ключ», включая проектирование, согласования, контроль подрядчиков и финальную отделку.','page.about.h3.regions':'Работа по всей Эстонии','page.about.p4':'Мы готовы взять проект в любом регионе. Наша логистика и мобильные бригады позволяют быстро начать работы в нужной локации.',
      'page.contact.title':'Контакты','page.contact.lead':'Свяжитесь с нами для оценки проекта и консультации.','contact.info.h2':'Контактная информация','contact.info.address':'Адрес: Mahtra 2-15 Tallinn, 13811','contact.info.phone':'Martin: 55908490','contact.info.email':'Email: dismasehitus@gmail.com','contact.hours.h3':'Часы работы','contact.hours.schedule':'Пн-Пт: 08:00 — 18:00','contact.form.h2':'Форма обратной связи','contact.form.label.name':'Ваше имя','contact.form.label.phone':'Телефон','contact.form.label.email':'Email','contact.form.label.message':'Сообщение','contact.form.submit':'Отправить','contact.form.note':'Форма локальная — для отправки настройте серверную обработку или используйте внешний сервис.',
      'footer.company':'Dysmas Ehitus OÜ','footer.address':'Address: Mahtra 2-15 Tallinn, 13811','footer.phone':'Martin: 55908490','footer.email':'Email: dismasehitus@gmail.com'
    },
    en: {
      'nav.home':'Home','nav.about':'About','nav.services':'Services','nav.projects':'Projects','nav.contact':'Contact',
      'hero.title':'Construction and renovation turnkey — Dysmas Ehitus OÜ','hero.lead':'Full range of construction and finishing works across Estonia: from foundation to handover.','hero.cta':'Contact us',
      'advantages.title':'Our advantages','advantages.p1.title':'Professionalism','advantages.p1.lead':'Experienced team of craftsmen and managers ensures high quality on time.','advantages.p2.title':'Turnkey delivery','advantages.p2.lead':'From design and foundation to final finishing and handover.','advantages.p3.title':'Warranty','advantages.p3.lead':'We use certified materials. Warranty on completed work.','advantages.p4.title':'Across Estonia','advantages.p4.lead':'Projects in Tallinn and regions — mobile and responsive teams.',
      'services.title':'Services overview','page.services.title':'Services overview','page.services.lead':'Full list of services.','services.s1.title':'General construction','services.s1.lead':'Foundations, masonry, concrete work and wooden structures.','services.s1.li1':'Construction and finishing works','services.s1.li2':'Building reconstruction','services.s1.li3':'Apartment renovations','services.s1.li4':'Foundations','services.s1.li5':'Masonry','services.s1.li6':'Concrete works','services.s1.li7':'Facade insulation','services.s1.li8':'Roofing works','services.s1.li9':'Wooden structures','services.s1.li10':'Extensions','services.s2.title':'Interior finishing','services.s2.lead':'Finishing works: painting, tiling and other finishing tasks.','services.s2.li1':'Painting','services.s2.li2':'Tiling','services.s2.li3':'Bathroom renovation','services.s2.li4':'Windows and doors','services.s2.li5':'Floors','services.s2.li6':'Terraces','services.s2.li7':'Saunas','services.s2.li8':'Sheds and outbuildings','services.s3.title':'Plumbing','services.s3.lead':'Installation, replacement and emergency plumbing works.','services.s3.li1':'Pipe installation and replacement','services.s3.li2':'Emergency plumbing works','services.s3.li3':'Water meter replacement','services.s3.li4':'Water and sewage systems','services.cta':'All services',
      'projects.title':'Selected projects','page.projects.title':'Selected projects','page.projects.lead':'Gallery of completed works and project descriptions.','projects.p1.title':'Residential reconstruction','projects.p1.lead':'Full reconstruction: system replacements, facade insulation, new roof and interior finishing.','projects.p1.meta':'Tallinn — 2024','projects.p2.title':'Apartment renovation','projects.p2.lead':'Designer finishes, partition demolition, new plumbing and tiling.','projects.p2.meta':'Tartu — 2023','projects.p3.title':'Foundation & terrace','projects.p3.lead':'Foundation pouring, reinforcement and terrace installation.','projects.p3.meta':'Harju county — 2024','projects.cta':'See all projects',
      'page.about.title':'About','page.about.lead':'Professional construction company with full-service offering.','page.about.h2.info':'Company information','page.about.p1':'Dysmas Ehitus OÜ is a team of qualified professionals providing comprehensive construction and renovation solutions. We serve private and commercial clients and ensure quality control at every stage.','page.about.h3.experience':'Experience','page.about.p2':'Extensive experience in building reconstruction, new construction and interior finishing. Many successful projects in Tallinn and across Estonia.','page.about.h3.values':'Our values','page.about.li1':'Quality and responsibility','page.about.li2':'Honesty and transparency','page.about.li3':'Meeting deadlines','page.about.li4':'Individual approach to each project','page.about.p3':'We carry out works from foundation to final handover, including design and finishing.','page.about.h3.regions':'Working across Estonia','page.about.p4':'We accept projects in any region. Our logistics and mobile teams allow quick project starts.',
      'page.contact.title':'Contact','page.contact.lead':'Get in touch for a project estimate and consultation.','contact.info.h2':'Contact information','contact.info.address':'Address: Mahtra 2-15 Tallinn, 13811','contact.info.phone':'Martin: 55908490','contact.info.email':'Email: dismasehitus@gmail.com','contact.hours.h3':'Opening hours','contact.hours.schedule':'Mon-Fri: 08:00 — 18:00','contact.form.h2':'Contact form','contact.form.label.name':'Your name','contact.form.label.phone':'Phone','contact.form.label.email':'Email','contact.form.label.message':'Message','contact.form.submit':'Send','contact.form.note':'Local form — set up server processing or use an external service to submit.',
      'footer.company':'Dysmas Ehitus OÜ','footer.address':'Address: Mahtra 2-15 Tallinn, 13811','footer.phone':'Martin: 55908490','footer.email':'Email: dismasehitus@gmail.com'
    }
  };

  function applyLang(lang){
    var elems=document.querySelectorAll('[data-i18n]');
    elems.forEach(function(el){
      var key=el.getAttribute('data-i18n');
      if(translations[lang] && translations[lang][key]) el.textContent=translations[lang][key];
    });
    // hero specific
    var heroTitle=document.querySelector('.hero-content h1');
    var heroLead=document.querySelector('.hero-content p');
    var heroCta=document.querySelector('.hero-content .btn.primary');
    if(heroTitle && translations[lang]['hero.title']) heroTitle.textContent=translations[lang]['hero.title'];
    if(heroLead && translations[lang]['hero.lead']) heroLead.textContent=translations[lang]['hero.lead'];
    if(heroCta && translations[lang]['hero.cta']) heroCta.textContent=translations[lang]['hero.cta'];

    // some pages use page-* keys for titles/lead
    var pageTitle = document.querySelector('.page-banner h1');
    var pageLead = document.querySelector('.page-banner p');
    if(pageTitle){
      var k = pageTitle.getAttribute('data-i18n') || pageTitle.getAttribute('data-page-i18n');
      if(k && translations[lang] && translations[lang][k]) pageTitle.textContent = translations[lang][k];
      // fallback: check page.* patterns
    }
    if(pageLead){
      var kl = pageLead.getAttribute('data-i18n') || pageLead.getAttribute('data-page-i18n');
      if(kl && translations[lang] && translations[lang][kl]) pageLead.textContent = translations[lang][kl];
    }

    // mark active button
    document.querySelectorAll('.lang-switch button').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-lang')===lang);
    });

    // save
    localStorage.setItem('site-lang', lang);
  }

  // wire language buttons
  var langButtons=document.querySelectorAll('.lang-switch button');
  langButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  // initialize language from storage or browser
  var savedLang = localStorage.getItem('site-lang') || (navigator.language||navigator.userLanguage||'ru').substr(0,2);
  if(!['et','ru','en'].includes(savedLang)) savedLang='ru';
  applyLang(savedLang);

});