import React, { useState, useEffect } from "react";

export default function App() {
  const [dark, setDark] = useState(false);
  const [selected, setSelected] = useState(null);
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [userId, setUserId] = useState("");
  const [stars, setStars] = useState([]);
  const [transactions, setTransactions] = useState([]); // 🔥 untuk riwayat

  const products = [
    { name: "💎 Top Up Diamond", details: ["50 Diamond - Rp 10.000", "140 Diamond - Rp 25.000", "500 Diamond - Rp 80.000"] },
    { name: "🎮 Jasa Joki Rank", details: ["Epic → Mythic - Rp 150.000", "Legend → Mythic - Rp 100.000", "Mythic Star - Rp 20.000/Star"] },
    { name: "🔥 Promo Bundle", details: ["Bundle A - Rp 50.000", "Bundle B - Rp 75.000"] },
    { name: "⚡ Paket Fast Delivery", details: ["Top Up Cepat 1-2 Menit (+Rp 5.000)"] },
    { name: "🛡️ Membership & VIP", details: ["Starlight Member - Rp 149.000", "Weekly Diamond Pass - Rp 25.000"] },
    { name: "🎁 Event Special Reward", details: ["Event Lucky Spin - Rp 20.000", "Event Skin Limited - Rp 100.000"] },
  ];

  const payments = ["OVO", "GoPay", "Dana", "ShopeePay", "Transfer Bank"];

  // Efek bintang jatuh
  useEffect(() => {
    const interval = setInterval(() => {
      const star = {
        id: Math.random(),
        left: Math.random() * window.innerWidth,
        size: Math.random() * 3 + 2,
        duration: Math.random() * 2 + 2,
      };
      setStars((prev) => [...prev, star]);
      setTimeout(() => {
        setStars((prev) => prev.filter((s) => s.id !== star.id));
      }, star.duration * 1000);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        backgroundColor: dark ? "#121212" : "#f5f5f5",
        color: dark ? "white" : "black",
        minHeight: "100vh",
        padding: "20px",
        transition: "all 0.3s ease",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Bintang jatuh */}
      {stars.map((star) => (
        <div
          key={star.id}
          style={{
            position: "absolute",
            top: "-10px",
            left: star.left,
            width: star.size,
            height: star.size,
            backgroundColor: "white",
            borderRadius: "50%",
            boxShadow: "0 0 6px white",
            animation: `fall ${star.duration}s linear`,
          }}
        />
      ))}
      <style>
        {`
          @keyframes fall {
            to {
              transform: translateY(100vh);
              opacity: 0;
            }
          }
        `}
      </style>

      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>🔥DAPASTORENIHBOS🔥</h1>
        <p style={{ marginTop: "5px" }}>aku bakol</p>
        <button
          onClick={() => setDark(!dark)}
          style={{
            marginTop: "15px",
            padding: "8px 16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: dark ? "#f5f5f5" : "#121212",
            color: dark ? "#121212" : "#f5f5f5",
            fontWeight: "600",
          }}
        >
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* Halaman utama */}
      {!selected && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {products.map((item, index) => (
              <button
                key={index}
                onClick={() => setSelected(item)}
                style={{
                  padding: "25px",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  backgroundColor: dark ? "#1e1e1e" : "#ffffff",
                  color: dark ? "#f5f5f5" : "#121212",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
                  transition: "transform 0.2s, background 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
                onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* 🔥 Riwayat Transaksi */}
          {transactions.length > 0 && (
            <div style={{ marginTop: "40px" }}>
              <h2 style={{ fontSize: "1.3rem", marginBottom: "15px" }}>📜 Riwayat Transaksi</h2>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {transactions.map((tx, idx) => (
                  <li
                    key={idx}
                    style={{
                      marginBottom: "12px",
                      padding: "12px",
                      borderRadius: "8px",
                      backgroundColor: dark ? "#1e1e1e" : "#ffffff",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    }}
                  >
                    <b>{tx.produk}</b> <br />
                    ID Game: {tx.userId} <br />
                    Metode: {tx.metode} <br />
                    <small style={{ opacity: 0.7 }}>
                      {new Date(tx.waktu).toLocaleString()}
                    </small>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {/* Halaman detail produk */}
      {selected && !checkoutItem && (
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>{selected.name}</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {selected.details.map((detail, idx) => (
              <li
                key={idx}
                style={{
                  marginBottom: "12px",
                  padding: "12px",
                  borderRadius: "8px",
                  backgroundColor: dark ? "#1e1e1e" : "#ffffff",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                  cursor: "pointer",
                }}
                onClick={() => setCheckoutItem(detail)}
              >
                {detail}
              </li>
            ))}
          </ul>
          <button
            onClick={() => setSelected(null)}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              backgroundColor: dark ? "#f5f5f5" : "#121212",
              color: dark ? "#121212" : "#f5f5f5",
              fontWeight: "600",
            }}
          >
            ⬅️ Kembali
          </button>
        </div>
      )}

      {/* Checkout Popup */}
      {checkoutItem && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: dark ? "#1e1e1e" : "#ffffff",
              color: dark ? "white" : "black",
              padding: "30px",
              borderRadius: "12px",
              width: "350px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>Checkout</h3>
            <p style={{ marginBottom: "15px" }}>
              Produk: <b>{checkoutItem}</b>
            </p>

            {/* Input Username/ID */}
            <input
              type="text"
              placeholder="Masukkan Username / ID Game"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              style={{
                width: "90%",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <p>Pilih Metode Pembayaran:</p>
            <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
              {payments.map((pay, idx) => (
                <li
                  key={idx}
                  style={{
                    marginBottom: "10px",
                    padding: "10px",
                    borderRadius: "8px",
                    backgroundColor: dark ? "#333" : "#f0f0f0",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    if (!userId.trim()) {
                      alert("Mohon isi Username / ID Game terlebih dahulu!");
                      return;
                    }

                    // 🔥 Simpan transaksi ke riwayat
                    setTransactions((prev) => [
                      {
                        produk: checkoutItem,
                        userId,
                        metode: pay,
                        waktu: new Date(),
                      },
                      ...prev,
                    ]);

                    alert(
                      `Pesanan berhasil!\n\nProduk: ${checkoutItem}\nID Game: ${userId}\nMetode: ${pay}`
                    );
                    setCheckoutItem(null);
                    setSelected(null);
                    setUserId("");
                  }}
                >
                  {pay}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setCheckoutItem(null)}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: dark ? "#f5f5f5" : "#121212",
                color: dark ? "#121212" : "#f5f5f5",
                fontWeight: "600",
              }}
            >
              ❌ Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
