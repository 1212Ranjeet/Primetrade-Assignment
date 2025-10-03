// pages/_app.js
import "../styles/globals.css"; // only if the file exists
import React from "react";

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
