/**
 * RECKLESS Egyptian Governorates & Detailed Districts / Areas Matrix
 */

export interface GovernorateLocations {
  name: string;
  districts: string[];
}

export const EGYPT_GOVERNORATES: GovernorateLocations[] = [
  {
    name: 'Cairo',
    districts: [
      'New Cairo / Tagamoa (1st, 3rd, 5th Settlement, Beit El Watan)',
      'Nasr City (Abbas El Akkad, Makram Ebeid, City Stars)',
      'Heliopolis / Masr El Gedida (Korba, Roxy, Merghany, Almaza)',
      'Maadi / Degla / Sarayat / Zahraa El Maadi',
      'Zamalek / Gezira Island',
      'Downtown / Wust El Balad / Tahrir / Garden City',
      'Mokattam / Uplands / Hadaba Wosta',
      'Shorouk City',
      'Madinaty',
      'Rehab City',
      'New Administrative Capital (NAC)',
      'El Obour City',
      'Sheraton / Heliopolis Heights',
      'Kattameya / Mirage',
      'Shubra / Rod El Farag',
      'Ain Shams / El Zaytoun / Helmeya',
      'Helwan / Hadayek Helwan / 15th of May',
      'El Manial / Roda Island',
      'Sayeda Zeinab / Abdeen',
      'El Marg / Ezbet El Nakhl',
      'Matariya / Gesr El Suez',
      'Other Area in Cairo (Specify in Street Address)'
    ],
  },
  {
    name: 'Giza',
    districts: [
      'Sheikh Zayed City (Districts 1-16, Zayed Dunes, Beverly Hills)',
      '6th of October City (Districts 1-12, West Somid, Hosary)',
      'Dokki / Shooting Club / Mossaddak',
      'Mohandessin / Gamet El Dowal / Lebanon Sq',
      'Agouza / Kit Kat / Nile Corniche',
      'Haram / Maryoutiya / Arish / Tawoon',
      'Faisal / Hassan Mohamed / Eshreen',
      'Hadayek El Ahram (Pyramids Gardens - All Gates)',
      'Giza Center / Morad / Bahr El Aazam',
      'Smart Village / Desert Road',
      'Imbaba / Warraq',
      'Other Area in Giza (Specify in Street Address)'
    ],
  },
  {
    name: 'Alexandria',
    districts: [
      'Smouha / Victor Emmanuel / Green Plaza',
      'Kafr Abdo / Saint Geni',
      'Gleem / San Stefano / Tharwat',
      'Sidi Gaber / Sporting / Cleopatra',
      'Stanley / Rushdy / Syria St',
      'Montaza / Mandara / Asafra',
      'Miami / Sidi Bishr / Khaled Ibn El Walid',
      'Camp Caesar / Ibrahimeya / Shatby',
      'Bahary / Anfoushi / Qaitbay Citadel',
      'Agami / Bitash / Hannoville',
      'Borg El Arab / King Mariout',
      'Other Area in Alexandria (Specify in Street Address)'
    ],
  },
  {
    name: 'Dakahlia / Mansoura',
    districts: [
      'Mansoura - University / Gehan / Mashaya',
      'Mansoura - Touril / Port Said / Canal St',
      'Talkha',
      'Mit Ghamr',
      'Senbellawein',
      'Dikirnis',
      'Gamasa',
      'Other Area in Dakahlia'
    ],
  },
  {
    name: 'Gharbia / Tanta',
    districts: [
      'Tanta - El Bahr / El Nahhas / Saeed',
      'Tanta - El Helw / Moahed El Aaly',
      'El Mahalla El Kubra',
      'Zifta',
      'Kafr El Zayat',
      'Other Area in Gharbia'
    ],
  },
  {
    name: 'Sharqia / Zagazig',
    districts: [
      'Zagazig - El Qawmiya / El Mohata',
      '10th of Ramadan City',
      'Belbeis',
      'Faqous',
      'Minya El Qamh',
      'Other Area in Sharqia'
    ],
  },
  {
    name: 'Qalyubia',
    districts: [
      'Banha City',
      'Shubra El Kheima',
      'Qalyub',
      'El Khanka',
      'Toukh / Qaha',
      'Other Area in Qalyubia'
    ],
  },
  {
    name: 'Port Said / Suez',
    districts: [
      'Port Said - El Sharq / Port Fouad',
      'Port Said - El Dawahy / El Zohour',
      'Suez - El Arbaeen / Faisal',
      'Suez - Attaka / El Ganayen',
      'Ain Sokhna',
      'Other Area in Port Said / Suez'
    ],
  },
  {
    name: 'Ismailia',
    districts: [
      'Ismailia - Sheikh Zayed / El Afrang',
      'Fayed / Fanara',
      'El Qantara',
      'El Tal El Kebir',
      'Other Area in Ismailia'
    ],
  },
  {
    name: 'Monufia',
    districts: [
      'Shebin El Koum',
      'Menouf',
      'Ashmoun',
      'Sadat City',
      'Quesna',
      'Berket El Sabaa',
      'Other Area in Monufia'
    ],
  },
  {
    name: 'Beheira',
    districts: [
      'Damanhour City',
      'Kafr El Dawwar',
      'Rashid / Rosetta',
      'Abu Hummus',
      'Kom Hamada',
      'Other Area in Beheira'
    ],
  },
  {
    name: 'Damietta',
    districts: [
      'Damietta City',
      'New Damietta City',
      'Ras El Bar',
      'Faraskour / Kafr Saad',
      'Other Area in Damietta'
    ],
  },
  {
    name: 'Red Sea / Hurghada',
    districts: [
      'Hurghada - El Kawther / Tourist Mamsha',
      'Hurghada - El Dahar / Sakala',
      'El Gouna',
      'Sahl Hasheesh / Makadi Bay',
      'Safaga / Marsa Alam',
      'Other Area in Red Sea'
    ],
  },
  {
    name: 'South Sinai / Sharm',
    districts: [
      'Sharm El Sheikh - Naama Bay / Nabq',
      'Sharm El Sheikh - Hadaba / Old Market',
      'Dahab',
      'Nuweiba / Taba',
      'Ras Sudr',
      'Other Area in South Sinai'
    ],
  },
  {
    name: 'Upper Egypt (Asyut, Sohag, Luxor, Aswan)',
    districts: [
      'Asyut City / University Area',
      'Sohag City / Eastern Dist.',
      'Luxor City / Karnak',
      'Aswan City / Corniche',
      'Qena / Minya',
      'Beni Suef / Fayoum',
      'Other Area in Upper Egypt'
    ],
  },
];

export const ALL_GOVERNORATE_NAMES = EGYPT_GOVERNORATES.map((g) => g.name);

export const getDistrictsForGovernorate = (govName: string): string[] => {
  const found = EGYPT_GOVERNORATES.find((g) => g.name.toLowerCase() === govName.toLowerCase());
  if (found) return found.districts;
  // Fallback if partial match
  const partial = EGYPT_GOVERNORATES.find((g) => govName.toLowerCase().includes(g.name.toLowerCase()) || g.name.toLowerCase().includes(govName.toLowerCase()));
  return partial ? partial.districts : EGYPT_GOVERNORATES[0].districts;
};
