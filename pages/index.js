
import { useEffect, useState } from "react";

export default function Home() {
  const [html, setHtml] = useState("");

  useEffect(() => {
    fetch("/index.html")
      .then((res) => res.text())
      .then((data) => setHtml(data));
  }, []);

  return (
    <div
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}