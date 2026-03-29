import { useState } from "react";
import QRCode from "react-qr-code";

export default function UPIPayment() {
  const [amount, setAmount] = useState("");
  const UPI_ID = "aaytan47@idfcbank"; // your UPI ID

  const upiUrl = `upi://pay?pa=${UPI_ID}&pn=Aaytan Academy&tn=Fees Payment&am=${amount}&cu=INR`;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#120a0a",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        padding: 20,
      }}
    >
      <h1>Pay Fees via UPI</h1>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          padding: 12,
          borderRadius: 12,
          border: "none",
          marginTop: 20,
          marginBottom: 20,
          width: 200,
          textAlign: "center",
        }}
      />

      {amount && (
        <>
          <p>Scan this QR with any UPI app</p>
          <QRCode
            value={upiUrl}
            size={200}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
          />
        </>
      )}

      {!amount && <p>Enter the amount to generate QR code</p>}
    </div>
  );
}