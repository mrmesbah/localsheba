/* ==========================================================================
   LOCAL SEBA - Location data
   Division > District > Upazila (> Thana) > Area (Pourashava or Union)

   HOW TO ADD A NEW AREA LATER
   - New district: add an object to the division's `districts` array.
   - New division: add an object to `LOCATION_TREE`.
   - Set `active: false` to show it as "coming soon" (not selectable).
   - Inside an upazila, list the pourashava first, then unions in official serial order.
   - If an upazila has several police thanas (like Char Fasson), give each area a
     `thana` id and list the thanas in the upazila's `thanas` array.
   - Area ids must be unique across the whole country (they are saved with providers).
   ========================================================================== */

(function () {
// Helper to keep the data short: u('id', 'বাংলা', 'English', 'thana')
function u(id, bn, en, thana) { return { id, bn, en, type: 'union', thana: thana || null }; }
function pou(id, bn, en, thana) { return { id, bn, en, type: 'pourashava', thana: thana || null }; }

window.LOCATION_TREE = [
  {
    id: 'barishal', bn: 'বরিশাল', en: 'Barishal', active: true,
    districts: [
      {
        id: 'bhola', bn: 'ভোলা', en: 'Bhola', active: true,
        upazilas: [
          {
            id: 'bhola_sadar', bn: 'ভোলা সদর', en: 'Bhola Sadar',
            areas: [
              pou('bhola_pourashava', 'ভোলা পৌরসভা', 'Bhola Pourashava'),
              u('rajapur', 'রাজাপুর', 'Rajapur'),
              u('purba_ilisha', 'পূর্ব ইলিশা', 'Purba Ilisha'),
              u('paschim_ilisha', 'পশ্চিম ইলিশা', 'Paschim Ilisha'),
              u('kachia', 'কাচিয়া', 'Kachia'),
              u('bapta', 'বাপ্তা', 'Bapta'),
              u('dhania', 'ধনিয়া', 'Dhania'),
              u('shibpur', 'শিবপুর', 'Shibpur'),
              u('alinagar', 'আলীনগর', 'Alinagar'),
              u('char_samaiya', 'চরসামাইয়া', 'Char Samaiya'),
              u('velumia', 'ভেলুমিয়া', 'Bhelumia'),
              u('bheduria', 'ভেদুরিয়া', 'Bheduria'),
              u('uttar_digholdi', 'উত্তর দিঘলদী', 'Uttar Dighaldi'),
              u('dakshin_digholdi', 'দক্ষিণ দিঘলদী', 'Dakshin Dighaldi')
            ]
          },
          {
            id: 'char_fasson', bn: 'চরফ্যাশন', en: 'Char Fasson',
            thanas: [
              { id: 'char_fasson', bn: 'চরফ্যাশন থানা', en: 'Char Fasson Thana' },
              { id: 'shashibhushan', bn: 'শশীভূষণ থানা', en: 'Shashibhushan Thana' },
              { id: 'dularhat', bn: 'দুলারহাট থানা', en: 'Dularhat Thana' },
              { id: 'dakshin_aicha', bn: 'দক্ষিণ আইচা থানা', en: 'Dakshin Aicha Thana' }
            ],
            areas: [
              pou('char_fasson_pourashava', 'চরফ্যাশন পৌরসভা', 'Char Fasson Pourashava', 'char_fasson'),
              u('osmanganj', 'ওসমানগঞ্জ', 'Osmanganj', 'char_fasson'),
              u('aslampur', 'আসলামপুর', 'Aslampur', 'char_fasson'),
              u('char_madras', 'চরমাদ্রাজ', 'Char Madras', 'char_fasson'),
              u('jinnaghar', 'জিন্নাগড়', 'Jinnaghar', 'char_fasson'),
              u('aminabad', 'আমিনাবাদ', 'Aminabad', 'char_fasson'),
              u('omarpur', 'ওমরপুর', 'Omarpur', 'char_fasson'),
              u('char_kalmi', 'চরকলমী', 'Char Kalmi', 'shashibhushan'),
              u('hazariganj', 'হাজারীগঞ্জ', 'Hazariganj', 'shashibhushan'),
              u('rasulpur', 'রসুলপুর', 'Rasulpur', 'shashibhushan'),
              u('ewajpur', 'এওয়াজপুর', 'Ewajpur', 'shashibhushan'),
              u('jahanpur', 'জাহানপুর', 'Jahanpur', 'shashibhushan'),
              u('nilkamal', 'নীলকমল', 'Nilkamal', 'dularhat'),
              u('nurabad', 'নুরাবাদ', 'Nurabad', 'dularhat'),
              u('mujib_nagar', 'মুজিবনগর', 'Mujib Nagar', 'dularhat'),
              u('abubakarpur', 'আবুবকরপুর', 'Abubakarpur', 'dularhat'),
              u('abdullahpur', 'আব্দুল্লাহপুর', 'Abdullahpur', 'dularhat'),
              u('ahmadpur', 'আহম্মদপুর', 'Ahmadpur', 'dularhat'),
              u('char_manika', 'চরমানিকা', 'Char Manika', 'dakshin_aicha'),
              u('kukri_mukri', 'কুকরী মুকরী', 'Kukri Mukri', 'dakshin_aicha'),
              u('nazrul_nagar', 'অধ্যক্ষ নজরুল নগর', 'Adhyaksha Nazrul Nagar', 'dakshin_aicha'),
              u('dhal_char', 'ঢালচর', 'Dhal Char', 'dakshin_aicha')
            ]
          },
          {
            id: 'daulatkhan', bn: 'দৌলতখান', en: 'Daulatkhan',
            areas: [
              pou('daulatkhan_pourashava', 'দৌলতখান পৌরসভা', 'Daulatkhan Pourashava'),
              u('madanpur', 'মদনপুর', 'Madanpur'),
              u('medua', 'মেদুয়া', 'Medua'),
              u('charpata', 'চরপাতা', 'Charpata'),
              u('uttar_joynagar', 'উত্তর জয়নগর', 'Uttar Joynagar'),
              u('dakshin_joynagar', 'দক্ষিণ জয়নগর', 'Dakshin Joynagar'),
              u('char_khalifa', 'চরখলিফা', 'Char Khalifa'),
              u('sayedpur', 'সৈয়দপুর', 'Sayedpur'),
              u('hazipur', 'হাজীপুর', 'Hazipur'),
              u('bhabanipur', 'ভবানীপুর', 'Bhabanipur')
            ]
          },
          {
            id: 'borhanuddin', bn: 'বোরহানউদ্দিন', en: 'Borhanuddin',
            areas: [
              pou('borhanuddin_pourashava', 'বোরহানউদ্দিন পৌরসভা', 'Borhanuddin Pourashava'),
              u('gangapur', 'গঙ্গাপুর', 'Gangapur'),
              u('sachra', 'সাচড়া', 'Sachra'),
              u('borhanuddin_kachia', 'কাচিয়া', 'Kachia'),
              u('hasannagar', 'হাসাননগর', 'Hasannagar'),
              u('tobgi', 'টবগী', 'Tobgi'),
              u('pakshia', 'পক্ষিয়া', 'Pakshia'),
              u('boro_manika', 'বড় মানিকা', 'Boro Manika'),
              u('kutuba', 'কুতুবা', 'Kutuba'),
              u('deula', 'দেউলা', 'Deula')
            ]
          },
          {
            id: 'lalmohan', bn: 'লালমোহন', en: 'Lalmohan',
            areas: [
              pou('lalmohan_pourashava', 'লালমোহন পৌরসভা', 'Lalmohan Pourashava'),
              u('badarpur', 'বদরপুর', 'Badarpur'),
              u('kalma', 'কালমা', 'Kalma'),
              u('charbhuta', 'চরভূতা', 'Charbhuta'),
              u('lalmohan_union', 'লালমোহন', 'Lalmohan'),
              u('farajganj', 'ফরাজগঞ্জ', 'Farajganj'),
              u('paschim_char_umed', 'পশ্চিম চরউমেদ', 'Paschim Char Umed'),
              u('ramaganj', 'রমাগঞ্জ', 'Ramaganj'),
              u('lord_hardinge', 'লর্ড হার্ডিঞ্জ', 'Lord Hardinge'),
              u('dholigournagar', 'ধলীগৌরনগর', 'Dholigournagar')
            ]
          },
          {
            id: 'tazumuddin', bn: 'তজুমদ্দিন', en: 'Tazumuddin',
            areas: [
              u('chandpur', 'চাঁদপুর', 'Chandpur'),
              u('chanchra', 'চাচড়া', 'Chanchra'),
              u('shambhupur', 'শম্ভুপুর', 'Shambhupur'),
              u('sonapur', 'সোনাপুর', 'Sonapur'),
              u('boro_malongchara', 'বড় মলংচড়া', 'Boro Malongchara')
            ]
          },
          {
            id: 'manpura', bn: 'মনপুরা', en: 'Manpura',
            areas: [
              u('monpura', 'মনপুরা', 'Monpura'),
              u('hajirhat', 'হাজিরহাট', 'Hajirhat'),
              u('uttar_sakuchia', 'উত্তর সাকুচিয়া', 'Uttar Sakuchia'),
              u('dakshin_sakuchia', 'দক্ষিণ সাকুচিয়া', 'Dakshin Sakuchia')
            ]
          }
        ]
      }
    ]
  }
];
})();

