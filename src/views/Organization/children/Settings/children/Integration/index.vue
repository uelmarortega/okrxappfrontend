<template>
  <div class="p-3 my-4">
    <div class="w-[800px] mx-auto">
      <div class="text-left">
        <h1 class="text-gray-900 font-semibold text-lg">Integrations</h1>
        <p class="text-gray-700 text-base font-medium">Integrate OKRx app into your favorite tools to explode your
          business and team productivity</p>
      </div>
      <div class="mt-4">
        <ul class="list-none">
          <li class="flex items-start space-x-3 p-5 bg-gray-100/50 rounded-md" v-for="(app, index) in apps" :key="index">
            <div>
              <img :src="app.imgSrc" class="w-11 h-11" />
            </div>
            <div class="flex flex-col space-y-1">
              <div>
                <h1 class="text-gray-900 font-semibold text-md tracking-normal">{{ app.name }}</h1>
              </div>
              <div class="flex">
                <div>
                  <p class="text-gray-700 font-normal tracking-normal">{{ app.description }}</p>
                </div>
                <div>
                  <button type="button" class="border border-blue-500 px-3 py-2 rounded-md text-blue-500">Connect</button>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const apps = [
  {
    imgSrc: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg",
    categories: ["communication"],
    name: "Microsoft Teams",
    key: "teams",
    description:
      "Microsoft Teams is a workplace communication tool offering chat, video meetings, and Office 365 integration.",
    isDisabled: false,
  },
]
</script>
