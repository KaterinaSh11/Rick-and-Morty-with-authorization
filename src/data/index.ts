import charactersRaw from "./characters.json";
import locationsRaw from "./locations.json";
import episodesRaw from "./episodes.json";

import type { Character, Location, Episode } from "../types";

export const characters: Character[] = charactersRaw;
export const locations: Location[] = locationsRaw;
export const episodes: Episode[] = episodesRaw;
