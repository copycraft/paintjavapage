export default function Download() {
    const jarUrl = "https://github.com/copycraft/Paint.java/releases/download/v1.0.0/lwjglpaint.jar"; // replace with your hosted JAR

    return (
        <section
            id="download"
            className="container"
            style={{ padding: "6rem 2rem", textAlign: "center" }}
        >
            <h2 className="gradient-text" style={{ fontSize: "2.5rem" }}>Download Paint.java</h2>
            <p style={{ color: "#aaa", margin: "1rem 0" }}>Works on Windows, macOS, Linux. Requires Java 17+.</p>
            <a
                className="button-primary glow"
                href={jarUrl}
            >
                Download Paint.java (.jar)
            </a>
            <div style={{ marginTop: "2rem", color: "#aaa" }}>
                <p>Run with:</p>
                <code
                    style={{
                        display: "inline-block",
                        marginTop: "0.5rem",
                        background: "#18181d",
                        padding: "0.8rem 1.2rem",
                        borderRadius: "8px"
                    }}
                >
                    java -jar Paint-1.0.jar
                </code>
            </div>
        </section>
    );
}
