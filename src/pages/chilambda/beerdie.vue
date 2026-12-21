<template>
  <div class="max-md:text-12 flex min-h-full w-full min-w-385 flex-col p-20 shadow">
    <div class="relative flex">
      <div
        v-for="tab in Object.values(BeerDieTabs)"
        :key="tab"
        class="tab"
        :class="{ active: ActiveTab == tab }"
        @click="ActiveTab = tab"
        v-text="tab"
      />
      <select
        v-model="ActiveSeason"
        name="ActiveSeason"
        class="absolute -top-7 right-0 w-120 md:w-150"
      >
        <option
          v-for="season in Object.values(BeerDieSeasons)"
          :key="season"
          :value="season"
          v-text="season"
        />
      </select>
    </div>
    <div class="card flex-auto overflow-x-auto rounded-l-none">
      <div
        v-show="ActiveTab == BeerDieTabs.Bracket"
        class="flex h-full gap-60 overflow-x-auto p-20"
      >
        <div class="flex flex-col gap-30">
          <div>Winners</div>
          <div class="flex gap-38">
            <div
              class="*:border-input flex flex-col gap-5 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 *:even:mb-5 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[0].ScoreA ?? 0) < (Bracket[0].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[0].TeamA!)" />
                <div v-text="Bracket[0].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[0].ScoreA ?? 0) > (Bracket[0].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[0].TeamB!)" />
                <div v-text="Bracket[0].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[1].ScoreA ?? 0) < (Bracket[1].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[1].TeamA!)" />
                <div v-text="Bracket[1].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[1].ScoreA ?? 0) > (Bracket[1].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[1].TeamB!)" />
                <div v-text="Bracket[1].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[2].ScoreA ?? 0) < (Bracket[2].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[2].TeamA!)" />
                <div v-text="Bracket[2].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[2].ScoreA ?? 0) > (Bracket[2].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[2].TeamB!)" />
                <div v-text="Bracket[2].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[3].ScoreA ?? 0) < (Bracket[3].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[3].TeamA!)" />
                <div v-text="Bracket[3].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[3].ScoreA ?? 0) > (Bracket[3].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[3].TeamB!)" />
                <div v-text="Bracket[3].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col gap-41 pt-16 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:gap-45 md:pt-18 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[4].ScoreA ?? 0) < (Bracket[4].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[4].TeamA!)" />
                <div v-text="Bracket[4].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[4].ScoreA ?? 0) > (Bracket[4].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[4].TeamB!)" />
                <div v-text="Bracket[4].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[5].ScoreA ?? 0) < (Bracket[5].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[5].TeamA!)" />
                <div v-text="Bracket[5].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[5].ScoreA ?? 0) > (Bracket[5].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[5].TeamB!)" />
                <div v-text="Bracket[5].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col gap-108 pt-50 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:gap-120 md:pt-56 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[8].ScoreA ?? 0) < (Bracket[8].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-68 w-1 bg-gray-300 md:h-76" />
                <div v-text="TeamName(Bracket[8].TeamA!)" />
                <div v-text="Bracket[8].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[8].ScoreA ?? 0) > (Bracket[8].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-68 w-1 bg-gray-300 md:h-76" />
                <div v-text="TeamName(Bracket[8].TeamB!)" />
                <div v-text="Bracket[8].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col pt-117 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:pt-131 *:md:h-30 *:md:w-180"
            >
              <div>
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-135 w-1 bg-gray-300 md:h-151" />
                <div v-text="TeamName(Bracket[12].TeamA!)" />
              </div>
            </div>
          </div>
          <div>Losers</div>
          <div class="flex gap-38">
            <div
              class="*:border-input flex flex-col gap-5 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 *:even:mb-5 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[6].ScoreA ?? 0) < (Bracket[6].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[6].TeamA!)" />
                <div v-text="Bracket[6].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[6].ScoreA ?? 0) > (Bracket[6].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[6].TeamB!)" />
                <div v-text="Bracket[6].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[7].ScoreA ?? 0) < (Bracket[7].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[7].TeamA!)" />
                <div v-text="Bracket[7].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[7].ScoreA ?? 0) > (Bracket[7].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[7].TeamB!)" />
                <div v-text="Bracket[7].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col gap-41 pt-16 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:gap-45 md:pt-18 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[9].ScoreA ?? 0) < (Bracket[9].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[9].TeamA!)" />
                <div v-text="Bracket[9].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[9].ScoreA ?? 0) > (Bracket[9].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-32 w-1 bg-gray-300 md:h-36" />
                <div v-text="TeamName(Bracket[9].TeamB!)" />
                <div v-text="Bracket[9].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[10].ScoreA ?? 0) < (Bracket[10].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[10].TeamA!)" />
                <div v-text="Bracket[10].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[10].ScoreA ?? 0) > (Bracket[10].ScoreB ?? 0) }"
              >
                <div v-text="TeamName(Bracket[10].TeamB!)" />
                <div v-text="Bracket[10].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col gap-108 pt-50 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:gap-120 md:pt-56 *:md:h-30 *:md:w-180"
            >
              <div
                :class="{ 'text-gray-400': (Bracket[11].ScoreA ?? 0) < (Bracket[11].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-68 w-1 bg-gray-300 md:h-76" />
                <div v-text="TeamName(Bracket[11].TeamA!)" />
                <div v-text="Bracket[11].ScoreA ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
              <div
                :class="{ 'text-gray-400': (Bracket[11].ScoreA ?? 0) > (Bracket[11].ScoreB ?? 0) }"
              >
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-68 w-1 bg-gray-300 md:h-76" />
                <div v-text="TeamName(Bracket[11].TeamB!)" />
                <div v-text="Bracket[11].ScoreB ?? ''" />
                <div class="absolute -right-20 h-1 w-20 bg-gray-300" />
              </div>
            </div>
            <div
              class="*:border-input flex flex-col pt-117 *:relative *:flex *:h-26 *:w-150 *:items-center *:justify-between *:rounded *:px-10 *:py-2 md:pt-131 *:md:h-30 *:md:w-180"
            >
              <div>
                <div class="absolute -left-20 h-1 w-20 bg-gray-300" />
                <div class="absolute -left-20 h-135 w-1 bg-gray-300 md:h-151" />
                <div v-text="TeamName(Bracket[12].TeamB!)" />
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-col gap-10 *:w-120 *:md:w-150">
          <div>Results</div>
          <div>1. {{ TeamName(4) }}</div>
          <div>2. {{ TeamName(2) }}</div>
          <div>3. {{ TeamName(1) }}</div>
          <div>4. {{ TeamName(6) }}</div>
          <div>5. {{ TeamName(0) }}</div>
          <div>5. {{ TeamName(7) }}</div>
          <div>6. {{ TeamName(3) }}</div>
          <div>6. {{ TeamName(5) }}</div>
        </div>
      </div>
      <div v-show="ActiveTab == BeerDieTabs.Games" class="grid-table h-full *:grid-cols-6">
        <div>
          <div v-text="'Date'" />
          <div v-text="'Player'" />
          <div v-text="'Win'" />
          <div v-text="'Points'" />
          <div v-text="'Sinks'" />
          <div v-text="'Double Body'" />
        </div>
        <div v-for="(game, i) in Games" :key="i">
          <div v-text="game.date" />
          <div v-text="game.player" />
          <div v-text="typeof game.win == 'boolean' ? (game.win ? 'Yes' : 'No') : ''" />
          <div v-text="game.points" />
          <div v-text="game.sinks" />
          <div v-text="game.doublebody" />
        </div>
      </div>
      <div v-show="ActiveTab == BeerDieTabs.Stats" class="grid-table h-full *:grid-cols-5">
        <div>
          <div v-text="'Player'" />
          <div v-text="'Win Loss'" />
          <div v-text="'Points'" />
          <div v-text="'Sinks'" />
          <div v-text="'Double Body'" />
        </div>
        <div v-for="stat in Stats" :key="stat.player">
          <div v-text="stat.player" />
          <div v-text="stat.winloss" />
          <div v-text="stat.points" />
          <div v-text="stat.sinks" />
          <div v-text="stat.doublebody" />
        </div>
      </div>
      <div v-show="ActiveTab == BeerDieTabs.Rules" class="p-20" v-text="'1. Don\'t be a bitch'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed, ref } from 'vue';
