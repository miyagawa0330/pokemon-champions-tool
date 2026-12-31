// 期間外でも保存したルールの情報は参照できるが、現行とは表示しない。
(function () {
  'use strict';
  const DATA = window.PokemonAppData;
  function isRegulationActive(at = new Date()) {
    const rule = DATA.review.current_regulation;
    if (rule.status !== 'verified' || !rule.id || !Array.isArray(rule.eligible_pokemon) ||
        !rule.official_source_urls?.length || !rule.starts_at || !rule.ends_at) return false;
    const start = Date.parse(rule.starts_at), end = Date.parse(rule.ends_at), now = at.getTime();
    return Number.isFinite(now) && start <= now && now < end;
  }
  function getRegulationAvailability(name, at = new Date()) {
    if (!isRegulationActive(at)) return 'unverified';
    return DATA.review.current_regulation.eligible_pokemon.includes(name) ? 'available' : 'unavailable';
  }
  function getRecordReview(kind, name) {
    return DATA.review[kind]?.[name] || {origin: 'unknown', current_eligibility: 'unverified'};
  }
  function getLearnset(name) {
    const id = getRecordReview('pokemon', name).official_id;
    return DATA.learnsets[id] || [];
  }
  window.PokemonTool = window.PokemonTool || {};
  Object.assign(window.PokemonTool, {isRegulationActive, getRegulationAvailability, getRecordReview, getLearnset});
})();
