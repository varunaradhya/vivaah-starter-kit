import type { InvitationThemeId } from '@/lib/invitationThemes';

export const INVITATION_LANGUAGES = ['English', 'Hindi', 'Kannada', 'Tamil', 'Telugu', 'Malayalam'] as const;
export type InvitationLanguage = (typeof INVITATION_LANGUAGES)[number];

export type ThemeExperienceCopy = {
  action: string;
  opening: string;
  scrollCue: string;
  union: string;
  bellHelp: string;
};

const copy: Record<InvitationLanguage, Record<InvitationThemeId, ThemeExperienceCopy>> = {
  English: {
    jaipur: { action: 'OPEN PALACE DOORS', opening: 'THE PALACE DOORS ARE OPENING…', scrollCue: 'SCROLL TO WALK BENEATH THE PALACE CANOPY', union: 'A ROYAL UNION', bellHelp: 'Open the palace doors' },
    diya: { action: 'LIGHT UP THE CELEBRATION', opening: 'LIGHTING THE CELEBRATION…', scrollCue: 'SCROLL TO RELEASE SKY LANTERNS', union: 'A CELEBRATION UNDER THE STARS', bellHelp: 'Light the diya' },
    lotus: { action: 'UNFOLD THE LOTUS CARD', opening: 'UNFOLDING THE SACRED PETALS…', scrollCue: 'SCROLL BY THE SACRED WATERS', union: 'A SACRED UNION', bellHelp: 'Unfold the lotus invitation' },
    elephant: { action: 'ENTER THE CELEBRATION', opening: 'WELCOMING YOU INTO THE CELEBRATION…', scrollCue: 'SCROLL DOWN TO WALK CLOSER', union: 'A REGAL CELEBRATION', bellHelp: 'Enter the celebration' },
    thread: { action: 'DRAG THE BELL TO TIE THE KNOT', opening: 'TYING THE HOLY ALLIANCE…', scrollCue: 'SCROLL TO TIE THE HOLY ALLIANCE', union: 'BOUND BY A SACRED PROMISE', bellHelp: 'Drag the bell down, or tap to open the invitation' },
    garland: { action: 'LIFT THE MARIGOLD GARLAND', opening: 'LIFTING THE VARMALA…', scrollCue: 'SCROLL TO COMPLETE THE VARMALA CEREMONY', union: 'A VOW OF ETERNAL LOVE', bellHelp: 'Lift the marigold garland' },
  },
  Hindi: {
    jaipur: { action: 'महल के द्वार खोलें', opening: 'महल के द्वार खुल रहे हैं…', scrollCue: 'मंडप की छतरी तक पहुँचने के लिए नीचे जाएँ', union: 'राजसी मिलन', bellHelp: 'महल के द्वार खोलें' },
    diya: { action: 'दीया जलाएँ', opening: 'दीये की लौ जल रही है…', scrollCue: 'आकाशदीप छोड़ने के लिए नीचे जाएँ', union: 'सितारों के नीचे उत्सव', bellHelp: 'दीया जलाएँ' },
    lotus: { action: 'कमल निमंत्रण खोलें', opening: 'पवित्र पंखुड़ियाँ खुल रही हैं…', scrollCue: 'पवित्र जल के संग नीचे जाएँ', union: 'पवित्र मिलन', bellHelp: 'कमल निमंत्रण खोलें' },
    elephant: { action: 'उत्सव में प्रवेश करें', opening: 'आपका स्वागत है…', scrollCue: 'करीब आने के लिए नीचे जाएँ', union: 'शाही उत्सव', bellHelp: 'उत्सव में प्रवेश करें' },
    thread: { action: 'घंटी खींचकर पवित्र गाँठ बाँधें', opening: 'पवित्र बंधन जुड़ रहा है…', scrollCue: 'पवित्र बंधन बाँधने के लिए नीचे जाएँ', union: 'पवित्र बंधन का वचन', bellHelp: 'घंटी नीचे खींचें या निमंत्रण खोलने के लिए टैप करें' },
    garland: { action: 'वरमाला उठाएँ', opening: 'वरमाला उठ रही है…', scrollCue: 'वरमाला की रस्म पूरी करने के लिए नीचे जाएँ', union: 'अनंत प्रेम का वचन', bellHelp: 'वरमाला उठाएँ' },
  },
  Kannada: {
    jaipur: { action: 'ಅರಮನೆಯ ಬಾಗಿಲು ತೆರೆಯಿರಿ', opening: 'ಅರಮನೆಯ ಬಾಗಿಲು ತೆರೆಯುತ್ತಿದೆ…', scrollCue: 'ಮಂಟಪದ ಮೇಲ್ಚಾವಣಿಯ ಕೆಳಗೆ ನಡೆಯಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ರಾಜಮನೆತನದ ಸಂಗಮ', bellHelp: 'ಅರಮನೆಯ ಬಾಗಿಲು ತೆರೆಯಿರಿ' },
    diya: { action: 'ದೀಪ ಬೆಳಗಿಸಿ', opening: 'ದೀಪ ಬೆಳಗುತ್ತಿದೆ…', scrollCue: 'ಆಕಾಶ ದೀಪಗಳನ್ನು ಬಿಡಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ನಕ್ಷತ್ರಗಳ ಕೆಳಗಿನ ಸಂಭ್ರಮ', bellHelp: 'ದೀಪ ಬೆಳಗಿಸಿ' },
    lotus: { action: 'ಕಮಲದ ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ', opening: 'ಪವಿತ್ರ ದಳಗಳು ಅರಳುತ್ತಿವೆ…', scrollCue: 'ಪವಿತ್ರ ಜಲದ ಬಳಿ ಸಾಗಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ಪವಿತ್ರ ಸಂಗಮ', bellHelp: 'ಕಮಲದ ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ' },
    elephant: { action: 'ಸಂಭ್ರಮಕ್ಕೆ ಪ್ರವೇಶಿಸಿ', opening: 'ನಿಮಗೆ ಸ್ವಾಗತ…', scrollCue: 'ಹತ್ತಿರದಿಂದ ನೋಡಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ರಾಜವೈಭವದ ಸಂಭ್ರಮ', bellHelp: 'ಸಂಭ್ರಮಕ್ಕೆ ಪ್ರವೇಶಿಸಿ' },
    thread: { action: 'ಗಂಟೆಯನ್ನು ಎಳೆದು ಪವಿತ್ರ ಗಂಟು ಕಟ್ಟಿರಿ', opening: 'ಪವಿತ್ರ ಬಂಧ ಬೆಸೆಯುತ್ತಿದೆ…', scrollCue: 'ಪವಿತ್ರ ಬಂಧವನ್ನು ಬೆಸೆಯಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ಪವಿತ್ರ ಬಂಧದ ವಚನ', bellHelp: 'ಗಂಟೆಯನ್ನು ಕೆಳಕ್ಕೆ ಎಳೆಯಿರಿ ಅಥವಾ ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ' },
    garland: { action: 'ಮಲ್ಲಿಗೆ ಹಾರವನ್ನು ಎತ್ತಿ', opening: 'ವರಮಾಲೆ ಮೇಲೇಳುತ್ತಿದೆ…', scrollCue: 'ವರಮಾಲೆ ಸಂಪ್ರದಾಯ ಪೂರ್ಣಗೊಳಿಸಲು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ', union: 'ಶಾಶ್ವತ ಪ್ರೀತಿಯ ವಚನ', bellHelp: 'ಮಲ್ಲಿಗೆ ಹಾರವನ್ನು ಎತ್ತಿ' },
  },
  Tamil: {
    jaipur: { action: 'அரண்மனை வாசலைத் திறக்கவும்', opening: 'அரண்மனை வாசல் திறக்கிறது…', scrollCue: 'மண்டப விதானத்தின் கீழ் செல்ல கீழே உருட்டவும்', union: 'அரச இணைவு', bellHelp: 'அரண்மனை வாசலைத் திறக்கவும்' },
    diya: { action: 'தீபத்தை ஏற்றவும்', opening: 'தீபம் ஏற்றப்படுகிறது…', scrollCue: 'வான விளக்குகளை விட கீழே உருட்டவும்', union: 'விண்மீன்களின் கீழ் கொண்டாட்டம்', bellHelp: 'தீபத்தை ஏற்றவும்' },
    lotus: { action: 'தாமரை அழைப்பிதழை விரிக்கவும்', opening: 'புனித இதழ்கள் விரிகின்றன…', scrollCue: 'புனித நீர்நிலையை நோக்கி கீழே உருட்டவும்', union: 'புனித இணைவு', bellHelp: 'தாமரை அழைப்பிதழை விரிக்கவும்' },
    elephant: { action: 'கொண்டாட்டத்திற்குள் நுழையவும்', opening: 'உங்களை அன்புடன் வரவேற்கிறோம்…', scrollCue: 'அருகில் செல்ல கீழே உருட்டவும்', union: 'அரச கொண்டாட்டம்', bellHelp: 'கொண்டாட்டத்திற்குள் நுழையவும்' },
    thread: { action: 'மணியை இழுத்து புனித முடிச்சிடவும்', opening: 'புனித உறவு இணைகிறது…', scrollCue: 'புனித உறவை முடிச்சிட கீழே உருட்டவும்', union: 'புனித உறுதிமொழி', bellHelp: 'மணியை கீழே இழுக்கவும் அல்லது திறக்கத் தட்டவும்' },
    garland: { action: 'மரிகோல்டு மாலையை உயர்த்தவும்', opening: 'மாலை உயர்கிறது…', scrollCue: 'மாலை மாற்றும் சடங்கை முடிக்க கீழே உருட்டவும்', union: 'நிலையான அன்பின் உறுதி', bellHelp: 'மரிகோல்டு மாலையை உயர்த்தவும்' },
  },
  Telugu: {
    jaipur: { action: 'రాజభవన ద్వారాలు తెరవండి', opening: 'రాజభవన ద్వారాలు తెరుచుకుంటున్నాయి…', scrollCue: 'మంటప పందిరి కిందకు వెళ్లేందుకు క్రిందికి స్క్రోల్ చేయండి', union: 'రాజసమైన కలయిక', bellHelp: 'రాజభవన ద్వారాలు తెరవండి' },
    diya: { action: 'దీపాన్ని వెలిగించండి', opening: 'దీపం వెలుగుతోంది…', scrollCue: 'ఆకాశ దీపాలను విడిచేందుకు క్రిందికి స్క్రోల్ చేయండి', union: 'నక్షత్రాల కింద వేడుక', bellHelp: 'దీపాన్ని వెలిగించండి' },
    lotus: { action: 'కమల ఆహ్వానాన్ని విప్పండి', opening: 'పవిత్ర రేకులు విప్పుకుంటున్నాయి…', scrollCue: 'పవిత్ర జలాల వద్దకు వెళ్లేందుకు క్రిందికి స్క్రోల్ చేయండి', union: 'పవిత్ర కలయిక', bellHelp: 'కమల ఆహ్వానాన్ని విప్పండి' },
    elephant: { action: 'వేడుకలోకి ప్రవేశించండి', opening: 'మీకు స్వాగతం…', scrollCue: 'దగ్గరగా చూడటానికి క్రిందికి స్క్రోల్ చేయండి', union: 'రాజ వైభవ వేడుక', bellHelp: 'వేడుకలోకి ప్రవేశించండి' },
    thread: { action: 'గంటను లాగి పవిత్ర ముడి వేయండి', opening: 'పవిత్ర బంధం ఏర్పడుతోంది…', scrollCue: 'పవిత్ర బంధం ముడి వేయడానికి క్రిందికి స్క్రోల్ చేయండి', union: 'పవిత్ర బంధపు ప్రమాణం', bellHelp: 'గంటను క్రిందికి లాగండి లేదా తెరవడానికి నొక్కండి' },
    garland: { action: 'బంతి పూలమాలను పైకి ఎత్తండి', opening: 'వరమాల పైకి లేస్తోంది…', scrollCue: 'వరమాల వేడుకను పూర్తి చేయడానికి క్రిందికి స్క్రోల్ చేయండి', union: 'శాశ్వత ప్రేమ ప్రమాణం', bellHelp: 'బంతి పూలమాలను పైకి ఎత్తండి' },
  },
  Malayalam: {
    jaipur: { action: 'കൊട്ടാരവാതിൽ തുറക്കൂ', opening: 'കൊട്ടാരവാതിൽ തുറക്കുന്നു…', scrollCue: 'മണ്ഡപവിതാനത്തിലേക്ക് നീങ്ങാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'രാജകീയ സംഗമം', bellHelp: 'കൊട്ടാരവാതിൽ തുറക്കൂ' },
    diya: { action: 'ദീപം തെളിയിക്കൂ', opening: 'ദീപം തെളിയുന്നു…', scrollCue: 'ആകാശവിളക്കുകൾ വിടാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'നക്ഷത്രങ്ങൾക്കു കീഴിലെ ആഘോഷം', bellHelp: 'ദീപം തെളിയിക്കൂ' },
    lotus: { action: 'താമര ക്ഷണക്കത്ത് തുറക്കൂ', opening: 'പവിത്ര ദളങ്ങൾ വിരിയുന്നു…', scrollCue: 'പവിത്ര ജലാശയത്തിലേക്ക് നീങ്ങാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'പവിത്ര സംഗമം', bellHelp: 'താമര ക്ഷണക്കത്ത് തുറക്കൂ' },
    elephant: { action: 'ആഘോഷത്തിലേക്ക് കടക്കൂ', opening: 'നിങ്ങളെ സ്വാഗതം ചെയ്യുന്നു…', scrollCue: 'കൂടുതൽ അടുത്തേക്ക് കാണാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'രാജകീയ ആഘോഷം', bellHelp: 'ആഘോഷത്തിലേക്ക് കടക്കൂ' },
    thread: { action: 'മണി വലിച്ച് പവിത്ര കുരുക്ക് കെട്ടൂ', opening: 'പവിത്ര ബന്ധം ചേരുന്നു…', scrollCue: 'പവിത്ര കുരുക്ക് കെട്ടാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'പവിത്ര ബന്ധത്തിന്റെ വാഗ്ദാനം', bellHelp: 'മണി താഴേക്ക് വലിക്കൂ അല്ലെങ്കിൽ തുറക്കാൻ ടാപ്പ് ചെയ്യൂ' },
    garland: { action: 'മരിഗോൾഡ് മാല ഉയർത്തൂ', opening: 'വരമാല ഉയരുന്നു…', scrollCue: 'വരമാല ചടങ്ങ് പൂർത്തിയാക്കാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', union: 'നിത്യസ്നേഹത്തിന്റെ വാഗ്ദാനം', bellHelp: 'മരിഗോൾഡ് മാല ഉയർത്തൂ' },
  },
};

export function getThemeExperienceCopy(theme: InvitationThemeId, language: string): ThemeExperienceCopy {
  const locale = INVITATION_LANGUAGES.includes(language as InvitationLanguage) ? language as InvitationLanguage : 'English';
  return copy[locale][theme] ?? copy.English[theme];
}
