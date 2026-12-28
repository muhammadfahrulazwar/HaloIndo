// UI/explanation language, independent of the Indonesian target language.
// Only enable a locale after the entire interface and BIPA 1–7 curriculum are translated.
export const locales=[
 {id:'en',name:'English',native:'English',dir:'ltr',available:true},
 {id:'zh-Hans',name:'Chinese (Simplified)',native:'简体中文',available:false},
 {id:'es',name:'Spanish',native:'Español',available:false},
 {id:'de',name:'German',native:'Deutsch',available:false},
 {id:'ja',name:'Japanese',native:'日本語',available:false},
 {id:'ko',name:'Korean',native:'한국어',available:false},
 {id:'fr',name:'French',native:'Français',available:false},
 {id:'nl',name:'Dutch',native:'Nederlands',available:false},
 {id:'ar',name:'Arabic',native:'العربية',dir:'rtl',available:false},
 {id:'ru',name:'Russian',native:'Русский',available:false}
];
export const resolveLocale=id=>locales.find(l=>l.id===id&&l.available)?.id||'en';
