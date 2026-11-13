<script setup lang="ts">
withDefaults(
  defineProps<{
    socials?: { label: string; href: string; icon: "facebook" | "instagram" | "linkedin" | "youtube" }[];
    links?: { label: string; href: string }[];
    logoSrc?: string;
  }>(),
  {
    socials: () => [
      { label: "Facebook", href: "#", icon: "facebook" },
      { label: "Instagram", href: "#", icon: "instagram" },
      { label: "LinkedIn", href: "#", icon: "linkedin" },
      { label: "YouTube", href: "#", icon: "youtube" },
    ],
    links: () => [
      { label: "Plan du site", href: "#" },
      { label: "Mentions légales", href: "#" },
      { label: "Données personnelles", href: "#" },
      { label: "Lorem ipsum", href: "#" },
      { label: "Dolor sit amet", href: "#" },
    ],
    logoSrc: "/programmation/images/logo-2.png",
  },
);
</script>

<template>
  <footer class="footer">
    <div class="footer__social">
      <p class="footer__label">Nous suivre</p>

      <a
        v-for="social in socials"
        :key="social.icon"
        :href="social.href"
        :aria-label="social.label"
        class="footer__social-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <!-- Facebook -->
          <path
            v-if="social.icon === 'facebook'"
            d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm2.6 12.4h-1.9V19h-2.7v-6.6H8.6V10h1.4V8.6c0-1.9.8-3 3-3h1.8v2.4h-1.1c-.9 0-.9.3-.9.9V10h2.1l-.3 2.4Z"
          />
          <!-- Instagram -->
          <path
            v-else-if="social.icon === 'instagram'"
            fill-rule="evenodd"
            d="M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6Zm5 5.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm0 2a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm5.8-3.3a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"
          />
          <!-- LinkedIn -->
          <path
            v-else-if="social.icon === 'linkedin'"
            fill-rule="evenodd"
            d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.9 8.3v9.6h3V9.3h-3Zm1.5-4.8a1.7 1.7 0 1 0 0 3.5 1.7 1.7 0 0 0 0-3.5Zm4.2 4.8v9.6h3v-5c0-1.3.3-2.5 1.9-2.5s1.6 1.5 1.6 2.6v4.9h3v-5.5c0-2.7-.6-4.7-3.7-4.7-1.5 0-2.5.8-2.9 1.6V9.3h-2.9Z"
          />
          <!-- YouTube -->
          <path
            v-else
            fill-rule="evenodd"
            d="M6 4h12a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Zm4 4.5v7l6-3.5-6-3.5Z"
          />
        </svg>
      </a>
    </div>

    <ul class="footer__links">
      <li v-for="link in links" :key="link.label">
        <a :href="link.href" class="footer__link">{{ link.label }}</a>
      </li>
    </ul>

    <img :src="logoSrc" alt="Aix-Marseille Université" class="footer__logo" />
  </footer>
</template>

<style lang="css" scoped>
@import url("./Footer.css");
</style>
