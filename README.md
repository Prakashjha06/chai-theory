# Chai Theory

A responsive landing page for a fictional chai house, built with HTML, CSS and JavaScript. No framework and no build step.

**Live:** https://chai-theory-blond.vercel.app

## What's in it

- Mobile-first layout using Flexbox and Grid
- Semantic HTML, a skip link and visible keyboard focus
- A mobile menu that closes with Escape and on link selection
- Inline form validation with messages that say how to fix each field

The contact form is a demo and does not send messages. The address, hours and email are placeholders.

## Lighthouse

Measured on the live site: Performance 97, Accessibility 100, Best Practices 100, SEO 100.

## Redesign

The first version used large cards and decorative art. The redesign moves hours and address to the top and turns the menu into a price list.

![Phone view before and after the redesign](docs/before-after.png)

## Run it locally

```sh
python -m http.server 5700
```

Then open http://localhost:5700.
