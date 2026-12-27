import type { Lang } from './i18n';

export type Place = { name: string; area: string; value: string };
export type Town = Place & { key: string };

// Built-in towns: English|Malayalam|State|other names. Shown instantly, and whenever the map search is unavailable.
const TOWNS = `Thiruvananthapuram|തിരുവനന്തപുരം|Kerala|Trivandrum
Kollam|കൊല്ലം|Kerala|Quilon
Pathanamthitta|പത്തനംതിട്ട|Kerala
Alappuzha|ആലപ്പുഴ|Kerala|Alleppey
Kottayam|കോട്ടയം|Kerala
Idukki|ഇടുക്കി|Kerala
Munnar|മൂന്നാർ|Kerala
Kochi|കൊച്ചി|Kerala|Cochin
Ernakulam|എറണാകുളം|Kerala
Aluva|ആലുവ|Kerala
Angamaly|അങ്കമാലി|Kerala
Thrissur|തൃശ്ശൂർ|Kerala|Trichur,തൃശൂർ
Guruvayur|ഗുരുവായൂർ|Kerala
Palakkad|പാലക്കാട്|Kerala|Palghat
Malappuram|മലപ്പുറം|Kerala
Kozhikode|കോഴിക്കോട്|Kerala|Calicut
Vadakara|വടകര|Kerala
Kalpetta|കൽപ്പറ്റ|Kerala|Wayanad,വയനാട്
Kannur|കണ്ണൂർ|Kerala|Cannanore
Thalassery|തലശ്ശേരി|Kerala|Tellicherry
Payyanur|പയ്യന്നൂർ|Kerala
Kanhangad|കാഞ്ഞങ്ങാട്|Kerala
Kasaragod|കാസർകോട്|Kerala|കാസർഗോഡ്
Mangaluru|മംഗളൂരു|Karnataka|Mangalore
Mysuru|മൈസൂരു|Karnataka|Mysore
Bengaluru|ബെംഗളൂരു|Karnataka|Bangalore,ബാംഗ്ലൂർ
Hubballi|ഹുബ്ബള്ളി|Karnataka|Hubli
Udupi|ഉഡുപ്പി|Karnataka
Coimbatore|കോയമ്പത്തൂർ|Tamil Nadu|Kovai
Chennai|ചെന്നൈ|Tamil Nadu|Madras
Madurai|മധുര|Tamil Nadu
Salem|സേലം|Tamil Nadu
Tiruchirappalli|തിരുച്ചിറപ്പള്ളി|Tamil Nadu|Trichy
Ooty|ഊട്ടി|Tamil Nadu|Udhagamandalam
Kanyakumari|കന്യാകുമാരി|Tamil Nadu
Nagercoil|നാഗർകോവിൽ|Tamil Nadu
Puducherry|പുതുച്ചേരി|Puducherry|Pondicherry
Hyderabad|ഹൈദരാബാദ്|Telangana
Warangal|വാറങ്കൽ|Telangana
Visakhapatnam|വിശാഖപട്ടണം|Andhra Pradesh|Vizag
Vijayawada|വിജയവാഡ|Andhra Pradesh
Tirupati|തിരുപ്പതി|Andhra Pradesh
Mumbai|മുംബൈ|Maharashtra|Bombay
Pune|പൂനെ|Maharashtra|Poona
Nagpur|നാഗ്പൂർ|Maharashtra
Nashik|നാസിക്|Maharashtra
Panaji|പനജി|Goa|Goa,Panjim,ഗോവ
Ahmedabad|അഹമ്മദാബാദ്|Gujarat
Surat|സൂറത്ത്|Gujarat
Vadodara|വഡോദര|Gujarat|Baroda
Rajkot|രാജ്കോട്ട്|Gujarat
Jaipur|ജയ്പൂർ|Rajasthan
Jodhpur|ജോധ്പൂർ|Rajasthan
Udaipur|ഉദയ്പൂർ|Rajasthan
Delhi|ഡൽഹി|Delhi|New Delhi,ന്യൂഡൽഹി
Gurugram|ഗുരുഗ്രാം|Haryana|Gurgaon
Noida|നോയിഡ|Uttar Pradesh
Agra|ആഗ്ര|Uttar Pradesh
Lucknow|ലഖ്നൗ|Uttar Pradesh
Kanpur|കാൺപൂർ|Uttar Pradesh
Varanasi|വാരണാസി|Uttar Pradesh|Banaras,Kashi
Prayagraj|പ്രയാഗ്‌രാജ്|Uttar Pradesh|Allahabad
Chandigarh|ചണ്ഡീഗഢ്|Chandigarh
Amritsar|അമൃത്സർ|Punjab
Ludhiana|ലുധിയാന|Punjab
Shimla|ഷിംല|Himachal Pradesh
Manali|മണാലി|Himachal Pradesh
Dehradun|ഡെറാഡൂൺ|Uttarakhand
Rishikesh|ഋഷികേശ്|Uttarakhand
Srinagar|ശ്രീനഗർ|Jammu and Kashmir|Kashmir
Jammu|ജമ്മു|Jammu and Kashmir
Leh|ലേ|Ladakh
Bhopal|ഭോപ്പാൽ|Madhya Pradesh
Indore|ഇൻഡോർ|Madhya Pradesh
Raipur|റായ്പൂർ|Chhattisgarh
Patna|പട്ന|Bihar
Ranchi|റാഞ്ചി|Jharkhand
Jamshedpur|ജംഷഡ്പൂർ|Jharkhand
Kolkata|കൊൽക്കത്ത|West Bengal|Calcutta
Siliguri|സിലിഗുരി|West Bengal
Darjeeling|ഡാർജിലിംഗ്|West Bengal
Bhubaneswar|ഭുവനേശ്വർ|Odisha
Puri|പുരി|Odisha
Guwahati|ഗുവാഹത്തി|Assam
Shillong|ഷില്ലോങ്|Meghalaya
Gangtok|ഗാങ്ടോക്|Sikkim
Imphal|ഇംഫാൽ|Manipur
Aizawl|ഐസോൾ|Mizoram
Kohima|കൊഹിമ|Nagaland
Itanagar|ഇറ്റാനഗർ|Arunachal Pradesh
Agartala|അഗർത്തല|Tripura
Port Blair|പോർട്ട് ബ്ലെയർ|Andaman and Nicobar Islands|Sri Vijaya Puram`
  .split('\n')
  .map((line) => {
    const [en, ml, state, more = ''] = line.split('|');
    const keys = [en, ml, ...more.split(',')].filter(Boolean).map((key) => key.toLowerCase());
    return { en, ml, state, keys };
  });

export function findTowns(text: string, lang: Lang): Town[] {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  return TOWNS.filter((town) => town.keys.some((key) => key.startsWith(query)))
    .slice(0, 4)
    .map(({ en, ml, state }) => {
      const sameAsState = en === state;
      if (lang === 'ml') return { name: ml, area: sameAsState ? 'India' : `${en}, ${state}`, value: ml, key: en };
      return { name: en, area: sameAsState ? 'India' : state, value: sameAsState ? en : `${en}, ${state}`, key: en };
    });
}
