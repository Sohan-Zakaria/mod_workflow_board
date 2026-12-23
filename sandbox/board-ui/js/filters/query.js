import {combine,isStatus,isAssignee,hasLabels} from './predicates.js';
import {matches} from './search.js';
export function buildPredicate(s={}){return combine(isStatus(s.status),isAssignee(s.assignee),hasLabels(s.labels),c=>matches(c,s.term));}
export function applyQuery(cards,s){return cards.filter(buildPredicate(s));}
