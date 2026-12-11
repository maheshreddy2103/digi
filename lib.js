import {useEffect} from 'react';
import {SITE} from './config';
export function useSEO(title,desc){useEffect(()=>{document.title=title;let m=document.querySelector('meta[name=description]');if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m)}m.content=desc;
 document.querySelector('meta[property="og:title"]')?.setAttribute('content',title);window.scrollTo(0,0)},[title,desc])}
export function track(event,params={}){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event,...params})} // GTM/GA conversion hook
export function initTags(){const g=import.meta.env.VITE_GTM_ID,a=import.meta.env.VITE_GA_ID;window.dataLayer=window.dataLayer||[];
 if(g){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+g;document.head.appendChild(s);window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'})}
 if(a){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+a;document.head.appendChild(s);window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config',a)}}
export const waLink=(t='Hello, I would like to discuss a project.')=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
