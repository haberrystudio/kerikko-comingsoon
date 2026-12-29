import type { Lang } from '@/lib/i18n';

const en = {
  title: 'Kerikko: Carpooling & Ride Sharing App for Kerala and India',
  description:
    'Kerikko is a carpooling and ride sharing app for Kerala and India. Share empty seats, split travel costs, and ride together in any vehicle. Join the Kerikko waitlist.',
  skip: 'Skip to the waitlist form',
  headline: ["There's a seat.", 'Coming along?'],
  lead: 'Kerikko is a carpooling and ride sharing app for Kerala and all of India. Travel with people going your way, split the cost, in any vehicle.',
  ticket: {
    title: 'Waitlist ticket',
    comingSoon: 'Coming soon',
    from: 'From',
    to: 'To',
    optional: '(optional)',
    iWantTo: 'I want to',
    roles: { ride: 'Find a ride', offer: 'Offer seats', both: 'Do both' },
    contact: 'Mobile number or email',
    contactHelp: 'We only use this to tell you when Kerikko launches.',
    join: 'Join the waitlist',
    joining: 'Joining…',
    contactError: 'Enter a 10-digit Indian mobile number, or an email like name@example.com.',
    saveError: "That didn't go through. Check your internet connection and try again.",
    joined: "You're on the list",
    joinedText: 'We will message you when Kerikko launches.',
    community: 'Get launch news in our WhatsApp community.',
    share: 'Tell a friend',
    copied: 'Link copied',
    shareText: 'Kerikko is a new ride sharing app coming to India. Join the waitlist:',
    places: 'Suggested places',
    placeSearch: 'Place search:',
    noPlaces: 'No suggestions. You can type any place.',
    placeCount: '{n} suggestions',
    noScript: 'This form needs JavaScript. You can also message us on Instagram, @kerikko.app.',
  },
  community: {
    title: 'Join the Kerikko community',
    text: 'Get launch news on WhatsApp, along with others waiting for Kerikko.',
  },
  support: {
    title: 'Like the idea?',
    text: 'We are still building Kerikko. You can support the work with a coffee.',
  },
  anyVehicle: 'Any vehicle, Kerikko vibe',
  how: {
    title: 'How Kerikko carpooling works',
    steps: [
      {
        image: 'wait',
        alt: 'Passenger waiting at a bus stop before booking a Kerikko carpool',
        title: 'Find your way',
        text: 'Search where you are going and see who is already driving there on Kerikko.',
      },
      {
        image: 'ride',
        alt: 'Four people carpooling together in a Kerikko shared ride',
        title: 'Hop in',
        text: 'Book an empty seat in a car, auto, van or on a bike.',
      },
      {
        image: 'friends',
        alt: 'Friends meeting beside a car after sharing a Kerikko ride',
        title: 'Split the cost',
        text: 'Share the fare and arrive with company.',
      },
    ],
  },
  areas: {
    title: 'Kerikko from Kerala to Kashmir',
    text: 'Kerikko carpooling is being made for trips between towns and cities all over India. Find your place.',
    kerala: 'Kerikko Kerala, district by district',
    india: 'Kerikko India, state by state',
  },
  faq: {
    title: 'Kerikko carpooling FAQ',
    more: 'How Kerikko carpooling works',
    questions: [
      {
        question: 'What is Kerikko?',
        answer:
          'Kerikko is a carpooling and ride sharing app being made for Kerala and all of India. It connects people who have empty seats in their vehicle with people going the same way, so they can share the ride and split the cost.',
      },
      {
        question: 'When does Kerikko launch?',
        answer: "We haven't set a date yet. Join the waitlist and we will message you when it's ready.",
      },
      {
        question: 'Where will Kerikko work?',
        answer:
          'It is being made for every district of Kerala and every state in India. A ride can start and end in different states, such as Kozhikode to Bengaluru.',
      },
      {
        question: 'Which vehicles can I share?',
        answer: 'Any vehicle with a seat to spare: cars, autos, vans, bikes and more.',
      },
      {
        question: 'Does joining the waitlist cost anything?',
        answer: 'No. Joining is free, and you are not committing to anything.',
      },
      {
        question: 'What happens to my number or email?',
        answer:
          'We keep it private and use it only to tell you about the launch. To be removed, message us on Instagram.',
      },
    ],
  },
  autoAlt: 'Kerikko carpooling auto-rickshaw with passengers inside',
  girlAlt: 'Passenger waiting for a Kerikko shared ride',
  bikeAlt: 'Rider on a motorcycle for Kerikko ride sharing',
};

export type HomeText = typeof en;

