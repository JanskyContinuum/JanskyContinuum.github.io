---
layout: default
title: "High-Power RF Measurement and Monitoring System"
permalink: /projects/rf-power-monitoring.html
thumbnail: /assets/rf-power/signal-2026-11-05-19-40-16-254.webp
description: "Development and calibration of a dual-channel RF power measurement system for a 1 kW linear amplifier, with time-synchronised data acquisition, local archiving and real-time network access."
---

<link rel="stylesheet" href="../assets/rf-power/article.css">

<article id="rf-power" lang="en" markdown="1">

# High-Power RF Measurement and Monitoring System

*September – November 2026*

The aim of this project was to develop a measurement system capable of continuously monitoring RF power at both the input and output of a 1 kW linear amplifier. The main requirements were high measurement accuracy, time synchronisation and the ability to record and access measurements over extended periods of time.

The RF setup consisted of an Ettus USRP acting as a signal source, a Hilberling HPA-8000B linear amplifier and two directional couplers connected to a dual-channel RF power meter.

I started with a series of measurements of the USRP and the amplifier, followed by the characterisation and calibration of both measurement paths. I also developed the software responsible for data acquisition, processing, archiving and communication with external applications.

<figure>
  <a href="../assets/rf-power/signal-2026-11-05-19-40-16-254.webp"><img src="../assets/rf-power/signal-2026-11-05-19-40-16-254.webp" alt="RF monitoring hardware on top of the Hilberling HPA-8000B amplifier" width="1600" height="1200"></a>
  <figcaption>The completed measurement system installed on top of a Hilberling HPA-8000B 1 kW linear amplifier.</figcaption>
</figure>

## Measuring high RF power

At its rated output power, the amplifier delivers 1 kW, or 60 dBm. The input power of the RF detector, on the other hand, needs to be several orders of magnitude lower.

To measure the power at both ends of the amplifier, I used two directional couplers with different coupling factors and power ratings.

A low-power directional coupler was placed between the USRP and the amplifier input, while a second, high-power coupler was connected to the amplifier output. The coupled ports were connected to the two inputs of an ADL5519-based RF power meter, with additional attenuation where necessary.

<figure>
  <a href="../assets/rf-power/rf-power-system.svg"><img src="../assets/rf-power/rf-power-system.svg" alt="The PRE-PA and POST-PA couplers feed inputs A and B of the ADL5519 meter. The Raspberry Pi receives both readings over Ethernet for logging and network access." width="1360" height="586" loading="lazy"></a>
  <figcaption>Block diagram of the RF measurement system. The two measurement channels correspond to the forward power at the input and output of the amplifier.</figcaption>
</figure>

The two channels are referred to throughout the software as:

- **PRE-PA** — RF power at the amplifier input.
- **POST-PA** — RF power at the amplifier output.

Having both measurements in the same record also makes it possible to determine the gain of the amplifier and observe how it changes with input power.

<figure>
  <a href="../assets/rf-power/signal-2026-11-05-19-40-16-254-1.webp"><img src="../assets/rf-power/signal-2026-11-05-19-40-16-254-1.webp" alt="Directional couplers, dual-channel power meter, Ethernet switch and Raspberry Pi wired on the baseplate" width="1600" height="1200" loading="lazy"></a>
  <figcaption>Top view of the measurement system. The high-power directional coupler is on the left, while the smaller coupler in the centre is connected between the USRP and the amplifier. The coupled ports feed the two inputs of the RF power meter located in the bottom left corner.</figcaption>
</figure>

## Calibration

One of the more time-consuming parts of the project was calibrating the measurement chain.

The power reported by the detector corresponds to the signal reaching its own input. To determine the actual power in the transmission line, I had to account for the coupling factor, additional attenuation, cable losses and the response of the detector itself.

For each measurement channel, the initial correction can be expressed as:

<div class="equation">
  <math display="block">
    <msub><mi>P</mi><mtext>RF</mtext></msub>
    <mo>=</mo>
    <msub><mi>P</mi><mtext>detector</mtext></msub>
    <mo>+</mo><mi>C</mi><mo>+</mo><mi>L</mi><mo>+</mo>
    <msub><mi>Δ</mi><mtext>cal</mtext></msub>
  </math>
</div>

where the power levels are expressed in dBm, and the coupling factor, losses and calibration correction in dB.

I carried out measurements at different power levels and repeated the calibration with the final set of couplers, attenuators and cables installed.

For the high-power output channel, a single constant correction was insufficient to describe the measured response across the entire range. I therefore introduced an additional calibration curve based on experimental measurements, with linear interpolation between calibration points.

To give an idea of how significant these corrections can be, a measurement error of just 0.5 dB at 1 kW corresponds to a difference of approximately 122 W in the positive direction. This is also why I repeated the calibration once all the cables, attenuators and couplers were in their final configuration.

## Data acquisition and time synchronisation

For data acquisition, I used a Raspberry Pi 3 running Linux and wrote a Python application called RF Power Collector.

The RF power meter communicates with the Raspberry Pi over Ethernet using TCP. It provides approximately 20–25 measurement records per second, each containing readings from both channels.

The application processes the incoming data, applies the calibration coefficients and assigns a UTC timestamp to each record. I used chrony to synchronise the Raspberry Pi's system clock with an NTP time source.

An important distinction here is that the timestamps are assigned by the Raspberry Pi upon receiving the measurements. The delay introduced by the power meter, network and software therefore has to be taken into account when interpreting the timing of individual records.

I also implemented a simple signal detection algorithm with separate thresholds for the beginning and end of a transmission. This introduces hysteresis and prevents small fluctuations around the detection threshold from repeatedly changing the reported transmission state.

The application provides several interfaces for accessing the measurements:

- **REST API** — current power readings, measurement history, system diagnostics and time synchronisation status.
- **WebSocket** — live streaming of incoming measurements.
- **CSV and raw data archives** — local storage of processed measurements and original records received from the power meter.

At 20 measurements per second, the system produces roughly 1.7 million records a day. I decided to split the archive into hourly files and implemented an automatic retention mechanism to prevent the Raspberry Pi from eventually running out of storage.

The application runs as a systemd service, starts automatically on boot and reconnects to the measurement head if the connection is interrupted.

The final version of the system fits on the mounting plate shown in the photographs and only requires power, an Ethernet connection and the appropriate RF connections to operate.

## Network configuration

The Raspberry Pi 3 has only one physical Ethernet port, while the system needed to communicate with two separate networks.

I configured a managed Ethernet switch using IEEE 802.1Q VLANs to separate the RF measurement network from the local network used to access the collected data. On the Raspberry Pi, I configured a static IP address for communication with the RF power meter and a separate VLAN interface with DHCP for external connectivity.

This allowed both networks to share a single Ethernet connection without requiring IP forwarding or bridging between them. The Raspberry Pi handles the communication with the measurement head and makes the processed data available through its REST API and WebSocket server.

I also configured an independent Wi-Fi connection for maintenance and remote administration via SSH.

</article>
