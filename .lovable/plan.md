# Car accident page (EN) - title, keywords, H1

Page: /en/services/road-accident-with-victims. Only this page changes, the Romanian version stays the same.

## Changes
- Title tag: "Car Accident Lawyer Bucharest | Bogdan Lamatic"
- Keywords: "car accident lawyer, driver criminal investigation accident, negligent homicide lawyer romania"
- H1: "Car Accident Lawyer Bucharest - Lawyer for drivers investigated after a road accident with victims" (with a space after the hyphen, since "-Lawyer" without one looks like a typo)
- Check that the old title "Road Accident With Victims Lawyer | Bogdan Lamatic" no longer appears anywhere.

Meta description, breadcrumb, menu labels and schema stay the same.

## Technical details
- Edit `title`, `keywords` and `h1` in `roadAccidentWithVictimsEn` in `src/lib/subServices/en.ts`.
- Search with rg for the old title in other places (prerender/SEO scripts) and update any matches.
- Confirm in the preview that the title and H1 show.
