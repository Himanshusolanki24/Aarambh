import { useEffect, useRef } from 'react';
import Globe from 'globe.gl';
import * as satellite from 'satellite.js';

/**
 * EXACT replication of globe.gl/example/satellites/
 * - Blue marble Earth texture
 * - Real satellite TLE data from space-track
 * - Orbiting particle dots updated every frame
 * - Atmospheric glow
 */

const EARTH_RADIUS_KM = 6371;
const TIME_STEP = 3 * 1000; // per frame

// TLE data URL from globe.gl examples
const TLE_DATA_URL = 'https://globe.gl/example/datasets/space-track-leo.txt';

export default function GlobeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let animFrameId: number;
    let globe: any;

    const init = async () => {
      globe = (Globe as any)()(containerRef.current!)
        .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png')
        .backgroundColor('rgba(0,0,0,0)')
        .showAtmosphere(true)
        .atmosphereColor('lightskyblue')
        .atmosphereAltitude(0.15)
        .particleLat('lat')
        .particleLng('lng')
        .particleAltitude('alt')
        .particlesColor(() => 'palegreen')
        .width(containerRef.current!.clientWidth)
        .height(containerRef.current!.clientHeight);

      // Set initial view
      setTimeout(() => globe.pointOfView({ altitude: 3.5 }));

      // Auto-rotate
      const controls = globe.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.35;
      controls.enableZoom = false;
      controls.enablePan = false;

      try {
        // Fetch real TLE satellite data
        const response = await fetch(TLE_DATA_URL);
        const rawData = await response.text();

        const tleData = rawData
          .replace(/\r/g, '')
          .split(/\n(?=[^12])/)
          .filter((d: string) => d)
          .map((tle: string) => tle.split('\n'));

        const satData = tleData
          .map(([name, ...tle]: string[]) => ({
            satrec: satellite.twoline2satrec(tle[0], tle[1]),
            name: name.trim().replace(/^0 /, ''),
            lat: 0,
            lng: 0,
            alt: 0,
          }))
          .filter((d: any) => {
            const result = satellite.propagate(d.satrec, new Date());
            return result && result.position && typeof result.position !== 'boolean';
          });

        // Time ticker — exactly like the original example
        let time = new Date();

        const frameTicker = () => {
          animFrameId = requestAnimationFrame(frameTicker);

          time = new Date(+time + TIME_STEP);

          const gmst = satellite.gstime(time);
          satData.forEach((d: any) => {
            const eci = satellite.propagate(d.satrec, time);
            if (eci && eci.position && typeof eci.position !== 'boolean') {
              const gdPos = satellite.eciToGeodetic(eci.position as satellite.EciVec3<number>, gmst);
              d.lat = gdPos.latitude * (180 / Math.PI);
              d.lng = gdPos.longitude * (180 / Math.PI);
              d.alt = gdPos.height / EARTH_RADIUS_KM;
            } else {
              d.lat = NaN;
              d.lng = NaN;
              d.alt = NaN;
            }
          });

          globe.particlesData(
            satData.filter((d: any) => !isNaN(d.lat) && !isNaN(d.lng) && !isNaN(d.alt))
          );
        };

        frameTicker();
      } catch (err) {
        console.warn('Failed to load TLE data, using fallback particles:', err);

        // Fallback: generate random particles
        const fallbackData = [...Array(600)].map(() => ({
          lat: (Math.random() - 0.5) * 160,
          lng: (Math.random() - 0.5) * 360,
          alt: 0.01 + Math.random() * 0.12,
        }));
        globe.particlesData(fallbackData);
      }
    };

    init();

    // Handle resize
    const handleResize = () => {
      if (containerRef.current && globe) {
        globe.width(containerRef.current.clientWidth);
        globe.height(containerRef.current.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  );
}
