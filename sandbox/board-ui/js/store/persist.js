const K='board.filters';
export function saveFilters(st,f){st.setItem(K,JSON.stringify(f));}
export function loadFilters(st){try{const r=st.getItem(K);if(!r)return{};const p=JSON.parse(r);return p&&typeof p==='object'?p:{};}catch{return{};}}
