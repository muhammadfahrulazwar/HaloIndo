import * as curriculum from './curriculum.js?v=1.1.2';
import * as bank from './exam-bank.js?v=1.1.2';
import * as culture from './indonesia.js?v=1.1.2';
import {photos as sourcePhotos} from './culture-photos.js?v=1.1.2';
import {resolveLocale} from './locales.js?v=1.1.2';

const source={
  levels:curriculum.levels,lessons:curriculum.lessons,
  exams:bank.examLevels.map(bank.examFor),skillLabels:bank.skillLabels,
  writingRubric:bank.writingRubric,speakingRubric:bank.speakingRubric,
  articles:culture.articles,categories:culture.categories,culturalQuiz:culture.culturalQuiz,
  newsStories:culture.newsStories,slang:culture.slang,sources:culture.sources,photos:sourcePhotos,
};
export let {levels,lessons,skillLabels,writingRubric,speakingRubric,
  articles,categories,culturalQuiz,newsStories,slang,sources,photos}=source;
export let allWords=curriculum.allWords;
let exams=source.exams,indonesianChoices=new Set();

export const {totalUnits,targetLessons}=curriculum;
export const {examLevels}=bank;
export const lessonsForUnit=(level,index)=>curriculum.lessonsForUnit(level,index,lessons);
export const lessonById=id=>lessons.find(lesson=>lesson.id===id);
export const vocabularyCards=saved=>curriculum.vocabularyCards(saved,allWords);
export const examFor=level=>exams.find(exam=>exam.level===level)??null;
export const articleById=id=>articles.find(article=>article.id===id);
export const categoryById=id=>categories.find(category=>category.id===id);
export const articlesFor=id=>articles.filter(article=>article.category===id);
export const searchArticles=term=>culture.searchArticles(term,articles,categories);
export const dailyArticle=date=>culture.dailyArticle(date,articles);
export const choiceAttributes=key=>indonesianChoices.has(key)?' lang="id" dir="ltr"':'';

export function localeContentURL(locale){
  return new URL('../localization/runtime/'+encodeURIComponent(locale)+'.json?v=1.1.2',import.meta.url);
}

export async function loadLocaleContent(requested,fetchContent=fetch){
  const locale=resolveLocale(requested);
  if(locale==='en')return {locale,data:source,keptChoices:[]};
  const response=await fetchContent(localeContentURL(locale));
  if(!response.ok)throw Error('Could not load '+locale+' content');
  const pack=await response.json();
  if(pack.version!==1||pack.locale!==locale||!Array.isArray(pack.keptChoices)||
      !pack.data||Object.keys(source).some(key=>!pack.data[key]))
    throw Error('Invalid content for '+locale);
  return pack;
}

export function useLocaleContent({data,keptChoices}){
  ({levels,lessons,exams,skillLabels,writingRubric,speakingRubric,
    articles,categories,culturalQuiz,newsStories,slang,sources,photos}=data);
  allWords=data===source?curriculum.allWords:curriculum.wordsFromLessons(lessons);
  indonesianChoices=new Set(keptChoices);
}
