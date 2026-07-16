import './globals.css';

export const metadata = {
  title: 'Hikmat Yar | Senior GIS Engineer & Digital Twin Specialist',
  description:
    'LinkedIn-ready portfolio for Hikmat Yar: Senior GIS Engineer, Digital Twin Specialist, WebGIS Developer, BIM-to-GIS and smart city infrastructure professional.',
  keywords: [
    'Hikmat Yar',
    'Senior GIS Engineer',
    'Digital Twin Specialist',
    'WebGIS Developer',
    'BIM GIS',
    'IoT GIS',
    'ArcGIS',
    'PostGIS',
    'Mapbox',
    'Leaflet',
    'OpenLayers',
  ],
  openGraph: {
    title: 'Hikmat Yar | GIS, WebGIS & Digital Twin Portfolio',
    description:
      'Smart city GIS, BIM-to-GIS, IoT dashboards, drone mapping, spatial analytics and 3D digital twin portfolio.',
    type: 'website',
    images: ['/projects/digital-twin-urban-model.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