const ml: HomeText = {
  title: 'Kerikko: കേരളത്തിനും ഇന്ത്യയ്ക്കുമായി Carpooling & Ride Sharing App',
  description:
    'കേരളത്തിനും ഇന്ത്യ മുഴുവനുമായി Kerikko Carpooling & Ride Sharing App. ഒരേ വഴിക്ക് പോകുന്നവരോടൊപ്പം സീറ്റും ചെലവും പങ്കിടാം, ഏത് വണ്ടിയിലും. വെയ്റ്റ്\u200cലിസ്റ്റിൽ ചേരൂ.',
  skip: 'വെയ്റ്റ്\u200cലിസ്റ്റ് ഫോമിലേക്ക്',
  headline: ['ഒരു സീറ്റുണ്ട്,', 'പോരുന്നോ?'],
  lead: 'കേരളത്തിനും ഇന്ത്യ മുഴുവനുമായി ഒരു Kerikko Carpooling & Ride Sharing App. ഒരേ വഴിക്ക് പോകുന്നവരോടൊപ്പം സീറ്റും ചെലവും പങ്കിടാം, ഏത് വണ്ടിയിലും.',
  ticket: {
    title: 'വെയ്റ്റ്\u200cലിസ്റ്റ് ടിക്കറ്റ്',
    comingSoon: 'ഉടൻ വരുന്നു',
    from: 'എവിടെ നിന്ന്',
    to: 'എവിടേക്ക്',
    optional: '(നിർബന്ധമില്ല)',
    iWantTo: 'എനിക്ക് വേണ്ടത്',
    roles: { ride: 'യാത്ര വേണം', offer: 'സീറ്റ് നൽകാം', both: 'രണ്ടും' },
    contact: 'മൊബൈൽ നമ്പർ അല്ലെങ്കിൽ ഇമെയിൽ',
    contactHelp: 'Kerikko തുടങ്ങുമ്പോൾ അറിയിക്കാൻ മാത്രമാണ് ഇത്.',
    join: 'വെയ്റ്റ്\u200cലിസ്റ്റിൽ ചേരൂ',
    joining: 'ചേർക്കുന്നു…',
    contactError: '10 അക്ക മൊബൈൽ നമ്പറോ name@example.com പോലൊരു ഇമെയിലോ നൽകൂ.',
    saveError: 'ചേർക്കാനായില്ല. ഇന്റർനെറ്റ് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.',
    joined: 'നിങ്ങൾ ലിസ്റ്റിലുണ്ട്',
    joinedText: 'Kerikko തുടങ്ങുമ്പോൾ ഞങ്ങൾ അറിയിക്കാം.',
    community: 'പുതിയ വിവരങ്ങൾ ആദ്യം അറിയാൻ ഞങ്ങളുടെ WhatsApp കമ്മ്യൂണിറ്റിയിൽ ചേരൂ.',
    share: 'കൂട്ടുകാരോട് പറയൂ',
    copied: 'ലിങ്ക് കോപ്പി ചെയ്തു',
    shareText: 'ഇന്ത്യയ്ക്കായി പുതിയൊരു Ride Sharing App, Kerikko വരുന്നു. വെയ്റ്റ്\u200cലിസ്റ്റിൽ ചേരൂ:',
    places: 'നിർദ്ദേശിച്ച സ്ഥലങ്ങൾ',
    placeSearch: 'സ്ഥലവിവരം:',
    noPlaces: 'നിർദ്ദേശങ്ങളില്ല. ഏത് സ്ഥലവും ടൈപ്പ് ചെയ്യാം.',
    placeCount: '{n} നിർദ്ദേശങ്ങൾ',
    noScript: 'ഈ ഫോമിന് JavaScript വേണം. Instagram-ൽ @kerikko.app എന്ന അക്കൗണ്ടിലേക്ക് സന്ദേശം അയച്ചും ചേരാം.',
  },
  community: {
    title: 'Kerikko കമ്മ്യൂണിറ്റിയിലേക്ക് പോരൂ',
    text: 'Kerikko കാത്തിരിക്കുന്നവരോടൊപ്പം, പുതിയ വിവരങ്ങൾ WhatsApp-ൽ അറിയാം.',
  },
  support: {
    title: 'ഈ ഐഡിയ ഇഷ്ടമായോ?',
    text: 'Kerikko ഒരുക്കുന്ന തിരക്കിലാണ് ഞങ്ങൾ. ഒരു കാപ്പി വാങ്ങിത്തന്ന് കൂടെ നിൽക്കാം.',
  },
  anyVehicle: 'ഏത് വണ്ടിയും, Kerikko വൈബ്!',
  how: {
    title: 'Kerikko യാത്ര ഇങ്ങനെയാകും',
    steps: [
      {
        image: 'wait',
        alt: 'Kerikko യാത്രയ്ക്കായി ബസ് സ്റ്റോപ്പിൽ കാത്തുനിൽക്കുന്ന ഒരാൾ',
        title: 'വഴി കണ്ടെത്തൂ',
        text: 'പോകേണ്ട സ്ഥലം തിരയൂ. Kerikko-യിൽ അവിടേക്ക് ആരൊക്കെ പോകുന്നുണ്ടെന്ന് കാണൂ.',
      },
      {
        image: 'ride',
        alt: 'Kerikko carpooling വഴി കാറിൽ ഒരുമിച്ച് യാത്ര ചെയ്യുന്ന നാലുപേർ',
        title: 'കയറിക്കോ',
        text: 'കാറിലോ ഓട്ടോയിലോ വാനിലോ ബൈക്കിലോ ഒഴിവുള്ള സീറ്റ് ബുക്ക് ചെയ്യൂ.',
      },
      {
        image: 'friends',
        alt: 'Kerikko യാത്രയ്ക്ക് ശേഷം കാറിനരികിൽ കണ്ടുമുട്ടുന്ന കൂട്ടുകാർ',
        title: 'ചെലവ് പങ്കിടൂ',
        text: 'യാത്രാചെലവ് പങ്കിട്ട് കൂട്ടായി എത്തൂ.',
      },
    ],
  },
  areas: {
    title: 'Kerikko കേരളം മുതൽ കശ്മീർ വരെ',
    text: 'ഇന്ത്യയിലെങ്ങുമുള്ള പട്ടണങ്ങൾക്കും നഗരങ്ങൾക്കും ഇടയിലെ carpooling യാത്രകൾക്കായാണ് Kerikko ഒരുങ്ങുന്നത്. നിങ്ങളുടെ സ്ഥലം കണ്ടെത്തൂ.',
    kerala: 'Kerikko കേരളം, ജില്ല തിരിച്ച്',
    india: 'Kerikko ഇന്ത്യ, സംസ്ഥാനം തിരിച്ച്',
  },
  faq: {
    title: 'Kerikko Carpooling വിവരങ്ങൾ',
    more: 'Kerikko Carpooling എങ്ങനെ?',
    questions: [
      {
        question: 'എന്താണ് Kerikko?',
        answer:
          'കേരളത്തിനും ഇന്ത്യ മുഴുവനുമായി ഒരുങ്ങുന്ന ഒരു Carpooling & Ride Sharing App ആണ് Kerikko. വണ്ടിയിൽ ഒഴിഞ്ഞ സീറ്റുള്ളവരെയും അതേ വഴിക്ക് പോകേണ്ടവരെയും ഇത് ബന്ധിപ്പിക്കുന്നു. യാത്രയും ചെലവും പങ്കിടാം.',
      },
      {
        question: 'Kerikko എപ്പോൾ തുടങ്ങും?',
        answer: 'തീയതി തീരുമാനിച്ചിട്ടില്ല. വെയ്റ്റ്\u200cലിസ്റ്റിൽ ചേർന്നാൽ തയ്യാറാകുമ്പോൾ അറിയിക്കാം.',
      },
      {
        question: 'എവിടെയൊക്കെ Kerikko ഉപയോഗിക്കാം?',
        answer:
          'കേരളത്തിലെ എല്ലാ ജില്ലകൾക്കും ഇന്ത്യയിലെ എല്ലാ സംസ്ഥാനങ്ങൾക്കുമായാണ് ഇത് ഒരുങ്ങുന്നത്. കോഴിക്കോട് നിന്ന് ബെംഗളൂരുവിലേക്ക് എന്നപോലെ സംസ്ഥാനം കടന്നും യാത്ര ചെയ്യാം.',
      },
      { question: 'ഏതൊക്കെ വണ്ടികൾ പങ്കിടാം?', answer: 'ഒഴിവുള്ള സീറ്റുള്ള ഏത് വണ്ടിയും: കാർ, ഓട്ടോ, വാൻ, ബൈക്ക് തുടങ്ങിയവ.' },
      { question: 'വെയ്റ്റ്\u200cലിസ്റ്റിൽ ചേരാൻ പണം വേണോ?', answer: 'വേണ്ട. ചേരുന്നത് സൗജന്യമാണ്, ഒരു ബാധ്യതയുമില്ല.' },
      {
        question: 'എന്റെ നമ്പറോ ഇമെയിലോ എന്തു ചെയ്യും?',
        answer: 'അത് സ്വകാര്യമായി സൂക്ഷിക്കും, തുടങ്ങുന്ന കാര്യം അറിയിക്കാൻ മാത്രം ഉപയോഗിക്കും. ഒഴിവാക്കാൻ Instagram-ൽ മെസേജ് അയയ്ക്കൂ.',
      },
    ],
  },
  autoAlt: 'യാത്രക്കാരുള്ള ഒരു Kerikko ഓട്ടോറിക്ഷ',
  girlAlt: 'Kerikko യാത്രയ്ക്കായി കാത്തുനിൽക്കുന്ന യാത്രക്കാരി',
  bikeAlt: 'Kerikko റൈഡ് ഷെയറിംഗിനായി ബൈക്കിൽ പോകുന്നയാൾ',
};

export const home: Record<Lang, HomeText> = { en, ml };
