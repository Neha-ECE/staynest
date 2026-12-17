

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/ui/Header";
import Footer from "./components/ui/Footer";

import IndexPage from "./pages/IndexPage";
import PlacesPage from "./pages/PlacesPage";
import PlacePage from "./pages/PlacePage";
import PlacesFormPage from "./pages/PlacesFormPage";
import BookingsPage from "./pages/BookingsPage";
import SingleBookedPlace from "./pages/SingleBookedPlace";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<IndexPage />} />

            <Route path="/place/:id" element={<PlacePage />} />

            <Route path="/account" element={<ProfilePage />} />

            <Route path="/account/profile" element={<ProfilePage />} />

            <Route path="/account/places" element={<PlacesPage />} />

            <Route
              path="/account/places/new"
              element={<PlacesFormPage key="new" />}
            />

            <Route
              path="/account/places/edit/:id"
              element={<PlacesFormPage key="edit" />}
            />

            <Route
              path="/account/places/:id"
              element={<PlacePage />}
            />

            <Route
              path="/account/bookings"
              element={<BookingsPage />}
            />

            <Route
              path="/account/bookings/:id"
              element={<SingleBookedPlace />}
            />

            <Route path="/login" element={<LoginPage />} />

            <Route path="/register" element={<RegisterPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

