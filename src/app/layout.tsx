export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <title>La Armonía - Productos Sin TACC</title>
        <script src="//code.tidio.co/w6wkld8njsoezectytj7ojmz6dqmsjye.js" async></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
