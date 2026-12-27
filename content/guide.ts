import type { Lang } from '@/lib/i18n';

export type Question = { question: string; answer: string };

export const guideQuestions: Record<Lang, Question[]> = {
  en: [
    {
      question: 'What is Kerikko carpooling and ride sharing?',
      answer:
        'Kerikko carpooling and ride sharing means travelling with someone who is already going your way. The driver offers empty seats, passengers book them, and everyone shares the cost of the trip — whether in a car (car pooling), auto, van, or bike.',
    },
    {
      question: 'How is ride sharing different from a taxi?',
      answer:
        'A taxi makes a trip because you booked it, and you pay for the whole vehicle. With ride sharing, the driver is already making the trip. You join for the part you need and pay for your seat.',
    },
    {
      question: 'Does my trip have to match the driver’s exactly?',
      answer:
        'No. Kerikko will also show rides that pass through your route. If you search for Kannur to Thiruvananthapuram, you can see a ride from Kasaragod to Thiruvananthapuram, because it passes through Kannur.',
    },
    {
      question: 'How will I book a seat?',
      answer:
        'Sign up with your phone number and a one-time code. Enter where you are starting and where you are going. Choose a ride that suits you and book a seat. Your booked rides will be listed under My Rides.',
    },
    {
      question: 'How will I offer empty seats?',
      answer:
        'Add your route, departure time, number of free seats and the price of a seat. You can choose the exact pickup and drop points. People going your way can then book.',
    },
    {
      question: 'How is the cost shared?',
      answer:
        'The person driving sets a price for each seat. Here is a simple example: if fuel and tolls come to ₹1,200 and four people travel, an equal share is ₹300 each. This is only an example, not a Kerikko price.',
    },
    {
      question: 'Which vehicles can be shared on Kerikko?',
      answer: 'Any vehicle with a seat to spare: cars for carpooling, plus autos, vans, bikes and more.',
    },
    {
      question: 'How can I stay safe on a shared ride?',
      answer:
        'Check the driver, the vehicle and the number plate before you get in. Meet at a busy, well-lit place. Tell someone you trust where you are going and with whom. Wear your seat belt, or a helmet on a bike. In an emergency anywhere in India, call 112.',
    },
    { question: 'Which languages will Kerikko have?', answer: 'Malayalam and English.' },
  ],
  ml: [
    {
      question: 'എന്താണ് Kerikko Carpooling & Ride Sharing?',
      answer:
        'നിങ്ങളുടെ അതേ വഴിക്ക് പോകുന്ന ഒരാളോടൊപ്പം യാത്ര ചെയ്യുന്നതാണ് Kerikko Carpooling & Ride Sharing. വണ്ടി ഓടിക്കുന്നയാൾ ഒഴിഞ്ഞ സീറ്റുകൾ നൽകുന്നു, യാത്രക്കാർ അത് ബുക്ക് ചെയ്യുന്നു, യാത്രാചെലവ് എല്ലാവരും പങ്കിടുന്നു.',
    },
    {
      question: 'ടാക്സിയിൽ നിന്ന് ഇതെങ്ങനെ വ്യത്യസ്തമാണ്?',
      answer:
        'നിങ്ങൾ വിളിക്കുമ്പോഴാണ് ടാക്സി ഓടുന്നത്, വണ്ടിയുടെ മുഴുവൻ തുകയും നിങ്ങൾ നൽകണം. Ride Sharing-ൽ വണ്ടിക്കാരൻ ആ യാത്ര എന്തായാലും പോകുന്നുണ്ട്. നിങ്ങൾക്ക് വേണ്ട ദൂരം കൂടെ പോകാം, നിങ്ങളുടെ സീറ്റിന്റെ പണം മാത്രം നൽകിയാൽ മതി.',
    },
    {
      question: 'വണ്ടിയുടെ യാത്രയും എന്റെ യാത്രയും ഒരുപോലെയാകണോ?',
      answer:
        'വേണ്ട. നിങ്ങളുടെ വഴിയിലൂടെ കടന്നുപോകുന്ന യാത്രകളും Kerikko കാണിക്കും. കണ്ണൂരിൽ നിന്ന് തിരുവനന്തപുരത്തേക്ക് തിരഞ്ഞാൽ, കാസർകോട് നിന്ന് തിരുവനന്തപുരത്തേക്കുള്ള യാത്രയും കാണാം. കാരണം അത് കണ്ണൂർ വഴിയാണ് പോകുന്നത്.',
    },
    {
      question: 'സീറ്റ് എങ്ങനെ ബുക്ക് ചെയ്യാം?',
      answer:
        'ഫോൺ നമ്പറും ഒറ്റത്തവണ കോഡും ഉപയോഗിച്ച് ചേരുക. എവിടെ നിന്ന്, എവിടേക്ക് എന്ന് നൽകുക. ഇഷ്ടമുള്ള യാത്ര തിരഞ്ഞെടുത്ത് സീറ്റ് ബുക്ക് ചെയ്യുക. ബുക്ക് ചെയ്ത യാത്രകൾ My Rides-ൽ കാണാം.',
    },
    {
      question: 'ഒഴിഞ്ഞ സീറ്റുകൾ എങ്ങനെ നൽകാം?',
      answer:
        'നിങ്ങളുടെ റൂട്ട്, പുറപ്പെടുന്ന സമയം, ഒഴിവുള്ള സീറ്റുകൾ, ഒരു സീറ്റിന്റെ തുക എന്നിവ ചേർക്കുക. കയറേണ്ട സ്ഥലവും ഇറങ്ങേണ്ട സ്ഥലവും കൃത്യമായി തിരഞ്ഞെടുക്കാം. ആ വഴിക്ക് പോകുന്നവർക്ക് ബുക്ക് ചെയ്യാം.',
    },
    {
      question: 'ചെലവ് എങ്ങനെ പങ്കിടും?',
      answer:
        'വണ്ടി ഓടിക്കുന്നയാൾ ഓരോ സീറ്റിനും തുക നിശ്ചയിക്കും. ഒരു ഉദാഹരണം: ഇന്ധനവും ടോളും ചേർന്ന് ₹1,200 ആകുകയും നാലുപേർ യാത്ര ചെയ്യുകയും ചെയ്താൽ, തുല്യമായി പങ്കിട്ടാൽ ഒരാൾക്ക് ₹300. ഇത് ഉദാഹരണം മാത്രമാണ്, Kerikko-യുടെ നിരക്കല്ല.',
    },
    {
      question: 'ഏതൊക്കെ വണ്ടികൾ Kerikko-യിൽ പങ്കിടാം?',
      answer: 'ഒഴിവുള്ള സീറ്റുള്ള ഏത് വണ്ടിയും: കാർപൂളിംഗിന് കാറുകൾ, കൂടാതെ ഓട്ടോ, വാൻ, ബൈക്ക് തുടങ്ങിയവ.',
    },
    {
      question: 'പങ്കിട്ട യാത്രയിൽ എങ്ങനെ സുരക്ഷിതരാകാം?',
      answer:
        'കയറും മുമ്പ് വണ്ടി ഓടിക്കുന്നയാളെയും വണ്ടിയും നമ്പർ പ്ലേറ്റും ഉറപ്പാക്കുക. ആളും വെളിച്ചവുമുള്ള സ്ഥലത്ത് കണ്ടുമുട്ടുക. എവിടേക്ക്, ആരോടൊപ്പം പോകുന്നുവെന്ന് വിശ്വസ്തനായ ഒരാളെ അറിയിക്കുക. സീറ്റ് ബെൽറ്റും ബൈക്കിൽ ഹെൽമറ്റും ധരിക്കുക. അടിയന്തര ഘട്ടത്തിൽ ഇന്ത്യയിൽ എവിടെ നിന്നും 112-ൽ വിളിക്കുക.',
    },
    { question: 'ഏതൊക്കെ ഭാഷകളിൽ ഉപയോഗിക്കാം?', answer: 'മലയാളത്തിലും ഇംഗ്ലീഷിലും.' },
  ],
};
