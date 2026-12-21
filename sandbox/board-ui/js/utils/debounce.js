export function debounce(fn,wait=150){let t=null;function d(...a){if(t)clearTimeout(t);t=setTimeout(()=>{t=null;fn(...a);},wait);}d.cancel=()=>{if(t){clearTimeout(t);t=null;}};return d;}
