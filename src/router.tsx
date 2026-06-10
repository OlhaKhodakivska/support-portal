import {
    Link,
    Outlet,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

import HelpLayout from "./pages/help/HelpLayout";
import FaqPage from "./pages/help/FaqPage";
import HelpContactPage from "./pages/help/HelpContactPage";

function RootLayout() {
    return (
        <div>
            <h1>Support Portal</h1>

            <nav style={{ display: "flex", gap: "1rem" }}>
                <Link
                    to="/"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >Home</Link>


                <Link
                    to="/about"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >About</Link>


                <Link to="/contact"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >Contact</Link>


                <Link to="/help"
                    activeProps={{
                        style: {
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            textDecoration: "none",
                            color: "red",
                        },
                    }}
                >Help</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
}

function NotFound() {
    return <h2>404 - Page Not Found</h2>;
}

const rootRoute = createRootRoute({
    component: RootLayout,
    notFoundComponent: NotFound,
});

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
});

const aboutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "about",
    component: AboutPage,
});

const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "contact",
    component: ContactPage,
});

const helpRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "help",
    component: HelpLayout,
});

const faqRoute = createRoute({
    getParentRoute: () => helpRoute,
    path: "faq",
    component: FaqPage,
});

const helpContactRoute = createRoute({
    getParentRoute: () => helpRoute,
    path: "contact",
    component: HelpContactPage,
});

const routeTree = rootRoute.addChildren([
    homeRoute,
    aboutRoute,
    contactRoute,
    helpRoute.addChildren([
        faqRoute,
        helpContactRoute,
    ]),
]);

export const router = createRouter({
    routeTree,
});

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}