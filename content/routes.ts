import type { Localized } from '@/lib/i18n';

export type Route = { from: Localized; to: Localized; km: number; via: Localized[] };

export const keralaRoutes: Route[] = [
  {
    from: { en: 'Kasaragod', ml: 'കാസർകോട്' },
    to: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    km: 600,
    via: [
      { en: 'Kannur', ml: 'കണ്ണൂർ' },
      { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
      { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
      { en: 'Kochi', ml: 'കൊച്ചി' },
    ],
  },
  {
    from: { en: 'Kannur', ml: 'കണ്ണൂർ' },
    to: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    km: 95,
    via: [
      { en: 'Thalassery', ml: 'തലശ്ശേരി' },
      { en: 'Vatakara', ml: 'വടകര' },
    ],
  },
  {
    from: { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
    to: { en: 'Kochi', ml: 'കൊച്ചി' },
    km: 80,
    via: [
      { en: 'Chalakudy', ml: 'ചാലക്കുടി' },
      { en: 'Angamaly', ml: 'അങ്കമാലി' },
    ],
  },
  {
    from: { en: 'Kochi', ml: 'കൊച്ചി' },
    to: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    km: 215,
    via: [
      { en: 'Alappuzha', ml: 'ആലപ്പുഴ' },
      { en: 'Kollam', ml: 'കൊല്ലം' },
    ],
  },
  {
    from: { en: 'Kottayam', ml: 'കോട്ടയം' },
    to: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    km: 155,
    via: [
      { en: 'Thiruvalla', ml: 'തിരുവല്ല' },
      { en: 'Chengannur', ml: 'ചെങ്ങന്നൂർ' },
      { en: 'Kottarakkara', ml: 'കൊട്ടാരക്കര' },
    ],
  },
  {
    from: { en: 'Palakkad', ml: 'പാലക്കാട്' },
    to: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    km: 140,
    via: [
      { en: 'Mannarkkad', ml: 'മണ്ണാർക്കാട്' },
      { en: 'Perinthalmanna', ml: 'പെരിന്തൽമണ്ണ' },
      { en: 'Malappuram', ml: 'മലപ്പുറം' },
    ],
  },
  {
    from: { en: 'Kochi', ml: 'കൊച്ചി' },
    to: { en: 'Munnar', ml: 'മൂന്നാർ' },
    km: 135,
    via: [
      { en: 'Kothamangalam', ml: 'കോതമംഗലം' },
      { en: 'Adimali', ml: 'അടിമാലി' },
    ],
  },
  {
    from: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    to: { en: 'Kalpetta', ml: 'കൽപ്പറ്റ' },
    km: 70,
    via: [{ en: 'Thamarassery', ml: 'താമരശ്ശേരി' }],
  },
];

export const nearbyRoutes: Route[] = [
  {
    from: { en: 'Kozhikode', ml: 'കോഴിക്കോട്' },
    to: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    km: 355,
    via: [
      { en: 'Kalpetta', ml: 'കൽപ്പറ്റ' },
      { en: 'Sulthan Bathery', ml: 'സുൽത്താൻ ബത്തേരി' },
      { en: 'Mysuru', ml: 'മൈസൂരു' },
    ],
  },
  {
    from: { en: 'Kochi', ml: 'കൊച്ചി' },
    to: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    km: 540,
    via: [
      { en: 'Palakkad', ml: 'പാലക്കാട്' },
      { en: 'Coimbatore', ml: 'കോയമ്പത്തൂർ' },
      { en: 'Salem', ml: 'സേലം' },
    ],
  },
  {
    from: { en: 'Kochi', ml: 'കൊച്ചി' },
    to: { en: 'Coimbatore', ml: 'കോയമ്പത്തൂർ' },
    km: 195,
    via: [
      { en: 'Thrissur', ml: 'തൃശ്ശൂർ' },
      { en: 'Palakkad', ml: 'പാലക്കാട്' },
    ],
  },
  { from: { en: 'Kasaragod', ml: 'കാസർകോട്' }, to: { en: 'Mangaluru', ml: 'മംഗളൂരു' }, km: 50, via: [] },
  {
    from: { en: 'Kollam', ml: 'കൊല്ലം' },
    to: { en: 'Madurai', ml: 'മധുര' },
    km: 260,
    via: [{ en: 'Punalur', ml: 'പുനലൂർ' }],
  },
  {
    from: { en: 'Thiruvananthapuram', ml: 'തിരുവനന്തപുരം' },
    to: { en: 'Nagercoil', ml: 'നാഗർകോവിൽ' },
    km: 70,
    via: [{ en: 'Neyyattinkara', ml: 'നെയ്യാറ്റിൻകര' }],
  },
];

export const indiaRoutes: Route[] = [
  {
    from: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    to: { en: 'Chennai', ml: 'ചെന്നൈ' },
    km: 325,
    via: [{ en: 'Vellore', ml: 'വെല്ലൂർ' }],
  },
  {
    from: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    to: { en: 'Hyderabad', ml: 'ഹൈദരാബാദ്' },
    km: 570,
    via: [{ en: 'Kurnool', ml: 'കുർണൂൽ' }],
  },
  {
    from: { en: 'Kochi', ml: 'കൊച്ചി' },
    to: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    km: 540,
    via: [
      { en: 'Palakkad', ml: 'പാലക്കാട്' },
      { en: 'Coimbatore', ml: 'കോയമ്പത്തൂർ' },
      { en: 'Salem', ml: 'സേലം' },
    ],
  },
  {
    from: { en: 'Vijayawada', ml: 'വിജയവാഡ' },
    to: { en: 'Visakhapatnam', ml: 'വിശാഖപട്ടണം' },
    km: 350,
    via: [{ en: 'Rajahmundry', ml: 'രാജമുന്ദ്രി' }],
  },
  { from: { en: 'Mumbai', ml: 'മുംബൈ' }, to: { en: 'Pune', ml: 'പൂനെ' }, km: 145, via: [] },
  {
    from: { en: 'Mumbai', ml: 'മുംബൈ' },
    to: { en: 'Ahmedabad', ml: 'അഹമ്മദാബാദ്' },
    km: 530,
    via: [
      { en: 'Surat', ml: 'സൂറത്ത്' },
      { en: 'Vadodara', ml: 'വഡോദര' },
    ],
  },
  {
    from: { en: 'Pune', ml: 'പൂനെ' },
    to: { en: 'Bengaluru', ml: 'ബെംഗളൂരു' },
    km: 840,
    via: [
      { en: 'Kolhapur', ml: 'കോലാപ്പൂർ' },
      { en: 'Hubballi', ml: 'ഹുബ്ബള്ളി' },
    ],
  },
  {
    from: { en: 'Delhi', ml: 'ഡൽഹി' },
    to: { en: 'Chandigarh', ml: 'ചണ്ഡീഗഢ്' },
    km: 265,
    via: [{ en: 'Karnal', ml: 'കർണാൽ' }],
  },
  { from: { en: 'Delhi', ml: 'ഡൽഹി' }, to: { en: 'Jaipur', ml: 'ജയ്പൂർ' }, km: 300, via: [] },
  { from: { en: 'Delhi', ml: 'ഡൽഹി' }, to: { en: 'Lucknow', ml: 'ലഖ്നൗ' }, km: 535, via: [{ en: 'Agra', ml: 'ആഗ്ര' }] },
  { from: { en: 'Indore', ml: 'ഇൻഡോർ' }, to: { en: 'Bhopal', ml: 'ഭോപ്പാൽ' }, km: 190, via: [] },
  {
    from: { en: 'Kolkata', ml: 'കൊൽക്കത്ത' },
    to: { en: 'Bhubaneswar', ml: 'ഭുവനേശ്വർ' },
    km: 440,
    via: [{ en: 'Balasore', ml: 'ബാലസോർ' }],
  },
  { from: { en: 'Patna', ml: 'പട്ന' }, to: { en: 'Ranchi', ml: 'റാഞ്ചി' }, km: 325, via: [] },
  { from: { en: 'Guwahati', ml: 'ഗുവാഹത്തി' }, to: { en: 'Shillong', ml: 'ഷില്ലോങ്' }, km: 100, via: [] },
];
