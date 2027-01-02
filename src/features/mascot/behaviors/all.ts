import { call } from "@/features/mascot/behaviors/call";
import { drag } from "@/features/mascot/behaviors/drag";
import { lookAround } from "@/features/mascot/behaviors/look-around";
import { play } from "@/features/mascot/behaviors/play";
import { work } from "@/features/mascot/behaviors/work";
import type { Behavior } from "@/features/mascot/engine/types";

/** Everything the mascot can do; a new behavior only needs its own file and a place here. */
export const behaviors: Behavior[] = [drag, call, work, play, lookAround];
