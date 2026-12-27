import type { Localized } from '@/lib/i18n';

export type District = {
  id: string;
  name: Localized;
  oldName: string;
  corporations: Localized[];
  municipalities: Localized[];
  otherTowns: Localized[];
  roads: Localized[];
  stations: Localized[];
  airports: Localized[];
  note: Localized;
};

// South to north: all 14 districts, 6 city corporations and 87 municipalities.

export const districts: District[] = [
  {
    id: 'thiruvananthapuram',
    name: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    oldName: 'Trivandrum',
    corporations: [{ en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' }],
    municipalities: [
      { en: 'Neyyattinkara', ml: 'നെയ്യാറ്റിൻകര' },
      { en: 'Nedumangad', ml: 'നെടുമങ്ങാട്' },
      { en: 'Attingal', ml: 'ആറ്റിങ്ങൽ' },
      { en: 'Varkala', ml: 'വർക്കല' },
    ],
    otherTowns: [
      { en: 'Kazhakkoottam', ml: 'കഴക്കൂട്ടം' },
      { en: 'Kovalam', ml: 'കോവളം' },
      { en: 'Kattakkada', ml: 'കാട്ടാക്കട' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'MC Road', ml: 'MC റോഡ്' },
    ],
    stations: [
      { en: 'Thiruvananthapuram Central', ml: 'തിരുവനന്തപുരം സെൻട്രൽ' },
      { en: 'Varkala Sivagiri', ml: 'വർക്കല ശിവഗിരി' },
    ],
    airports: [{ en: 'Thiruvananthapuram International', ml: 'തിരുവനന്തപുരം രാജ്യാന്തര വിമാനത്താവളം' }],
    note: {
      en: 'The southern end of Kerala. The road south leads to Nagercoil and Kanyakumari in Tamil Nadu.',
      ml: 'കേരളത്തിന്റെ തെക്കേയറ്റം. തെക്കോട്ടുള്ള റോഡ് തമിഴ്\u200cനാട്ടിലെ നാഗർകോവിലിലേക്കും കന്യാകുമാരിയിലേക്കും പോകുന്നു.',
    },
  },
  {
    id: 'kollam',
    name: { en: 'Kollam', ml: 'കൊല്ലം' },
    oldName: 'Quilon',
    corporations: [{ en: 'Kollam', ml: 'കൊല്ലം' }],
    municipalities: [
      { en: 'Paravur', ml: 'പരവൂർ' },
      { en: 'Punalur', ml: 'പുനലൂർ' },
      { en: 'Karunagappally', ml: 'കരുനാഗപ്പള്ളി' },
      { en: 'Kottarakkara', ml: 'കൊട്ടാരക്കര' },
    ],
    otherTowns: [
      { en: 'Chathannoor', ml: 'ചാത്തന്നൂർ' },
      { en: 'Kundara', ml: 'കുണ്ടറ' },
      { en: 'Anchal', ml: 'അഞ്ചൽ' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'NH 744', ml: 'NH 744' },
      { en: 'MC Road', ml: 'MC റോഡ്' },
    ],
    stations: [
      { en: 'Kollam Junction', ml: 'കൊല്ലം ജങ്ഷൻ' },
      { en: 'Punalur', ml: 'പുനലൂർ' },
    ],
    airports: [],
    note: {
      en: 'NH 744 climbs from Kollam through Punalur into Tamil Nadu, towards Madurai.',
      ml: 'കൊല്ലത്ത് നിന്ന് പുനലൂർ വഴി NH 744 തമിഴ്\u200cനാട്ടിലേക്ക്, മധുര ഭാഗത്തേക്ക് പോകുന്നു.',
    },
  },
  {
    id: 'pathanamthitta',
    name: { en: 'Pathanamthitta', ml: 'പത്തനംതിട്ട' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Pathanamthitta', ml: 'പത്തനംതിട്ട' },
      { en: 'Adoor', ml: 'അടൂർ' },
      { en: 'Thiruvalla', ml: 'തിരുവല്ല' },
      { en: 'Pandalam', ml: 'പന്തളം' },
    ],
    otherTowns: [
      { en: 'Ranni', ml: 'റാന്നി' },
      { en: 'Konni', ml: 'കോന്നി' },
      { en: 'Kozhencherry', ml: 'കോഴഞ്ചേരി' },
    ],
    roads: [{ en: 'MC Road', ml: 'MC റോഡ്' }],
    stations: [{ en: 'Thiruvalla', ml: 'തിരുവല്ല' }],
    airports: [],
    note: {
      en: 'MC Road links Adoor, Pandalam and Thiruvalla. Sabarimala is in this district.',
      ml: 'അടൂർ, പന്തളം, തിരുവല്ല എന്നിവയെ MC റോഡ് ബന്ധിപ്പിക്കുന്നു. ശബരിമല ഈ ജില്ലയിലാണ്.',
    },
  },
  {
    id: 'alappuzha',
    name: { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
    oldName: 'Alleppey',
    corporations: [],
    municipalities: [
      { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
      { en: 'Cherthala', ml: 'ചേർത്തല' },
      { en: 'Haripad', ml: 'ഹരിപ്പാട്' },
      { en: 'Kayamkulam', ml: 'കായംകുളം' },
      { en: 'Mavelikkara', ml: 'മാവേലിക്കര' },
      { en: 'Chengannur', ml: 'ചെങ്ങന്നൂർ' },
    ],
    otherTowns: [
      { en: 'Ambalappuzha', ml: 'അമ്പലപ്പുഴ' },
      { en: 'Kuttanad', ml: 'കുട്ടനാട്' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'MC Road', ml: 'MC റോഡ്' },
    ],
    stations: [
      { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
      { en: 'Kayamkulam Junction', ml: 'കായംകുളം ജങ്ഷൻ' },
      { en: 'Chengannur', ml: 'ചെങ്ങന്നൂർ' },
    ],
    airports: [],
    note: {
      en: 'NH 66 links Cherthala, Alappuzha, Haripad and Kayamkulam along the coast.',
      ml: 'തീരത്തുകൂടി ചേർത്തല, ആലപ്പുഴ, ഹരിപ്പാട്, കായംകുളം എന്നിവയെ NH 66 ബന്ധിപ്പിക്കുന്നു.',
    },
  },
  {
    id: 'kottayam',
    name: { en: 'Kottayam', ml: 'കോട്ടയം' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Kottayam', ml: 'കോട്ടയം' },
      { en: 'Changanassery', ml: 'ചങ്ങനാശ്ശേരി' },
      { en: 'Ettumanoor', ml: 'ഏറ്റുമാനൂർ' },
      { en: 'Pala', ml: 'പാലാ' },
      { en: 'Vaikom', ml: 'വൈക്കം' },
      { en: 'Erattupetta', ml: 'ഈരാറ്റുപേട്ട' },
    ],
    otherTowns: [
      { en: 'Kanjirappally', ml: 'കാഞ്ഞിരപ്പള്ളി' },
      { en: 'Mundakayam', ml: 'മുണ്ടക്കയം' },
      { en: 'Kumarakom', ml: 'കുമരകം' },
    ],
    roads: [
      { en: 'MC Road', ml: 'MC റോഡ്' },
      { en: 'NH 183', ml: 'NH 183' },
    ],
    stations: [
      { en: 'Kottayam', ml: 'കോട്ടയം' },
      { en: 'Changanassery', ml: 'ചങ്ങനാശ്ശേരി' },
    ],
    airports: [],
    note: {
      en: 'MC Road links Changanassery, Kottayam and Ettumanoor. NH 183 heads east to the hills of Idukki.',
      ml: 'ചങ്ങനാശ്ശേരി, കോട്ടയം, ഏറ്റുമാനൂർ എന്നിവയെ MC റോഡ് ബന്ധിപ്പിക്കുന്നു. NH 183 കിഴക്കോട്ട് ഇടുക്കിയിലെ മലനിരകളിലേക്ക് പോകുന്നു.',
    },
  },
  {
    id: 'idukki',
    name: { en: 'Idukki', ml: 'ഇടുക്കി' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Thodupuzha', ml: 'തൊടുപുഴ' },
      { en: 'Kattappana', ml: 'കട്ടപ്പന' },
    ],
    otherTowns: [
      { en: 'Munnar', ml: 'മൂന്നാർ' },
      { en: 'Adimali', ml: 'അടിമാലി' },
      { en: 'Kumily', ml: 'കുമളി' },
      { en: 'Thekkady', ml: 'തേക്കടി' },
      { en: 'Nedumkandam', ml: 'നെടുങ്കണ്ടം' },
    ],
    roads: [
      { en: 'NH 85', ml: 'NH 85' },
      { en: 'NH 183', ml: 'NH 183' },
    ],
    stations: [],
    airports: [],
    note: {
      en: 'Idukki has no railway line, so trips to Munnar, Thekkady and Kattappana are by road.',
      ml: 'ഇടുക്കിയിൽ റെയിൽപ്പാതയില്ല. മൂന്നാർ, തേക്കടി, കട്ടപ്പന യാത്രകളെല്ലാം റോഡ് വഴിയാണ്.',
    },
  },
  {
    id: 'ernakulam',
    name: { en: 'Ernakulam', ml: 'എറണാകുളം' },
    oldName: 'Kochi, Cochin',
    corporations: [{ en: 'Kochi', ml: 'കൊച്ചി' }],
    municipalities: [
      { en: 'Aluva', ml: 'ആലുവ' },
      { en: 'Angamaly', ml: 'അങ്കമാലി' },
      { en: 'Eloor', ml: 'ഏലൂർ' },
      { en: 'Kalamassery', ml: 'കളമശ്ശേരി' },
      { en: 'Koothattukulam', ml: 'കൂത്താട്ടുകുളം' },
      { en: 'Kothamangalam', ml: 'കോതമംഗലം' },
      { en: 'Maradu', ml: 'മരട്' },
      { en: 'Muvattupuzha', ml: 'മൂവാറ്റുപുഴ' },
      { en: 'North Paravur', ml: 'വടക്കൻ പറവൂർ' },
      { en: 'Perumbavoor', ml: 'പെരുമ്പാവൂർ' },
      { en: 'Piravom', ml: 'പിറവം' },
      { en: 'Thrikkakara', ml: 'തൃക്കാക്കര' },
      { en: 'Thrippunithura', ml: 'തൃപ്പൂണിത്തുറ' },
    ],
    otherTowns: [
      { en: 'Kakkanad', ml: 'കാക്കനാട്' },
      { en: 'Edappally', ml: 'ഇടപ്പള്ളി' },
      { en: 'Fort Kochi', ml: 'ഫോർട്ട് കൊച്ചി' },
      { en: 'Kolenchery', ml: 'കോലഞ്ചേരി' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'NH 544', ml: 'NH 544' },
      { en: 'NH 85', ml: 'NH 85' },
    ],
    stations: [
      { en: 'Ernakulam Junction', ml: 'എറണാകുളം ജങ്ഷൻ' },
      { en: 'Ernakulam Town', ml: 'എറണാകുളം ടൗൺ' },
      { en: 'Aluva', ml: 'ആലുവ' },
    ],
    airports: [{ en: 'Cochin International (Nedumbassery)', ml: 'കൊച്ചി രാജ്യാന്തര വിമാനത്താവളം (നെടുമ്പാശ്ശേരി)' }],
    note: {
      en: 'NH 66 and NH 544 meet in Kochi, so it is a natural changing point for trips up and down Kerala.',
      ml: 'NH 66, NH 544 എന്നിവ കൊച്ചിയിൽ ചേരുന്നു. തെക്കോട്ടും വടക്കോട്ടുമുള്ള യാത്രകൾ കൂടിച്ചേരുന്ന ഇടമാണിത്.',
    },
  },
  {
    id: 'thrissur',
    name: { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
    oldName: 'Trichur',
    corporations: [{ en: 'Thrissur', ml: 'തൃശ്ശൂർ' }],
    municipalities: [
      { en: 'Chalakudy', ml: 'ചാലക്കുടി' },
      { en: 'Chavakkad', ml: 'ചാവക്കാട്' },
      { en: 'Guruvayur', ml: 'ഗുരുവായൂർ' },
      { en: 'Irinjalakuda', ml: 'ഇരിങ്ങാലക്കുട' },
      { en: 'Kodungallur', ml: 'കൊടുങ്ങല്ലൂർ' },
      { en: 'Kunnamkulam', ml: 'കുന്നംകുളം' },
      { en: 'Wadakkanchery', ml: 'വടക്കാഞ്ചേരി' },
    ],
    otherTowns: [
      { en: 'Athirappilly', ml: 'അതിരപ്പിള്ളി' },
      { en: 'Mala', ml: 'മാള' },
    ],
    roads: [
      { en: 'NH 544', ml: 'NH 544' },
      { en: 'NH 66', ml: 'NH 66' },
    ],
    stations: [
      { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
      { en: 'Guruvayur', ml: 'ഗുരുവായൂർ' },
    ],
    airports: [],
    note: {
      en: 'NH 544 links Thrissur with Kochi and Palakkad. NH 66 follows the coast through Kodungallur and Chavakkad.',
      ml: 'തൃശ്ശൂരിനെ കൊച്ചിയുമായും പാലക്കാടുമായും NH 544 ബന്ധിപ്പിക്കുന്നു. കൊടുങ്ങല്ലൂർ, ചാവക്കാട് വഴി തീരത്തുകൂടി NH 66 പോകുന്നു.',
    },
  },
  {
    id: 'palakkad',
    name: { en: 'Palakkad', ml: 'പാലക്കാട്' },
    oldName: 'Palghat',
    corporations: [],
    municipalities: [
      { en: 'Palakkad', ml: 'പാലക്കാട്' },
      { en: 'Cherpulassery', ml: 'ചെർപ്പുളശ്ശേരി' },
      { en: 'Chittur-Thathamangalam', ml: 'ചിറ്റൂർ-തത്തമംഗലം' },
      { en: 'Mannarkkad', ml: 'മണ്ണാർക്കാട്' },
      { en: 'Ottappalam', ml: 'ഒറ്റപ്പാലം' },
      { en: 'Pattambi', ml: 'പട്ടാമ്പി' },
      { en: 'Shoranur', ml: 'ഷൊർണൂർ' },
    ],
    otherTowns: [
      { en: 'Alathur', ml: 'ആലത്തൂർ' },
      { en: 'Walayar', ml: 'വാളയാർ' },
    ],
    roads: [
      { en: 'NH 544', ml: 'NH 544' },
      { en: 'NH 966', ml: 'NH 966' },
    ],
    stations: [
      { en: 'Palakkad Junction', ml: 'പാലക്കാട് ജങ്ഷൻ' },
      { en: 'Shoranur Junction', ml: 'ഷൊർണൂർ ജങ്ഷൻ' },
    ],
    airports: [],
    note: {
      en: 'NH 544 goes through the Palakkad Gap to Coimbatore, about 55 km away.',
      ml: 'പാലക്കാട് ചുരം കടന്ന് NH 544 കോയമ്പത്തൂരിലേക്ക് പോകുന്നു. ഏകദേശം 55 km ദൂരം.',
    },
  },
  {
    id: 'malappuram',
    name: { en: 'Malappuram', ml: 'മലപ്പുറം' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Malappuram', ml: 'മലപ്പുറം' },
      { en: 'Kondotty', ml: 'കൊണ്ടോട്ടി' },
      { en: 'Kottakkal', ml: 'കോട്ടക്കൽ' },
      { en: 'Manjeri', ml: 'മഞ്ചേരി' },
      { en: 'Nilambur', ml: 'നിലമ്പൂർ' },
      { en: 'Parappanangadi', ml: 'പരപ്പനങ്ങാടി' },
      { en: 'Perinthalmanna', ml: 'പെരിന്തൽമണ്ണ' },
      { en: 'Ponnani', ml: 'പൊന്നാനി' },
      { en: 'Tanur', ml: 'താനൂർ' },
      { en: 'Tirur', ml: 'തിരൂർ' },
      { en: 'Tirurangadi', ml: 'തിരൂരങ്ങാടി' },
      { en: 'Valanchery', ml: 'വളാഞ്ചേരി' },
    ],
    otherTowns: [
      { en: 'Kuttippuram', ml: 'കുറ്റിപ്പുറം' },
      { en: 'Edappal', ml: 'എടപ്പാൾ' },
      { en: 'Wandoor', ml: 'വണ്ടൂർ' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'NH 966', ml: 'NH 966' },
    ],
    stations: [
      { en: 'Tirur', ml: 'തിരൂർ' },
      { en: 'Nilambur Road', ml: 'നിലമ്പൂർ റോഡ്' },
    ],
    airports: [{ en: 'Calicut International (Karipur)', ml: 'കോഴിക്കോട് രാജ്യാന്തര വിമാനത്താവളം (കരിപ്പൂർ)' }],
    note: {
      en: 'NH 966 links Perinthalmanna, Malappuram and Kondotty with both Palakkad and Kozhikode.',
      ml: 'പെരിന്തൽമണ്ണ, മലപ്പുറം, കൊണ്ടോട്ടി എന്നിവയെ പാലക്കാടുമായും കോഴിക്കോടുമായും NH 966 ബന്ധിപ്പിക്കുന്നു.',
    },
  },
  {
    id: 'kozhikode',
    name: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    oldName: 'Calicut',
    corporations: [{ en: 'Kozhikode', ml: 'കോഴിക്കോട്' }],
    municipalities: [
      { en: 'Feroke', ml: 'ഫറോക്ക്' },
      { en: 'Koduvally', ml: 'കൊടുവള്ളി' },
      { en: 'Koyilandy', ml: 'കൊയിലാണ്ടി' },
      { en: 'Mukkam', ml: 'മുക്കം' },
      { en: 'Payyoli', ml: 'പയ്യോളി' },
      { en: 'Ramanattukara', ml: 'രാമനാട്ടുകര' },
      { en: 'Vatakara', ml: 'വടകര' },
    ],
    otherTowns: [
      { en: 'Thamarassery', ml: 'താമരശ്ശേരി' },
      { en: 'Balussery', ml: 'ബാലുശ്ശേരി' },
      { en: 'Kuttiady', ml: 'കുറ്റ്യാടി' },
      { en: 'Nadapuram', ml: 'നാദാപുരം' },
    ],
    roads: [
      { en: 'NH 66', ml: 'NH 66' },
      { en: 'NH 766', ml: 'NH 766' },
      { en: 'NH 966', ml: 'NH 966' },
    ],
    stations: [
      { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
      { en: 'Vatakara', ml: 'വടകര' },
    ],
    airports: [],
    note: {
      en: 'NH 766 climbs Thamarassery Churam from here to Wayanad and on towards Mysuru.',
      ml: 'താമരശ്ശേരി ചുരം കയറി NH 766 വയനാട്ടിലേക്കും മൈസൂരു ഭാഗത്തേക്കും പോകുന്നു.',
    },
  },
  {
    id: 'wayanad',
    name: { en: 'Wayanad', ml: 'വയനാട്' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Kalpetta', ml: 'കൽപ്പറ്റ' },
      { en: 'Mananthavady', ml: 'മാനന്തവാടി' },
      { en: 'Sulthan Bathery', ml: 'സുൽത്താൻ ബത്തേരി' },
    ],
    otherTowns: [
      { en: 'Meppadi', ml: 'മേപ്പാടി' },
      { en: 'Vythiri', ml: 'വൈത്തിരി' },
      { en: 'Pulpally', ml: 'പുൽപ്പള്ളി' },
      { en: 'Panamaram', ml: 'പനമരം' },
    ],
    roads: [{ en: 'NH 766', ml: 'NH 766' }],
    stations: [],
    airports: [],
    note: {
      en: 'Wayanad has no railway line. NH 766 runs through Kalpetta and Sulthan Bathery towards Mysuru and Bengaluru.',
      ml: 'വയനാട്ടിൽ റെയിൽപ്പാതയില്ല. കൽപ്പറ്റ, സുൽത്താൻ ബത്തേരി വഴി NH 766 മൈസൂരു, ബെംഗളൂരു ഭാഗത്തേക്ക് പോകുന്നു.',
    },
  },
  {
    id: 'kannur',
    name: { en: 'Kannur', ml: 'കണ്ണൂർ' },
    oldName: 'Cannanore',
    corporations: [{ en: 'Kannur', ml: 'കണ്ണൂർ' }],
    municipalities: [
      { en: 'Anthoor', ml: 'ആന്തൂർ' },
      { en: 'Iritty', ml: 'ഇരിട്ടി' },
      { en: 'Kuthuparamba', ml: 'കൂത്തുപറമ്പ്' },
      { en: 'Mattannur', ml: 'മട്ടന്നൂർ' },
      { en: 'Panoor', ml: 'പാനൂർ' },
      { en: 'Payyannur', ml: 'പയ്യന്നൂർ' },
      { en: 'Sreekandapuram', ml: 'ശ്രീകണ്ഠാപുരം' },
      { en: 'Taliparamba', ml: 'തളിപ്പറമ്പ്' },
      { en: 'Thalassery', ml: 'തലശ്ശേരി' },
    ],
    otherTowns: [
      { en: 'Peravoor', ml: 'പേരാവൂർ' },
      { en: 'Pazhayangadi', ml: 'പഴയങ്ങാടി' },
    ],
    roads: [{ en: 'NH 66', ml: 'NH 66' }],
    stations: [
      { en: 'Kannur', ml: 'കണ്ണൂർ' },
      { en: 'Thalassery', ml: 'തലശ്ശേരി' },
      { en: 'Payyannur', ml: 'പയ്യന്നൂർ' },
    ],
    airports: [{ en: 'Kannur International (Mattannur)', ml: 'കണ്ണൂർ രാജ്യാന്തര വിമാനത്താവളം (മട്ടന്നൂർ)' }],
    note: {
      en: 'NH 66 links Payyannur, Taliparamba, Kannur and Thalassery on the way to Kozhikode.',
      ml: 'പയ്യന്നൂർ, തളിപ്പറമ്പ്, കണ്ണൂർ, തലശ്ശേരി എന്നിവയെ ബന്ധിപ്പിച്ച് NH 66 കോഴിക്കോട്ടേക്ക് പോകുന്നു.',
    },
  },
  {
    id: 'kasaragod',
    name: { en: 'Kasaragod', ml: 'കാസർകോട്' },
    oldName: '',
    corporations: [],
    municipalities: [
      { en: 'Kasaragod', ml: 'കാസർകോട്' },
      { en: 'Kanhangad', ml: 'കാഞ്ഞങ്ങാട്' },
      { en: 'Nileshwaram', ml: 'നീലേശ്വരം' },
    ],
    otherTowns: [
      { en: 'Uppala', ml: 'ഉപ്പള' },
      { en: 'Manjeshwaram', ml: 'മഞ്ചേശ്വരം' },
      { en: 'Cheruvathur', ml: 'ചെറുവത്തൂർ' },
      { en: 'Bekal', ml: 'ബേക്കൽ' },
    ],
    roads: [{ en: 'NH 66', ml: 'NH 66' }],
    stations: [
      { en: 'Kasaragod', ml: 'കാസർകോട്' },
      { en: 'Kanhangad', ml: 'കാഞ്ഞങ്ങാട്' },
    ],
    airports: [],
    note: {
      en: 'The northern end of Kerala. Mangaluru in Karnataka is about 50 km from Kasaragod town.',
      ml: 'കേരളത്തിന്റെ വടക്കേയറ്റം. കാസർകോട് നിന്ന് കർണാടകയിലെ മംഗളൂരുവിലേക്ക് ഏകദേശം 50 km.',
    },
  },
];
