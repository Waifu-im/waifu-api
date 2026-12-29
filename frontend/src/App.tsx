import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Upload from './pages/Upload'
import Callback from './pages/Callback'
import Gallery from './pages/Gallery'
import Tags from './pages/Tags'
import Artists from './pages/Artists'
import Albums from './pages/Albums'
import AlbumPage from './pages/AlbumPage'
import ImagePage from './pages/ImagePage'
import Layout from './components/layout/Layout'
import Review from './pages/Review'
import Users from './pages/Users'
import ApiKeys from './pages/ApiKeys'
import Reports from "@/pages/Reports.tsx";
import MyReports from './pages/MyReports';
import AdminStats from "@/pages/AdminStats.tsx";
import StorageDiff from './pages/StorageDiff';
import Contact from './pages/Contact';
import SiteBannerSettings from './pages/SiteBannerSettings';
import NotFound from './pages/NotFound';
import Instances from './pages/Instances';
import CallbackFluxer from './pages/CallbackFluxer';
import Router from './pages/Router';
import Legal from './pages/Legal';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="albums" element={<Albums />} />
                <Route path="albums/:id" element={<AlbumPage />} />
                <Route path="users/:userId/albums" element={<Albums />} />
                <Route path="users/:userId/albums/:id" element={<AlbumPage />} />
                <Route path="images/:id" element={<ImagePage />} />
                <Route path="tags" element={<Tags />} />
                <Route path="artists" element={<Artists />} />
                <Route path="login" element={<Login />} />
                <Route path="upload" element={<Upload />} />
                <Route path="review" element={<Review />} />
                <Route path="my-reports" element={<MyReports />} />
                <Route path="reports" element={<Reports />} />
                <Route path="users" element={<Users />} />
                <Route path="api-keys" element={<ApiKeys />} />
                <Route path="stats" element={<AdminStats />} />
                <Route path="storage-diff" element={<StorageDiff />} />
                <Route path="site-banner" element={<SiteBannerSettings />} />
                <Route path="contact" element={<Contact />} />
                <Route path="instances" element={<Instances />} />
                <Route path="router" element={<Router />} />
                <Route path="legal" element={<Legal />} />
                <Route path="auth/callback" element={<Callback />} />
                <Route path="auth/callback/fluxer" element={<CallbackFluxer />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}

export default App
