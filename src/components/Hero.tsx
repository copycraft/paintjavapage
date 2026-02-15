export default function Hero() {
    return (
        <section
            style={{
                padding: "6rem 2rem",
                textAlign: "center",
                background: "linear-gradient(135deg, #ff3c00, #ff7a00)"
            }}
        >
            <h1 style={{ fontSize: "3rem", color: "#fff" }}>Paint.java</h1>
            <p style={{ fontSize: "1.2rem", color: "#ffe0b2", marginTop: "1rem" }}>
                A beginner-friendly Java painting application. Draw, erase, and have fun!
            </p>
            <a
                href="#download"
                className="button-primary glow"
                style={{ marginTop: "2rem", display: "inline-block" }}
            >
                Download Paint.java
            </a>
        </section>
    );
}
