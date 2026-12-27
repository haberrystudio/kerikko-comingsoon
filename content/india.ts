import type { Localized } from '@/lib/i18n';

export type State = { id: string; name: Localized; cities: Localized[] };
export type Region = { name: Localized; states: State[] };

// All 28 states and 8 union territories.

export const regions: Region[] = [
  {
    name: { en: 'South India', ml: 'ദക്ഷിണേന്ത്യ' },
    states: [
      {
        id: 'kerala',
        name: { en: 'Kerala', ml: 'കേരളം' },
        cities: [
          { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
          { en: 'Kochi', ml: 'കൊച്ചി' },
          { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
          { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
          { en: 'Kollam', ml: 'കൊല്ലം' },
          { en: 'Kannur', ml: 'കണ്ണൂർ' },
        ],
      },
      {
        id: 'tamil-nadu',
        name: { en: 'Tamil Nadu', ml: 'തമിഴ്\u200cനാട്' },
        cities: [
          { en: 'Chennai', ml: 'ചെന്നൈ' },
          { en: 'Coimbatore', ml: 'കോയമ്പത്തൂർ' },
          { en: 'Madurai', ml: 'മധുര' },
          { en: 'Tiruchirappalli', ml: 'തിരുച്ചിറപ്പള്ളി' },
          { en: 'Salem', ml: 'സേലം' },
          { en: 'Tiruppur', ml: 'തിരുപ്പൂർ' },
          { en: 'Erode', ml: 'ഈറോഡ്' },
          { en: 'Vellore', ml: 'വെല്ലൂർ' },
          { en: 'Tirunelveli', ml: 'തിരുനെൽവേലി' },
          { en: 'Nagercoil', ml: 'നാഗർകോവിൽ' },
          { en: 'Ooty', ml: 'ഊട്ടി' },
        ],
      },
      {
        id: 'karnataka',
        name: { en: 'Karnataka', ml: 'കർണാടക' },
        cities: [
          { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
          { en: 'Mysuru', ml: 'മൈസൂരു' },
          { en: 'Mangaluru', ml: 'മംഗളൂരു' },
          { en: 'Hubballi', ml: 'ഹുബ്ബള്ളി' },
          { en: 'Belagavi', ml: 'ബെളഗാവി' },
          { en: 'Udupi', ml: 'ഉഡുപ്പി' },
          { en: 'Shivamogga', ml: 'ശിവമോഗ' },
          { en: 'Madikeri', ml: 'മടിക്കേരി' },
        ],
      },
      {
        id: 'andhra-pradesh',
        name: { en: 'Andhra Pradesh', ml: 'ആന്ധ്രാപ്രദേശ്' },
        cities: [
          { en: 'Visakhapatnam', ml: 'വിശാഖപട്ടണം' },
          { en: 'Vijayawada', ml: 'വിജയവാഡ' },
          { en: 'Guntur', ml: 'ഗുണ്ടൂർ' },
          { en: 'Tirupati', ml: 'തിരുപ്പതി' },
          { en: 'Nellore', ml: 'നെല്ലൂർ' },
          { en: 'Kurnool', ml: 'കുർണൂൽ' },
          { en: 'Rajahmundry', ml: 'രാജമുന്ദ്രി' },
        ],
      },
      {
        id: 'telangana',
        name: { en: 'Telangana', ml: 'തെലങ്കാന' },
        cities: [
          { en: 'Hyderabad', ml: 'ഹൈദരാബാദ്' },
          { en: 'Warangal', ml: 'വാറങ്കൽ' },
          { en: 'Nizamabad', ml: 'നിസാമാബാദ്' },
          { en: 'Karimnagar', ml: 'കരിംനഗർ' },
          { en: 'Khammam', ml: 'ഖമ്മം' },
        ],
      },
    ],
  },
  {
    name: { en: 'West India', ml: 'പശ്ചിമേന്ത്യ' },
    states: [
      {
        id: 'maharashtra',
        name: { en: 'Maharashtra', ml: 'മഹാരാഷ്ട്ര' },
        cities: [
          { en: 'Mumbai', ml: 'മുംബൈ' },
          { en: 'Pune', ml: 'പൂനെ' },
          { en: 'Nagpur', ml: 'നാഗ്പൂർ' },
          { en: 'Nashik', ml: 'നാസിക്' },
          { en: 'Thane', ml: 'താനെ' },
          { en: 'Kolhapur', ml: 'കോലാപ്പൂർ' },
          { en: 'Solapur', ml: 'സോലാപ്പൂർ' },
        ],
      },
      {
        id: 'gujarat',
        name: { en: 'Gujarat', ml: 'ഗുജറാത്ത്' },
        cities: [
          { en: 'Ahmedabad', ml: 'അഹമ്മദാബാദ്' },
          { en: 'Surat', ml: 'സൂറത്ത്' },
          { en: 'Vadodara', ml: 'വഡോദര' },
          { en: 'Rajkot', ml: 'രാജ്കോട്ട്' },
          { en: 'Gandhinagar', ml: 'ഗാന്ധിനഗർ' },
          { en: 'Bhavnagar', ml: 'ഭാവ്നഗർ' },
        ],
      },
      {
        id: 'goa',
        name: { en: 'Goa', ml: 'ഗോവ' },
        cities: [
          { en: 'Panaji', ml: 'പനജി' },
          { en: 'Margao', ml: 'മഡ്ഗാവ്' },
          { en: 'Vasco da Gama', ml: 'വാസ്കോ ഡ ഗാമ' },
          { en: 'Mapusa', ml: 'മാപുസ' },
        ],
      },
      {
        id: 'rajasthan',
        name: { en: 'Rajasthan', ml: 'രാജസ്ഥാൻ' },
        cities: [
          { en: 'Jaipur', ml: 'ജയ്പൂർ' },
          { en: 'Jodhpur', ml: 'ജോധ്പൂർ' },
          { en: 'Udaipur', ml: 'ഉദയ്പൂർ' },
          { en: 'Kota', ml: 'കോട്ട' },
          { en: 'Ajmer', ml: 'അജ്മീർ' },
          { en: 'Bikaner', ml: 'ബിക്കാനീർ' },
        ],
      },
    ],
  },
  {
    name: { en: 'North India', ml: 'ഉത്തരേന്ത്യ' },
    states: [
      {
        id: 'uttar-pradesh',
        name: { en: 'Uttar Pradesh', ml: 'ഉത്തർപ്രദേശ്' },
        cities: [
          { en: 'Lucknow', ml: 'ലഖ്നൗ' },
          { en: 'Kanpur', ml: 'കാൺപൂർ' },
          { en: 'Noida', ml: 'നോയിഡ' },
          { en: 'Ghaziabad', ml: 'ഗാസിയാബാദ്' },
          { en: 'Agra', ml: 'ആഗ്ര' },
          { en: 'Varanasi', ml: 'വാരണാസി' },
          { en: 'Prayagraj', ml: 'പ്രയാഗ്\u200cരാജ്' },
          { en: 'Meerut', ml: 'മീററ്റ്' },
        ],
      },
      {
        id: 'haryana',
        name: { en: 'Haryana', ml: 'ഹരിയാന' },
        cities: [
          { en: 'Gurugram', ml: 'ഗുരുഗ്രാം' },
          { en: 'Faridabad', ml: 'ഫരീദാബാദ്' },
          { en: 'Panipat', ml: 'പാനിപ്പത്ത്' },
          { en: 'Karnal', ml: 'കർണാൽ' },
          { en: 'Ambala', ml: 'അംബാല' },
          { en: 'Hisar', ml: 'ഹിസാർ' },
        ],
      },
      {
        id: 'punjab',
        name: { en: 'Punjab', ml: 'പഞ്ചാബ്' },
        cities: [
          { en: 'Ludhiana', ml: 'ലുധിയാന' },
          { en: 'Amritsar', ml: 'അമൃത്സർ' },
          { en: 'Jalandhar', ml: 'ജലന്ധർ' },
          { en: 'Patiala', ml: 'പട്യാല' },
          { en: 'Mohali', ml: 'മൊഹാലി' },
        ],
      },
      {
        id: 'himachal-pradesh',
        name: { en: 'Himachal Pradesh', ml: 'ഹിമാചൽ പ്രദേശ്' },
        cities: [
          { en: 'Shimla', ml: 'ഷിംല' },
          { en: 'Manali', ml: 'മണാലി' },
          { en: 'Dharamshala', ml: 'ധരംശാല' },
          { en: 'Mandi', ml: 'മണ്ഡി' },
          { en: 'Solan', ml: 'സോളൻ' },
        ],
      },
      {
        id: 'uttarakhand',
        name: { en: 'Uttarakhand', ml: 'ഉത്തരാഖണ്ഡ്' },
        cities: [
          { en: 'Dehradun', ml: 'ഡെറാഡൂൺ' },
          { en: 'Haridwar', ml: 'ഹരിദ്വാർ' },
          { en: 'Rishikesh', ml: 'ഋഷികേശ്' },
          { en: 'Haldwani', ml: 'ഹൽദ്വാനി' },
          { en: 'Nainital', ml: 'നൈനിറ്റാൾ' },
        ],
      },
    ],
  },
  {
    name: { en: 'Central and East India', ml: 'മധ്യേന്ത്യയും കിഴക്കേ ഇന്ത്യയും' },
    states: [
      {
        id: 'madhya-pradesh',
        name: { en: 'Madhya Pradesh', ml: 'മധ്യപ്രദേശ്' },
        cities: [
          { en: 'Bhopal', ml: 'ഭോപ്പാൽ' },
          { en: 'Indore', ml: 'ഇൻഡോർ' },
          { en: 'Gwalior', ml: 'ഗ്വാളിയോർ' },
          { en: 'Jabalpur', ml: 'ജബൽപൂർ' },
          { en: 'Ujjain', ml: 'ഉജ്ജയിൻ' },
        ],
      },
      {
        id: 'chhattisgarh',
        name: { en: 'Chhattisgarh', ml: 'ഛത്തീസ്ഗഢ്' },
        cities: [
          { en: 'Raipur', ml: 'റായ്പൂർ' },
          { en: 'Bilaspur', ml: 'ബിലാസ്പൂർ' },
          { en: 'Durg', ml: 'ദുർഗ്' },
          { en: 'Bhilai', ml: 'ഭിലായ്' },
        ],
      },
      {
        id: 'bihar',
        name: { en: 'Bihar', ml: 'ബിഹാർ' },
        cities: [
          { en: 'Patna', ml: 'പട്ന' },
          { en: 'Gaya', ml: 'ഗയ' },
          { en: 'Muzaffarpur', ml: 'മുസാഫർപൂർ' },
          { en: 'Bhagalpur', ml: 'ഭഗൽപൂർ' },
        ],
      },
      {
        id: 'jharkhand',
        name: { en: 'Jharkhand', ml: 'ജാർഖണ്ഡ്' },
        cities: [
          { en: 'Ranchi', ml: 'റാഞ്ചി' },
          { en: 'Jamshedpur', ml: 'ജംഷഡ്പൂർ' },
          { en: 'Dhanbad', ml: 'ധൻബാദ്' },
          { en: 'Bokaro', ml: 'ബൊക്കാറോ' },
        ],
      },
      {
        id: 'west-bengal',
        name: { en: 'West Bengal', ml: 'പശ്ചിമ ബംഗാൾ' },
        cities: [
          { en: 'Kolkata', ml: 'കൊൽക്കത്ത' },
          { en: 'Howrah', ml: 'ഹൗറ' },
          { en: 'Durgapur', ml: 'ദുർഗാപൂർ' },
          { en: 'Asansol', ml: 'അസൻസോൾ' },
          { en: 'Siliguri', ml: 'സിലിഗുരി' },
          { en: 'Darjeeling', ml: 'ഡാർജിലിംഗ്' },
        ],
      },
      {
        id: 'odisha',
        name: { en: 'Odisha', ml: 'ഒഡീഷ' },
        cities: [
          { en: 'Bhubaneswar', ml: 'ഭുവനേശ്വർ' },
          { en: 'Cuttack', ml: 'കട്ടക്ക്' },
          { en: 'Puri', ml: 'പുരി' },
          { en: 'Rourkela', ml: 'റൂർക്കേല' },
          { en: 'Balasore', ml: 'ബാലസോർ' },
        ],
      },
    ],
  },
  {
    name: { en: 'Northeast India', ml: 'വടക്കുകിഴക്കൻ ഇന്ത്യ' },
    states: [
      {
        id: 'assam',
        name: { en: 'Assam', ml: 'അസം' },
        cities: [
          { en: 'Guwahati', ml: 'ഗുവാഹത്തി' },
          { en: 'Silchar', ml: 'സിൽച്ചർ' },
          { en: 'Dibrugarh', ml: 'ദിബ്രുഗഢ്' },
          { en: 'Jorhat', ml: 'ജോർഹട്ട്' },
        ],
      },
      {
        id: 'arunachal-pradesh',
        name: { en: 'Arunachal Pradesh', ml: 'അരുണാചൽ പ്രദേശ്' },
        cities: [
          { en: 'Itanagar', ml: 'ഇറ്റാനഗർ' },
          { en: 'Tawang', ml: 'തവാങ്' },
        ],
      },
      {
        id: 'manipur',
        name: { en: 'Manipur', ml: 'മണിപ്പൂർ' },
        cities: [
          { en: 'Imphal', ml: 'ഇംഫാൽ' },
          { en: 'Churachandpur', ml: 'ചുരാചന്ദ്പൂർ' },
        ],
      },
      {
        id: 'meghalaya',
        name: { en: 'Meghalaya', ml: 'മേഘാലയ' },
        cities: [
          { en: 'Shillong', ml: 'ഷില്ലോങ്' },
          { en: 'Tura', ml: 'തുറ' },
        ],
      },
      {
        id: 'mizoram',
        name: { en: 'Mizoram', ml: 'മിസോറം' },
        cities: [
          { en: 'Aizawl', ml: 'ഐസോൾ' },
          { en: 'Lunglei', ml: 'ലുങ്\u200cലെ' },
        ],
      },
      {
        id: 'nagaland',
        name: { en: 'Nagaland', ml: 'നാഗാലാൻഡ്' },
        cities: [
          { en: 'Kohima', ml: 'കൊഹിമ' },
          { en: 'Dimapur', ml: 'ദിമാപൂർ' },
        ],
      },
      {
        id: 'sikkim',
        name: { en: 'Sikkim', ml: 'സിക്കിം' },
        cities: [
          { en: 'Gangtok', ml: 'ഗാങ്ടോക്' },
          { en: 'Namchi', ml: 'നാംചി' },
        ],
      },
      {
        id: 'tripura',
        name: { en: 'Tripura', ml: 'ത്രിപുര' },
        cities: [
          { en: 'Agartala', ml: 'അഗർത്തല' },
          { en: 'Udaipur', ml: 'ഉദയ്പൂർ' },
        ],
      },
    ],
  },
  {
    name: { en: 'Union territories', ml: 'കേന്ദ്രഭരണ പ്രദേശങ്ങൾ' },
    states: [
      {
        id: 'delhi',
        name: { en: 'Delhi', ml: 'ഡൽഹി' },
        cities: [
          { en: 'New Delhi', ml: 'ന്യൂഡൽഹി' },
          { en: 'Dwarka', ml: 'ദ്വാരക' },
          { en: 'Rohini', ml: 'രോഹിണി' },
        ],
      },
      {
        id: 'jammu-and-kashmir',
        name: { en: 'Jammu and Kashmir', ml: 'ജമ്മു കശ്മീർ' },
        cities: [
          { en: 'Srinagar', ml: 'ശ്രീനഗർ' },
          { en: 'Jammu', ml: 'ജമ്മു' },
          { en: 'Anantnag', ml: 'അനന്ത്നാഗ്' },
        ],
      },
      {
        id: 'ladakh',
        name: { en: 'Ladakh', ml: 'ലഡാക്ക്' },
        cities: [
          { en: 'Leh', ml: 'ലേ' },
          { en: 'Kargil', ml: 'കാർഗിൽ' },
        ],
      },
      { id: 'chandigarh', name: { en: 'Chandigarh', ml: 'ചണ്ഡീഗഢ്' }, cities: [{ en: 'Chandigarh', ml: 'ചണ്ഡീഗഢ്' }] },
      {
        id: 'puducherry',
        name: { en: 'Puducherry', ml: 'പുതുച്ചേരി' },
        cities: [
          { en: 'Puducherry', ml: 'പുതുച്ചേരി' },
          { en: 'Karaikal', ml: 'കാരയ്ക്കൽ' },
          { en: 'Mahe', ml: 'മാഹി' },
          { en: 'Yanam', ml: 'യാനം' },
        ],
      },
      {
        id: 'dadra-and-nagar-haveli-and-daman-and-diu',
        name: { en: 'Dadra and Nagar Haveli and Daman and Diu', ml: 'ദാദ്ര നഗർ ഹവേലി ദാമൻ ദിയു' },
        cities: [
          { en: 'Daman', ml: 'ദാമൻ' },
          { en: 'Diu', ml: 'ദിയു' },
          { en: 'Silvassa', ml: 'സിൽവാസ' },
        ],
      },
      {
        id: 'andaman-and-nicobar-islands',
        name: { en: 'Andaman and Nicobar Islands', ml: 'ആൻഡമാൻ നിക്കോബാർ ദ്വീപുകൾ' },
        cities: [{ en: 'Port Blair (Sri Vijaya Puram)', ml: 'പോർട്ട് ബ്ലെയർ (ശ്രീ വിജയപുരം)' }],
      },
      { id: 'lakshadweep', name: { en: 'Lakshadweep', ml: 'ലക്ഷദ്വീപ്' }, cities: [{ en: 'Kavaratti', ml: 'കവരത്തി' }] },
    ],
  },
];
