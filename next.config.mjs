/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async rewrites() {
    return [
      {
        source: "/lpdoctores",
        destination: "/lpdoctores.html",
      },
      {
        source: "/propuestainvermat",
        destination: "/propuesta-invermat.html",
      },
      {
        source: "/webinvermat",
        destination: "/invermat/index.html",
      },
      {
        source: "/lpinvermat",
        destination: "/invermat/lp.html",
      },
      {
        source: "/propuestaorlandotecuatl",
        destination: "/propuesta-orlando-tecuatl.html",
      },
      {
        source: "/propuestadreamhaus",
        destination: "/propuesta-dream-haus.html",
      },
      {
        source: "/webdreamhaus",
        destination: "/dreamhaus/index.html",
      },
      {
        source: "/propuestaboxbox",
        destination: "/propuesta-box-box.html",
      },
      {
        source: "/webboxbox",
        destination: "/boxbox/index.html",
      },
      {
        source: "/propuestamesonmoncloa",
        destination: "/propuesta-meson-moncloa.html",
      },
      {
        source: "/webmesonmoncloa",
        destination: "/mesonmoncloa/index.html",
      },
      {
        source: "/webautonacion",
        destination: "/autonacion/index.html",
      },
      {
        source: "/webzenithmotors",
        destination: "/zenith/index.html",
      },
      {
        source: "/webzanagess",
        destination: "/zanagess/index.html",
      },
      {
        source: "/lpzanagess",
        destination: "/zanagess/lp.html",
      },
      {
        source: "/propuestazanagess",
        destination: "/propuesta-zanagess.html",
      },
      {
        source: "/farmacoscontinentales",
        destination: "/farmacoscontinentales/index.html",
      },
      {
        source: "/outfitjefe",
        destination: "/outfitjefe/index.html",
      },
    ];
  },
  async redirects() {
    return [
      // La propuesta de Pádel Lomas vivía en /padellomas antes de
      // homologar el nombre con /propuestawasabi.
      { source: "/padellomas", destination: "/propuestapadel", permanent: true },
      // /bodas se volvió PG Event Films (bodas, XV años y eventos sociales).
      { source: "/bodas", destination: "/eventfilms", permanent: true },
      // La invitación de Fármacos Continentales se movió de nombre.
      { source: "/fiestafarmacos", destination: "/farmacoscontinentales", permanent: true },
      // Alias legales — por si el enlace se comparte con la ruta larga.
      {
        source: "/terminos-y-condiciones",
        destination: "/terminos",
        permanent: true,
      },
      {
        source: "/aviso-de-privacidad",
        destination: "/privacidad",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
