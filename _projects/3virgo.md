---
layout: default
title: "Solar Power for Virgo’s Seismic Stations at the European Gravitational Observatory"
permalink: /projects/virgo-seismic-stations.html
thumbnail: /assets/thumbnails/virgo.webp
description: "I built solar-powered enclosures for outdoor seismic sensors at the University of Warsaw Astronomical Observatory and helped install them at Virgo in Italy."
---

<link rel="stylesheet" href="../assets/virgo/article.css">
<script defer src="../assets/virgo/gallery.js"></script>

<article id="virgo" lang="en" markdown="1">

# Solar Power for Virgo’s Seismic Stations at the European Gravitational Observatory

*University of Warsaw Astronomical Observatory · October – November 2026*

<div class="intro" markdown="1">
<div markdown="1">

About two weeks into my astronomy studies at the University of Warsaw, I approached Prof. Tomasz Bulik, director of the Astronomical Observatory, and asked if there was a project I could help with, preferably something involving electronics or instrumentation.

As it turned out, he and Dr. Mariusz Suchenek were preparing a deployment of outdoor seismic stations at Virgo, the European gravitational-wave detector located near Pisa, Italy. They needed someone to put together the power systems and electronics for the stations, and I was happy to take it on.

A month later, I was in Italy helping install them.

</div>

<figure class="virgo-lead">
  <div class="photos">
    <a href="../assets/virgo/enclosure.jpg"><img src="../assets/virgo/enclosure.jpg" alt="Open field enclosure with a 100 Ah LiFePO₄ battery, solar charge controller, wiring and DIN-rail disconnects"></a>
  </div>
  <figcaption>Inside one of the completed power systems during installation at Virgo.</figcaption>
</figure>

</div>

## What do seismic sensors have to do with gravitational waves?

One of the many challenges of detecting gravitational waves is dealing with the constant motion of the ground beneath the detector.

Virgo uses sophisticated suspension systems to isolate its mirrors from mechanical vibrations. However, seismic waves also cause small changes in the distribution of mass in the surrounding ground. These changes produce fluctuations in the local gravitational field, which act directly on the mirrors.

This effect is known as [Newtonian noise](https://www.virgo-gw.eu/science/detector/fighting-noises/) and is particularly relevant at low frequencies.

By measuring ground motion at multiple locations around the interferometer, researchers can better understand the local seismic environment and estimate its contribution to the detector's noise.

The stations we were working on were intended to extend these measurements into the fields surrounding the detector, where access to mains electricity is limited. Each station therefore needed its own independent power supply, data acquisition computer and GPS-based time synchronisation.

## Building the power systems

I started working on the project in mid-October 2026. The Observatory provided most of the components along with a preliminary electrical layout.

I was responsible for adapting the layout for physical assembly, selecting additional electrical components, including the disconnect switches and DC distribution terminals, and assembling and wiring the complete units.

Each station was equipped with:

- An external photovoltaic panel
- A Volt Polska SOL ECO MPPT solar charge controller
- A 12.8 V, 100 Ah LiFePO₄ battery (1.28 kWh nominal capacity)
- DC power distribution, fuses and disconnect switches
- A dedicated data acquisition computer

The solar panel supplies energy during the day and recharges the battery, allowing the station to continue operating overnight.

<figure class="virgo-pair">
  <div class="photos">
    <a href="../assets/virgo/mounting-plates.jpg"><img src="../assets/virgo/mounting-plates.jpg" alt="Two mounting plates with solar charge controllers, DIN-rail switches and partly finished wiring" loading="lazy"></a>
    <a href="../assets/virgo/workbench.jpg"><img src="../assets/virgo/workbench.jpg" alt="Two open enclosures at different stages of assembly, surrounded by crimping tools and cable offcuts" loading="lazy"></a>
  </div>
  <figcaption>Assembly and wiring at the Astronomical Observatory in Warsaw.</figcaption>
</figure>

With a relatively large battery taking up most of the available space, fitting the remaining components required some thought. I wanted to keep the wiring organised and make sure that individual circuits could be disconnected and serviced easily once the stations were out in the field.

It took me roughly two weeks to complete the assemblies.

## Installation at the European Gravitational Observatory

In November, I travelled to the European Gravitational Observatory (EGO) in Cascina with Prof. Bulik and Dr. Suchenek for Virgo Week, held on 16–20 November 2026.

The photovoltaic panels were already waiting for us in Italy. We spent some time in the laboratory preparing their wiring and crimping the connectors before heading out to install the stations.

<figure class="virgo-pair">
  <div class="photos">
    <a href="../assets/virgo/panel-wiring.jpg"><img src="../assets/virgo/panel-wiring.jpg" alt="Back of a solar panel on the EGO lab bench with cable, crimp contacts and hand tools" loading="lazy"></a>
    <a href="../assets/virgo/station-assembly.jpg"><img src="../assets/virgo/station-assembly.jpg" alt="Fitting a solar panel over a field enclosure with the cylindrical seismic sensor beside it" loading="lazy"></a>
  </div>
  <figcaption>Preparing the photovoltaic panels in the EGO laboratory and assembling the stations in the field.</figcaption>
</figure>

<div class="deployment">
  <div class="clip">
    <video src="../assets/virgo/field-installation.mp4" poster="../assets/virgo/installation-poster.jpg" width="720" height="1280" controls playsinline preload="none" aria-label="Installing a solar-powered seismic station at Virgo">
      <a href="../assets/virgo/field-installation.mp4">Watch the installation clip (MP4)</a>
    </video>
    <button type="button" hidden>Play video</button>
  </div>

<figure class="virgo-field">
  <div class="photos">
    <a href="../assets/virgo/solar-station.jpg"><img src="../assets/virgo/solar-station.jpg" alt="Solar panel beside a seismic sensor set into the soil" loading="lazy"></a>
    <a href="../assets/virgo/virgo-arm.jpg"><img src="../assets/virgo/virgo-arm.jpg" alt="Covered Virgo interferometer arm stretching across the fields" loading="lazy"></a>
  </div>
  <figcaption>One of the deployed seismic stations and the view along one of Virgo's 3 km interferometer arms.</figcaption>
</figure>

</div>

<figure class="virgo-site">
  <div class="photos">
    <a href="../assets/virgo/virgo-site.jpg"><img src="../assets/virgo/virgo-site.jpg" alt="Virgo buildings and a covered interferometer arm seen from the site road" loading="lazy"></a>
  </div>
  <figcaption>The European Gravitational Observatory in Cascina, Italy.</figcaption>
</figure>

This was my first project with the Astronomical Observatory and my first opportunity to work on instrumentation for a gravitational-wave observatory. I particularly enjoyed being involved in the project all the way from assembling the electronics in Warsaw to deploying them at Virgo.

Getting to visit the detector itself and see the scale of the infrastructure behind a gravitational-wave experiment was also a pretty remarkable way to spend my first semester studying astronomy.

<figure class="virgo-portrait">
  <div class="photos">
    <a href="../assets/IMG-20261122-WA0001.jpg"><img src="../assets/IMG-20261122-WA0001.jpg" alt="Stanisław Słowiński holding a shovel beside a solar-powered seismic station at Virgo" loading="lazy"></a>
  </div>
  <figcaption>That’s me at Virgo. I asked for a project involving electronics and ended up with a shovel.</figcaption>
</figure>

</article>

<dialog id="virgo-viewer" aria-label="Project photos">
  <img alt="">
  <div>
    <button type="button" data-step="-1">Previous</button>
    <span aria-live="polite"></span>
    <button type="button" data-step="1">Next</button>
    <button type="button" autofocus>Close</button>
  </div>
</dialog>
