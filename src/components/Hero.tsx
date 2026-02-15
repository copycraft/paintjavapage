export default function Hero() {
    return (
        <section
            style={{
                padding: "6rem 2rem",
                textAlign: "center",
                background: "linear-gradient(135deg, #00bfff, #00ff99)" // bright blue → bright green
            }}
        >
            <h1 style={{ fontSize: "3rem", color: "#ffffff" }}>Paint.java</h1>
            <p style={{ fontSize: "1.2rem", color: "#ccffdd", marginTop: "1rem" }}>
                A beginner-friendly Java painting application. Draw, erase, and have fun!
            </p>
            <a
                href="#download"
                className="button-primary glow"
                style={{
                    marginTop: "2rem",
                    display: "inline-block",
                    backgroundColor: "#000000",
                    color: "#00ff99",
                    padding: "0.85rem 1.6rem",
                    borderRadius: "12px",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: "0 0 12px rgba(0,255,153,0.5)"
                }}
            >
                Download Paint.java
            </a>
        </section>
    );
}