# Nile Voyage

A static front end for a Nile travel booking site: home, trips, trip detail, cart,
checkout, sign in, sign up, about and contact. Plain HTML, CSS and a small vanilla
JavaScript file. No frameworks, no build step.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, three featured trips, why-us, closing call to action |
| `trips.html` | All six trips as cards with price and a link to the detail page |
| `trip.html` | Trip detail: itinerary, inclusions, booking card with Add to cart |
| `cart.html` | Cart with quantities, remove links and the order summary |
| `checkout.html` | Traveller details, trip details, payment fields and the order summary |
| `signin.html` | Sign in, built from the original `signin.html` design |
| `signup.html` | Create an account, same layout as sign in |
| `about.html` | Story, how booking works, contact block |
| `contact.html` | Contact form and office details |

## Files

- `css/styles.css` - one shared stylesheet for every page
- `js/main.js` - cart count, add to cart, cart totals (the site works without it)
- `images/` - the photographs
- Header and footer markup are repeated in each page, unchanged, so the pages stay
  consistent without a template engine.

## Look

The sign-in page set the style and every other page follows it: cream cards with a
soft shadow, a high-contrast serif for headings, thin-bordered fields, one gold
action per screen, and Nile photography behind the top of each page.

## Running it

Open `index.html` in a browser. Everything is relative, so it works from a folder,
from a USB stick, or from any static host.

## Photographs

All from Wikimedia Commons, resized for the web:

- `hero-felucca.jpg` - "Felucca on the Nile" (CC0)
- `aswan-islands.jpg` - "Nile & Islands at Aswan" (CC BY-SA 4.0)
- `aswan-boats.jpg` - "Nile River, Felucca boats, Aswan, Egypt" (CC BY 4.0)
- `aswan-sunset2.jpg` - "Sun set on the river Nile in Aswan, Egypt" (CC BY-SA 4.0)
- `luxor.jpg` - "Templo de Luxor" by Diego Delso (CC BY-SA 4.0)
- `abusimbel.jpg` - "Templo de Ramses II, Abu Simbel" by Diego Delso (CC BY-SA 4.0)
- `karnak.jpg` - "Templo de Karnak" by Diego Delso (CC BY-SA 4.0)
- `nubian.jpg` - "Nubian Village at Aswan" (CC BY 3.0)
- `cruise.jpg` - "Nile Cruise Ships R06" (CC BY-SA 4.0)
- `felucca2.jpg` - "Felucca R02" (CC BY 3.0)
- `felucca-sail.jpg` - "Feluccas sailing the Nile at Aswan" (CC BY 3.0)

CC BY and CC BY-SA photographs need the credit above if the site is published.
