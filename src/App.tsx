import { useEffect, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import "./App.css";

function App() {
  const [value, setValue] = useState("https://react.dev");

  const qrRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  // cria QR apenas uma vez
  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 220,
      height: 220,
      data: value,
      image: "",
      dotsOptions: {
        color: "#000",
        type: "rounded",
      },
      backgroundOptions: {
        color: "#ffffff",
      },
    });

    if (qrRef.current) {
      qrCode.current.append(qrRef.current);
    }
  }, []);

  // atualiza quando texto mudar
  useEffect(() => {
    qrCode.current?.update({
      data: value,
    });
  }, [value]);

  function downloadQR() {
    qrCode.current?.download({
      name: "qrcode",
      extension: "png",
    });
  }

  return (
    <>
      <section id="center">
        <div className="qr-card">
          <h1>QR Code Generator</h1>

          <p className="qr-description">
            Cole um link ou texto para gerar seu QR Code
          </p>

          <input
            className="qr-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://exemplo.com"
          />

          <div className="qr-preview" ref={qrRef}></div>

          <button className="qr-button" onClick={downloadQR}>
            Baixar QR Code
          </button>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;