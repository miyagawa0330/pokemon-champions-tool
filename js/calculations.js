// タイプ相性と簡易ダメージ計算。確認できない入力と未対応条件は計算対象外。
(function () {
  "use strict";
  const DATA = window.PokemonAppData;
  const TYPE_CHART_DEFENSE = DATA.typeChartDefense, ALL_TYPES = DATA.allTypes, SETTINGS = DATA.settings;
    function getComboMultiplier(attackType, defenseType1, defenseType2='') {
      if (!ALL_TYPES.includes(attackType) || !ALL_TYPES.includes(defenseType1) ||
          (defenseType2 && !ALL_TYPES.includes(defenseType2))) return null;
      const m1 = (TYPE_CHART_DEFENSE[defenseType1] && TYPE_CHART_DEFENSE[defenseType1][attackType] !== undefined)
        ? TYPE_CHART_DEFENSE[defenseType1][attackType] : 1.0;
      const m2 = defenseType2 && TYPE_CHART_DEFENSE[defenseType2] && TYPE_CHART_DEFENSE[defenseType2][attackType] !== undefined
        ? TYPE_CHART_DEFENSE[defenseType2][attackType] : 1.0;
      return m1 * m2;
    }

    function classifyPokemonDefense(pokemon) {
      const groups = {'4倍':[], '2倍':[], '等倍':[], '1/2倍':[], '1/4倍':[], '無効':[]};
      ALL_TYPES.forEach(type => {
        const value = getComboMultiplier(type, pokemon.type1, pokemon.type2);
        if (value === 4) groups['4倍'].push(type);
        else if (value === 2) groups['2倍'].push(type);
        else if (value === 1) groups['等倍'].push(type);
        else if (value === 0.5) groups['1/2倍'].push(type);
        else if (value === 0.25) groups['1/4倍'].push(type);
        else if (value === 0) groups['無効'].push(type);
      });
      return groups;
    }

    function classifyValues(mode, selectedType) {
      const groups = {'2倍':[], '等倍':[], '1/2倍':[], '無効':[]};
      ALL_TYPES.forEach(type => {
        const value = mode === 'attack'
          ? getComboMultiplier(selectedType, type, '')
          : getComboMultiplier(type, selectedType, '');
        if (value === 2) groups['2倍'].push(type);
        else if (value === 1) groups['等倍'].push(type);
        else if (value === 0.5) groups['1/2倍'].push(type);
        else if (value === 0) groups['無効'].push(type);
      });
      return groups;
    }

    function calculateActualStat(base, isHp=false) {
      if (!Number.isFinite(base) || base <= 0) return null;
      const level = SETTINGS.level, iv = SETTINGS.iv, sp = SETTINGS.sp;
      if (isHp) return Math.floor(((2 * base + iv + (sp * 2)) * level) / 100) + level + 10;
      return Math.floor(((2 * base + iv + (sp * 2)) * level) / 100) + 5;
    }

    function getStab(attacker, moveType) {
      if (attacker.type1 !== moveType && attacker.type2 !== moveType) return 1.0;
      // 実際に使う特性を選べないため、すべての特性補正を一貫して除外する。
      return 1.5;
    }

    function getDamageMoveType(attacker, move) {
      if (move.name === 'レイジングブル') {
        const form = DATA.review?.pokemon[attacker.name]?.official_id;
        if (form === '0128-001') return 'かくとう';
        if (form === '0128-002') return 'ほのお';
        if (form === '0128-003') return 'みず';
      }
      return move.type;
    }

    function getMoveMultiplier(moveType, specialRule, defender) {
      // 技固有の補正はダメージ計算にだけ適用し、通常の相性表は変えない。
      const {type1, type2} = defender;
      if (specialRule === 'freeze_dry') {
        const against = type => type === 'みず' ? 2 : getComboMultiplier(moveType, type);
        return against(type1) * (type2 ? against(type2) : 1);
      }
      const multiplier = getComboMultiplier(moveType, type1, type2);
      if (specialRule === 'flying_press') {
        return multiplier * getComboMultiplier('ひこう', type1, type2);
      }
      return multiplier;
    }

    function getMovePower(move) {
      if (!move || move.category === 'status' || move.power === null || move.power === undefined || move.power === '') return null;
      if (DATA.review?.moves[move.name]?.calculation_support === 'unsupported') return null;
      if (!Number.isFinite(Number(move.power)) || Number(move.power) <= 0) return null;
      if (move.special_rule === 'acrobatics') return Number(move.power) * 2;
      return Number(move.power);
    }

    function getDamageBases(attacker, defender, move) {
      const physical = move.category === 'physical';
      const attack = move.special_rule === 'target_attack' ? defender.attack
        : move.special_rule === 'defense_attack' ? attacker.defense
        : physical ? attacker.attack : attacker.sp_attack;
      const defense = physical || move.special_rule === 'physical_defense' ? defender.defense : defender.sp_defense;
      return { attack, defense };
    }

    function getDamageUnsupportedReason(attacker, defender, move) {
      if (!move) return '技を選んでください。';
      if (move.category === 'status') return '変化技はダメージ計算対象外です。';
      const review = DATA.review?.moves[move.name];
      if (review?.calculation_support === 'unsupported') {
        return `${review.unsupported_conditions.join('・')}は未対応のため、この技は計算対象外です。`;
      }
      if (getMovePower(move) == null) return '威力が未確認、または通常の威力を使わない技のため計算対象外です。';
      if (!['physical', 'special'].includes(move.category)) return '技の分類が未確認のため計算できません。';
      if (!attacker || !defender || getComboMultiplier(move.type, defender.type1, defender.type2) == null ||
          !ALL_TYPES.includes(attacker.type1) || (attacker.type2 && !ALL_TYPES.includes(attacker.type2))) {
        return 'タイプが未確認のため計算できません。';
      }
      const { attack, defense } = getDamageBases(attacker, defender, move);
      if (![attack, defense, defender.hp].every(value => Number.isFinite(value) && value > 0)) {
        return '計算に必要な種族値が未確認のため計算できません。';
      }
      return null;
    }

    function calculateDamagePercent(attacker, defender, move) {
      // 対象外の技を先に除外し、無効タイプでも変化技の0%結果を出さない。
      if (getDamageUnsupportedReason(attacker, defender, move)) return null;
      const moveType = getDamageMoveType(attacker, move);
      const typeMultiplier = getMoveMultiplier(moveType, move.special_rule, defender);
      const power = getMovePower(move);
      if (typeMultiplier === 0) {
        return { min: 0, max: 0, ohkoChance: 0, ohkoCount: 0, rollCount: 16, typeMultiplier, power };
      }

      const defenderHp = calculateActualStat(defender.hp, true);
      const { attack, defense } = getDamageBases(attacker, defender, move);
      const attackStat = calculateActualStat(attack);
      const defenseStat = calculateActualStat(defense);
      const stab = getStab(attacker, moveType);
      const levelFactor = Math.floor(2 * SETTINGS.level / 5) + 2;
      const baseDamage = Math.floor(Math.floor(levelFactor * power * attackStat / defenseStat) / 50) + 2;
      const beforeRandom = move.special_rule === 'always_crit' ? Math.floor(baseDamage * 1.5) : baseDamage;
      const rolls = [];
      for (let r = 85; r <= 100; r++) {
        const randomDamage = Math.floor(beforeRandom * r / 100);
        // タイプ一致の五捨五超入は、倍率が1または1.5なら切り捨てと同じ。
        const stabDamage = Math.floor(randomDamage * stab);
        rolls.push(Math.max(1, Math.floor(stabDamage * typeMultiplier)));
      }
      const percents = rolls.map(v => v / defenderHp * 100);
      const ohkoCount = rolls.filter(v => v >= defenderHp).length;
      return {
        min: Math.min(...percents),
        max: Math.max(...percents),
        ohkoChance: ohkoCount / rolls.length * 100,
        ohkoCount,
        rollCount: rolls.length,
        typeMultiplier,
        power
      };
    }


  window.PokemonTool = window.PokemonTool || {};
  Object.assign(window.PokemonTool, { getComboMultiplier, classifyPokemonDefense, classifyValues, calculateActualStat, getStab, getMovePower, getDamageMoveType, getDamageUnsupportedReason, calculateDamagePercent });
})();
