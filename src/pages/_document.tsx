import { cn } from "@/styles/classname";
import { inter } from "@/styles/fonts";
import { Html, Head, Main, NextScript } from "next/document";

const Document = () => {
  return (
    <Html lang="en">
      <Head />

      <body className={cn("antialiased", inter.className)}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
