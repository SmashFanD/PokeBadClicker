import { PokemonType } from "./enums/pokemon-type.js";
import { SpeciesId } from "./enums/species-id.js";

export const FRIENDSHIP_GAIN_FROM_BATTLE = 3;
/** The base amount of friendship gained from using a Rare Candy. */
export const FRIENDSHIP_GAIN_FROM_RARE_CANDY = 5;
/** The amount of friendship lost upon fainting. */
export const FRIENDSHIP_LOSS_FROM_FAINT = 10;

export const speciesStarterAttr = {
  [SpeciesId.BULBASAUR]: {cost: 50, type1: PokemonType.GRASS, type2: PokemonType.POISON, evoLvl: 16},
  [SpeciesId.CHARMANDER]: {cost: 50, type1: PokemonType.FIRE, type2: PokemonType.FIRE, evoLvl: 16},
  [SpeciesId.SQUIRTLE]: {cost: 50, type1: PokemonType.WATER, type2: PokemonType.WATER, evoLvl: 16},
  [SpeciesId.IVYSAUR]: {cost: 50, type1: PokemonType.GRASS, type2: PokemonType.POISON, evoLvl: 32},
  [SpeciesId.CHARMELEON]: {cost: 50, type1: PokemonType.FIRE, type2: PokemonType.FIRE, evoLvl: 32},
  [SpeciesId.WARTORTLE]: {cost: 50, type1: PokemonType.WATER, type2: PokemonType.WATER, evoLvl: 32},
  [SpeciesId.VENUSAUR]: {cost: 50, type1: PokemonType.GRASS, type2: PokemonType.POISON, evoLvl: null},
  [SpeciesId.CHARIZARD]: {cost: 50, type1: PokemonType.FIRE, type2: PokemonType.FLYING, evoLvl: null},
  [SpeciesId.BLASTOISE]: {cost: 50, type1: PokemonType.WATER, type2: PokemonType.WATER, evoLvl: null},
}