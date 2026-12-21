<template>
  <div class="m-auto flex min-h-full w-full flex-col gap-20 p-20">
    <div class="card flex flex-auto gap-20 p-20">
      <div class="flex flex-col gap-10">
        <div class="flex items-center justify-start gap-15">
          <div class="w-100" v-text="'Theme:'" />
          <select v-model="colorStore.SelectedIndex" class="border-input h-34 w-150 rounded px-5">
            <option
              v-for="(theme, i) in colorStore.Themes"
              :key="theme.Name"
              :value="i"
              v-text="theme.Name"
            />
          </select>
          <!-- <button class="flex items-center gap-5 px-5 h-32 btn"
                  type="button"
                  @click="colorStore.AddTheme"
                  v-text="'Add'" />
          <button class="flex items-center gap-5 px-5 h-32 btn"
                  type="button"
                  @click="colorStore.DeleteTheme"
                  v-text="'Delete'" /> -->
        </div>
        <!-- <div class="flex items-center justify-start gap-15">
          <div class="w-100"
               v-text="'Name:'" />
          <input v-model="colorStore.Selected.Name"
                 class="border-input rounded w-150 h-34 px-10">
        </div> -->
        <div class="flex items-center justify-start gap-15">
          <div class="w-100" v-text="'Primary Hue:'" />
          <input
            v-model="colorStore.Selected.PrimaryHue"
            class="border-input h-34 w-150 rounded px-10"
            min="0"
            max="360"
            type="number"
          />
        </div>
        <div class="flex items-center justify-start gap-15">
          <div class="w-100" v-text="'Offset Hue:'" />
          <input
            v-model="colorStore.Selected.OffsetHue"
            class="border-input h-34 w-150 rounded px-10"
            min="-360"
            max="360"
            type="number"
          />
        </div>
        <div class="flex gap-10">
          <app-picker-hsl
            v-for="(color, i) in colorStore.Selected.ColorsDark"
            :key="`${color.H}${color.S}${color.L}`"
            v-model="colorStore.Selected.ColorsDark[i]"
          />
        </div>
        <div class="flex gap-10">
          <app-picker-hsl
            v-for="(color, i) in colorStore.Selected.ColorsLight"
            :key="`${color.H}${color.S}${color.L}`"
            v-model="colorStore.Selected.ColorsLight[i]"
          />
        </div>
        <div class="flex gap-10">
          <app-picker-hsl
            v-for="(color, i) in colorStore.Selected.ColorBackground"
            :key="`${color.H}${color.S}${color.L}`"
            v-model="colorStore.Selected.ColorBackground[i]"
          />
          <app-picker-hsl
            v-for="(color, i) in colorStore.Selected.ColorBorder"
            :key="`${color.H}${color.S}${color.L}`"
            v-model="colorStore.Selected.ColorBorder[i]"
          />
          <app-picker-hsl
            v-for="(color, i) in colorStore.Selected.ColorForeground"
            :key="`${color.H}${color.S}${color.L}`"
            v-model="colorStore.Selected.ColorForeground[i]"
          />
          <!-- <app-picker-hsl v-for="color in colorStore.Selected.ColorHighlight" :Color="color"/> -->
        </div>
      </div>
      <div class="flex flex-auto flex-col gap-8 p-8" :style="{ backgroundColor: Background_L }">
        <div class="flex flex-auto gap-8">
          <div
            class="flex basis-1/2 flex-col rounded border-2 p-10"
            :style="{ backgroundColor: Background_D, borderColor: Border_L, color: Foreground_L }"
          >
            <div>bmeyer@windows</div>
            <div>---------------------</div>
            <div>OS: Windows 11</div>
            <div>Host: HP ZBook Power G10A</div>
            <div>Kernal: 24H2</div>
            <div>CPU: Ryzen 7940HS</div>
            <div>GPU: Radeon 780M</div>
            <div>RAM: 64GB</div>
            <div class="flex">
              <div
                v-for="color in colorStore.Selected.ColorsDark"
                :key="`${color.H}${color.S}${color.L}`"
                :style="{ backgroundColor: colorStore.RGB(color) }"
                class="block h-20 w-20"
              >
                &nbsp;
              </div>
            </div>
            <div class="flex">
              <div
                v-for="color in colorStore.Selected.ColorsLight"
                :key="`${color.H}${color.S}${color.L}`"
                :style="{ backgroundColor: colorStore.RGB(color) }"
                class="block h-20 w-20"
              >
                &nbsp;
              </div>
            </div>
          </div>
          <div
            class="basis-1/2 rounded border-2"
            :style="{ backgroundColor: Background_D, borderColor: Border_D }"
          />
        </div>
        <div
          class="h-25 rounded border-2"
          :style="{ backgroundColor: Background_D, borderColor: Border_L }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed } from 'vue';
import { SITE } from '@/site';
import AppPickerHsl from './components/PickerHSL.vue';
import { useColorStore } from './scripts/store';
/// Setup
useHead({
  title: `Linux Colors | ${SITE.name}`,
  meta: [{ name: 'description', content: 'Build and preview Linux terminal colour themes.' }],
});
const colorStore = useColorStore();
/// Computed
const Background_D = computed(() =>
  colorStore.SelectedIndex != null
    ? colorStore.RGB(colorStore.Selected.ColorBackground[0])
    : '#FFF',
);
const Background_L = computed(() =>
  colorStore.SelectedIndex != null
    ? colorStore.RGB(colorStore.Selected.ColorBackground[1])
    : '#FFF',
);
//const Foreground_D = computed(() => colorStore.SelectedIndex != null ? colorStore.RGB(colorStore.Selected.ColorForeground[0]) : "#FFF");
const Foreground_L = computed(() =>
  colorStore.SelectedIndex != null
    ? colorStore.RGB(colorStore.Selected.ColorForeground[1])
    : '#FFF',
);
const Border_D = computed(() =>
  colorStore.SelectedIndex != null ? colorStore.RGB(colorStore.Selected.ColorBorder[0]) : '#FFF',
);
const Border_L = computed(() =>
  colorStore.SelectedIndex != null ? colorStore.RGB(colorStore.Selected.ColorBorder[1]) : '#FFF',
);
</script>

<style>
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  /* display: none; <- Crashes Chrome on hover */
  -webkit-appearance: none;
  margin: 0;
  /* <-- Apparently some margin are still there even though it's hidden */
}

input[type='number'] {
  -moz-appearance: textfield;
  /* Firefox */
  appearance: textfield;
}
</style>
