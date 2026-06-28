import "./globals.css";

export const metadata = {
  title: "Mahendar Kumar | Junior Software Developer Portfolio",
  description: "Portfolio of Mahendar Kumar, a Junior Software Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/9319-portfolio.png" />
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@3.2.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
