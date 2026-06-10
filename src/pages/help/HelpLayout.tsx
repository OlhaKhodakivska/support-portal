import { Link, Outlet } from "@tanstack/react-router";

export default function HelpLayout() {
    return (
        <>
            <h2>Help Center</h2>

            <nav style={{ display: "flex", gap: "1rem" }}>
                <Link to="/help/faq"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >FAQ</Link>{" "}

                <Link to="/help/contact"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >Contact</Link>
            </nav>

            <hr />

            <Outlet />
        </>
    );
}