import { SITE } from '@/site';
import { BeerDieTabs, BeerDieSeasons, BeerDiePlayers } from './scripts/enums';
/// Setup
useHead({
  title: `Beer Die | ${SITE.name}`,
  meta: [{ name: 'description', content: 'Beer Die league bracket, games, stats and rules.' }],
});
/// Data
const ActiveSeason = ref(BeerDieSeasons.Summer2025);
const ActiveTab = ref(BeerDieTabs.Bracket);
const Teams = [
  [BeerDiePlayers.Dolph, BeerDiePlayers.Duff], // 0
  [BeerDiePlayers.Jaws, BeerDiePlayers.Foreman], // 1
  [BeerDiePlayers.Bean, BeerDiePlayers.Gene], // 2
  [BeerDiePlayers.Rusty, BeerDiePlayers.Peel], // 3
  [BeerDiePlayers.Vixen, BeerDiePlayers.Yasso], // 4
  [BeerDiePlayers.Snoop, BeerDiePlayers.Gil], // 5
  [BeerDiePlayers.Dugo, BeerDiePlayers.Ringo], // 6
  [BeerDiePlayers.Cedar, BeerDiePlayers.Pug], // 7
];
const Bracket = [
  { TeamA: 0, ScoreA: 2, TeamB: 1, ScoreB: 0 }, // Winners 1A
  { TeamA: 2, ScoreA: 2, TeamB: 3, ScoreB: 1 }, // Winners 1B
  { TeamA: 4, ScoreA: 2, TeamB: 5, ScoreB: 0 }, // Winners 1C
  { TeamA: 6, ScoreA: 2, TeamB: 7, ScoreB: 0 }, // Winners 1D
  { TeamA: 0, ScoreA: 0, TeamB: 2, ScoreB: 2 }, // Winners 2A
  { TeamA: 4, ScoreA: 2, TeamB: 6, ScoreB: 1 }, // Winners 2B
  { TeamA: 1, ScoreA: 2, TeamB: 3, ScoreB: 1 }, // Losers 1A
  { TeamA: 5, ScoreA: 0, TeamB: 7, ScoreB: 2 }, // Losers 1B
  { TeamA: 2, ScoreA: 1, TeamB: 4, ScoreB: 2 }, // Winners 3A
  { TeamA: 1, ScoreA: 2, TeamB: 7, ScoreB: 0 }, // Losers 2A
  { TeamA: 0, ScoreA: 1, TeamB: 6, ScoreB: 2 }, // Losers 2B
  { TeamA: 1, ScoreA: 2, TeamB: 6, ScoreB: 1 }, // Losers 3A
  { TeamA: 4, ScoreA: null, TeamB: 1, ScoreB: null }, // 1st + 3rd
];
const Games = [
  { date: 'Round 1', player: null, win: null, points: null, sinks: null, doublebody: null },
  { date: '06/14/25', player: BeerDiePlayers.Vixen, win: true, points: 6, sinks: 0, doublebody: 0 },
  { date: '06/14/25', player: BeerDiePlayers.Yasso, win: true, points: 2, sinks: 1, doublebody: 0 },
  { date: '06/14/25', player: BeerDiePlayers.Gil, win: false, points: 2, sinks: 0, doublebody: 0 },
  {
    date: '06/14/25',
    player: BeerDiePlayers.Snoop,
    win: false,
    points: 4,
    sinks: 0,
    doublebody: 0,
  },
  { date: '06/14/25', player: BeerDiePlayers.Vixen, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '06/14/25', player: BeerDiePlayers.Yasso, win: true, points: 4, sinks: 0, doublebody: 0 },
  { date: '06/14/25', player: BeerDiePlayers.Gil, win: false, points: 2, sinks: 0, doublebody: 0 },
  {
    date: '06/14/25',
    player: BeerDiePlayers.Snoop,
    win: false,
    points: 1,
    sinks: 1,
    doublebody: 0,
  },
  { date: '06/22/25', player: BeerDiePlayers.Rusty, win: true, points: 4, sinks: 0, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Peel, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Bean, win: false, points: 2, sinks: 1, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Gene, win: false, points: 5, sinks: 0, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Bean, win: true, points: 3, sinks: 0, doublebody: 1 },
  { date: '06/22/25', player: BeerDiePlayers.Gene, win: true, points: 4, sinks: 0, doublebody: 0 },
  {
    date: '06/22/25',
    player: BeerDiePlayers.Rusty,
    win: false,
    points: 2,
    sinks: 0,
    doublebody: 0,
  },
  { date: '06/22/25', player: BeerDiePlayers.Peel, win: false, points: 2, sinks: 0, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Bean, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '06/22/25', player: BeerDiePlayers.Gene, win: true, points: 4, sinks: 0, doublebody: 0 },
  {
    date: '06/22/25',
    player: BeerDiePlayers.Rusty,
    win: false,
    points: 3,
    sinks: 0,
    doublebody: 0,
  },
  { date: '06/22/25', player: BeerDiePlayers.Peel, win: false, points: 2, sinks: 0, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Duff, win: true, points: 6, sinks: 6, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Dolph, win: true, points: 3, sinks: 5, doublebody: 0 },
  {
    date: '06/27/25',
    player: BeerDiePlayers.Foreman,
    win: false,
    points: 3,
    sinks: 0,
    doublebody: 0,
  },
  { date: '06/27/25', player: BeerDiePlayers.Jaws, win: false, points: 4, sinks: 0, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Dugo, win: true, points: 6, sinks: 1, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Pug, win: false, points: 4, sinks: 2, doublebody: 0 },
  {
    date: '06/27/25',
    player: BeerDiePlayers.Cedar,
    win: false,
    points: 5,
    sinks: 2,
    doublebody: 0,
  },
  { date: '06/27/25', player: BeerDiePlayers.Dugo, win: true, points: 3, sinks: 0, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Pug, win: false, points: 2, sinks: 0, doublebody: 0 },
  {
    date: '06/27/25',
    player: BeerDiePlayers.Cedar,
    win: false,
    points: 1,
    sinks: 0,
    doublebody: 0,
  },
  { date: '06/27/25', player: BeerDiePlayers.Duff, win: true, points: 1, sinks: 1, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Dolph, win: true, points: 6, sinks: 0, doublebody: 0 },
  { date: '06/27/25', player: BeerDiePlayers.Jaws, win: false, points: 5, sinks: 0, doublebody: 0 },
  { date: 'Round 2', player: null, win: null, points: null, sinks: null, doublebody: null },
  { date: '07/20/25', player: BeerDiePlayers.Bean, win: true, points: 2, sinks: 4, doublebody: 0 },
  { date: '07/20/25', player: BeerDiePlayers.Gene, win: true, points: 7, sinks: 0, doublebody: 0 },
  { date: '07/20/25', player: BeerDiePlayers.Duff, win: false, points: 4, sinks: 7, doublebody: 1 },
  {
    date: '07/20/25',
    player: BeerDiePlayers.Dolph,
    win: false,
    points: 3,
    sinks: 1,
    doublebody: 0,
  },
  { date: '07/20/25', player: BeerDiePlayers.Bean, win: true, points: 6, sinks: 1, doublebody: 0 },
  { date: '07/20/25', player: BeerDiePlayers.Gene, win: true, points: 4, sinks: 1, doublebody: 0 },
  { date: '07/20/25', player: BeerDiePlayers.Duff, win: false, points: 6, sinks: 3, doublebody: 0 },
  {
    date: '07/20/25',
    player: BeerDiePlayers.Dolph,
    win: false,
    points: 2,
    sinks: 2,
    doublebody: 0,
  },
  { date: '07/27/25', player: BeerDiePlayers.Gil, win: false, points: 6, sinks: 0, doublebody: 0 },
  {
    date: '07/27/25',
    player: BeerDiePlayers.Snoop,
    win: false,
    points: 2,
    sinks: 0,
    doublebody: 0,
  },
  { date: '07/27/25', player: BeerDiePlayers.Pug, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Cedar, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Gil, win: false, points: 2, sinks: 1, doublebody: 0 },
  {
    date: '07/27/25',
    player: BeerDiePlayers.Snoop,
    win: false,
    points: 0,
    sinks: 1,
    doublebody: 0,
  },
  { date: '07/27/25', player: BeerDiePlayers.Pug, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Cedar, win: true, points: 2, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Rusty, win: true, points: 2, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Peel, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Jaws, win: false, points: 1, sinks: 0, doublebody: 0 },
  {
    date: '07/27/25',
    player: BeerDiePlayers.Rusty,
    win: false,
    points: 0,
    sinks: 1,
    doublebody: 0,
  },
  { date: '07/27/25', player: BeerDiePlayers.Peel, win: false, points: 2, sinks: 0, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Jaws, win: true, points: 2, sinks: 0, doublebody: 0 },
  {
    date: '07/27/25',
    player: BeerDiePlayers.Rusty,
    win: false,
    points: 1,
    sinks: 0,
    doublebody: 0,
  },
  { date: '07/27/25', player: BeerDiePlayers.Peel, win: false, points: 6, sinks: 2, doublebody: 0 },
  { date: '07/27/25', player: BeerDiePlayers.Jaws, win: true, points: 5, sinks: 1, doublebody: 0 },
  {
    date: '07/31/25',
    player: BeerDiePlayers.Vixen,
    win: false,
    points: 2,
    sinks: 0,
    doublebody: 0,
  },
  {
    date: '07/31/25',
    player: BeerDiePlayers.Yasso,
    win: false,
    points: 1,
    sinks: 0,
    doublebody: 0,
  },
  { date: '07/31/25', player: BeerDiePlayers.Dugo, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Ringo, win: true, points: 4, sinks: 0, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Vixen, win: true, points: 6, sinks: 2, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Yasso, win: true, points: 1, sinks: 0, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Dugo, win: false, points: 1, sinks: 2, doublebody: 0 },
  {
    date: '07/31/25',
    player: BeerDiePlayers.Ringo,
    win: false,
    points: 2,
    sinks: 0,
    doublebody: 0,
  },
  { date: '07/31/25', player: BeerDiePlayers.Vixen, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Yasso, win: true, points: 4, sinks: 2, doublebody: 0 },
  { date: '07/31/25', player: BeerDiePlayers.Dugo, win: false, points: 0, sinks: 1, doublebody: 0 },
  {
    date: '07/31/25',
    player: BeerDiePlayers.Ringo,
    win: false,
    points: 1,
    sinks: 0,
    doublebody: 0,
  },
  { date: 'Round 3', player: null, win: null, points: null, sinks: null, doublebody: null },
  { date: '08/27/25', player: BeerDiePlayers.Duff, win: false, points: 2, sinks: 0, doublebody: 0 },
  {
    date: '08/27/25',
    player: BeerDiePlayers.Dolph,
    win: false,
    points: 3,
    sinks: 4,
    doublebody: 0,
  },
  { date: '08/27/25', player: BeerDiePlayers.Dugo, win: true, points: 6, sinks: 2, doublebody: 0 },
  { date: '08/27/25', player: BeerDiePlayers.Ringo, win: true, points: 1, sinks: 0, doublebody: 0 },
  { date: '08/27/25', player: BeerDiePlayers.Duff, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '08/27/25', player: BeerDiePlayers.Dolph, win: true, points: 4, sinks: 1, doublebody: 0 },
  { date: '08/27/25', player: BeerDiePlayers.Dugo, win: false, points: 0, sinks: 2, doublebody: 1 },
  {
    date: '08/27/25',
    player: BeerDiePlayers.Ringo,
    win: false,
    points: 2,
    sinks: 0,
    doublebody: 0,
  },
  { date: '08/27/25', player: BeerDiePlayers.Duff, win: false, points: 3, sinks: 1, doublebody: 0 },
  {
    date: '08/27/25',
    player: BeerDiePlayers.Dolph,
    win: false,
    points: 1,
    sinks: 1,
    doublebody: 0,
  },
  { date: '08/27/25', player: BeerDiePlayers.Dugo, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '08/27/25', player: BeerDiePlayers.Ringo, win: true, points: 4, sinks: 1, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Dugo, win: true, points: 3, sinks: 1, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Ringo, win: true, points: 4, sinks: 0, doublebody: 0 },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Foreman,
    win: false,
    points: 3,
    sinks: 0,
    doublebody: 0,
  },
  { date: '09/19/25', player: BeerDiePlayers.Jaws, win: false, points: 1, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Dugo, win: false, points: 1, sinks: 1, doublebody: 0 },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Ringo,
    win: false,
    points: 3,
    sinks: 1,
    doublebody: 0,
  },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Foreman,
    win: true,
    points: 3,
    sinks: 0,
    doublebody: 0,
  },
  { date: '09/19/25', player: BeerDiePlayers.Jaws, win: true, points: 4, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Dugo, win: false, points: 0, sinks: 2, doublebody: 0 },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Ringo,
    win: false,
    points: 1,
    sinks: 0,
    doublebody: 0,
  },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Foreman,
    win: true,
    points: 4,
    sinks: 0,
    doublebody: 0,
  },
  { date: '09/19/25', player: BeerDiePlayers.Jaws, win: true, points: 3, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Vixen, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Yasso, win: true, points: 2, sinks: 1, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Bean, win: false, points: 3, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Gene, win: false, points: 0, sinks: 1, doublebody: 0 },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Vixen,
    win: false,
    points: 1,
    sinks: 1,
    doublebody: 0,
  },
  {
    date: '09/19/25',
    player: BeerDiePlayers.Yasso,
    win: false,
    points: 1,
    sinks: 1,
    doublebody: 0,
  },
  { date: '09/19/25', player: BeerDiePlayers.Bean, win: true, points: 1, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Gene, win: true, points: 6, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Vixen, win: true, points: 5, sinks: 0, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Yasso, win: true, points: 2, sinks: 0, doublebody: 1 },
  { date: '09/19/25', player: BeerDiePlayers.Bean, win: false, points: 3, sinks: 1, doublebody: 0 },
  { date: '09/19/25', player: BeerDiePlayers.Gene, win: false, points: 2, sinks: 0, doublebody: 0 },
];
/// Computed
const Stats = computed(() =>
  Teams.flatMap((x) => x).map((p) => {
    const games = Games.filter((x) => x.player === p),
      total = games.length;
    const wins = games.filter((x) => x.win).length;
    const points = games.reduce((a, b) => a + b.points!, 0);
    const sinks = games.reduce((a, b) => a + b.sinks!, 0);
    const doublebody = games.reduce((a, b) => a + b.doublebody!, 0);
    return {
      player: p,
      winloss: `${wins}/${total} (${Math.round(total ? (100 * wins) / total : 0)}%)`,
      points: `${points} (${Math.round(((total ? points / total : 0) * 100) | 0) / 100})`,
      sinks: `${sinks} (${Math.round(((total ? sinks / total : 0) * 100) | 0) / 100})`,
      doublebody: `${doublebody} (${Math.round(((total ? doublebody / total : 0) * 100) | 0) / 100})`,
    };
  }),
);
/// Methods
const TeamName = (team: number) => (team != null ? `${Teams[team][0]} / ${Teams[team][1]}` : '');
</script>
