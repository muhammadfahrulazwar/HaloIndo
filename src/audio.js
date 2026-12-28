import {t} from './ui.js?v=1.2.0';
import {bipa7AudioManifest} from './audio-manifest-bipa7.js?v=1.2.0';
import {bipasupAudioManifest} from './audio-manifest-bipasup.js?v=1.2.0';
import {c2AudioManifest} from './audio-manifest-c2.js?v=1.2.0';
import {audioManifest as a1AudioManifest} from './audio-manifest.js?v=1.2.0';
import {a2AudioManifest} from './audio-manifest-a2.js?v=1.2.0';
import {b1AudioManifest} from './audio-manifest-b1.js?v=1.2.0';
import {b2AudioManifest} from './audio-manifest-b2.js?v=1.2.0';
import {c1AudioManifest} from './audio-manifest-c1.js?v=1.2.0';
export const audioManifest={...a1AudioManifest,clips:{...bipasupAudioManifest.clips,...a1AudioManifest.clips,...a2AudioManifest.clips,...b1AudioManifest.clips,...b2AudioManifest.clips,...c1AudioManifest.clips,...c2AudioManifest.clips,...bipa7AudioManifest.clips}};
export const AUDIO_CACHE='haloindo-audio-v1';
export const normalizeAudioText=text=>String(text).normalize('NFC').trim().replace(/\s+/gu,' ');
export const voiceFor=(choice,speaker)=>choice==='auto'?(speaker==='B'?'omar':'nina'):choice;
export const clipFor=(text,voice,manifest=audioManifest)=>manifest.clips[normalizeAudioText(text)]?.[voice]||null;
export function unitClips(lessons,manifest=audioManifest){
  const paths=new Map();
  for(const l of lessons){
    for(const text of [...l.words.map(w=>w[0]),...l.dialogue.map(d=>d[1])]){
      for(const voice of Object.keys(manifest.voices)){
        const clip=clipFor(text,voice,manifest);
        if(clip)paths.set(clip.path,clip);
      }
    }
  }
  return [...paths.values()];
}
export function isUnitAudioReady(lessons,manifest=audioManifest){
  return lessons.length>0&&lessons.every(l=>[...l.words.map(w=>w[0]),...l.dialogue.map(d=>d[1])]
    .every(text=>Object.keys(manifest.voices).every(voice=>Boolean(clipFor(text,voice,manifest)))));
}
const absolute=path=>new URL(path,document.baseURI).href;
async function audioCache(){
  try{return 'caches' in globalThis?await caches.open(AUDIO_CACHE):null;}
  catch{return null;}
}
// Full-response downloads, never cache partial media responses. Blob playback
// permits arbitrary seeking and rate changes without offline Range requests.
export async function getClip(clip,{requireCache=false,signal}={}){
  const url=absolute(clip.path);
  const cache=await audioCache();
  if(requireCache&&!cache)throw new Error('Offline storage is unavailable.');
  const saved=cache&&await cache.match(url);
  if(saved)return saved.blob();
  const response=await fetch(url,{signal});
  if(!response.ok||response.status!==200||!/^audio\//i.test(response.headers.get('content-type')||''))throw new Error('Audio unavailable.');
  const blob=await response.blob();
  if(clip.bytes&&blob.size!==clip.bytes)throw new Error('Audio download is incomplete.');
  if(cache){
    try{await cache.put(url,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}}));}
    catch(error){if(requireCache)throw error;}
  }
  return blob;
}
export async function downloadClips(clips,{onProgress=()=>{},signal}={}){
  if(!clips.length)throw new Error('Recorded audio is not available yet.');
  let count=0;
  for(const clip of clips){
    if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
    await getClip(clip,{requireCache:true,signal});
    onProgress(++count,clips.length);
  }
  return count;
}
export async function cachedClips(clips){
  const cache=await audioCache();
  if(!cache)return 0;
  const hits=await Promise.all(clips.map(clip=>cache.match(absolute(clip.path))));
  return hits.filter(Boolean).length;
}
export class AudioPlayer{
  constructor({status=()=>{},onActive=()=>{}}={}){
    this.audio=new Audio();
    this.audio.preload='none';
    this.status=status;this.onActive=onActive;this.token=0;this.url=null;this.abort=null;
    this.audio.addEventListener('ended',()=>{this.stop();this.status(t('Finished.'));});
    this.audio.addEventListener('error',()=>{if(this.url){this.stop();this.status(t("Audio could not be played."));}});
  }
  stop(){
    this.token++;
    this.abort?.abort();this.abort=null;
    this.audio.pause();this.audio.removeAttribute('src');this.audio.load();
    if(this.url)URL.revokeObjectURL(this.url);
    this.url=null;this.onActive(null);
  }
  setRate(rate){this.audio.playbackRate=rate;}
  async play(text,voice,rate,button){
    this.stop();const token=this.token;const abort=new AbortController();this.abort=abort;
    const clip=clipFor(text,voice);
    if(!clip){this.status(t("Recorded audio is not available in this build."));return false;}
    this.status(t("Loading audio…"));
    this.onActive(button);
    try{
      const blob=await getClip(clip,{signal:abort.signal});
      if(token!==this.token)return false;
      this.url=URL.createObjectURL(blob);this.audio.src=this.url;this.setRate(rate);
      await this.audio.play();
      if(token!==this.token)return false;
      this.status(t('Playing {name} · {rate}×',{name:audioManifest.voices[voice].name,rate}));
      return true;
    }catch(error){
      if(token===this.token){this.stop();this.status(navigator.onLine?t("Could not play audio. Try again."):t("Audio is not downloaded. Connect and download this unit."));}
      return false;
    }
  }
}
