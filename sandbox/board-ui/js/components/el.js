import {escapeHtml} from '../utils/dom.js';
const VOID=new Set(['input','img','br','hr']);
export function el(tag,attrs={},children=''){const a=Object.entries(attrs).filter(([,v])=>v!==null&&v!==undefined&&v!==false).map(([k,v])=>v===true?` ${k}`:` ${k}="${escapeHtml(v)}"`).join('');return VOID.has(tag)?`<${tag}${a}>`:`<${tag}${a}>${children}</${tag}>`;}
