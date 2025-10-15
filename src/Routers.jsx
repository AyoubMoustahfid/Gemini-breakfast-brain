import { BrowserRouter, Route, Routes as Switch } from "react-router";
import Home from "./dashboard/Home";
import Favorites from "./dashboard/Favorites";


function Routers() {
    return (
        <BrowserRouter>
            <Switch>
                <Route index element={<Home />} />
                <Route path="/favorites" element={<Favorites />} />
            </Switch>
        </BrowserRouter>
    )
}

export default Routers