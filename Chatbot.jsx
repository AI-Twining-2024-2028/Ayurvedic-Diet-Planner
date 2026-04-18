import React, { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    let reply = "I am an Ayurvedic assistant.";

    if (input.toLowerCase().includes("diet")) {
      reply = "Ayurvedic diet includes fruits, vegetables and warm food.";
    } 
    else if (input.toLowerCase().includes("vata")) {
      reply = "For Vata: eat warm food, milk, nuts and ghee.";
    } 
    else if (input.toLowerCase().includes("pitta")) {
      reply = "For Pitta: avoid spicy food and drink coconut water.";
    } 
    else if (input.toLowerCase().includes("kapha")) {
      reply = "For Kapha: eat light food and vegetables.";
    }

    setMessages([...messages, { user: input, bot: reply }]);
    setInput("");
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "250px",
          background: "#fff",
          border: "2px solid #2e7d32",
          borderRadius: "10px",
          padding: "10px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          zIndex: 100000
        }}
      >
        <h4
          style={{
            textAlign: "center",
            color: "#2e7d32",
            fontWeight: "bold",
            marginBottom: "8px"
          }}
        >
          Ayurveda Chatbot
        </h4>

        <div
          style={{
            height: "120px",
            overflowY: "auto",
            background: "#f6f6f6",
            padding: "6px",
            borderRadius: "5px",
            marginBottom: "8px",
            fontSize: "12px"
          }}
        >
          {messages.map((m, i) => (
            <div key={i}>
              <b>You:</b> {m.user} <br />
              <b>Bot:</b> {m.bot}
            </div>
          ))}
        </div>

        <div style={{ display: "flex" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask..."
            style={{
              flex: 1,
              padding: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              fontSize: "12px"
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              marginLeft: "5px",
              background: "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "5px 10px",
              cursor: "pointer",
              fontSize: "12px"
            }}
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}

export default Chatbot;