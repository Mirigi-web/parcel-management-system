import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function ScanParcel() {
  const navigate = useNavigate();
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      qrbox: { width: 250, height: 250 },
      fps: 5,
    });

    scanner.render(
      (result) => {
        scanner.clear();
        setScanResult(result);
      },
      (error) => {
        // Ignore scanning errors
      }
    );

    return () => {
      scanner.clear().catch((e) => console.error(e));
    };
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif", textAlign: "center", background: "#f4f7fb", minHeight: "100vh" }}>
      <h2>Scan Parcel Barcode</h2>
      <p style={{ color: "#64748b" }}>Point your camera at the tracking number.</p>
      
      {!scanResult && (
        <div id="reader" style={{ width: "100%", maxWidth: 500, margin: "0 auto", background: "#fff", padding: 10, borderRadius: 12 }}></div>
      )}

      {scanResult && (
        <div style={{ background: "#dcfce7", padding: 20, borderRadius: 12, marginTop: 20, maxWidth: 400, margin: "20px auto" }}>
          <h3>✅ Scanned Successfully!</h3>
          <p style={{ fontSize: 24, fontWeight: "bold", margin: "10px 0" }}>{scanResult}</p>
          <button 
            onClick={() => navigate(`/track-parcel?tracking=${scanResult}`)} 
            style={{ padding: "12px 20px", background: "#243b80", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", width: "100%", fontWeight: "bold" }}
          >
            Track this Parcel →
          </button>
          <button 
            onClick={() => setScanResult(null)} 
            style={{ padding: "10px", background: "transparent", border: "none", color: "#64748b", cursor: "pointer", marginTop: 10 }}
          >
            Scan another
          </button>
        </div>
      )}
    </div>
  );
}