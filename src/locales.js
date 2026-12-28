// UI/explanation language, independent of the Indonesian target language.
// Only enable a locale after the entire interface and BIPA 1–7 curriculum are translated.
export const locales=[
 {id:'en',name:'English',native:'English',dir:'ltr',available:true},
 {id:'zh-Hans',name:'Chinese (Simplified)',native:'简体中文',available:true},
 {id:'es',name:'Spanish',native:'Español',available:true},
 {id:'de',name:'German',native:'Deutsch',available:true},
 {id:'ja',name:'Japanese',native:'日本語',available:true},
 {id:'ko',name:'Korean',native:'한국어',available:true},
 {id:'fr',name:'French',native:'Français',available:true},
 {id:'nl',name:'Dutch',native:'Nederlands',available:true},
 {id:'ar',name:'Arabic',native:'العربية',dir:'rtl',available:true},
 {id:'ru',name:'Russian',native:'Русский',available:true}
];
export const resolveLocale=id=>locales.find(l=>l.id===id&&l.available)?.id||'en';
