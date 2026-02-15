export default function Features() {
    const featureList = [
        "Draw shapes, lines, and freehand",
        "Change colors easily",
        "Save your drawing as PNG",
        "Beginner-friendly Java project"
    ];

    return (
        <section id="features" className="container" style={{ padding: "4rem 2rem" }}>
            <h2 className="gradient-text" style={{ fontSize: "2.5rem", textAlign: "center" }}>
                Features
            </h2>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "2rem",
                    marginTop: "2rem"
                }}
            >
                {featureList.map((feature, i) => (
                    <div
                        key={i}
                        style={{
                            background: "#18181d",
                            padding: "2rem",
                            borderRadius: "12px",
                            color: "#fff",
                            width: "100%"
                        }}
                    >
                        {feature}
                    </div>
                ))}
            </div>
        </section>
    );
}