/* --------------------------------------------------------------------------
   Lookup helpers built from the tree
   -------------------------------------------------------------------------- */
(function buildLocationIndex() {
  const areas = {};      // areaId -> { area, upazila, district, division }
  const upazilas = {};   // upazilaId -> { upazila, district, division }
  window.LOCATION_TREE.forEach(division => {
    division.districts.forEach(district => {
      district.upazilas.forEach(upazila => {
        upazilas[upazila.id] = { upazila, district, division };
        upazila.areas.forEach(area => {
          areas[area.id] = { area, upazila, district, division };
        });
      });
    });
  });

  // Old ids saved by earlier versions of the app
  const LEGACY_IDS = { ilisha: 'purba_ilisha' };

  window.LocationData = {
    tree: window.LOCATION_TREE,
    getArea(id) { return areas[LEGACY_IDS[id] || id] || null; },
    getUpazila(id) { return upazilas[id] || null; },
    allAreas() { return Object.values(areas); },
    normalizeId(id) { return LEGACY_IDS[id] || id; },

    // Selection value: 'all' | 'upz:<upazilaId>' | '<areaId>'
    matches(selection, areaId) {
      if (!selection || selection === 'all') return true;
      const info = areas[LEGACY_IDS[areaId] || areaId];
      if (selection.startsWith('upz:')) return !!info && info.upazila.id === selection.slice(4);
      return (LEGACY_IDS[areaId] || areaId) === (LEGACY_IDS[selection] || selection);
    },

    // Short label for an area, e.g. "বাপ্তা ইউনিয়ন, ভোলা সদর"
    areaLabel(id, lang) {
      const info = areas[LEGACY_IDS[id] || id];
      if (!info) return '';
      const name = info.area[lang] || info.area.bn;
      if (info.area.type === 'pourashava') return name;
      const suffix = lang === 'bn' ? ' ইউনিয়ন' : ' Union';
      return `${name}${suffix}, ${info.upazila[lang] || info.upazila.bn}`;
    },

    // Label for any selection value
    selectionLabel(selection, lang) {
      if (!selection || selection === 'all') {
        const d = window.LOCATION_TREE[0].districts[0];
        return lang === 'bn' ? `${d.bn} জেলা (সব এলাকা)` : `${d.en} District (All areas)`;
      }
      if (selection.startsWith('upz:')) {
        const info = upazilas[selection.slice(4)];
        if (!info) return '';
        return lang === 'bn' ? `${info.upazila.bn} উপজেলা (সব)` : `${info.upazila.en} Upazila (All)`;
      }
      return this.areaLabel(selection, lang);
    },

    // <option> list grouped by upazila, for form dropdowns
    optionsHTML(selectedId, lang) {
      return window.LOCATION_TREE.map(division => division.districts.filter(d => d.active).map(district =>
        district.upazilas.map(upazila => `
          <optgroup label="${upazila[lang] || upazila.bn}">
            ${upazila.areas.map(a => `<option value="${a.id}" ${a.id === (LEGACY_IDS[selectedId] || selectedId) ? 'selected' : ''}>${a[lang] || a.bn}${a.type === 'union' ? (lang === 'bn' ? ' ইউনিয়ন' : ' Union') : ''}</option>`).join('')}
          </optgroup>`).join('')
      ).join('')).join('');
    }
  };
})();
