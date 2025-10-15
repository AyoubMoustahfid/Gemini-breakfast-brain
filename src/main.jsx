import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Routers from './Routers.jsx'
import { Provider } from "react-redux";
import { store } from './store/store.js';
import { Toaster } from 'sonner';
import { BadgeProvider } from './contexts/BadgeContext.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BadgeProvider>
            <Provider store={store}>
                <Routers />
            </Provider>
        </BadgeProvider>
        <Toaster />
    </StrictMode>
)
