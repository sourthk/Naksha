# Naksha

A walking map of SPJIMR and Bhavan's Campus, Andheri West, Mumbai. Tap a place and it takes you there.

It is a plain static website. There is nothing to install or build, and no server, login or database.

## Put it on Vercel

1. On vercel.com, choose Add New > Project and import this repository.
2. Leave every setting as it is and click Deploy.

Every later change to this repository updates the site, and the link stays the same.

`index.html` must be at the top level of the repository, not inside another folder.

## Good to know

- Live location needs an https link, which Vercel gives you.
- Link straight to a place by adding its name: `/#mess`, `/#spice-and-spoon`, `/#bhavans-canteen`.
- Location stays on the phone. Nothing about the person is sent or saved.

The map is drawn with MapLibre GL (licence in `assets/maplibre-LICENSE.txt`). The Anek fonts are under the Open Font License (`assets/fonts/OFL.txt`).
