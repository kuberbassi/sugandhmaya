import { Navigate } from 'react-router-dom';

// Orders are disabled while the site is a project showcase.
export default function Confirmation() {
    return <Navigate to="/checkout" replace />;
}
