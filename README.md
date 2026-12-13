# Frontend Mentor - Conference ticket generator solution

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-%2388CE02.svg?style=for-the-badge&logo=greensock&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-%23EC5990.svg?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-%233068B7.svg?style=for-the-badge&logo=zod&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Conference ticket generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form with their details
- Receive form validation messages if:
  - Any field is missed
  - The email address is not formatted correctly
  - The avatar upload is too big or the wrong image format
- Complete the form only using their keyboard
- Have inputs, form field hints, and error messages announced on their screen reader
- See the generated conference ticket when they successfully submit the form
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

### Links

- Solution URL: [github.com/Yahyaball/conference-ticket-generator](https://github.com/Yahyaball/conference-ticket-generator)
- Live Site URL: [yahyaball.github.io/conference-ticket-generator](https://yahyaball.github.io/conference-ticket-generator/)

## My process

### Built with

- Semantic HTML5 markup (`header`, `main`, `section`, `label`, `h1`)
- CSS custom properties via Tailwind CSS 4 `@theme`
- Fluid sizing with CSS `clamp()` for type and spacing
- Flexbox for every layout (single column on mobile, centered compositions on desktop)
- Mobile-first workflow with `md:` / `lg:` breakpoints
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite 8](https://vite.dev/) - Build tool
- [React Hook Form](https://react-hook-form.com/) - Form state
- [Zod](https://zod.dev/) + [@hookform/resolvers](https://github.com/react-hook-form/resolvers) - Schema validation
- [GSAP](https://gsap.com/) + [@gsap/react](https://gsap.com/resources/React/) - Ticket intro animation and 3D hover tilt
- [vite-plugin-svgr](https://github.com/popeindustries/vite-plugin-svgr) - SVGs as React components
- [@uidotdev/usehooks](https://usehooks.com/) - `useMediaQuery`
- [ESLint](https://eslint.org/) - Linting (`react-hooks`, `react-refresh`, `typescript-eslint`)

### What I learned

#### 1. Object URLs are resources, not render values

`URL.createObjectURL(file)` allocates a blob URL that has to be revoked. I first treated it like a derived value and wrapped it in `useMemo`:

```tsx
const preview = useMemo(
  () => (value && !error ? URL.createObjectURL(value) : null),
  [value, error],
);
```

It reads like a pure calculation, but rendering can run more than once (React StrictMode double-renders in development, and concurrent renders can be discarded). Every extra run allocated another URL while the revoke effect only cleaned up the committed one. The fix is to create and revoke in the same place — the event handler that accepts the file:

```tsx
function commitFile(file: File | null) {
  if (preview) URL.revokeObjectURL(preview);
  setPreview(file ? URL.createObjectURL(file) : null);
  onChange(file);
  onBlur();
}
```

The generated ticket follows the same rule: its URL is created once in `onSubmit`, and a small `useEffect` cleanup revokes it.

#### 2. Animating a 3D card: `fromTo`, `clearProps`, and `quickTo`

The intro animation left the ticket invisible. The `fromTo` start values were fine, but the `quickTo` hover tweens were created before the intro finished, and a leftover inline transform fought the hover handler. Writing the end state explicitly, clearing the inline transform, and creating the `quickTo` helpers in `onComplete` fixed it:

```tsx
gsap.fromTo(
  el,
  { rotationY: 85, rotationX: 30, scale: 0 },
  {
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    duration: 1.6,
    ease: "power2.out",
    clearProps: "transform",
    onComplete: () => {
      rotateXTo.current = gsap.quickTo(el, "rotationX", {
        duration: 0.35,
        ease: "power3.out",
      });
      rotateYTo.current = gsap.quickTo(el, "rotationY", {
        duration: 0.35,
        ease: "power3.out",
      });
    },
  },
);
```

`perspective` lives on the parent `<section>`, not on the element being rotated — without it, `rotateX` / `rotateY` look flat.

#### 3. Don't measure the element you're rotating

The hover tilt initially jittered. The handler read `ticketRef.current.getBoundingClientRect()`, but that rect moves as the card rotates, so the normalized position fed back into the next frame. Measuring the unrotated wrapper broke the loop:

```tsx
const rect = wrapperRef.current?.getBoundingClientRect();
if (!rect) return;
const normX = (e.clientX - rect.left) / rect.width - 0.5;
const normY = (e.clientY - rect.top) / rect.height - 0.5;
rotateYTo.current?.(normX * 15);
rotateXTo.current?.(-normY * 15);
```

#### 4. Respect `prefers-reduced-motion` with GSAP `matchMedia`

The intro only runs when the user hasn't asked for reduced motion, and the media query is reverted on cleanup:

```tsx
const mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: no-preference)", () => {
  /* the intro tween */
});
return () => mm.revert();
```

`useGSAP` scopes the selectors; an early `if (!el) return` before creating `matchMedia` keeps the cleanup safe on the first render.

#### 5. `clamp()` has a hard floor

`clamp(21.438rem, …, 37.5rem)` never goes below ~343px. On a 320px phone that overflows and the whole page scrolls sideways. `overflow-x-hidden` hides the symptom but leaves content clipped; the real fix is to cap the width:

```html
class="w-[clamp(21.438rem,6.111rem+65.394vw,37.5rem)] max-w-[calc(100vw-2rem)]"
```

The same cap applies to the text containers, with `max-w-full` on the ticket wrapper. (This project also sets `--spacing: 0.5rem`, so Tailwind's numeric utilities are 8px-based — the same multiplier lesson as my tip calculator.)

#### 6. React Hook Form needs the input type, Zod needs the output type

The form state is `z.input<typeof formSchema>` (the avatar can be `null`), but the validated values are `z.infer<typeof formSchema>` (the avatar is a `File`). `useForm` takes both:

```tsx
const { control, handleSubmit } = useForm<FormInput, unknown, FormValues>({
  resolver: zodResolver(formSchema),
  defaultValues: { avatar: null, fullName: "", email: "", username: "" },
  mode: "onTouched",
});
```

The avatar uses `Controller` because it's a file input that also handles drag-and-drop, so it can't be a plain registered input.

#### 7. Refs belong to handlers and effects, not render

The React Compiler lint (`react-hooks/refs`) caught my first submit handler:

```tsx
// ❌ onSubmit closes over avatarUrlRef, and handleSubmit(onSubmit) runs during render
onSubmit={handleSubmit(onSubmit)}
```

The ref was only there to revoke the previous URL, which never happens because the form is replaced by the ticket after one submit. Removing the ref and letting the URL's effect own cleanup fixed the warning. The companion rule, `react-hooks/set-state-in-effect`, is also a good nudge: if a value can be computed from state, compute it during render instead of syncing it in an effect.

#### 8. Accessibility audit highlights

- **Errors are announced** — `role="alert"` on the error text, `aria-invalid` on the field, and `aria-describedby` pointing at both the hint and the error id.
- **Focus moves to the result** — after submit, the success `<h1>` has `tabIndex={-1}` and is focused, so a screen-reader user lands on "Your ticket is ready".
- **Drag-and-drop has a keyboard path** — the `<label htmlFor>` targets the hidden file input; once a preview exists, the replace/remove buttons are the focus targets and the input leaves the tab order.
- **Decorative vs. meaningful SVGs** — the logo is `role="img"` with a label; the GitHub icon is `aria-hidden` with an `sr-only` "GitHub"; the avatar preview is decorative (`alt=""`).
- **The ticket number is text** — the visually rotated `#12345` is `aria-hidden`; the same value is available to assistive tech as `sr-only` text.

### Continued development

- **Automated tests** — `vitest` + React Testing Library for validation and ticket generation, and `vitest-axe` for the accessibility fixes.
- **Screenshots** — capture the form and ticket at 375px, 768px, and 1440px after deploy.
- **Generate another ticket** — there's no re-submit path yet; when I add one, revoke the previous avatar URL in the handler/effect.
- **Persist the ticket** across reloads (`localStorage`) if the page should survive a refresh.
- **Manual accessibility pass** — run VoiceOver or NVDA and keyboard-only navigation before sharing the solution.

### Useful resources

- [MDN: `URL.createObjectURL()`](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static) - What allocates a blob URL and when to revoke it.
- [MDN: `URL.revokeObjectURL()`](https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static) - The matching cleanup call.
- [GSAP + React](https://gsap.com/resources/React/) - `useGSAP`, scoping, and cleanup.
- [GSAP docs](https://gsap.com/docs/v3/) - `fromTo`, `quickTo`, and `matchMedia`.
- [Tailwind CSS 4: Theme variables](https://tailwindcss.com/docs/theme) - Why `--spacing` changes every numeric utility at once.
- [React Hook Form: `useForm`](https://react-hook-form.com/docs/useform) - Generic parameters, `mode`, and resolver typing.
- [React Hook Form: `Controller`](https://react-hook-form.com/docs/usecontroller/controller) - Controlled fields such as file inputs.
- [Zod](https://zod.dev/) - Schema validation and `z.input` vs `z.infer`.
- [React: `useRef`](https://react.dev/reference/react/useRef) - When refs should (and shouldn't) be read.
- [React: You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) - Deriving state during render.
- [WAI-ARIA APG: Alert pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) - When `role="alert"` is appropriate.
- [WCAG 2.2: Labels or Instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) - Why every control needs a real label.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (DeepSeek V4.1 Flash Free) as a paired mentor.

**How I used it:**

- **Concept explanations** — asking _why_ rather than _how_: why the ticket disappeared after the intro, why `clamp()` overflowed at 320px, why an object URL in `useMemo` leaked.
- **Bug and accessibility audit** before deploy — caught the render-time object URLs, the 3D hover feedback loop, the missing focus move to the success heading, and the drag-and-drop keyboard path.
- **Verification** — every claim checked against `bun run lint`, `bun run build`, and the browser's accessibility pane rather than taken on assertion.

**What worked:**

- **One issue at a time.** Diagnose → fix → lint/build → next. The checkpoint after each change made the next instruction specific to _my_ code.
- **Being stopped from copy-pasting.** Writing each fix myself is why I can explain them now.
- **Treating lint errors as design feedback.** `react-hooks/refs` and `react-hooks/set-state-in-effect` pointed at real architectural problems, not just style.

**What didn't:**

- Asking for full solutions early. The versions where I got a hint and wrote the code are the ones I still understand.
- Skipping the audit "just this once" — the object-URL and focus issues were invisible until someone listed them systematically.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. `tsc`, `eslint`, a production build, and the browser's accessibility pane are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
- GitHub - [@Yahyaball](https://github.com/Yahyaball)
