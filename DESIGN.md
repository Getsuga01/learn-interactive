# DESIGN.md — learn-interactive

> **Style chosen:** AI‑Native UI (from `Spikesix/32-ui-design-styles` + `ui-ux-pro-max` UI/UX Pro Max)
> **Primary reference:** `ui-design-styles` live specimens, `32-ui-design-styles` style-index.md
> **Generated:** 2026-12-20 via `ui-ux-pro-max` skill + web research

---

## 🧱 Pattern
**Product Demo + Features**
- Use an interactive demo only when it explains value better than static media.
- Provide captions, transcript, visible play/pause controls, and a non‑video fallback.
- Do not autoplay under reduced motion. Pause media when offscreen or hidden.

### Sections (in order)
1. Hero
2. Product video/mockup (center)
3. Feature breakdown per section
4. Comparison (optional)
5. CTA

## 🎨 Style — AI‑Native UI
- **Keywords:** Chatbot, conversational, voice, assistant, agentic, ambient, minimal chrome, streaming text, AI interactions.
- **Mode support:** Light + Dark
- **Best for:** AI products, chatbots, voice assistants, copilots, AI‑powered tools.
- **Performance:** cost:low | drivers:none
- **Accessibility risk:** low — requires contrast‑text‑4.5, keyboard, visible focus, reduced‑motion.

### CSS Tokens (Tailwind‑ready)
```css
:root {
  --color-primary: #7C3AED;     /* AI purple */
  --color-on-primary: #FFFFFF;
  --color-secondary: #A78BFA;
  --color-on-secondary: #0F172A;
  --color-accent: #0891B2;      /* cyan */
  --color-on-accent: #000000;
  --color-background: #FAF5FF;
  --color-foreground: #1E1B4B;
  --color-card: #FFFFFF;
  --color-card-foreground: #1E1B4B;
  --color-muted: #ECEEF9;
  --color-muted-foreground: #475569;
  --color-border: #DDD6FE;
  --color-destructive: #DC2626;
  --color-on-destructive: #FFFFFF;
  --color-ring: #7C3AED;
}
```

### Font Pairing (Google Fonts)
- **Inter** – flat, clean, system, bold, geometric, cross‑platform.
- **Import:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
  ```

### Key Effects (GSAP Motion) — IMPLEMENTADO
- **Stagger list:** `useStaggerReveal` hook em `src/lib/gsap.ts` com `back.out(1.4)`, `grid: 'auto'`, duração 0.5s, stagger 0.06s.
  - Aplicado a: course cards (`course-grid.tsx`), feature cards (`features.tsx`).
  - Disparo via `ScrollTrigger` (entrada no viewport), `once: true`.
- **Reveal on mount:** `useRevealOnMount` hook para cabeçalhos de seção.
- **Limpeza:** `GSAPProvider` em `layout.tsx` chama `useCleanupGSAP` ao desmontar.
- **Reduce‑motion:** CSS `@media (prefers-reduced-motion: reduce)` já presente em `globals.css`.

## 🚀 Melhorias de Domínio de UI/UX — IMPLEMENTADO

### 1. Hero Section
- Tipografia **Inter** (sans-serif) limpa e geométrica
- Orbs de brilho/glow (blur-3xl) com cores AI purple e cyan para efeito ambiental
- Badge de novidade com estilo pill e borda sutil
- Animação de entrada coordenada com GSAP (easing [0.16, 1, 0.3, 1])

### 2. Cards de Curso
- `border-2` com `border-border` default, `hover:border-primary/50`
- Estados de foco visíveis (`.focus-ring`) em todos os botões
- Botão de preview com `whileTap`/`whileHover` e overlay escuro no hover
- Badges de nível e preço com `border-white/50` para contraste sobre gradiente
- Tags com `hover:bg-primary/10 hover:text-primary`
- Avatar do instrutor com `border-2 border-border`

### 3. CTA Section
- Linhas decorativas nas bordas (cores primary e accent)
- Badge com pulse animado no ícone de status
- Botões com estados hover/focus completos
- Links sociais com `focus-ring` e estados de hover

### 4. Estados de Loading (`src/components/ui/skeleton.tsx`)
- `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonButton`, `SkeletonCard`

### 5. Micro-interações Globais (`globals.css`)
- `.focus-ring`, `.hover-lift`, `.hover-scale`

### 6. Acessibilidade
- `prefers-reduced-motion` respeitado
- Estados de foco visíveis em todos os elementos interativos
- Contraste mínimo 4.5:1
- Navegação por teclado

### ✅ Build Status
- TypeScript: ✅ zero erros
- Next.js build: ✅ sucesso (static prerender)